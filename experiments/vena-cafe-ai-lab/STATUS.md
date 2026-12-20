# Current status — FMF-VCAFE-01

Updated: 2026-12-20  
Branch: experiment/vena-cafe-mini-model  
Evidence maturity: SYNTHETIC / first clean-checkout CI run verified; post-run benchmark-parity correction pending CI rerun.

## Present in repository

- VENA CAFE business reference and venue provenance profile.
- Bounded BA decision contract and deterministic authority boundaries.
- Experiment design comparing a legacy IF/ELSE baseline with a compact learned decision tree.
- Training-data and model-lifecycle specifications.
- Python standard-library synthetic dataset generator, decision-tree trainer, baseline, runtime adapter and evaluation report generator.
- Unit tests covering hard guards, malformed features, holdout learning and comparison with the legacy rule.
- Local browser demo and CLI demo.
- GitHub Actions workflow definition intended to run tests and produce synthetic evidence artefacts.
- First clean-checkout CI execution verified at revision `e9312571aff0e670bbcb8a246899ee31bb4a7a1e`: 7 tests passed, CLI training/evaluation completed, and 5 artefacts uploaded. See [CI evidence](evidence/ci-run-2026-12-20.md).

## First synthetic result

On the frozen 1,500-row synthetic holdout, the mini decision tree achieved 92.93% accuracy / 92.64% macro-F1, compared with 84.00% / 82.31% for the simple IF/ELSE baseline. This only measures agreement with the synthetic operations oracle. It is not a result from real VENA CAFE operations.

## Open verification

- The first run's latency comparison is invalid because the two timed paths did not use the same guarded runtime.
- The benchmark parity correction and an added guard-parity test are committed after the verified revision; no CI run for that newer revision has been observed yet.
- No human-adjudicated labels, real VENA CAFE operational data, shadow run or production integration.
- No measured development-cost or operational-cost reduction.
- The model card is a template; no independent human review has approved a model release.

## Next gate

Obtain a successful clean-checkout CI run on the latest branch head. Verify test logs, report source revision, dataset/model hashes, and that both latency arms pass through the same guarded `recommend()` contract. Keep latency explicitly environment-specific. Then review failure cases and decide whether to move to human-labelled or consented historical examples. Do not promote synthetic metrics to production claims.
