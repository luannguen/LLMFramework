# Current status — FMF-VCAFE-01

Updated: 2026-12-20  
Branch: experiment/vena-cafe-mini-model  
Evidence maturity: DESIGNED / implementation authored; execution not yet verified.

## Present in repository

- VENA CAFE business reference and venue provenance profile.
- Bounded BA decision contract and deterministic authority boundaries.
- Experiment design comparing a legacy IF/ELSE baseline with a compact learned decision tree.
- Training-data and model-lifecycle specifications.
- Python standard-library synthetic dataset generator, decision-tree trainer, baseline, runtime adapter and evaluation report generator.
- Unit tests covering hard guards, malformed features, holdout learning and comparison with the legacy rule.
- Local browser demo and CLI demo.
- GitHub Actions workflow definition intended to run tests and produce synthetic evidence artefacts.

## Not yet evidenced

- No verified clean-checkout execution of the committed code.
- No observed GitHub Actions run or CI job logs.
- No committed model artefact or generated evaluation report.
- No independently adjudicated human labels.
- No real VENA CAFE operational data, shadow run or production integration.
- No measured development-cost or operational-cost reduction.

## Next gate

Run the documented test and demo commands from a clean checkout. Fix all failures, save the exact command output and commit SHA, then promote the evidence maturity to RUNNABLE. Do not publish synthetic metrics as production results.
