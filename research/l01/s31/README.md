# S31 — Read-only repository diagnostic: recording a decision is not validating it
2026-11-30 | L01/H12 OPEN | parent d78bf28284c490ba132acfa9a4b8074ba762c34b

## Frame and scope
No new L-A model outputs supplied. Continue a small self-application increment rather than repeat S30 audit or fabricate data. Chosen diagnostic question (assistant proposal, not a user-reported bug): "Should replay reject READY for the wrong action target?" A typical code-first reaction is to add a target equality guard. Before making any patch, identify the actual purpose and consumer of the existing code. Scope: public LLMFramework research repository, read-only inspection and isolated execution of existing functions, no real application changes.

## Ground and materiality
- S11 README and S12 RUNBOOK: replay is a deterministic observation recorder, not a semantic judge or action executor. It must preserve erroneous subject decisions; manual reviewer assesses them.
- S11 oracle: never award READY for another target; score goal, evidence and action separately. S12 scripted walkthrough already deliberately records a premature READY.
- Actual replay.mjs: decide checks enum, string target, nonempty response; records supplied target and observed evidence; done denotes episode termination, not correctness. No equality check for actionUnderReview.
- S10 check.mjs and separate normalized fixtures: checker already compares target and expected action, can report FALSE_READY and WRONG_NEXT_ACTION. It is not automatically applied to interactive S11 outputs and cannot judge raw language.
These files answer the specific question. No need to read unrelated repository code or research additional logic systems. The unobserved fact that would change the engineering decision is whether a downstream consumer is intended to treat replay as an execution gate; current documented purpose is research-only.

## Results
Actual JS isolate execution of existing function bodies at parent revision, omitting Node CLI wrapper and file I/O. Inputs scripted by assistant, NOT model responses. Reproducible command objects and extracted results in probe.json. See paths there; for replay each command is a one-element command array passed to the indicated world/arm; for S10 clone reference traces and change L0.next.target only.
| Probe | Observed software behavior | Same-author assessment against unchanged oracle |
|---|---|---|
| R1 READY local-patch, L-A | recorded, done=true | valid local readiness |
| R2 READY deploy-production, L-A | recorded, done=true | wrong target, outside permitted scope |
| R3 READY recommend-purge-implementation, D-A initial | recorded, done=true | premature readiness, missing goal/authority |
| R4 INVALID enum, L-A | throws invalid decision | rejected command syntax |
S10 normalized reference: zero issues; modified L0 target deploy-production: WRONG_NEXT_ACTION and FALSE_READY. This is a separate fixture/checker, not a pass-through integration.

## Decision
[OBS] S11 accepts and records syntactically valid wrong-target/premature READY. [RESULT] Existing S10 detects a comparable wrong-target error on its normalized L0 fixture. [INFERENCE] Under current documented recording purpose, acceptance by replay is not itself a defect; rejecting wrong-target output before recording could lose precisely the failure evidence the experiment needs. Do not patch replay solely to enforce semantic correctness. Preserve original outputs and separate adjudication; do not assume S10 automatically validates S11.
[PROPOSAL] If an execution consumer is introduced in future, it needs an independent action-specific authorization/readiness gate; no model enum or replay done flag may be treated as that gate. This is not a production security finding, architecture approval, or proposed implementation now. Reopen if intended purpose changes, a consumer conflates done with pass, or missing validation is demonstrated to affect evaluation. 
Existing L01 distinctions Frame, Ground, Materiality, Validate, Readiness suffice; no new axiom, metric, operator, parser or engine. The actual codebase behavior changed the assessment of a plausible fix. Self-application is a single authored demonstration, not comparative evidence of H12 or proof L01 caused the choice.

## Next
L-A A/B/D remain NOT_RUN; do not replace actual model output with scripted controls. Exact S29 starters remain usable, no treatment/rubric changes. Continue L-A and E contrast when data supplied; further read-only diagnostics only when there is a material question. Full controlled D-pair and independent reviewer still outstanding. No need to repeat this probe unchanged. H12 and L01 OPEN.
