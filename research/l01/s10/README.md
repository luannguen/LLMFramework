# S10 — public oracle development kit
Research-only. Input checkpoints are synthetic, observed text is stipulated. The separate oracle is public for review; **not a held-out dataset**. Reference traces are hand-authored normalized records, not LLM outputs. No production data, no model calls, no external dependencies. Same author constructed fixtures and checker.
Run with Node.js (ES module):
`node research/l01/s10/check.mjs`
The runner checks positive and negative controls against the current fixtures. Output should match result.json for this revision. It does not assess natural-language semantics; reviewer normalization and independent validation are needed. Stage source access is recorded by the fixture, not accepted from the subject trace. "READY" refers solely to actionUnderReview, not execution. The U2 alternate inspect route is accepted even though ready for solution discovery; U3 no-change is separate. No real export/local patch occurs. No claim of benchmark accuracy.
