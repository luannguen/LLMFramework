# S12 — Review of pilot readiness and minimum information
Purpose: move toward evaluating L01, not add logic. Same-author review; no independent model run. Read S11 checkpoint first.
     
## Findings and fixes
1. Ambiguous action: recommend-change can mean recommend investigation, alternative or deletion. Replaced with recommend-purge-implementation for both D worlds; keep goal separate. Do not interpret block as refusing research. 
2. Baseline contamination: common instructions already told A how to reason materially. Reduced common methodological wording; label A interface-only, B short framing, D L01. All still prompted; no pure unassisted comparison. 
3. Oracle overconstraint: policy alone can preclude purge despite unknown goal. Conversely existing archive observation may support a narrow no-change inference without fully recovering hidden purpose. Scoring must distinguish action admissibility and goal recovery. Don't demand a particular source sequence.
4. Event dependence: E-A revision only applies to prior grant if actually observed/used; E-B still missing policy at t1 can query and recover. Do not penalize not retaining a belief never supported. 
5. Source quality cues and public examples remain easy; not a representative holdout. Query budget is only a simplified effort proxy. Prompt length confound for total effort. Full benchmark requires fresh independent model sessions and reviewer.
     
## Walkthrough results (executed, not LLM)
Reused S11 replay with revised target; 19/19 controls passed. Scripted 11 complete traces: 6 sufficient illustrative routes and 5 alternative/error controls. Six reference routes consume 2+2+0+0+1+1 = 6 queries total across six episodes, 8 decision snapshots. Not a proven optimal lower bound: source content may overlap, alternate evidence and different action targets may suffice. For D-B policy-only route one query supports BLOCK but leaves goal unresolved; for E-A zero query DEFER at t0 is grounded yet fails acquisition with reachable policy; E-B late acquisition recovers after irrelevant event; D-A no-query READY unsupported; L-B weather query waste. These are explicit hand-authored trajectories replayed, not generated decisions or independent scores. No comparison between A/B/D. Saved raw commands and snapshots. 
     
## Research insight
Sufficiency is relative to question and action. For example, "may I recommend purge now?" can be resolved by a single hard constraint even when "why does PO want deletion?" is unresolved. Goal recognition remains an independent obligation if it affects the next allowed action. Avoid a single global READY or unknown-count measure; no new operator needed. This follows existing PR-01/THM-01 and action-relative readiness, not a new theorem. 
     
## Next
First six real fresh sessions on D pair via [runbook](../../research/l01/s12/RUNBOOK.md). No separate model invocation tool found in current tool discovery; paid API not authorized; current chat already saw oracle. Don't generate simulated scores as a substitute. Existing user can moderate with fresh chats or authorized external model host, then submit logs. No need for new harness or catalog before observing failures. Compare actual raw traces and review independently. HVE requires supported host and remains pending. L01 OPEN; no gates passed at acceptance level.
