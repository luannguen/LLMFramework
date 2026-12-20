import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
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

    def test_tree_learns_separable_policy(self):
        rows = lab.generate_rows(1200, 1000)
        tree = lab.build_tree([(lab.vector(r), r["label"]) for r in rows],
                              max_depth=7, min_leaf=5)
        holdout = lab.generate_rows(400, 50000)
        predicted = [lab.tree_predict(tree, r) for r in holdout]
        actual = [r["label"] for r in holdout]
        self.assertGreater(lab.metrics(actual, predicted)["accuracy"], 0.75)

    def test_baseline_and_model_share_same_input_contract(self):
        case = lab.make_case(__import__("random").Random(4), "x")
        self.assertIn(lab.baseline_predict(case), lab.LABELS)
        rows = lab.generate_rows(500, 90000)
        tree = lab.build_tree([(lab.vector(r), r["label"]) for r in rows])
        self.assertIn(lab.tree_predict(tree, case), lab.LABELS)


if __name__ == "__main__":
    unittest.main()
