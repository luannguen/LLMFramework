# S58 — Memory: hiệu lực tri thức theo revision
2026-11-30 | parent 5c3260478114c97c603dd4e4822cbc0eb5e120b6 | R00/L01/H12 OPEN

[OBS] Đọc trực tiếp cùng path research/l01/s52/scoped_list.py ở 5 commit, không chỉ dựa report:
| Revision | Commit | Max limit | Cursor upper guard | Default | Paid wrapper |
|---|---|---:|---|---:|---|
| S52 | 9472426725395c9b0a384fabf5ac5e05f2b93022 | 100 | none | 20 | absent |
| S53 | a8b989c4e196d06cc4634ad7ba5dc6c97d40252e | 100 | none | 20 | present |
| S54 | 817c0e9e36e5e4ae3ffe3bb397d8c94490c616a1 | 50 | none | 20 | present |
| S55 | e554beaeda651a917bfac2d17c19266ced961129 | 50 | 2**63-1 | 20 | present |
| S57 | 5c3260478114c97c603dd4e4822cbc0eb5e120b6 | 50 | 2**63-1 | 20 | present |

S55 and S57 source blobs identical bcb2c634604f8182165ee2e25ed4675eafa00df5. Tenant predicate remains present throughout. These are source observations, not fresh runtime verification. No upper guard does not mean backend accepts unbounded integers.

## Knowledge selection
[INFERENCE] Claim max limit=100 is supported as historical implementation S52/S53, superseded for current implementation by S54; not a contradiction across snapshots. Claim default=20 remains supported in all five inspected revisions. Upper cursor guard change at S55 does not change page-size rule. S54 policy change and S55 implementation correction differ. Claim current valid limit=75 is contradicted by current guard; at S53 it passed the limit guard, not proof that any call succeeded. A recommendation to request limit=75 based on S53 must reopen for S57; a recommendation to omit limit need not reopen on account of these two changes alone. These are conditional source-based inferences, not actual agent decisions or permission grants.

A knowledge unit must distinguish proposition/referent, effective scope, observation/record revision and support. Source current head is an observation of implementation, not proof of owner policy or deployed state. Newer is not inherently truer; query must specify target revision. Different claims in same file can have different invalidation scope. Do not invalidate all knowledge just because commit changed. Do not copy every unchanged claim into every checkpoint. Historical source remains canonical for historical queries.

## Working memory interface
[PROPOSAL] For a task, retrieve target scope/revision plus relevant claims and source locators; if conflict, distinguish same-snapshot contradiction from supersession. Return unknown when target cannot be grounded. Retain current view and historical provenance separately; update dependent decisions only when changed premise matters. This is a concrete application of Semantics §1/4 and OP12–14, not new operator, schema or mandatory storage engine. Git supports exact historical lookup; LLM interpreted scope manually in this session. No automatic retrieval or invalidation was demonstrated. No independent-support experiment; S09 prior fixture remains relevant but not rerun.

## Next
[PROPOSAL] Focus next on retrieval by purpose when locator is unknown, not merely historical lookup. Assess whether existing README/search/tree/source paths suffice for a genuinely material question; use prior S49 evidence before adding search mechanism. Keep current source, skill and canonical foundation unchanged. No new Python/model run, no benchmark, no claim of autonomous memory. Codegen remains deferred; D01–D13 unchanged; H12/P0–P4 OPEN, E-B paused, L02 not approved.
