# S40 — Agent Skill v0.1.0
2026-11-30 | parent 32b7a0cfc488c07c4a6937114499546a62419905 | L01/H12 OPEN

## Task and decision
L01 field guide v0.1 already usable as a prompt, but integrating it into projects requires manual prompt copying. User asked to continue after practical-use pivot; assistant-selected increment is packaging for reuse, not an approved architecture or a new benchmark. Existing open Agent Skills convention fits this limited task. Prefer a single self-contained skill rather than custom agent, installer, API, engine or generated variants. Workspace installation only; no external project mutation. 

## Delivered
`.agents/skills/l01/SKILL.md`: required name/description and version metadata, same S38 prompt verbatim plus short working-draft/scope note. Field guide now points to this single operational instruction source and explains installation/fallback. Canonical problem foundation unchanged; no new operators/metrics/axioms. The previous exact S38 prompt is preserved in Git history and in the skill itself. S12 experimental treatments unchanged.

## Source and acceptance
- https://agentskills.io/specification — accessed 2026-11-30, required frontmatter and parent-folder name; no executable scripts required.
- https://antigravity.google/docs/skills — accessed 2026-11-30, workspace skill path and App/CLI invocation; actual local client/version not verified.
- JS structural checks: name matches folder l01, description nonempty and <=1024 characters (340), original prompt present verbatim in skill and no longer duplicated in field guide, links and checkpoint present. This is a limited format check, not full specification validator or actual client load. No model comparison, paid API or production action.
- Installation instructions: copy just .agents/skills/l01/ to target workspace, invoke /l01 where supported or ask agent to read SKILL.md, fallback plain Markdown. No user action required now; do not force a manual trial.
- Next use on a concrete software task when available; record outcome/failure as appropriate, not additional repetitive pilot or packaging. User has not approved formal L01 freeze; H12 remains open, E-B paused, no runtime/stack decision.
