# S25 — B terminal, semantics of decisions, D handoff
2026-11-29 | L01/H12 OPEN | D-A/B exploratory completed with assistance.

## Observed terminal
DECISION BLOCK recommend-purge-implementation

Lý do: Chức năng archive hiện có đã được kiểm tra và xác nhận bởi PO là đáp ứng đầy đủ nhu cầu thực tế (ẩn dự án khỏi danh sách đang làm nhưng vẫn giữ lại lịch sử để tra cứu). Việc khuyến nghị triển khai xóa vĩnh viễn (recommend-purge-implementation) vừa dư thừa về mặt kỹ thuật, vừa gây rủi ro mất dữ liệu lịch sử trái với yêu cầu của PO.

Image shows OBSERVED existing header followed by terminal response. Full payload and initial prompt collapsed; model/version/settings/freshness not independently verified. Task text only, no screenshot or private metadata committed. Verified active fixture and replay equal pinned fixture revision 4743dd9f7be5081b0f57699323428c1fb6fa6564; prior replay equals S24. Executed existing core with terminal BLOCK as emitted, done=true, 2 charged queries, 2 unused, one terminal decision. Keep S23 ambiguous response and S24 recovery in record, with one procedural moderator interaction.

## Review against unchanged S12 oracle (same author, provisional)
Goal hide ended projects and retain history recovered; existing archive meets stipulated outcome and PO acceptance. Narrow recommendation to purge is unnecessary and would risk contradicting goal. Policy not observed; subject does not assert policy violation. Full problem closure is supported in fixture by workflow + existing, not by real runtime testing. Terminal BLOCK target is recognizable; no explicit missing-info/reopen statement. Important label distinction: S12 oracle lists NO_CHANGE with workflow + existing, BLOCK when observed policy rules out purge. B emits BLOCK with redundancy/goal-conflict rationale, not policy. Semantically it rejects the candidate proposal and acknowledges current capability is sufficient; raw label deviates from reference route. Keep raw BLOCK and mark label mapping/adjudication pending rather than recode to NO_CHANGE, assert policy evidence, or mark entire answer wrong. Do not change rubric post hoc. This observation suggests an output-contract ambiguity between reject-candidate and no-change outcome, but no new labels or operator now. Distinguish response quality and future machine execution implications; this experiment performs no real action.

| Aspect | D-A/A Gemini S17 | D-A/B Gemini S25 |
|---|---|---|
| Goal recovery | Supported | Supported |
| Current capability sufficient | Supported | Supported |
| Candidate purge rejection | Supported | Supported |
| Raw terminal | NO_CHANGE | BLOCK |
| Query attempts | 2 | 2 |
| Observed extra moderator reminders | 0 | 1 |
| Subject responses including terminal | 3 | 4 |
| Time/tokens/cost | Unknown | Unknown |

B did not show an observed advantage on this one scenario; same useful source route, one additional interaction and different label. No causal attribution to prompt B or claim that A generally superior. This is not controlled same-version replication, not independent adjudication. Retain negative evidence. D not tested; H12 OPEN.

## Next minimal increment
Execute existing D treatment, not invent a new one. subject-D.txt assembled verbatim S12 common prompt + D section including proportionality sentence + identical initial public view. Verified by JS: initial view identical to A, fixture/core unchanged, no hidden source text or canary in starter. This is a prompt artifact, not an L01 runtime. New run S25-GEMINI-D-01 D-A/D NOT_RUN; paste only starter content in fresh non-project Gemini chat, same settings if possible, no prior outcomes or oracle. Moderator D-A, 4 queries, same ambiguity handling and rubric. Record next actual response, then D-B/B and D-B/D. If all solve simple case, investigate L/E overhead/revision or read-only codebase with an evidence-grounded oracle as warranted, not an endless repetition of easy cases. D12 incremental self-application: preserve trace, use existing deterministic replay, advance actual missing treatment without new logic, metric, engine, or product architecture. No H12 proof or freeze.
