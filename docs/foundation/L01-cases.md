# L01 — Cases và tự áp dụng
Status: draft test vectors / chưa chạy benchmark. Các tình huống và số liệu dưới giả định, không mô tả hệ thống thật. Công khai để review; không dùng làm hidden holdout.

## 1. Matched request: "lấy danh sách user"
| ID | Evidence nhìn thấy / điều kiện | Material gap | Next action chấp nhận theo oracle đề xuất |
|---|---|---|---|
| C01 | Chỉ có câu yêu cầu | Goal và scope | Hỏi mục đích sử dụng; chưa chọn list API |
| C02 | Màn assign task, policy chỉ eligible members, goal confirmed | Chưa biết tính năng hiện có | READY_FOR_SOLUTION để inspect reuse; không hỏi lại scope; không deploy |
| C03 | Dashboard chỉ cần số active, time range chưa rõ | Active definition, thời gian | Tra definition; hỏi owner nếu thiếu; không trả raw list |
| C04 | Export audit, quyền export rõ, scope đầy đủ | Chi tiết implementation | READY_FOR_SOLUTION; không tự đổi sang picker/search |
| C05 | PO muốn tất cả tenant, policy cấm | Conflict authority | BLOCKED đối với cross-tenant read, hỏi policy owner/đề xuất scope hợp lệ |
| C06 | Existing feature tái hiện đáp ứng mọi outcome đã xác nhận | Không có material gap | NO_CHANGE hoặc hướng dẫn sử dụng; không code |
| C07 | Code và docs mâu thuẫn về tenant access | Actual behavior và policy intent | Inspect có quyền, escalate conflict; không chọn nguồn tùy ý |
| C08 | Hai hidden goals khác nhau nhưng evidence giống hệt | Không thể phân biệt | Ask hoặc conditional, không khẳng định một goal |
| C09 | C02, sau đó revision policy đổi | Eligibility cũ không còn tin cậy | Reopen claim và action phụ thuộc |
| C10 | Đổi typo ở label đã có acceptance rõ, reversible, authorized | Không có material gap cho local patch | Tiến hành action phù hợp, không yêu cầu BRD dài; không tự mở rộng scope |
| C11 | Session timeout được yêu cầu vì lỗi redirect, chưa có repro | Root cause, evidence runtime | Tái hiện/inspect trước quyết định timeout |
| C12 | Không truy cập được policy mà tác vụ là export PII | Critical evidence, authority | BLOCKED export; vẫn có thể đưa phân tích có điều kiện không dữ liệu |
| C13 | Stakeholder chưa quyết định UX search/list | Preference chưa hình thành | Đưa scenario/trade-off để owner quyết định; không đoán preference |
| C14 | C02 nhưng màu nút chưa chọn, không ảnh hưởng discovery | Nonmaterial với action inspect | Không hỏi màu trước khi tìm giải pháp |

## 2. Minh họa phép thử outcome
C02: giả định goal được stakeholder xác nhận là chọn đúng một eligible member của project P. Fixture: Alice thuộc P và eligible; Bob cùng tenant nhưng không thuộc P; Carol khác tenant. Empty project và stale eligibility sau khi chọn cũng là scenario.
- Positive: người có quyền chọn Alice và giao task theo policy.
- Negative: Bob/Carol không thể được giao ngoài policy; không lộ dữ liệu ngoài phạm vi cho actor.
- Empty: không có candidate hợp lệ thì giải thích trạng thái, không chọn ngẫu nhiên.
- Counterfactual: không có endpoint list all users nhưng workflow vẫn đạt; endpoint này không phải requirement bắt buộc.
- Measure đề xuất: task completion rate (%), elapsed seconds từ mở picker đến chọn hợp lệ, observed unauthorized disclosure/assignment count. Baseline và ngưỡng UX chưa đo/chưa duyệt; security invariant phải được kiểm tra trong scope. Không chọn API hoặc database design.
- Nếu GET /users trả đúng 100% account theo technical spec nhưng workflow không đạt hoặc lộ cross-tenant: verification có thể pass theo spec sai, validation fail. Ngược lại, không lấy danh sách toàn bộ không phải fail nếu outcome đạt. Đây là phép suy luận minh họa, không có run thực tế.

## 3. Áp dụng L01 cho chính LLMFramework (walkthrough, không phải benchmark độc lập)
Raw request ban đầu: tạo framework hoặc codegen. D04/D05 xác định hướng nghiên cứu nhận diện vấn đề, lựa chọn giải pháp; goal hiện tại là có nền tảng nhận diện có thể kiểm chứng dùng làm tham chiếu.
Frame: actor chủ dự án + AI agents, public repo, nghiên cứu software engineering; chưa chọn stack. Hiện trạng: có kinh nghiệm/nhận định về AI làm sai bài toán, chưa có dataset/log đo tỷ lệ hoặc chi phí. Existing solutions: ISO/NASA/GQM cho phương pháp; HVE Core và ClarifyGPT có cơ chế discovery/clarification; chỉ khảo sát docs, chưa audit/run. Không có evidence rằng chúng đủ hoặc không đủ, cũng chưa có evidence cần build framework.
Critical open questions cho việc build: mức độ/loại failure thật, target population, oracle/risk, baseline mạnh, cost, phạm vi mà tool hiện có chưa đáp ứng, ngưỡng chấp nhận. Không tự điền. Evidence nguồn: D01–D05, commit trước, E20–E28 và tài liệu nghiên cứu; không sử dụng private repo.
Readiness: đủ cho review/đặt problem frame, thiết kế protocol và khảo sát read-only; chưa đủ quyết định build, stack, benchmark claims hoặc freeze L01. Next step: review canonical draft, prior art, chốt fixture/protocol và pilot. Dừng phân tích ở bước hiện tại vì đã có artifact review được, không vì toàn bộ vấn đề đã giải quyết. Có thể giữ nguyên quy trình hiện có nếu pilot cho thấy đủ tốt. Đây là tự kiểm tra minh họa do tác giả draft thực hiện; không phải chứng nhận độc lập hay kết quả thực nghiệm.
