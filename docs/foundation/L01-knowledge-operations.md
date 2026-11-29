# L01 — Phép biến đổi và hiệu chỉnh tri thức
Canonical companion draft v0.2 | S07 | OPEN. Nguồn định nghĩa: L01-problem-foundation.md, formal notation: L01-knowledge-system.md. Không phải API contract, code, kiến trúc hay lựa chọn thuật toán. Mục tiêu: phục vụ problem recognition/readiness, không xây một hệ tri thức mọi lĩnh vực.

## 1. Prior art
AGM belief revision (E38) định nghĩa expansion/contraction/revision trong một hệ hình thức; Katsuno–Mendelzon (E39) phân biệt revision của belief với update khi world thay đổi; TMS của Doyle (E40) ghi lý do và phụ thuộc để hiệu chỉnh; nonmonotonic logic (E41) nghiên cứu kết luận có thể rút lại. L01 có thể kế thừa nguyên lý, không mặc định dùng toàn bộ formalism, logical closure, graph store, proof assistant hoặc code. Chưa audit các implementation.

## 2. Phân biệt hai đối tượng cập nhật
K_t: tập bản ghi tri thức được sử dụng tại thời điểm/revision t, gồm type/status/scope/provenance/dependencies, không mặc định logically closed hoặc tất cả đúng. W(E,F): trạng thái tương thích trong model đã chọn. Thêm tri thức vào K có thể thu hẹp W, mở rộng W (phát hiện thiếu trạng thái), sửa F, đổi goal/policy, hoặc không đổi decision. Không đồng nhất K với chân lý và không coi tăng K là tiến bộ tự động.

## 3. Catalog phép biến đổi ứng viên
| ID | Phép | Input → output khái niệm | Điều kiện/giới hạn |
|---|---|---|---|
| OP01 | Frame | request, evidence → problem frame và unknowns | không nhét solution vào goal |
| OP02 | Generalize | các case, invariant candidate → hypothesis có scope | không suy ra universal từ vài case; tìm counterexample và holdout |
| OP03 | Specialize/narrow | frame/model, constraint có căn cứ → scope hoặc W' | exact/static thì PR-04; không loại trạng thái theo confidence |
| OP04 | Expand/repair model | model, missing-state evidence → model mới/alternative | PR-05; khi evidence chưa đủ, giữ alternatives; không bắt mọi conflict là missing state |
| OP05 | Acquire/observe | material question, authorized source, method → evidence record hoặc unavailable | kiểm tra scope, freshness, measurement, cost, permission |
| OP06 | Challenge | claim, assumptions, evidence → counterexample, conflict, test proposal hoặc no-counterexample-found | chưa tìm thấy phản ví dụ không phải chứng minh |
| OP07 | Infer | premises, inference rule, scope → derived claim + dependencies | deduction khác induction/abduction; defeasible conclusions có điều kiện |
| OP08 | Prove/check proof | formal statement, explicit assumptions, proof/rules → checked proof hoặc unresolved/invalid/countermodel | chứng minh trong hệ, không chứng minh premise phù hợp thế giới |
| OP09 | Test/validate | empirical hypothesis, method, oracle → supporting/contradicting/inconclusive result | không suy rộng sandbox thành production |
| OP10 | Exclude/retract | candidate/claim, defeater → loại khỏi scope hoặc suspend/retract acceptance | giữ lịch sử; thiếu bằng chứng không đồng nghĩa false; xem independent support |
| OP11 | Revise | K, evidence về cùng snapshot → K' có lý do sửa và conflict review | incoming evidence cũng có thể sai; không mặc định nguồn mới thắng |
| OP12 | Update | K_t, observation về world change → K_t+1 theo effective time/scope | claim lịch sử có thể vẫn đúng; policy change cần authority |
| OP13 | Revalidate/propagate | changed premise, dependencies → impacted claims/actions cần review | giữ claim có support độc lập nếu vẫn đủ; hạn chế cascade quá mức |
| OP14 | Materiality/readiness | frame, unknown, action, evidence/cost → next action hoặc blocker | Foundation §3/7; không tự tin tuyệt đối, không bỏ hard constraints |

Generalize, expand và narrow khác nhau: generalization tạo mệnh đề rộng hơn (cần evidence), expansion mở thêm khả năng biểu diễn, narrowing giới hạn state/claim scope. Elimination có căn cứ loại candidate; retraction chỉ rút việc chấp nhận claim, không khẳng định phủ định của claim. Prove không thay test; inference không phải mặc định proof. Đây là nhóm chức năng nghiên cứu, có thể gộp hoặc loại sau review. Một tác vụ không cần gọi tất cả.

## 4. Bất định và cập nhật
Ví dụ claim p: chỉ thành viên project được giao task. Nguồn policy t1 hỗ trợ p, log runtime xác nhận hành vi hiện tại khác. Đó có thể là lỗi implementation, policy thay đổi chưa được ghi, log sai scope hoặc mô hình thiếu exception. Không tự coi source code hoặc log là policy. Ghi conflict, chọn observation có khả năng phân biệt, chỉ cho phép hành động có thẩm quyền. Nếu policy t2 có exception, update effective time, revalidate p và acceptance case; nếu p vốn đọc sai từ t1, revise lịch sử nhận định, giữ provenance. Nếu có hai lý do cho một kết luận, mất một lý do không bắt buộc loại kết luận: đánh giá support còn lại.

Phép kiểm tra trước commit tri thức: claim đang thay đổi thuộc type nào, nguồn và revision nào, world có đổi không, bằng chứng đủ hay mâu thuẫn, phạm vi bị ảnh hưởng, căn cứ nào còn, action nào phải dừng/mở lại, ai có quyền xác nhận? Khi không phân biệt được, giữ unknown/inconclusive hoặc scope giới hạn; không tự gán confidence số.

## 5. Áp dụng cho chính L01
D08 yêu cầu mục đích rõ. Thông tin này material vì quyết định scope, metrics, prior art, có cần code và khi nào kết thúc đều phụ thuộc. README chứa mục đích draft và tiêu chí thành công; chưa coi là owner acceptance. OP06/OP11 đã được dùng ở mức thảo luận để review AX-01–04 (Knowledge System §10): giữ formal reasoning có điều kiện, không phong axiom. OP05 khảo sát E37–E41. OP14: đủ tạo tài liệu review, chưa đủ xây implementation, freeze, hay tuyên bố hiệu quả. M15–18 và C22–29 là draft để kiểm chứng, chưa có benchmark. Không tiếp tục tạo operator vô hạn: chỉ mở rộng khi case/evidence cho thấy gap ảnh hưởng mục tiêu.

## 6. S08 — Operator và function
Trong toán học, operator thường là một hàm đặc biệt hoặc ánh xạ giữa cấu trúc; không đặt ranh giới tuyệt đối. Trong L01, dùng quy ước OP mô tả phép biến đổi nguyên thủy/khái niệm, FN mô tả công cụ thực hiện một tác vụ với input/output, scope, guard, evidence, postconditions, failure và trace; FN có thể phối hợp nhiều OP. Logical connectives là operator với truth tables; Challenge/Observe/Revise là phép biến đổi trạng thái, không nhất thiết có bảng chân trị nhị phân hoặc deterministic/pure. Xem [Logic and Decision §6](L01-logic-and-decision.md) cho contract mẫu, không tạo API hay implementation bắt buộc. FN không được tuyên bố thành công chỉ vì hoàn thành một chuỗi OP; kiểm chứng outcome/readiness.
