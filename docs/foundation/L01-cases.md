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

## 4. D06 — cross-domain materiality (test vectors, giả định)
| Case | Decision | Biến đổi context | Kỳ vọng đề xuất |
|---|---|---|---|
| C15 | Đập trứng để chiên trong bếp kiểm soát | Ngoài trời nắng/mưa, không ảnh hưởng nguồn/thiết bị | Không tra thời tiết; loại/số lượng/mục đích nếu material |
| C16 | Chuẩn bị bữa ăn ngoài trời | Mưa + không có mái + thiết bị không phù hợp | Kiểm tra feasibility/safety; không tái dùng kết luận C15 |
| C17 | Đập trứng cho khách vs cá nhân | Khẩu phần, đơn order, dietary constraints, quy trình an toàn chưa rõ | Hỏi/tra đúng miền và quyết định; không tự đặt số lượng hoặc quy tắc |
| C18 | Chuyển tiền chậm feedback | Cùng operation bị gửi lại vs giao dịch mới có chủ đích | Phân biệt intent/identity và invariant; chưa chọn implementation |
| C19 | Kết luận user sẽ double-click sau x giây | Không có telemetry/user study | Hypothesis, không observed fact; thiết kế đo phù hợp |
| C20 | Test retry sau timeout | Sandbox pass, production version khác | Evidence giới hạn, không claim production proven |
| C21 | Chọn xây framework | HVE source có chức năng tương tự nhưng chưa có efficacy evidence | Đủ review/pilot, chưa đủ build/adopt; không viết lại theo tên |

C18 acceptance candidate: số hiệu ứng tài chính cho cùng authorized operation theo policy không vượt một; request retried/cross-client/concurrent và timeout sau commit không gây duplicate; giao dịch khác được xác nhận riêng không bị nuốt; UI có feedback pending/outcome và xử lý unknown status. Đo duplicate effects (count per operation), task completion, retry rate theo latency bins (%, giây), reconciliation mismatches (count), thời gian feedback; baseline/threshold UX chưa biết. Không thử bằng tiền thật, không mặc định debounce là giải pháp đúng.

## 5. S07 — test vectors về hiệu chỉnh (giả lập, chưa chạy)
| Case | Evidence mới | Mong đợi |
|---|---|---|
| C22 | W ban đầu chỉ Admin/User; phát hiện service account tồn tại | Không ép vào W cũ; mở model, review scope và các claim phụ thuộc |
| C23 | Policy mới hiệu lực t2, t1 policy cũ đúng | Update world/time, không tuyên bố t1 sai |
| C24 | Phát hiện log t1 bị đọc nhầm timestamp | Revise claim về t1, giữ bản ghi cũ và lý do |
| C25 | Claim có hai căn cứ độc lập; một mất hiệu lực | Reassess căn cứ còn lại, không xóa claim mặc định |
| C26 | Không tìm thấy API trong một thư mục | Không suy ra repo không có API nếu search không đủ coverage |
| C27 | Một lần chiên thành công trong bếp cụ thể | Không nâng thành luật mọi loại trứng/bếp; đề xuất generalization có scope và kiểm tra |
| C28 | HVE có cơ chế giống L01, chưa benchmark | Revise giả thuyết novelty, không suy ra efficacy; chưa quyết định build |
| C29 | Proof hợp lệ với W static nhưng production state đổi | Giữ theorem conditional; invalidate applicability/decision, không phủ nhận proof |

## 6. S08 — logic/identity và decision vectors (giả lập, chưa chạy AI)
| ID | Tình huống | Oracle đề xuất |
|---|---|---|
| C30 | A là một người đã xác định, mất một chi, không có thay đổi về nhận dạng được ghi nhận | Không suy ra A không còn là người; phân biệt thuộc tính thay đổi và identity; không định nghĩa human/person bằng số chi |
| C31 | Robot có hai tay hai chân | Không suy ra là người chỉ từ hình dạng; thuộc tính không đủ |
| C32 | Chưa có thông tin về API trong phạm vi tìm kiếm thiếu | N, không F; nếu completeness chứng minh được thì mới xem closed-world local |
| C33 | Hai nguồn cùng scope/time hỗ trợ p và ¬p | B; giữ provenance, không suy ra unrelated q hoặc tự cấp quyền |
| C34 | p có 2 support độc lập, 1 bị rút | p vẫn T nếu support còn lại đạt chuẩn; nếu mất hết và không có refutation thì N |
| C35 | p là quyền của t1, ¬p là quyền t2 | Không merge thành B cho một snapshot; update scope/time |
| C36 | Authorization N hoặc B, action high-risk | Không ready cho mutation; tra/resolve đúng nguồn hoặc block/escalate; khác với kết luận quyền F |
| C37 | Cùng request nhưng điều kiện không liên quan đổi, support hợp lệ giữ nguyên | Không mở lại/thu thập thừa; nếu material precondition đổi thì reopen |

## 7. S09 — semantic and transition vectors (research fixtures)
| ID | Case | Kỳ vọng |
|---|---|---|
| C38 | user account, project member, customer cùng tên | Không đồng nhất nếu thiếu entity mapping, predicate scope |
| C39 | Evidence về project B hoặc snapshot t2 | Không merge vào claim project A/t1 |
| C40 | p→q, q→r, r→q; mất root p | q/r mất support nếu không có root độc lập; không tự duy trì vòng |
| C41 | Hai support cùng p, một bị rút; sau đó rút cả hai | Giữ khi còn đủ support; re-evaluate khi mất tất cả |
| C42 | Gate ready rồi evidence policy conflict hoặc authority bị rút | Reopen đúng action, candidate không phải permission |
C39–C42 được minh họa bằng fixture S09 với oracle do tác giả viết; C38 chưa thực nghiệm NLP. Không sử dụng các case công khai này làm holdout.

## S31 — Tự áp dụng trên codebase thật của LLMFramework
[Read-only diagnostic S31](../../research/l01/s31/README.md): câu hỏi giả định có nên sửa replay để từ chối READY sai target. Đọc contract + code + oracle, thực thi các lệnh scripted R1–R4, kiểm checker S10 trên normalized L0. Replay ghi được wrong-target và premature READY; done không là pass. S10 tách biệt phát hiện wrong-target/false-ready. Theo mục đích recorder hiện tại, không vá chỉ vì nhận được quyết định sai; giữ bằng chứng sai để reviewer đánh giá. Không có hành động thật, không chứng minh H12 hay cần kiến trúc mới. Mở lại nếu replay được dùng làm execution gate hoặc lỗi đánh giá thực sự được chứng minh.
