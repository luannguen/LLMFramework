# L01 — Problem Foundation
Canonical research draft v0.1 | 2026-11-29 | OPEN, chưa nghiệm thu.
D05 yêu cầu ưu tiên lớp này. Tên L01 và các điều kiện bên dưới do assistant đề xuất. Đây là nguồn tham chiếu duy nhất hiện hành cho nội dung L01, không phải chân lý tuyệt đối, không phải kiến trúc runtime hoặc spec triển khai. Sau review/validation mới freeze revision làm baseline cho lớp sau; cập nhật bằng decision record, giữ Git history.

## 1. Problem statement
Cho một request r, evidence E có hạn và quyền/budget nhất định, làm thế nào xác định một problem frame có căn cứ, phát hiện các bất định có thể làm thay đổi mục tiêu/ràng buộc/decision, và quyết định đã đủ cho hành động tiếp theo chưa? Mục đích là giảm sai bài toán và tổng chi phí nhận diện, không tối đa số câu hỏi hoặc độ dài spec. Không mặc định giải pháp phải là phần mềm; không mặc định cần tạo LLMFramework mới.

Input có thể là goal, symptom, problem, constraint, đề xuất phương tiện hay yêu cầu triển khai đã đủ rõ. L01 không quyết định thư viện, framework hay generator; chỉ cho phép tiến vào tìm/đánh giá giải pháp khi đủ căn cứ cho bước đó. Discovery và solution exploration có thể lặp: feasibility mới có thể làm thay đổi problem frame. Quyết định chính sách/giá trị thuộc người có thẩm quyền; con người và AI đều có thể đề xuất hoặc nhận diện vấn đề, không dự đoán mọi developer sẽ bỏ code.

## 2. Khung tham chiếu tối thiểu (Problem Frame — thuật ngữ làm việc)
Mượn phép so sánh toán học, không đồng nhất bài toán xã hội với phương trình đóng.
| Thành phần | Câu hỏi | Ví dụ / giới hạn |
|---|---|---|
| Reference frame | Xét ai, ở đâu, thời điểm/revision nào, workflow và môi trường nào? | project P, role manager, màn hình assign, policy revision |
| Entities & semantics | Đối tượng có nghĩa gì, nhận dạng thế nào? | account không đồng nhất project member |
| Current state | Hiện trạng nào đã quan sát, có bằng chứng? | không chọn được assignee; không suy diễn nguyên nhân |
| Desired state | Ai cần đạt điều gì, tại sao? | chọn thành viên hợp lệ để giao task |
| Gap/opportunity | Chênh lệch hiện tại và mong muốn, hoặc cơ hội mới | không bắt buộc có bug; có thể là nhu cầu mới |
| Domain / scope | Input, actors, data, hành vi, state nào thuộc hoặc ngoài phạm vi? | chỉ project P; cả case empty, forbidden |
| Constraints | Điều kiện bất biến và giới hạn tài nguyên/thẩm quyền? | tenant isolation, policy, ngân sách, deadline |
| Outcome domain | Kết quả nào có thể chấp nhận; đâu là không chấp nhận? | chọn được eligible member; từ chối outsider; không mặc định output là list |
| Measures & oracle | Đo đại lượng nào, đơn vị gì, điều kiện nào, ngưỡng nào, ai xác nhận? | task success rate, seconds, scope violations, baseline và acceptance |
| Evidence & uncertainty | Điều nào biết/không biết, nguồn, freshness, conflict, ảnh hưởng? | policy đã duyệt khác với inference từ code |
| Decision authority | Ai xác nhận mục tiêu, policy, risk và trade-off? | PO xác nhận workflow; security owner xác nhận access policy |
| Readiness & invalidation | Đủ để làm gì? Còn điều kiện gì? Khi nào mở lại? | đủ tìm giải pháp, chưa đủ deploy; policy revision đổi thì xem lại |

Không bắt buộc 12 mục dạng biểu mẫu cho task đơn giản. Mỗi trường có thể confirmed/observed/inferred/assumed/unknown/conflict/not-applicable (kèm lý do); thông tin thiếu không tự động là blocker. Frame phải tối thiểu đủ cho action dự định. Không đặt KPI giả cho dữ liệu chưa đo hoặc tự phê duyệt preference.

## 3. Ba câu hỏi và phép kiểm tra

### Q1: Biết hiểu đúng bằng cách nào?
Không dùng self-confidence hoặc đồng thuận nhiều model làm chứng minh. Kiểm tra (a) traceability từ request/observation đến mục tiêu; (b) grounding từng mệnh đề có hậu quả bằng nguồn đúng scope, revision, thời điểm, authority; (c) consistency, scope, feasibility sơ bộ, không trộn solution vào goal trừ constraint bắt buộc; (d) phân biệt được positive/negative/counterfactual scenario; (e) stakeholder/authority xác nhận phần họ sở hữu khi cần; (f) định nghĩa outcome oracle độc lập trước implementation. Kết quả chỉ là được hỗ trợ bởi evidence trong phạm vi, không phải biết ý định riêng tư hoặc chứng minh tuyệt đối.

Phép kiểm tra ngược: nếu đạt outcome đề xuất, vấn đề có thực sự biến mất hoặc cơ hội có đạt không? Nếu chương trình pass technical test nhưng outcome fail, problem/solution vẫn sai. Nếu goal vẫn đạt mà không có feature PO gợi ý, feature không phải requirement tất yếu. Với nghiệp vụ mở, quan sát/pilot và feedback sau thực hiện là cần thiết; acceptance trước code không đảm bảo outcome ngoài đời.

Liên hệ formal requirements: nếu W là domain assumptions và S là specification, kiểm tra W ∧ S ⊨ R (requirement) và W ∧ S khả thỏa, tránh suy luận vacuous. L01 tập trung xác định/validate W và R; S thuộc bước sau. Quan hệ này chỉ có ý nghĩa trong mô hình formal được xác định, không chứng minh W đúng trong thực tế hoặc R là nhu cầu đúng. Nền tảng E20.

### Q2: Biết chưa hiểu đủ bằng cách nào?
Tìm unknown theo taxonomy: goal, entity, state, scope, authority, constraints, acceptance, feasibility, source conflict/freshness, change. Đối với mỗi unknown, tạo ít nhất một diễn giải khác có căn cứ khi thích hợp; hỏi liệu thay đổi câu trả lời có làm đổi goal, scope, policy, outcome, hoặc action kế tiếp không. Đó là materiality, không phải checklist hoàn chỉnh mọi chi tiết. Nếu hai thế giới cùng evidence nhưng outcome khác nhau, không thể bảo đảm phân biệt chỉ bằng suy luận. Có unknown unknowns: đối chiếu domain expert, incident, counterexamples, independent review, telemetry trong phạm vi; không thể chứng minh đã tìm hết chúng.

Evidence record tối thiểu cho claim quan trọng: nội dung, loại (fact/requirement/preference/inference/assumption), source/locator, revision/time, scope, authority, trạng thái, conflict, ảnh hưởng, trigger invalidation. Không có thứ bậc nguồn chung cho mọi câu hỏi: runtime xác nhận hành vi hiện tại, không xác nhận policy đúng; policy xác định hành vi được phép, không chứng minh code đang làm đúng. User input về goal không tự ghi đè access rule. Kiểm tra quyền trước đọc, dùng dữ liệu ít nhất cần thiết.

### Q3: Biết khi nào dừng phân tích?
Readiness là quan hệ giữa frame và action, không phải một điểm số toàn cục. Đủ cho read-only inspection không đồng nghĩa đủ cho chọn solution, mutate, release hay truy xuất dữ liệu thật. Các trạng thái đề xuất:
- DISCOVER: có unknown material có thể giải qua nguồn được phép; chọn inspect/observe/reproduce hoặc ask tập trung.
- NEED_DECISION: preference/policy còn thiếu hoặc conflict cần owner quyết định.
- READY_FOR_SOLUTION: goal, scope và constraints đủ để so sánh giải pháp; có oracle phù hợp, unknown còn lại được liệt kê/giới hạn, không cần hỏi chi tiết implementation chưa ảnh hưởng.
- CONDITIONAL: chỉ được phép làm action ít rủi ro, có điều kiện, reversible và có giới hạn; ghi giả định, rollback, trigger.
- BLOCKED: không thể làm action dự định vì thiếu quyền hoặc critical evidence; có thể tiếp tục phần an toàn khác.
- NO_CHANGE: evidence cho thấy yêu cầu đã đạt, premise sai hoặc không cần thay đổi; xác nhận outcome hoặc giải thích bằng chứng. Không coi đây là mặc định khi còn thiếu thông tin.

Gate logic đề xuất cho action a: authority, hard constraints, material unknowns relevant to a, success/verification plan, evidence adequacy và bounded residual risk phải đáp ứng ngưỡng phù hợp với a. Nếu chưa có evidence/authorization critical: không cho phép action đó; budget hết không biến thiếu thông tin thành pass. Nếu câu hỏi tiếp không có khả năng đổi quyết định hoặc lợi ích kỳ vọng không đáng chi phí và không còn blocker, dừng discovery cho action đó. Nếu mọi action rủi ro đều bị chặn, báo blocker/escalate, không hỏi vô hạn. Nếu có urgency, chọn containment hợp lệ trong scope, không tự bypass policy. Giới hạn số lượt/tool/time do task owner hoặc policy xác định; chưa có số mặc định.

Có thể dùng Value of Information và sequential decision (E24), nhưng chưa có probability/loss đáng tin; dùng qualitative scenario/dominance và risk gate trước. Confidence 95% tự báo không phải tiêu chí đủ. Cần kiểm chứng stop rule qua benchmark, không cam kết tối ưu toàn cục.

## 4. Đầu ra và vòng đời
Đầu ra tối thiểu: goal/problem frame, evidence trọng yếu, material unknown/conflict, acceptance oracle, decision/next action kèm điều kiện và lý do. Trình bày ngắn cho low-risk, chi tiết cho high-risk. Baseline được quản lý version, không lưu một bản truth tĩnh cho cả thế giới. Khi evidence, revision, stakeholder goal, policy hay runtime đổi: xác định claim/action bị ảnh hưởng và mở lại đúng phạm vi; giữ lịch sử thay vì overwrite không dấu vết. Có thể dùng text, structured data hoặc công cụ sẵn có; chưa chọn representation/implementation.

## 5. Đánh giá, phản biện và giới hạn
Xem [Evaluation](L01-evaluation.md), [Cases](L01-cases.md). Cần đo đúng problem, detection material unknown, readiness correctness, effort và downstream outcome. Không thưởng verbosity, hỏi nhiều, không làm gì hoặc chặn mọi thứ. Nếu workflow hiện có (HVE Core/ClarifyGPT/agent mặc định + prompt) đạt tương đương ở cost thấp hơn, không cần viết framework mới. Không có benchmark đã chạy, không thể khẳng định con người hay LLM vượt trội tổng quát.

## 6. Điều kiện freeze đề xuất
Chủ dự án review định nghĩa và phạm vi; review prior art và đối chứng; thống nhất oracle, protocol, hard gates, threshold trước holdout; pilot, sửa rubric và đánh giá lại độc lập; công bố evidence, failures, limitations; quyết định chấp nhận baseline cho lớp sau hoặc sửa lại. Không cần chứng minh tuyệt đối; cần mức tin cậy được định nghĩa cho phạm vi dùng. L01 chưa qua bất kỳ gate nghiệm thu thực nghiệm nào.
