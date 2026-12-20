import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lab


class CafeMiniModelTests(unittest.TestCase):
    def test_hard_guards_override_any_model(self):
        case = lab.make_case(__import__("random").Random(1), "x")
        case["stock_ready"] = False
        self.assertEqual(lab.recommend(case, {"tree": {}, "version": "fake"})["recommendation"],
                         "NEEDS_REVIEW")

    def test_cancelled_or_ineligible_order_is_never_dispatched(self):
        case = lab.make_case(__import__("random").Random(2), "x")
        case["order_eligible"] = False
        self.assertEqual(lab.recommend(case, None)["recommendation"], "INELIGIBLE")

    def test_missing_feature_fails_closed(self):
        case = lab.make_case(__import__("random").Random(3), "x")
        del case["bar_queue_load"]
        self.assertEqual(lab.recommend(case, None)["recommendation"], "NEEDS_REVIEW")


    def test_non_finite_and_boolean_features_fail_closed(self):
        case = lab.make_case(__import__("random").Random(5), "x")
        case["bar_queue_load"] = float("nan")
        self.assertEqual(lab.recommend(case, None)["recommendation"], "NEEDS_REVIEW")
        case["bar_queue_load"] = True
        self.assertEqual(lab.recommend(case, None)["recommendation"], "NEEDS_REVIEW")

    def test_tree_learns_separable_policy(self):
        rows = lab.generate_rows(1200, 1000)
        tree = lab.build_tree([(lab.vector(r), r["label"]) for r in rows],
                              max_depth=7, min_leaf=5)
        holdout = lab.generate_rows(400, 50000)
        predicted = [lab.tree_predict(tree, r) for r in holdout]
        actual = [r["label"] for r in holdout]
        self.assertGreater(lab.metrics(actual, predicted)["accuracy"], 0.75)


    def test_model_beats_legacy_rule_on_frozen_synthetic_holdout(self):
        train = lab.generate_rows(4000, 1000)
        train += lab.generate_rows(1000, 50000, peak=True)
        tree = lab.build_tree([(lab.vector(r), r["label"]) for r in train],
                              max_depth=5, min_leaf=12)
        holdout = lab.generate_rows(1000, 100000)
        holdout += lab.generate_rows(500, 200000, peak=True)
        actual = [r["label"] for r in holdout]
        legacy = [lab.baseline_predict(r) for r in holdout]
        learned = [lab.tree_predict(tree, r) for r in holdout]
        self.assertGreater(lab.metrics(actual, learned)["accuracy"],
                           lab.metrics(actual, legacy)["accuracy"] + 0.03)

    def test_baseline_and_model_share_same_input_contract(self):
        case = lab.make_case(__import__("random").Random(4), "x")
        self.assertIn(lab.recommend(case, None)["recommendation"], lab.LABELS)
        rows = lab.generate_rows(500, 90000)
        tree = lab.build_tree([(lab.vector(r), r["label"]) for r in rows])
        self.assertIn(lab.recommend(case, {"tree": tree})["recommendation"], lab.LABELS)

    def test_both_arms_apply_the_same_guard_before_decision(self):
        case = lab.make_case(__import__("random").Random(6), "x")
        case["stock_ready"] = False
        self.assertEqual(lab.recommend(case, None)["recommendation"], "NEEDS_REVIEW")
        self.assertEqual(lab.recommend(case, {"tree": {}})["recommendation"], "NEEDS_REVIEW")


if __name__ == "__main__":
    unittest.main()
