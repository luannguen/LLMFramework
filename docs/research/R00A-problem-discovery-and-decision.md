# R00A — Từ yêu cầu đến lựa chọn giải pháp
Status: OPEN / phân tích nghiên cứu v0.1, 2026-11-29. D04 xác nhận trọng tâm; các mô hình bên dưới là PROPOSAL/HYP, chưa phải spec.

## 1. Đối tượng nghiên cứu
Không chỉ tối ưu cách thực thi một bài toán đã được xác định; còn phải nhận diện và hình thành đúng bài toán từ câu nói, quan sát, workflow, mục tiêu, ràng buộc và trạng thái môi trường. PO có thể mô tả một giải pháp tưởng tượng (list all users), trong khi công việc muốn hoàn thành khác (chọn một assignee). AI cần phản biện phương tiện nếu có căn cứ, không tự thay thế mục tiêu hoặc policy của người có thẩm quyền. PO ở đây là đại diện stakeholder trong ví dụ, không phải mặc định mọi người yêu cầu đều có quyền quyết định security/business policy.

Tách 9 đối tượng: (1) raw request, (2) stakeholder goal/desired outcome, (3) actual problem hiện tại, (4) domain/world state + evidence, (5) hard constraints và preferences, (6) các giải pháp nghiệp vụ/hệ thống, (7) đặc tả hành vi/acceptance, (8) lựa chọn implementation, (9) kết quả thực tế và feedback. Có thể quay lại các tầng khi tìm ra evidence hoặc trade-off mới. Đặc tả không phải chỉ là một prompt dài hơn.

## 2. Case giả lập: "lấy danh sách user"
| Context | Mục đích có thể có | Phương án ứng viên | Evidence cần |
|---|---|---|---|
| Giao task | Chọn một thành viên hợp lệ | Existing member picker/search, giới hạn project/eligibility | Workflow, role/scope, API hiện có |
| User administration | Duyệt user thuộc phạm vi quản lý | Danh sách phân trang, filter, field projection | Permission, tenant, volume, lifecycle |
| Dashboard | Biết số lượng active user | Aggregate/count, không cần trả từng record | Định nghĩa active, time window, scope |
| Hỗ trợ khách hàng | Tìm một tài khoản | Lookup có quyền, audit nếu cần | Identity, policy, mục đích, field visibility |
| Kiểm toán/export | Xuất toàn bộ tập được phép | Export theo batch/stream/job nếu phù hợp | Thẩm quyền, data classification, retention, tải |
| Gửi thông báo nhóm | Xác định recipient group | Server-side audience resolution, không cần list trên client | Consent, recipient eligibility, send policy |
| Tính năng đã có | Hoàn thành workflow | Hướng dẫn sử dụng/config hoặc reuse, không code mới | Reproduce hiện trạng, acceptance |

Đây là các tình huống giả định, không xác định mục đích thật chỉ dựa trên câu nói. Cùng một intent cũng có nhiều giải pháp hợp lệ tùy môi trường. Ví dụ picker có thể dùng dropdown local khi danh sách nhỏ và cho phép, hoặc remote search khi lớn; không mặc định mọi list cần cursor, mọi export cần job. Nếu policy cấm cross-tenant, không xin PO thông thường bỏ qua. Nếu export là yêu cầu hợp lệ, không tự đổi thành search vì tiết kiệm.

### Counterexample
Hai thế giới A và B có cùng request và cùng các thông tin agent được phép quan sát; ở A stakeholder muốn gán task, B muốn export kiểm toán. Nếu thông tin phân biệt không có trong input, không thuật toán suy luận nào bảo đảm chọn đúng cho cả hai. Cần evidence mới, hỏi người có thẩm quyền, hoặc đưa kết quả điều kiện/dừng trước tác dụng phụ. Đây là lập luận về thiếu thông tin, không đánh giá năng lực của model cụ thể.

## 3. Taxonomy bất định
- Goal: muốn đạt điều gì, vấn đề hiện tại là gì, thành công nhìn như thế nào?
- Entity/semantic: user/account/member/customer có cùng nghĩa? Scope, time, state nào?
- World state: code/runtime, permission, DB, workflow, dependency, volume, version, nguồn nào còn mới?
- Policy/authority: quyết định thuộc ai, hard constraint nào không được vi phạm, ai có thể phê duyệt?
- Preferences/trade-offs: latency, cost, UX, bảo trì, timeline; preference đã hình thành hay cần co-design?
- Feasibility: giải pháp nào thực hiện được, dependency/rollout và tác động gì?
- Verification: acceptance đủ phân biệt đúng/sai chưa? Có oracle không?
- Change: intent, trạng thái, rule có thể đổi khi đang làm; bằng chứng cần revision/time và invalidation.

Phân biệt fact đã quan sát, requirement được xác nhận, inference, assumption được phép, unknown và conflict. Độ tự tin của LLM không thay thế bằng chứng. Repo mô tả hệ thống đang có, không tự chứng minh hệ thống đó đúng hay phản ánh đầy đủ ý định.

## 4. Quyết định tiếp theo dưới bất định
Câu hỏi không chỉ 'chọn giải pháp nào' mà 'bước tiếp theo nào đáng làm nhất'. Các hành động ứng viên: trả lời/hướng dẫn nếu đã có, kiểm tra tài liệu và code đúng revision, truy vấn môi trường read-only trong scope, tái hiện vấn đề, nêu giả định có thể đảo ngược, hỏi một câu có sức phân biệt cao, đưa phương án để người có quyền lựa chọn, thiết kế thử nghiệm nhỏ, thực hiện thay đổi, hoặc dừng khi thiếu quyền/evidence critical. Không bắt buộc gọi hết các bước.

Ví dụ hỏi có trọng tâm: "Danh sách này dùng để duyệt/quản trị user, hay chỉ để chọn người giao việc?" nếu context chưa phân biệt được. Nếu task nằm trong UI Assign Task với contract rõ và hiện có search, kiểm tra reuse trước, không hỏi lại điều đã biết. Nếu policy mâu thuẫn, escalate đúng owner. Hạn chế kéo stakeholder vào chi tiết framework khi họ chỉ cần quyết định outcome.

Mô hình minh họa (không có xác suất đã hiệu chỉnh): x là world/intent chưa biết, e là bằng chứng, a là phương án; A_safe(e) là tập hành động được phép và đáp ứng các hard constraints đã xác định. Chọn phương án có expected loss thấp trong tập này nếu đủ thông tin; nếu hard constraints chưa rõ ở tác vụ rủi ro cao, chưa cho phép mutation. Loss có thể bao gồm mismatch goal, rework, maintenance, runtime, latency, interaction burden và residual risk; không đánh đổi security boundary lấy token. Giá trị thông tin của phép quan sát q = rủi ro quyết định kỳ vọng trước q trừ rủi ro còn lại kỳ vọng sau q, trừ chi phí/độ trễ/rủi ro của q, trên cùng thước đo; không giả định mọi yếu tố có thể quy tiền. Nếu không có probability/cost đáng tin, dùng scenario analysis, dominance, hard gates và định tính minh bạch. Không coi công thức là implementation bắt buộc.

## 5. Phân tầng lựa chọn
Tầng A: xác định goal/problem/scope và quyền; có thể cần co-design.
Tầng B: chọn cách giải quyết (đổi quy trình, cấu hình, dùng tính năng hiện có, đổi UX, đổi API, sửa dữ liệu có thẩm quyền, tính năng mới, không thay đổi).
Tầng C: chọn cách thực hiện nếu cần thay đổi phần mềm (reuse, composition, config, existing library, generator, codemod, direct code).
Tầng D: verification outcome trong workflow + technical tests; thu feedback, quay lại A/B/C nếu premise sai.
Ví dụ "API getAllUsers" hoàn toàn đúng theo spec sai vẫn thất bại ở A/B. Ngược lại hiểu đúng goal nhưng code lỗi vẫn thất bại ở C/D. Không được bỏ kiểm thử kỹ thuật.

## 6. Giả thuyết mới (chưa kiểm chứng)
H8 — Context-grounded problem discovery giảm wrong-problem/wrong-scope so với agent mặc định; bác bỏ nếu chất lượng không cải thiện hoặc overhead/rework tổng tăng ở ngưỡng chất lượng tương đương.
H9 — Hỏi có chọn lọc/kiểm tra evidence theo mức rủi ro tốt hơn always-ask/always-assume; đo câu hỏi có giá trị, missing critical, latency, task outcome và cost.
H10 — Tìm phương án cả ở tầng nghiệp vụ/hệ thống, kể cả no-change, giảm code không cần thiết và tăng goal satisfaction so với chỉ tối ưu implementation; bác bỏ nếu hay bỏ sót feature cần thiết hoặc giảm acceptance.
H11 — Tách đánh giá quyết định khỏi đánh giá implementation giúp xác định bottleneck và chọn công cụ phù hợp hơn; đo khả năng dự báo downstream failure/rework; đối chứng agent với cùng confirmed spec.

## 7. Câu hỏi mở
- Mức tối thiểu nào của problem representation đủ cho quyết định, không biến thành tài liệu rườm rà?
- AI phân biệt yêu cầu đích và phương tiện được đề xuất bằng evidence nào? Khi stakeholder chưa có mục tiêu rõ, hỗ trợ quyết định ra sao?
- Khi nào nên infer, inspect, ask, propose, act, abstain? Cách stop theo risk, reversibility, cost và thời gian?
- Authority/evidence nào giải quyết conflict? Khi nguồn kỹ thuật và người dùng nói khác nhau, làm sao không mặc định nguồn nào luôn đúng?
- Đánh giá "tối ưu" khi có Pareto trade-offs và nhiều giải pháp hợp lệ? Ai chọn weights? Khi nào ưu tiên simplicity?
- Giải pháp nào cần học xuyên task và đâu là tri thức đặc thù không được chuyển giữa project?
- Có cần framework mới không, hay agent + requirements methods + project context đã đủ? Chưa chọn.

## 8. Prior art và giới hạn
Xem E13–E19 trong [R00-evidence](R00-evidence.md). Problem Frames, KAOS, Twin Peaks, clarification research và decision theory là các đối chứng/nền tảng; không tuyên bố phát minh mới. Benchmark bổ sung ở [R00-evaluation](R00-evaluation.md#7-bổ-sung-decision-level-benchmark-theo-d04-draft). Chưa chạy thử, không có số liệu cải thiện hay kiến trúc được duyệt.

## 9. D05 — Nguồn chuẩn lớp nhận diện
Nội dung nghiên cứu chi tiết tiếp tục trong [L01 Problem Foundation](../foundation/L01-problem-foundation.md), nguồn tham chiếu canonical draft duy nhất của lớp này. R00A giữ vai trò bối cảnh/lịch sử nghiên cứu, không tạo quy tắc song song. Chưa chuyển sang implementation.

## 10. S14 — H12 (OPEN), refinement of H8/H9/H11 and H5
Tổ chức/khai thác năng lực sẵn có của LLM có thể cải thiện nhận diện và readiness mà không cần thay model hoặc xây lại suy luận. Scope, operational meaning, competing explanations, falsification and experiment: [S14 review](L01-s14-capability-elicitation.md). Owner đánh giá cao giả thuyết, chưa chấp thuận nó là kết luận. Không thêm architecture/module.
