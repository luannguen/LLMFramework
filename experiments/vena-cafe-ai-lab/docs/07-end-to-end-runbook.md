# 07 — End-to-end experiment runbook

## Prerequisites

- Python 3.10+ (CI currently targets Python 3.12).
- No third-party package is required for the first stdlib-only experiment.
- Clone the repository and check out experiment/vena-cafe-mini-model.

## Run locally

From experiments/vena-cafe-ai-lab/demo:

1. Run unit tests: python -m unittest -v test_lab.py
2. Run CLI experiment: python lab.py
3. Start browser demo: python web_demo.py
4. Open http://127.0.0.1:8765.

The first run creates artifacts/train.csv, artifacts/test.csv, artifacts/model-v1.json and artifacts/evaluation-v1.json. These generated files are local outputs; commit only after review and only when a pinned evidence snapshot is required.

## Expected outputs

- Same input snapshot is sent to traditional baseline and mini-model runtime.
- Guard outcomes override both decision paths.
- The model returns a recommendation, not a state mutation.
- Evaluation report identifies the evidence as SYNTHETIC and includes dataset counts, model configuration, baseline/model metrics and limitations.

## Review checklist before accepting a run

- [ ] Clean-checkout tests pass.
- [ ] CLI demo completes.
- [ ] Browser demo responds on localhost.
- [ ] Train/test seed ranges do not overlap.
- [ ] Test split is not used for training or tuning.
- [ ] Hard-guard tests pass.
- [ ] Model artefact and evaluation report are generated.
- [ ] Dataset/model hashes are captured.
- [ ] Failure cases and per-class metrics are reviewed.
- [ ] Claims remain limited to synthetic evidence.

## Deployment boundary

This runbook deploys only a local read-only demonstration. It does not connect to vena.asia, VENA CAFE production, payment, stock or customer systems. A later shadow deployment requires a separate design, access approval, data policy and rollback plan.
