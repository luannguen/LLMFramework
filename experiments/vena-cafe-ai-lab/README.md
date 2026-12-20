# VENA CAFE AI LAB

**Work ID:** FMF-VCAFE-01  
**Status:** Experiment scaffold / synthetic-data demo planned  
**Branch:** experiment/vena-cafe-mini-model

A standalone research project inside LLMFramework. It uses a simulated VENA CAFE business to test whether bounded operational decisions can be learned by a compact model and run in place of selected handwritten decision logic.

## Research question

Can a compact, versioned model learn a clearly bounded cafe-operational decision from business requirements and labelled examples, then match or improve on a traditional implementation under a frozen, independent evaluation set—while deterministic code retains authority over money, permissions, inventory mutation, idempotency and audit?

## First bounded capability

**Order dispatch priority** for a cafe order queue: recommend PREPARE_NOW, KEEP_QUEUED, or NEEDS_REVIEW from operational context (order age, promised time, item mix, station backlog, channel and stock-readiness signal).

The model may recommend a priority. Deterministic guards must block dispatch when required stock is unavailable, order data is invalid, payment/order state is ineligible, or policy requires human review. The model never changes order state, charges a customer, deducts stock or grants staff permissions.

## Project map

- [Business model](docs/01-business-model.md)
- [Domain and BA specification](docs/02-domain-and-business-rules.md)
- [Experiment and baseline design](docs/03-experiment-design.md)
- [Training data specification](docs/04-training-specification.md)
- [Model lifecycle and runtime](docs/05-model-lifecycle-and-runtime.md)
- [Safety, authority and non-goals](docs/06-safety-and-boundaries.md)
- [Evidence protocol](evidence/README.md)
- [Demo](demo/README.md)

## Evidence status

No model accuracy, speed, cost saving, production readiness or real-world improvement is claimed until the runnable demo, tests and frozen evaluation report exist. Every report must identify data provenance, dataset hashes, code revision, model version, metrics, failure cases and limitations.
