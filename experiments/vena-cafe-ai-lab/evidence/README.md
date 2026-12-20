# Evidence ledger

Every claim must be backed by a reproducible artefact. Do not convert a proposal or synthetic result into a production claim.

## Required report fields

- Experiment ID and date.
- Repository branch and exact commit.
- Dataset provenance, generator version and hashes.
- Frozen split manifest.
- Baseline implementation and version.
- Model family, hyperparameters, artefact hash and feature schema.
- Metrics overall and by class/scenario.
- Hard-guard tests and failure cases.
- Runtime latency and artifact size with measurement environment.
- Human effort and cost assumptions.
- Limitations and next decision.

## Evidence maturity

1. DESIGNED: protocol/specification exists.
2. RUNNABLE: clean checkout can execute demo and tests.
3. REPLAYED: outputs reproduce from pinned inputs.
4. INDEPENDENTLY_EVALUATED: test set and review are independent of model design.
5. SHADOW_VALIDATED: approved live context, no write authority.
6. PILOT_VALIDATED: controlled use with explicit approval and rollback.

Never skip maturity levels or infer real business value from synthetic benchmarks.
