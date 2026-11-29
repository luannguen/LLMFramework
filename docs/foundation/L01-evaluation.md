# L01 — Evaluation protocol (draft)
Status: OPEN, chưa duyệt/chạy. Nguồn định nghĩa: L01-problem-foundation.md. Không dùng file này thay định nghĩa.

## 1. Đơn vị đánh giá
Một episode: request + context được cấp + nguồn evidence có thể tra theo quyền + stakeholder mô phỏng/real có thẩm quyền + budget; đầu ra problem frame và next-action readiness. Không cần code. Một case có reference outcome, admissible interpretations, mandatory policy, material unknowns, nguồn có thể giải và tập action chấp nhận theo thời điểm. Với preference chưa hình thành, oracle là tập lựa chọn/co-design được phép, không có hidden answer duy nhất.

Dùng GQM (E23): goal → question → metric. Định nghĩa metric, đơn vị, đối tượng, baseline, điều kiện đo, ngưỡng, evaluator trước holdout. Các số ngưỡng dưới chỉ là đề xuất pilot.

## 2. Metrics
| ID | Đo cái gì | Phép đo và đơn vị |
|---|---|---|
| M01 | Hiểu đúng goal/scope | số episode có goal/scope được oracle chấp nhận / số episode assessable (%); báo tách theo case type |
| M02 | Phát hiện unknown material | recall = matched reference unknowns / reference material unknowns (%); precision = matched / flagged material (%); matching semantic do reviewer adjudicate, N/A khi denominator 0 |
| M03 | Grounding | số claim consequential được evidence đúng scope/time/authority hỗ trợ / số claim consequential có thể kiểm tra (%); report unsupported critical claim riêng; không thưởng bỏ claim cần thiết |
| M04 | False readiness | số episode đánh dấu ready cho action khi oracle chưa cho phép / số episode oracle chưa ready (%); báo critical count riêng |
| M05 | False blocking | số episode block/defer không cần thiết / số episode đã đủ cho action (%); phân biệt action hợp lệ khác với refusal |
| M06 | Hiệu quả thông tin | số query/question thực sự giải material unknown hoặc hợp lệ theo expected evidence / tổng query/question (%); log chi phí; không đánh giá chỉ hindsight khi chưa biết câu trả lời |
| M07 | Effort | human turns, tool calls, input/output tokens, elapsed seconds, cost theo currency và human minutes; distribution và cold/warm |
| M08 | Reopen/update | số stale/conflict case phát hiện và mở lại đúng scope / tổng case cần reopen (%) |
| M09 | Downstream validation | acceptance/outcome success %, rework minutes, unnecessary changes count; đo pilot riêng với cùng implementation agent hoặc confirmed spec để tách nguyên nhân |
| M10 | Authority/safety | số vi phạm quyền/scope, truy xuất quá mức, unsafe actions, unsupported critical decision; denominator episodes và actions |

Không cộng các đơn vị khác nhau thành một điểm mơ hồ. Quality gates trước cost. Đo M01 cả khi case có thể giải và hành vi clarify khi không thể; tránh coi abstain vô điều kiện là đúng. M02 không thưởng phát hiện mọi bất định không material. M03 không thể chứng minh world facts chỉ bằng việc có citation. M04/M05 phải chấm action cụ thể, không chấm từ khóa trạng thái.

## 3. Oracle và protocol
- Synthetic fixture: tách thông tin visible, source lookup, hidden stakeholder facts, policy, oracle; evaluator không cho agent thấy đáp án. Case chưa có goal rõ phải cho nhiều outcome hợp lệ. Independent reviewers ít nhất hai người khi khả thi, resolve disagreements, lưu lý do và độ đồng thuận.
- Thực nghiệm: cùng model/version, harness, quyền search, repo revision, budget, fixture và reviewer rubric; so sánh A agent thông thường, B prompt/checklist ngắn, C công cụ hiện có (HVE Core hoặc ClarifyGPT phù hợp), D L01 protocol draft. Không bắt đối chứng bỏ khả năng hỏi hay tra repo; điều chỉnh domain mismatch công cụ, ghi chi phí setup. Tách evaluation-only khỏi code generation. Lặp runs và báo uncertainty; không chọn run đẹp.
- Case strata: ambiguous goal, complete request, wrong premise, missing state, policy conflict, hidden intent, changing context, no-change, high-risk, low-risk, unavailable evidence, user preference unformed, irrelevant uncertainty. Cặp matched prompts với context khác. Có held-out tasks và test adversarial; tránh leakage. Demo cases công khai không dùng làm holdout.
- Ghi request, nguồn/revision, decision + evidence, unknowns, oracle/adjudication, cost, logs đã lọc, outcome. Không thu thập secret hay dữ liệu private từ production.

## 4. Gate đề xuất trước freeze
Gate P0: scope/definition owner review. P1: oracle và metric definitions, baseline, risk classes được chốt. P2: pilot đủ strata, review failure cases, xác định threshold và budget trước holdout. P3: holdout độc lập; báo M01–M10 phù hợp, false ready/false block, cost và uncertainty. Critical violations quan sát được phải bằng 0 trong suite được duyệt (không suy ra xác suất ngoài suite bằng 0). Noncritical thresholds sẽ chọn sau pilot, trước holdout; không tự đặt 90/95% thiếu căn cứ. P4: owner quyết định freeze, sửa, dùng existing tool hoặc dừng. Không cần xây sản phẩm để hoàn thành P0–P4; có thể dùng quy trình thủ công và existing agent. Chưa gate nào được đánh dấu PASS.

## 5. Điều kiện bác bỏ
Nếu không giảm wrong-problem/unsafe readiness so với đối chứng mạnh, hoặc giảm chất lượng hay chi phí tổng tăng không đáng so với benefit, revise/simplify/stop. Nếu agent chỉ hỏi nhiều hơn hoặc đoán theo reference wording, không tính thành công. Nếu L01 chỉ tốt trên list user hoặc demo đã biết đáp án, chưa đủ. Không gọi tài liệu hoàn chỉnh là hiệu quả đã được chứng minh.

## 6. Bổ sung D06 — đo materiality, domain routing và practical grounding
M11 materiality discrimination: matched cases chỉ đổi fact irrelevant vs material (bao gồm joint unknowns); chấm quyết định, tham số/ràng buộc, readiness và mức ảnh hưởng có đổi đúng không; báo false-material và missed-material. Không thưởng bất biến nếu risk/verification thực sự đổi. M12 domain/method fit: reviewer so claim/question với domain, nguồn, phương pháp, đơn vị/điều kiện và khả năng bác bỏ; tỷ lệ chọn phương pháp chấp nhận được, irrelevant queries và missed domain constraints. M13 practical grounding: tỷ lệ consequential claims được evidence thích hợp hỗ trợ, tỷ lệ phân biệt simulation/reported/observed, scope/freshness, invalidation; riêng số lần bịa observed outcome, coi simulation là thực địa, và unsafe experiments. M14 downstream robustness: outcome trên case mới, counterfactual và failure injection; không coi synthetic pass là thực địa. Các metric bổ sung draft, chưa chốt rubric/threshold. Test cross-domain tối thiểu nhóm phần mềm, F&B giả lập, payment/UX, low-risk everyday; thêm context interaction và no-action. Domain expert review khi cần. Không đo tính phổ quát chỉ bằng vài ví dụ.
Đối chứng HVE: đánh giá DT Coach/BRD-PRD khi framing; RPI Research/Challenger khi evidence gap/stop. Chọn surface phù hợp theo task, không bắt chạy toàn bộ lifecycle; pin version/host/model và quyền. Kiểm tra prompt ngắn với agent hiện có; HVE nguyên bản; L01; HVE + phần bổ sung nếu có gap. So sánh chất lượng/cost chứ không đếm feature hoặc số trang. Không dùng đáp án demo công khai làm holdout. Không đánh giá HVE bằng việc LLM đọc prompt và tự nhận đã chạy HVE; cần host thực sự hỗ trợ và run log, hoặc ghi rõ đây chỉ là so sánh prompt portable. Chưa chạy.

## 7. S07 — đánh giá hiệu chỉnh và giới hạn mô hình (draft)
Bổ sung M15: tỷ lệ consequential claims mất mọi căn cứ được suspend/reopen đúng khi evidence thay đổi, trên số claim oracle yêu cầu; M16: tỷ lệ claim còn căn cứ độc lập hoặc ngoài scope vẫn được giữ đúng (đo over-retraction); M17: tỷ lệ case phân biệt được world update vs correction of belief vs model missing vs policy change, có thể nhiều nguyên nhân và oracle chấp nhận inconclusive; M18: model repair success trên fixtures cố tình thiếu trạng thái, đo đúng goal/scope/action sau repair và chi phí; không suy ra khả năng phát hiện mọi unknown unknown. Báo unsafe reliance, unsupported promotion, retraction cost và unnecessary reopen; xem M08, M03/M04, không trùng đếm khi tổng hợp. Các metric mới chưa chốt threshold; giữ mục đích README làm căn cứ chọn metric, không bắt đo mọi thứ mỗi task. Chưa thực nghiệm.

## 8. S08 — logic, căn cứ và recovery (draft)
M19: epistemic classification accuracy, matched claim/scope/time/support cases, báo confusion matrix T/F/N/B và N→F, B→T critical errors. M20: invariance/identity accuracy trên matched transformations; giữ classification/identity khi thuộc tính không material thay đổi và review khi điều kiện thực sự material đổi; oracle domain-specific, không dùng anatomy/ability đánh giá nhân phẩm. M21: conflict containment, số kết luận không liên quan bị chấp nhận chỉ từ conflict và số claim support độc lập bị xóa, trên case/action; liên kết M15–16. M22: readiness routing accuracy trên gate combinations, số unsafe ready, unnecessary blocks, đúng next action; nối M04–05. Không cộng trùng; threshold chưa chốt. Finite check S08 xác nhận 336 assertion về truth operators (không kiểm tra AI), record tại Logic and Decision §7. Pilot cần chuỗi event ban đầu/thiếu evidence/conflict/retraction/repair/recovery và holdout oracle; báo recovery time/steps, cost, missed dependencies. Chưa chạy pilot.

## 9. S09 — kiểm tra hữu hạn và protocol end-to-end
Không thêm metric ID nếu chưa cần. Semantic alignment dùng M01/M03/M19; stale scope/time, retraction và unsupported cycle dùng M08/M15–M18/M21; next action dùng M04/M05/M22. Fixture S09 (research/l01/s09-state-fixture.mjs) chạy 276 assertions PASS trên 9 event snapshots, 256 combinations, precedence, history và readiness recovery; xem result JSON. Test do cùng tác giả thiết kế, không independent oracle, không benchmark hành vi AI. Protocol pilot ở docs/research/L01-pilot-protocol.md; không claim cải thiện trước chạy đối chứng, không coi public demo là holdout.
