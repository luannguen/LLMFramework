# S54 — A3: Change Propagation
2026-11-30 | parent a8b989c4e196d06cc4634ad7ba5dc6c97d40252e | R00/L01/H12 OPEN

[PROPOSAL] Assistant-selected synthetic policy change: lower maximum page size 100 → 50 for all three list functions. Default 20, minimum 1, scope, projection, order, predicate, binding and existing error type remain. This deliberately changes compatibility for limit 51–100; not a performance-derived threshold, owner business requirement or production recommendation. No other repo/stack changes.

[OBS] All three wrappers call _list_scoped, which contains one shared range check. Only that implementation site needs modification for the chosen policy. Existing tests reject 101 but do not detect acceptance of 51. Add one test method, checking all wrappers with limit 50 accepted on existing small fixtures and 51/100 rejected. The small fixtures check acceptance of boundary, not that 50 rows can be returned. No new config engine or duplication. Before/after code differs by one numeric literal in shared guard. Three call sites unchanged; ten old test methods unchanged. This is a structural change count, not a measured comparison with independent implementations, token savings or economic benefit.

[RESULT] Actual local isolated Python 3.13.5 / SQLite 3.46.1 execution. Reconstructed parent source/test matched Git blobs e87d8c5ae7dad3ccc2bd5b396455886e31565335 / c2b2a0dd94553e2a0ad785573cb64826a4e819c2.
- Baseline: 10 methods, OK, 0.006s.
- New test with old implementation: 11 methods, exit 1, three failing subtests (one per wrapper at first rejected-boundary check 51), 0.004s. Ten original methods passed. Do not count subtests as methods; 100 checks not reached in failing subtests.
- Shared guard changed to 50: 11 methods, OK, 0.006s, including all six rejection checks for 51/100 and three acceptance checks at 50. All old tests pass.
Final tested blobs scoped_list.py 666526d26c9aea35d51cabfa71ad42fdc3cbb0ef; test_scoped_list.py 0dcd3d1ba5cacceeaf97fc5cbd155394bc1e4855. Run python -m unittest -v in research/l01/s52. Timings are runner output not performance benchmark. Same-author synthetic tests; trusted tenant scope and static fixture only, not authorization/RLS/concurrency proof.

[INFERENCE] Shared implementation centralizes shared policy but increases blast radius if a change is wrong or only intended for one consumer. Dependency recognition and revalidation remain necessary. A3 has one modification site for three affected public functions; no comparative evidence that L01 outperforms ordinary coding agents.

[PROPOSAL] Close this small A1–A3 sandbox sequence as exploratory evidence. Next investigate a contrasting task A4 (diagnose regression/unknown root cause) or review actual gap relevant to L01, rather than extending CRUD indefinitely. No new skill, engine, generator, or manual Gemini. Formal L01/H12/P0–P4 OPEN, E-B paused, L02 not approved. D01–D13 unchanged.
