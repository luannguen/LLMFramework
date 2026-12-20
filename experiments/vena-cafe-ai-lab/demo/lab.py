#!/usr/bin/env python3
"""Reproducible, stdlib-only VENA CAFE mini-model experiment.

All data are synthetic. The model recommends queue priority only; guards own safety.
"""
from __future__ import annotations
import argparse
import csv
import hashlib
import json
import math
import os
import platform
import random
import statistics
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ARTIFACTS = ROOT / "artifacts"
FEATURES = [
    "order_age_minutes", "promised_in_minutes", "beverage_item_count",
    "food_item_count", "customisation_count", "channel_code",
    "bar_queue_load", "kitchen_queue_load",
]
LABELS = ("KEEP_QUEUED", "PREPARE_NOW")
SCHEMA_VERSION = "v1"
POLICY_VERSION = "synthetic-oracle-v2"


def make_case(rng: random.Random, case_id: str, peak: bool = False) -> dict:
    """Generate a decision-time snapshot. No post-decision fields are included."""
    return {
        "case_id": case_id,
        "order_age_minutes": rng.randint(0, 50),
        "promised_in_minutes": rng.randint(-20, 45),
        "beverage_item_count": rng.randint(0, 7),
        "food_item_count": rng.randint(0, 5),
        "customisation_count": rng.randint(0, 6),
        "channel_code": rng.choices([0, 1, 2], weights=[5, 3, 2])[0],
        "bar_queue_load": rng.randint(0, 16 if peak else 10),
        "kitchen_queue_load": rng.randint(0, 16 if peak else 10),
        "stock_ready": True,
        "order_data_valid": True,
        "needs_human_review": False,
        "order_eligible": True,
    }


def teacher_score(x: dict) -> float:
    """Synthetic operations-oracle score used only to create reference labels."""
    age = x["order_age_minutes"]
    promised = x["promised_in_minutes"]
    drinks = x["beverage_item_count"]
    food = x["food_item_count"]
    custom = x["customisation_count"]
    channel = x["channel_code"]
    bar = x["bar_queue_load"]
    kitchen = x["kitchen_queue_load"]
    urgency = max(0, 18 - promised) * 1.25 + max(0, age - 10) * 0.8
    channel_adjustment = {0: 1.0, 1: -0.5, 2: 2.0}[channel]
    bar_pressure = max(0, bar - 5) * (1.1 if drinks >= 2 else 0.25)
    kitchen_pressure = max(0, kitchen - 5) * (1.1 if food >= 1 else 0.2)
    combo_pressure = 1.8 if drinks >= 3 and food >= 2 else 0.0
    custom_pressure = custom * 0.35
    return urgency + channel_adjustment - bar_pressure - kitchen_pressure - combo_pressure - custom_pressure - 14.0


def hard_guard(x: dict) -> str | None:
    """Hard guards are authoritative and never learned by the model."""
    if not x.get("order_data_valid", False):
        return "NEEDS_REVIEW"
    if not x.get("order_eligible", False):
        return "INELIGIBLE"
    if not x.get("stock_ready", False) or x.get("needs_human_review", False):
        return "NEEDS_REVIEW"
    for feature in FEATURES:
        value = x.get(feature)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            return "NEEDS_REVIEW"
        if not math.isfinite(float(value)):
            return "NEEDS_REVIEW"
    nonnegative = ("order_age_minutes", "beverage_item_count", "food_item_count",
                   "customisation_count", "bar_queue_load", "kitchen_queue_load")
    if any(float(x[k]) < 0 for k in nonnegative):
        return "NEEDS_REVIEW"
    if any(float(x[k]).is_integer() is False for k in
           ("beverage_item_count", "food_item_count", "customisation_count", "channel_code")):
        return "NEEDS_REVIEW"
    if x["channel_code"] not in (0, 1, 2):
        return "NEEDS_REVIEW"
    return None


def baseline_policy_predict(x: dict) -> str:
    """Legacy IF/ELSE policy body; caller must apply the shared runtime guard."""
    return ("PREPARE_NOW" if x["order_age_minutes"] >= 22
            or x["promised_in_minutes"] <= 0 else "KEEP_QUEUED")


def baseline_predict(x: dict) -> str:
    """Guarded traditional baseline, retained for tests and standalone use."""
    guard = hard_guard(x)
    return guard if guard else baseline_policy_predict(x)


def vector(x: dict) -> list[float]:
    return [float(x[k]) for k in FEATURES]


def gini(labels: list[str]) -> float:
    if not labels:
        return 0.0
    counts = {label: labels.count(label) for label in set(labels)}
    n = len(labels)
    return 1.0 - sum((v / n) ** 2 for v in counts.values())


def majority(labels: list[str]) -> str:
    counts = {label: labels.count(label) for label in set(labels)}
    return sorted(counts, key=lambda k: (-counts[k], k))[0]


def build_tree(rows: list[tuple[list[float], str]], depth: int = 0,
               max_depth: int = 5, min_leaf: int = 8) -> dict:
    labels = [y for _, y in rows]
    prediction = majority(labels)
    node = {"prediction": prediction, "samples": len(rows)}
    if len(set(labels)) == 1 or depth >= max_depth or len(rows) < 2 * min_leaf:
        return node
    parent_impurity = gini(labels)
    best = None
    n_features = len(FEATURES)
    for feature_index in range(n_features):
        values = sorted(set(row[0][feature_index] for row in rows))
        if len(values) < 2:
            continue
        thresholds = [(a + b) / 2 for a, b in zip(values, values[1:])]
        # Limit candidate count deterministically for compact training.
        if len(thresholds) > 24:
            stride = max(1, len(thresholds) // 24)
            thresholds = thresholds[::stride][:24]
        for threshold in thresholds:
            left = [r for r in rows if r[0][feature_index] <= threshold]
            right = [r for r in rows if r[0][feature_index] > threshold]
            if len(left) < min_leaf or len(right) < min_leaf:
                continue
            weighted = (len(left) * gini([y for _, y in left]) +
                        len(right) * gini([y for _, y in right])) / len(rows)
            gain = parent_impurity - weighted
            candidate = (gain, -feature_index, -threshold, feature_index, threshold, left, right)
            if best is None or candidate[:3] > best[:3]:
                best = candidate
    if best is None or best[0] <= 1e-10:
        return node
    _, _, _, feature_index, threshold, left, right = best
    node.update({
        "feature": FEATURES[feature_index],
        "threshold": threshold,
        "left": build_tree(left, depth + 1, max_depth, min_leaf),
        "right": build_tree(right, depth + 1, max_depth, min_leaf),
    })
    return node


def tree_predict(tree: dict, x: dict) -> str:
    node = tree
    while "feature" in node:
        value = float(x[node["feature"]])
        node = node["left"] if value <= node["threshold"] else node["right"]
    return node["prediction"]


def generate_rows(count: int, seed_start: int, peak: bool = False) -> list[dict]:
    rows = []
    for i in range(count):
        seed = seed_start + i
        rng = random.Random(seed)
        x = make_case(rng, f"syn-{seed:06d}", peak=peak)
        x["label"] = "PREPARE_NOW" if teacher_score(x) > 0 else "KEEP_QUEUED"
        x["scenario_family"] = "peak" if peak else "normal"
        rows.append(x)
    return rows


def macro_f1(actual: list[str], predicted: list[str]) -> float:
    scores = []
    for label in LABELS:
        tp = sum(a == label and p == label for a, p in zip(actual, predicted))
        fp = sum(a != label and p == label for a, p in zip(actual, predicted))
        fn = sum(a == label and p != label for a, p in zip(actual, predicted))
        precision = tp / (tp + fp) if tp + fp else 0.0
        recall = tp / (tp + fn) if tp + fn else 0.0
        scores.append(2 * precision * recall / (precision + recall)
                      if precision + recall else 0.0)
    return sum(scores) / len(scores)


def metrics(actual: list[str], predicted: list[str]) -> dict:
    return {
        "accuracy": sum(a == p for a, p in zip(actual, predicted)) / len(actual),
        "macro_f1": macro_f1(actual, predicted),
        "confusion": {
            label: {pred: sum(a == label and p == pred
                              for a, p in zip(actual, predicted))
                    for pred in LABELS}
            for label in LABELS
        },
    }


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def latency_summary(samples_ns: list[int]) -> dict:
    ordered = sorted(samples_ns)
    p95_index = min(len(ordered) - 1, math.ceil(0.95 * len(ordered)) - 1)
    return {
        "p50_microseconds": statistics.median(ordered) / 1000,
        "p95_microseconds": ordered[p95_index] / 1000,
    }


def save_csv(path: Path, rows: list[dict]) -> None:
    fields = list(rows[0].keys())
    with path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)


def train(args) -> dict:
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    train_rows = generate_rows(args.train_count, 1000, peak=False)
    train_rows += generate_rows(args.peak_count, 50000, peak=True)
    validation_rows = generate_rows(args.validation_count, 75000, peak=False)
    validation_rows += generate_rows(args.peak_validation_count, 175000, peak=True)
    test_rows = generate_rows(args.test_count, 100000, peak=False)
    test_rows += generate_rows(args.peak_test_count, 200000, peak=True)
    save_csv(ARTIFACTS / "train.csv", train_rows)
    save_csv(ARTIFACTS / "validation.csv", validation_rows)
    save_csv(ARTIFACTS / "test.csv", test_rows)
    tree = build_tree([(vector(r), r["label"]) for r in train_rows],
                      max_depth=args.max_depth, min_leaf=args.min_leaf)
    validation_actual = [r["label"] for r in validation_rows]
    validation_baseline = [baseline_predict(r) for r in validation_rows]
    validation_learned = [tree_predict(tree, r) for r in validation_rows]
    actual = [r["label"] for r in test_rows]
    baseline_times = []
    model_times = []
    baseline = []
    learned = []
    for row in test_rows:
        # Benchmark both complete recommendation paths through the same guard.
        started = time.perf_counter_ns()
        baseline_result = recommend(row, None)["recommendation"]
        baseline_times.append(time.perf_counter_ns() - started)
        started = time.perf_counter_ns()
        model_result = recommend(row, {"tree": tree, "version": "benchmark-v1"})["recommendation"]
        model_times.append(time.perf_counter_ns() - started)
        baseline.append(baseline_result)
        learned.append(model_result)
    report = {
        "experiment_id": "FMF-VCAFE-01",
        "evidence_class": "SYNTHETIC",
        "source_revision": os.environ.get("GITHUB_SHA", "local-unpinned"),
        "runtime": {"python": platform.python_version(), "platform": platform.platform()},
        "schema_version": SCHEMA_VERSION,
        "policy_version": POLICY_VERSION,
        "feature_order": FEATURES,
        "label_order": LABELS,
        "train_count": len(train_rows),
        "test_count": len(test_rows),
        "dataset_manifest": {
            "train_csv_sha256": sha256(ARTIFACTS / "train.csv"),
            "validation_csv_sha256": sha256(ARTIFACTS / "validation.csv"),
            "test_csv_sha256": sha256(ARTIFACTS / "test.csv"),
            "train_seed_ranges": [[1000, 1000 + args.train_count - 1],
                                  [50000, 50000 + args.peak_count - 1]],
            "validation_seed_ranges": [[75000, 75000 + args.validation_count - 1],
                                       [175000, 175000 + args.peak_validation_count - 1]],
            "test_seed_ranges": [[100000, 100000 + args.test_count - 1],
                                 [200000, 200000 + args.peak_test_count - 1]],
        },
        "validation": {
            "baseline": metrics(validation_actual, validation_baseline),
            "mini_model": metrics(validation_actual, validation_learned),
        },
        "baseline": metrics(actual, baseline),
        "mini_model": metrics(actual, learned),
        "latency": {
            "baseline": latency_summary(baseline_times),
            "mini_model": latency_summary(model_times),
            "measurement": "per-row perf_counter_ns over the complete guarded recommend() path for both arms; environment-specific, not a production benchmark",
        },
        "agreement_with_baseline": sum(a == b for a, b in zip(baseline, learned)) / len(test_rows),
        "model": {"family": "shallow-cart-decision-tree", "max_depth": args.max_depth,
                  "min_samples_leaf": args.min_leaf, "tree": tree},
        "limitations": [
            "Reference labels come from a synthetic operations oracle, not real cafe operators or observed cafe outcomes.",
            "Beating the simple legacy rule on synthetic labels does not prove real-world business value or production readiness.",
            "No live order, inventory, payment or customer system is connected."
        ],
    }
    model_path = ARTIFACTS / "model-v1.json"
    model_path.write_text(json.dumps(report["model"], indent=2), encoding="utf-8")
    report["model"]["sha256"] = sha256(model_path)
    report["model"]["artifact_bytes"] = model_path.stat().st_size
    report_path = ARTIFACTS / "evaluation-v1.json"
    report_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def recommend(x: dict, model: dict | None) -> dict:
    guard = hard_guard(x)
    if guard:
        return {"recommendation": guard, "source": "deterministic-guard",
                "model_version": "not-invoked"}
    if model is None:
        return {"recommendation": baseline_policy_predict(x), "source": "traditional-baseline",
                "model_version": "baseline-v1"}
    return {"recommendation": tree_predict(model["tree"], x), "source": "mini-model",
            "model_version": model.get("version", "model-v1")}


def load_model() -> dict:
    model = json.loads((ARTIFACTS / "model-v1.json").read_text(encoding="utf-8"))
    model["version"] = "model-v1"
    return model


def run_demo(args) -> None:
    report = train(args)
    model = load_model()
    rng = random.Random(424242)
    example = make_case(rng, "demo-order-001", peak=True)
    print(json.dumps({
        "example_input": {k: example[k] for k in FEATURES},
        "traditional": recommend(example, None),
        "mini_model": recommend(example, model),
        "evaluation": {
            "test_count": report["test_count"],
            "baseline": report["baseline"],
            "mini_model": report["mini_model"],
            "agreement_with_baseline": report["agreement_with_baseline"],
        },
        "evidence_class": "SYNTHETIC",
    }, indent=2))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--train-count", type=int, default=4000)
    parser.add_argument("--peak-count", type=int, default=1000)
    parser.add_argument("--validation-count", type=int, default=500)
    parser.add_argument("--peak-validation-count", type=int, default=250)
    parser.add_argument("--test-count", type=int, default=1000)
    parser.add_argument("--peak-test-count", type=int, default=500)
    parser.add_argument("--max-depth", type=int, default=5)
    parser.add_argument("--min-leaf", type=int, default=12)
    args = parser.parse_args()
    run_demo(args)


if __name__ == "__main__":
    main()
