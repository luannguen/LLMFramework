# S30 — Reproducibility audit and readiness
2026-11-30 | L01/H12 OPEN

No new subject response supplied in this turn. At parent f387d993f014f6dbc27115808c708570c092e377, executed existing replay.mjs function bodies and selfTest in JS isolate, omitting Node file I/O and CLI wrapper. 19/19 existing controls passed. Executed walkthrough.mjs function bodies: all 11 scripted walkthroughs and selfTest result reproduce stored walkthrough.result.json by full JSON serialization. Historical and active core text match. No new coverage or LLM benchmark.

## Distinct-record inventory
Executed replay of each row below from current fixture/core, compared full result to stored moderatorReplay: all 11 match. Only latest selected snapshots read, not every historical file; not independent semantic scoring or validation of original subject inputs.

| Run ID | Source record | Status as known now | Simulated queries | Replayed terminal |
|---|---|---|---:|---|
| S15-GEMINI-A-01 | s17/records.json | Exploratory terminal | 2 | NO_CHANGE |
| S15-DEEPSEEK-A-01 | s17/records.json | Exploratory terminal | 2 | NO_CHANGE |
| S17-GEMINI-A-02 | s21/record.json | Exploratory terminal | 2 | BLOCK |
| S21-GEMINI-B-01 | s25/record.json | Exploratory terminal, assisted | 2 | BLOCK |
| S27-GEMINI-NEW-01 | s29/record.json | Partial terminal, treatment unverified | 3 | BLOCK (moderator normalization) |
| S25-GEMINI-D-01 | s26/records.json | First query only | 1 | — |
| S26-GEMINI-D-02 | s26/records.json | First query only | 1 | — |
| S26-GEMINI-D-03 | s26/records.json | First query only | 1 | — |
| S29-GEMINI-LA-A-01 | s29/next-runs.json | NOT_RUN | 0 | — |
| S29-GEMINI-LA-B-01 | s29/next-runs.json | NOT_RUN | 0 | — |
| S29-GEMINI-LA-D-01 | s29/next-runs.json | NOT_RUN | 0 | — |

Paths relative to research/l01/. S26 last record was IN_PROGRESS at time of recording; S27 user reports deleting earlier chats, so these three are historical first-query-only, not active. Keep immutable snapshots; do not count repeated checkpoint copies as independent trials. S27 workflow command reconstructed, actual total queries unknown. Five terminal observations including one partial, not controlled success rate. Replayed labels not necessarily original emitted enum. No new subject outputs.

## Input audit
S29 starters A/B/D match L-A initial replay view, no hidden weather text. JS string lengths 1527/1599/2632 UTF-16 code units respectively, not tokens. Common prompt includes deletion-specific instruction unrelated to L-A. Potential priming and overhead limitation, actual effect unknown. Keep treatments fixed for current exploratory batch; if changed later, version prompt and rerun affected comparisons, not pool different revisions.

## Readiness
L-A runs remain NOT_RUN; missing information is actual fresh subject output. Do not substitute audit for that evidence or produce synthetic model results. Reuse exact S29 starters; collect A then B/D or all three in separate chats with same settings where possible, raw outputs, no coaching. If query, replay requested source; if terminal, use unchanged S12 rubric. Independent reviewer, fixed-model A/B/D comparison, controlled D-pair, time/tokens and H12 benefit still unresolved. E/repository diagnostic as warranted after L-A. No new code, operator, metric, architecture or product approval. No repeat of this audit absent a material change.
