# 04 — Training specification

## Learning target

Predict a bounded dispatch recommendation from a validated feature vector. The label is a decision target, not an order state transition.

## Data record

Each example contains:
- stable synthetic example ID;
- scenario family and split assignment;
- input feature snapshot;
- target label;
- label provenance (synthetic teacher policy / human adjudication / historical source);
- generator and policy version;
- exclusion or review reason, where applicable.

## Leakage controls

- Never include post-decision outcomes (actual completion time, later staff override, final customer rating) as input features for a decision made before preparation.
- Do not split near-identical generated examples across train and test.
- Do not tune against frozen test labels.
- Keep identifiers and timestamps only when they are legitimate decision-time inputs.

## Candidate model families

Start with a shallow DecisionTreeClassifier as the inspectable tiny-model baseline. Compare a compact linear classifier only if the task and metrics justify it. Do not assume a neural network or language model is needed.

Model selection must include:
- performance by class and scenario family;
- depth / leaf count / serialized size;
- inference latency;
- calibration if confidence is exposed;
- stability under small feature perturbations;
- failure analysis.

## Artefact contract

A model release must include:
- model file and SHA-256;
- feature schema version;
- label taxonomy version;
- training code revision;
- dataset manifest and hashes;
- train/validation/test split manifest;
- metrics and confusion matrix;
- model card and known limitations;
- runtime compatibility version;
- creation timestamp and approval status.

A model file without this manifest is not a releasable artefact.

## Policy changes

Parameter changes (for example, target wait threshold) may be supplied as versioned runtime configuration if the feature/label semantics remain valid. A change to what counts as a safe or eligible order requires revisiting labels, examples, tests and possibly retraining. Hard guards remain code.
