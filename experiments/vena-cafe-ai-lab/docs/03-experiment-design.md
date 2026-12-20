# 03 — Experiment design

## Hypothesis

For the bounded task of recommending order dispatch priority, a compact decision model can approximate a defined operational policy on unseen synthetic cases while remaining small, inspectable and cheap to execute. Whether it improves on a traditional implementation is an open question.

## Arms

A. Traditional baseline: a deliberately simple legacy IF/ELSE priority rule, with all hard guards.  
B. Mini model: compact supervised model trained on labels from a separate synthetic operations oracle, using the training split only and wrapped by the same hard guards.  
C. Human/shift-lead reference: optional adjudication on a blinded sample before any real-data claim.

A and B must receive the same feature snapshot and be evaluated on the same frozen test set.

## Dataset discipline

- Split by generated scenario seed or scenario family, not random rows alone, to reduce near-duplicate leakage.
- Freeze train/validation/test identifiers before model tuning.
- Keep the test labels inaccessible to training and model selection.
- Include distribution shifts: peak vs quiet shift, changed channel mix, queue imbalance, unusual item mix, missing/invalid fields, stock-blocked orders and policy changes.
- Record generator version and all dataset hashes.

## Metrics

- Macro F1 and per-class precision/recall.
- Confusion matrix and abstention/review rate.
- Hard-guard violation count (must be zero).
- On-time proxy and weighted lateness under a queue simulator.
- Starvation/fairness by channel and order age.
- Inference latency p50/p95 and artefact size.
- Training time and total human effort to define, label, review and revise the experiment.
- Change cost for a policy revision, including code/model/data/evaluation updates.

Accuracy alone is insufficient. A model can agree with a flawed synthetic teacher and still have no business value.

## Required comparisons

1. Same test set, same input schema, same guard implementation.
2. Baseline vs mini model vs trivial majority predictor.
3. In-distribution and out-of-distribution results reported separately.
4. Explicit adversarial tests for hard guards and malformed model output.
5. Policy-change experiment: change a policy parameter and identify which cases should change and which must remain invariant.
6. Reproducibility: train from a clean checkout and regenerate identical dataset hashes and equivalent metrics within documented tolerances.

## Stop conditions

Stop or redesign if the model violates a hard guard, cannot beat a trivial predictor on the frozen test set, exhibits unacceptable class-specific failures, depends on leaked features, or costs more to develop and maintain than the baseline without a compensating business benefit.

## Evidence labels

- SYNTHETIC: generated scenarios; validates mechanics only.
- HISTORICAL_CONSENTED: approved, minimized historical operational data.
- SHADOW: model predictions compared with live decisions; no write authority.
- CONTROLLED_PILOT: limited, explicitly approved use with rollback.
- PRODUCTION: separately approved operational deployment; not in this experiment's initial scope.
