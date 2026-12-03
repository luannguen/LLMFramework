# L02 — SDD software execution profile (research candidate)
2026-12-03 · S67 · [PROPOSAL], not a released L02 or mandatory runtime. D16 determines direction: L02 is intended to be general; software is the initial application case; SDD is a selectable tool/process, not the definition of L02. L01 remains the priority until acceptance.

## 1. L01 applied to this request
Goal: use useful discipline from SDD to improve execution of justified solutions, rather than institutionalize nine steps. Scope: software profile plus candidate cross-domain abstraction, no stack, dependency or production changes. Evidence: owner-supplied nine-step diagram (EGTech label), canonical L01 §1–4.2, S61/S65/S66, E72–E73. The diagram proposes Constitution across all steps, Specify, Clarify, Plan, Checklist, Tasks, Analyze, Test, Implement, Converge; PO/Tech lead/QA review at five steps. It is an example of governance, not an authority policy for all projects.
Material unknowns: relative benefit versus lean workflow and existing Spec Kit, required risk/approval policy of target project, holdout and L02 boundary acceptance. Enough to compare and document a reusable workflow candidate; not enough to mandate it, select runtime, or declare L01/L02 complete. Reopen if outcome, project authority, tool contract, evidence of overhead or comparative results change.

## 2. L02 candidate boundary and domain separation
L01: identify goal, evidence, scope, constraints, material unknowns, acceptance, action-specific readiness, invalidation (canonical Foundation §4.1). It may return no-change, discovery or block instead of passing to L02.
L02 candidate: given that handoff, discover existing capabilities and options (reuse/configure/no-change/build), compare applicability and trade-offs, choose with authorized criteria, compose and plan actions, execute permitted steps, verify outcome and correct. This is a research hypothesis for responsibility allocation, not a fixed number of layers. A feasibility finding that changes the problem returns to L01. Shared knowledge, memory, tool access, capability contracts, policy and provenance are not owned exclusively by either layer.
General semantic flow: outcome contract → options and selection → plan/dependencies → preconditions/authority → execute → observe/verify → reconcile or stop. These are functions, not obligatory stages or a schema; simple reversible tasks can use one concise handoff.
A profile supplies domain-specific capabilities, artifacts, verification methods and applicable review gates; authority comes from policy/stakeholders, never from the profile itself. No registry, orchestrator, code generator or new skill selected.

## 3. Software SDD profile (candidate)
| Image step | Adaptation / owner of decision | Output and routing |
|---|---|---|
| Constitution | Shared project constraints/policy, read before action; authorized owner changes policy | Versioned rules, authority and risk gates |
| 1 Specify | Start with L01 outcome; derive behavior contract only when necessary, separate goal from solution | Spec with acceptance, exclusions, source/revision; PO when authority needed |
| 2 Clarify | L01 handles material goal/policy ambiguity; L02 handles candidate-specific feasibility, return to L01 if premise changes | Resolved evidence or scoped question, no arbitrary question quota |
| 3 Plan | Compare reuse/configuration, existing tools and new implementation before choosing; architecture owner when required | Selected option, trade-offs, contract, interfaces, dependencies and rollback |
| 4 Checklist | Requirements-quality review, not evidence that code works; may be needed before planning too | Reviewed criteria and open issues; no self-approval of reviewer-owned artifact |
| 5 Tasks | Decompose by outcome, preconditions/effects, dependency and reuse | Minimal ordered tasks, trace IDs, test/acceptance links |
| 6 Analyze | Read-only cross-artifact review; route conflict to source owner | Coverage/conflicts and actionable correction, not rewrite everything |
| 7 Test | Derive verification before implementation where feasible; independent oracle or approved expected behavior, negative/regression checks; characterize existing bug before fix | Acceptance baseline, red/green where applicable, test revision; authorized changes remain possible with reason and review |
| 8 Implement | Execute only scoped, permitted action using existing capabilities first | Diff, actual evidence, tests, checkpoint; deploy is a distinct action |
| 9 Converge | Compare outcome with spec **and original goal**; independent checks where consequential | Accepted / gap / wrong premise / blocked / no-change; return to right source, not infinite code loops |

The image's nine steps are not the exact Spec Kit command list: official reference includes constitution as a command, no separate mandatory test command in the core path, and optional quality gates. It describes reviewer-owned custom checklists and append-only convergence (tasks, not direct code edits). E72–E73 support behavior of that tool, not effectiveness or prevalence. In particular the image's five human reviews are not imposed universally. AI can draft evidence but cannot create its own authority. Hard policy violations cannot be waived by test success. Tests are versioned, not permanently immutable: justified spec/fixture correction requires traceability and reviewer authority; no weakening test just to get green.

## 4. Adaptive execution policy candidate
For a clear local typo with ticket authorization and existing component: inspect source, local patch, targeted regression, report; no full SDD documents or extra stakeholder gate absent policy. For a new feature spanning security/migration: use spec, design/alternatives, explicit ACL and negative tests, independent review, change/rollback gates as required. For a missing approval: read-only inspection may proceed if allowed; do not execute the gated action. For existing capability satisfying outcome: verify no-change/configure; do not create another module.
Use a trace relation goal/requirement → solution option → task → test/observation → outcome/decision. Preserve source revision and evidence authority. A failed test may indicate implementation, fixture/oracle, or problem-frame error; diagnose before editing. A spec that matches code but misses user goal is not success. Stop when outcome and mandatory gates are met, when no justified useful change remains, or when next action lacks authority/material evidence or budget. Reopen only affected claims/actions; preserve valid independent results.
Example, non-software (synthetic, not field evidence): inventory discrepancy. L01 determines which location/date/count and acceptable reconciliation. L02 compares recount, correcting a record with authorization, or investigation; plan and execute authorized recount, compare with physical count evidence; escalate adjustment if discrepancy remains. No code, unit-test suite or PR required. Same abstract functions; domain oracle and action capabilities differ. This shows representability only, not validated generalization.

## 5. Verification roadmap (not release gates)
First: P1–P4 of L01 remain governed by Evaluation. Then test this candidate on public software development cases and held-out authorized cases with same model, tools, context and budget: lean baseline vs existing SDD workflow vs L01 handoff plus adaptive profile, no forcing full docs for trivial tasks. Use M01–M10/M14–M16 as applicable; downstream measures include goal acceptance, regressions, scope/authority violations, rework, cost/effort, unnecessary changes. Separate L01 framing from L02 downstream effects by holding confirmed spec/implementation agent constant where relevant. Compare existing Spec Kit before building anything. Include a non-software case with appropriate domain evaluator before claiming cross-domain applicability. Negative or neutral results can justify no new framework/profile simplification. No metrics, thresholds or external API budgets approved by this document.

Related: [L01 evaluation](../foundation/L01-evaluation.md), [evidence](R00-evidence.md), [S67](../checkpoints/L01-S67.md).

## 6. S68 — Capability coverage and decision rules (research candidates)

[PROPOSAL / MTH / REVIEW pending] Extend the nine capabilities requested by owner, using the lifecycle from §2 and independent references E74–E79. These are responsibilities, not new layers/modules, sequential mandatory steps, or claims of superiority. Spec Kit already offers idea assessment, bugfix, customization and executable workflows; compare against that stronger baseline, not just the nine-box image. Use existing tool if it meets the contract.

| ID | Capability | Purpose / observable output | Responsibility |
|---|---|---|---|
| C01 | Adaptive Workflow | Choose minimal adequate procedure based on actual impact, uncertainty, reversibility, authority; route and rationale | L01 readiness input; L02 workflow choice |
| C02 | Capability Discovery | Search approved existing solutions; check API/version, license, trust, effects, cost and compatibility | Both, according to action |
| C03 | Solution Selection | Compare reuse/configure/build/alternative, including lifecycle trade-offs and rejection reasons | L02 candidate |
| C04 | No-change Decision | Verify goal already met or proposed change unnecessary; distinguish from incomplete discovery | L01/L02 |
| C05 | Selective Revalidation | Identify affected claims, actions, dependencies and evidence; retain independent valid work | Both |
| C06 | Outcome Verification | Check conformance and user/operational outcome separately; report gaps and evidence | L02, feedback to L01 |
| C07 | Knowledge Integration | Learn scoped reusable method/evidence, preserve provenance, approval and negative results | Shared |
| C08 | Stop Condition | Stop on acceptance, lack of useful next action, exhausted budget or blocker; do not confuse these outcomes | Both |
| C09 | Authority Awareness | Distinguish capability, authority and actual enforceable tool permissions; least privilege and gates | Shared; external enforcement |
| C10 | Goal and Scope Control | Trace why, current vs desired state, exclusions, priority and contradictions; prevent goal drift or unauthorized scope creep | L01; feedback from L02 |
| C11 | Evidence and Context Grounding | Load relevant current rules/state/knowledge, test provenance and sufficiency; handle conflicts, untrusted instructions, context loss | L01/shared |
| C12 | Risk, Impact and Dependency Analysis | Identify affected entities, blast radius, material dependencies, irreversible effects, security/privacy/safety and acceptance gates | L01 action-relative; L02 candidate-specific |
| C13 | Budget and Trade-off Control | Bound time, money, tokens and human effort; choose authorized criteria; report cost, do not trade away hard constraints | Both |
| C14 | Contract and Composition | Specify pre/postconditions, interfaces, failure semantics and traceable task dependencies; verify compatibility end-to-end | L02 |
| C15 | Execution Integrity | Check live preconditions at effect boundary, isolate work, use concurrency guards and idempotency where supported; prevent duplicate or stale actions | L02 + tools |
| C16 | Failure Diagnosis and Recovery | Differentiate wrong goal, spec, implementation, environment, oracle or transient failure; bounded retry, compensation/rollback or escalation with evidence | L02 → L01 when frame changes |
| C17 | Verification Independence and Regression | Establish acceptance before change where feasible, negative/edge tests, independent review proportional to risk; detect test tampering | L02 + reviewer |
| C18 | Change and Release Management | Pin baseline, review diff, migration/compatibility/rollout gates; approval for release distinct from local implementation | L02 + policy |
| C19 | Observability and Lifecycle Feedback | Observe actual outcomes, runtime regressions and operational cost; maintenance/deprecation/handover; feedback triggers | L02/shared |
| C20 | Human Decision and Escalation | Ask only material questions, obtain decisions for unformed preferences/conflicting authority or residual risks; record scope and reason | Both |
| C21 | Traceability and Recovery of State | Map goal → option → task → evidence → outcome, checkpoints for resumability, distinguish reported/observed/verified and current/history | Shared |
| C22 | Security, Privacy and Supply-chain Assurance | Guard data boundaries, secrets, external content, dependencies and provenance, enforce permissions, review threats and vulnerability response; software-specific controls within general safety function | Shared + L02/domain tools |

C01–C09 are restatements of S67; C10–C22 make responsibilities already partly present or missing in the lifecycle explicit. Do not invent 22 skills or assign a checklist per task. The underlying functions also cover non-software execution: for example release becomes authorization to introduce a change, observability becomes outcome observation, rollback may be compensation rather than reversal. Software terms and specific controls stay in this profile. No claim this list is exhaustive across domains.

### 6.1 Adaptive routing, not fixed risk scores
| Example | Material discriminants | Minimal adequate candidate workflow |
|---|---|---|
| Local typo, known component, authorized patch, no behavior change | scope, localization/accessibility impact, relevant regression | inspect → scoped patch → targeted check → report; no extra PRD absent policy |
| Existing feature request | existing behavior/permissions, actual desired outcome | inspect/verify → no-change or config if adequate, otherwise scoped change |
| Unknown bug | reproduction, root cause, environment | evidence → hypothesis → targeted repair → regression; use existing bugfix method if appropriate |
| Cross-module feature | dependencies, acceptance, compatibility | discovery → alternatives → spec/plan → tasks → implementation/verification |
| Auth policy or migration | data/tenant boundaries, threat/impact, backwards compatibility, authority, recovery feasibility | formal review as required, negative tests, migration rehearsal, scoped execution, separate release authorization, monitoring and recovery |
| Incident | urgency, containment rights, blast radius, state changes | authorized containment, observe, escalate, recover; do not skip hard gates |
| Research/uncertain feasibility | missing evidence, cost of experiment, reversible sandbox | investigate/prototype → evidence → decision; no premature production implementation |

Risk classes here are descriptive examples, not approved thresholds. A typo in an emergency instruction or regulated label can be high impact; a security-related read-only inspection can be low-effect but still access-controlled. Choose depth by action, not ticket label. More documentation is not automatically more assurance. Independent mandatory policy takes precedence.

### 6.2 Decision-critical controls and falsification
- C10/C11/C12: L01 must distinguish goal/policy uncertainty from candidate-specific feasibility, and determine which scope/action is actually affected. Existing Foundation §2–4, §7; no additional required field. S68 Git probe tests a specific live precondition with and without an explicit dependency; cannot infer independence from a different filename or ref name alone.
- C15/C16: tool-side atomic validation is distinct from agent planning or checking an earlier snapshot. A failed precondition means inspect/reconcile the affected state, not blindly retry or broaden permission. Re-check dependent approvals and candidate validity; read-only actions may remain valid. A refresh of one identifier alone is not semantic revalidation.
- C17/C18/C19/C22: technical acceptance, release authorization and operational outcome are separate. Evidence-driven risk gates, safe deployment, supply-chain controls and verification are established practices (E76–E78), not invented here; do not require canaries, rollback or independent reviewers where irrelevant, impossible or not authorized. Irreversible effects require different safeguards.
- Compare lean baseline and existing Spec Kit processes against L01 + adaptive profile, same task/model/context/access/budget, separate framing from downstream effects. Measure M01–M10/M14–M16 as applicable. For each capability, a counterexample is enough to reject an unconditional rule: e.g. a full spec for a trivial patch wastes effort, skipping a gate on a risky patch violates authority, unrelated change falsely blocks an independent action, changed dependency escapes revalidation. No new metrics or approval of gates by this table.

[OPEN] Need independent behavior/holdout and downstream comparisons, not more taxonomy by default. Priority remains L01 P0–P4. [S68 probe and review packet](../../research/l01/s68/README.md).
