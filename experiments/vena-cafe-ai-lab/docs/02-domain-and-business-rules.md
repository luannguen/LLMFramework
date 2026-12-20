# 02 — Domain and BA specification

## Scope: order dispatch priority

### Decision contract

Input: a validated snapshot of an accepted, not-yet-started order and current operational context.

Output:
- recommendation: PREPARE_NOW | KEEP_QUEUED | NEEDS_REVIEW
- reason_codes: stable machine-readable explanation codes
- model_version: exact version or baseline
- confidence: optional calibrated confidence; omit until calibration is validated
- created_at: runtime timestamp

The model is not the source of truth for order state.

### Candidate input features

| Feature | Meaning | Authority |
|---|---|---|
| order_age_minutes | elapsed time since acceptance | event store / clock |
| promised_in_minutes | time remaining to target, negative if overdue | order policy + clock |
| beverage_item_count | beverage line quantity | order lines |
| food_item_count | food line quantity | order lines |
| customisation_count | selected modifiers count | order lines |
| channel | dine-in / takeaway / delivery | order |
| bar_queue_load | current bar workload estimate | station queue |
| kitchen_queue_load | current kitchen workload estimate | station queue |
| stock_ready | all required stock checks passed | inventory service |
| order_data_valid | required fields and transitions validated | domain service |
| needs_human_review | exception flag from deterministic policy | domain service |

Do not include customer names, phone numbers, payment credentials or other unnecessary personal data.

### Deterministic hard guards

1. Invalid or incomplete order → reject inference / NEEDS_REVIEW.
2. Stock not ready → do not dispatch; return NEEDS_REVIEW or a stock-blocked state.
3. Order cancelled, already started, closed or otherwise ineligible → no recommendation for dispatch.
4. Explicit safety, allergen or quality hold → NEEDS_REVIEW.
5. Model timeout, malformed output, unknown class or unavailable artefact → fall back to a documented safe baseline or manual queue policy.
6. Staff override is authoritative and audited.

### Learned decision boundary

Within the eligible set only, the compact model recommends whether to prepare now or retain the order in queue, using operational context. The learned tree initially predicts two eligible queue classes: PREPARE_NOW and KEEP_QUEUED. The runtime can return NEEDS_REVIEW or INELIGIBLE from deterministic guards before model invocation; those outcomes are not learned labels.

### State machine boundary

Order state transitions (accepted → queued → preparing → ready → served/handed-off → closed, plus cancelled/refunded exception paths) remain deterministic, transactional and idempotent. The model cannot write transitions.

### Acceptance examples

- An overdue eligible order with low station backlog should rank ahead of a new order when doing so does not violate service constraints.
- A stock-blocked order must never be dispatched regardless of model output.
- A cancelled order must never re-enter preparation due to a high model score.
- Replaying the same input snapshot must not mutate order state.
- A missing feature must not be silently imputed into an authoritative decision; it must trigger safe fallback or review.

The examples are specification targets, not yet test results.
