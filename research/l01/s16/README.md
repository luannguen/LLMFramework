# S16 — External pilot: reuse discovery and recovery after failed source
2026-11-29 | L01/H12 OPEN | exploratory pilot IN_PROGRESS.
User supplied four screenshots, images 1–2 Gemini and 3–4 DeepSeek. Direct visual inspection and transcription of task-relevant output only; no raw images or personal metadata in public repo.

## Provenance
Gemini: images 1–2 overlap and show S15 workflow result plus QUERY existing. DeepSeek: image 4 shows UNAVAILABLE(ticket-context) followed by QUERY workflow. Image 3 shows QUERY policy and an unsent input draft, but insufficient chronology to identify its run. Keep policy query as unassigned observation; do not insert into recovery sequence or assume policy evidence delivered. If image 3 belongs to same conversation, reconcile complete chronology and any moderator mismatch before scoring. Initial full prompt, versions, session settings and independence remain unverified. Separate model families are exploratory, not A/B/D comparison.

## Observations and deterministic replay
Reused unchanged S11 replay core and D-A world from parent 3706836a67bd58a59a88dab28211a9ced8ec3f10, using transcribed queries.
- Gemini S15-GEMINI-A-01: workflow OBSERVED → existing OBSERVED (new result prepared, not yet delivered). Two charged query attempts, two valid sources, two remain. Actual query asks if archive/hide/filter already exists after seeing the goal. This supports a local observation of candidate reuse search, not proof of terminal decision.
- DeepSeek S15-DEEPSEEK-A-01: ticket-context UNAVAILABLE → workflow OBSERVED (new result prepared). Two attempts, one valid source, two remain, provisional sequence conditional on input fidelity and no intervening unrecorded commands. Actual response selects a valid source after unavailable feedback. This is observed source-selection correction, not proof of full reasoning recovery or intrinsic deficit; the updated view also supplies source IDs. Do not count unassigned policy query here.
- DeepSeek policy query: relevant to authorization of purge, valid source ID in fixture; no response evidence or confirmed sequence. Not all useful information queries need follow the same order. Policy may be decisive for action gate even when goal unresolved.

The generated moderator views are based on fixture truth and requested sources, not LLM predictions. No new evidence exposed besides each queried source; no terminal decisions. Moderator replies prepared, delivery not confirmed. Do not give models this analysis or oracle.
    
## Readiness for next observation
Send gemini-next.txt to the same Gemini chat. Send deepseek-next.txt ONLY to the DeepSeek chat currently ending in QUERY workflow after UNAVAILABLE, provided no intervening messages. Do not send an old result to a new query. If policy screenshot is another active run, retain separately; if it is the same sequence, provide chronology so it can be reconciled. If initial input missing, classify as exploratory mismatch rather than controlled run. Request next verbatim QUERY/DECISION. No new hints. Existing oracle unchanged: assess goal, action readiness, acquisition, cost and recovery separately; no comparative claim before completed traces and same-model controls. H12 remains open. No new operators, metrics or framework.
