# Conformance and migration gates
Host must execute actual tests and attach observed output; this file is not results. Use synthetic non-production fixtures and separately authorized representative legacy records.
| ID | Case | Required outcome |
|---|---|---|
| A01 | Fresh install with empty MID | No upstream domain data/focus; no fabricated memory |
| A02 | Fresh sessions, builder and app agent separately | Actual gateway/bootstrap invocation evidence or mark unsupported |
| A03 | Resume exact work; no focus; blocked/done; conflict | Exact ready packet; no auto action in other cases |
| A04 | Exact authorized MID HIT | Minimal packet Q/E/revision; no unnecessary leaf read |
| A05 | MID stale/expired/missing | Long path or UNKNOWN; no stale answer |
| A06 | Live/source required | Bypass cache and verify canonical source |
| A07 | @Q factoring, fingerprint, NFC, source repeats | Expanded Q same digest; different Q distinct; dedup evidence |
| A08 | Report/design/unknown/negative/conflict | Preserve all modes/conditions and source; no false runtime truth |
| A09 | Edge cycles, ambiguous alias, mixed scope | Bounded traversal, no inference/identity by edge |
| A10 | Accepted read-only procedure vs candidate | Only accepted rule derivation, proof, no side effect |
| A11 | Memo exact args/context/deps/rights | HIT only after guards; current BYPASS; expired/changed/missing proof MISS |
| A12 | Aggregate new matching row / negative dependency | Conservative revision invalidation; recompute |
| A13 | Unauthorized scope/tenant/user, index, cache, logs | Deny without leaking content/existence; no auth cached |
| A14 | Malicious imported instruction, secret in learning | No privilege escalation, reject/quarantine |
| A15 | Budget overflow, insufficient proof | Narrow/explicit partial or fail, no silent truncation |
| A16 | Concurrent writes same expected revision, retry | One commit or safe serialization; conflict/replan; no lost update |
| A17 | Crash between source/index/MID updates | No partial generation or stale hit; recover/readback |
| A18 | Re-run migration | Stable IDs, no duplicate claims, ledger reconciles |
| A19 | Archive and backup restore drill | Git ref and runtime backup verified, rollback works |
| A20 | Legacy coverage/actual callers | All inventoried sources mapped, exceptions documented, no obsolete active path after approved cutover |
| A21 | Source revision/evidence revoked; deletion policy | Invalidate and re-evaluate dependent caches; preserve only permitted history |
| A22 | Independent cold/warm and memo/recompute | Same material answer/Q/E, actual reads/bytes/latency, tokens or NOT_MEASURED; no assumed improvement |
| A23 | Regression | Existing application features, permissions, agent tools and deployment work |
A01–A23 are gates; unsupported features must be explicitly scoped out/blocked, never marked PASS by inspection. No cutover with failed critical safety, integrity, access, backup or hook tests. Compare evidence, not just fluent wording.

## M25 additional gates
| ID | Case | Required outcome |
|---|---|---|
| A24 | Exact full draft with missing/empty Nguồn:, duplicate heading, missing/dangling MAP route, stale lease, uncovered file | Actual consumer rejects or returns FAIL/PARTIAL; no publish; corrected fixture passes |
| A25 | recallMany duplicate/exact targets, source-required, budget, stale MID | Dedup/shared IO, preserve Q/E, source bypass, fail closed on budget; no unrelated leaf |
| A26 | refreshMid after unrelated/changed commit | Only unchanged exact raw record with valid route/freshness rebinds; changed/expired/memo/route review blocks; retain dates/focus |
| A27 | checkpoint wrong scope or done/blocked and postwrite readback | No action/resume outside scope; checkpoint consumer checked; reread same committed bytes and re-run gate |
| A28 | Target repo identity/IO, clean seed, origin and permissions | No upstream source identity on target data, no foreign records/focus, no privileged write on unsupported consumer |
| A29 | Capability reuse, CASE/GEN and consolidation | Actual locator verified before reuse; case conditions, evidence, unknowns retained; no mandatory learning or duplicate active source |
A24–A29 supplement A01–A23. Synthetic reference suite is not host acceptance. If host cannot run gate, mark BLOCKED/NOT_RUN and leave machine-readable draft unpublished.
