# 05 — Model lifecycle and runtime

## Lifecycle

Business requirement → BA decision contract → feature/label schema → data generation or approved collection → frozen split → baseline → train → evaluate → model card → registry manifest → runtime adapter → shadow demo → controlled pilot review.

No automatic promotion from training to deployment.

## Runtime contract

The runtime adapter must:
1. Validate schema and feature types.
2. Verify model artefact and manifest identity.
3. Execute deterministic hard guards.
4. Invoke the model only for eligible cases.
5. Validate the predicted class and any score.
6. Apply post-inference guards.
7. Return recommendation + reason codes + version.
8. Log a privacy-minimized decision record.
9. Never mutate order, stock, payment, staff role or ledger state.

## Failure behaviour

- Missing model: baseline/manual queue.
- Schema mismatch: reject model inference and raise diagnostic.
- Unknown output: safe fallback.
- Timeout: safe fallback.
- Hard guard conflict: guard wins.
- Staff override: accepted only through existing authorized workflow and recorded separately.

## Versioning and rollback

Use immutable model versions. Pin the model version in each decision record. Keep the previous approved model and the baseline available. Roll back by changing a deployment pointer/configuration, not by rewriting historical decisions.

## Demo deployment

Initial delivery is a local reproducible demo. Any hosted demo must use synthetic data, no production credentials and no public mutation endpoint.
