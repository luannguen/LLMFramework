# 06 — Safety, authority and non-goals

## Authority split

Model may recommend: queue priority within the eligible candidate set.

Deterministic application code must own: authentication, authorization, tenant/shop scope, payment, pricing, discounts, taxes, refunds, inventory reservations and deductions, order state transitions, idempotency, audit records, privacy controls and staff overrides.

## Non-goals for the first experiment

- Replacing the POS, payment provider, accounting or inventory ledger.
- Letting a model invent menu ingredients, allergens, recipes, prices or stock.
- Letting a model create, cancel, pay, refund or close orders.
- Connecting to VENA CAFE production databases or credentials.
- Using personal customer data.
- Claiming real-world savings from synthetic benchmarks.

## Threat and failure cases

Test prompt/data injection through free text (free text is excluded from the first feature schema), malformed features, stale station loads, missing stock data, model artefact tampering, model version mismatch, replay, concurrency and distribution shift.

The initial runtime is read-only and local. If a later experiment requires real data, establish purpose, consent/authority, minimization, retention and access controls first.
