# S46 — Từ phần bất biến tới năng lực tái sử dụng đầu tiên
2026-11-30 | parent d4724e75d464c77ca7e91d2871fad4e21713dbd7 | L01/H12 OPEN

## Vấn đề thực và phân rã
D03/D04/D13, S45 yêu cầu tìm phần dùng lại được và điều kiện áp dụng. Chọn một công việc đang thực sự lặp trong chính dự án: tạo checkpoint Git. S39 thay đổi handoff/README/AGENTS, S43 bổ sung foundation, S45 chỉ thêm hồ sơ nghiên cứu; mỗi lần nội dung khác nhau nhưng quy trình xuất bản checkpoint theo AGENTS §13 giống nhau. Không dùng số lần lặp để suy ra hiệu quả kinh tế; chưa đo effort.

| Phần | Bất biến trong phạm vi checkpoint nghiên cứu | Biến thiên theo phiên |
|---|---|---|
| Mục tiêu | Lưu một phiên có nội dung, giữ lịch sử, truy hồi được | Nội dung nghiên cứu, quyết định/giới hạn mới |
| Input/guard | Parent đã đọc và cố định, quyền sửa repo, text được review, checkpoint mới | SHA, nội dung file, danh sách file, checkpoint ID, message |
| Execution | Base tree → tree mới → commit một parent → kiểm nội dung → update ref non-force với expected head → xác minh ref | Dữ liệu truyền cho API GitHub |
| Acceptance | Candidate đúng parent/tree/text, nhánh quan sát trỏ tới candidate | SHA kết quả và file cần lưu |
| Failure | Không tự force/retry; inspect/reconcile nếu head đổi hoặc write không xác nhận | Lỗi connector, race, file không hợp lệ, permission |

Phần suy luận mục tiêu, lựa chọn nội dung, đánh giá bằng chứng, xác định phạm vi vẫn do agent/người có quyền làm; không thể tự suy từ template commit. Phần cơ học có contract ổn định có thể dùng hàm. Không tổng quát hóa thành mọi loại Git workflow: merge, binary, symlink, executable, deletion, arbitrary branch naming, private repo và deploy nằm ngoài phạm vi đã xác minh.

## Artifact dùng được
[checkpoint-transaction.mjs](checkpoint-transaction.mjs) chứa publishTextCheckpoint, một helper nghiên cứu gọi lại chính các thao tác GitHub connector sẵn có; không registry, dependency hoặc runtime mới. Caller cung cấp tools adapter theo interface hiện có, repository/branch/expectedHead/message/checkpointPath/files đã được duyệt. Không phải CLI độc lập hoặc tool có quyền riêng; không import tự động vào skill. Preconditions gồm kiểm tra project rules, review semantic diff và quyền, không secret. Helper không xác thực nội dung khoa học hay kiểm tra secret. Chỉ hỗ trợ cập nhật text 100644, không xóa hoặc force, từ chối checkpoint cũ, kiểm parent/tree/text tại commit trước khi move ref, dùng expected_sha theo contract connector và xác minh ref sau. Không hứa transaction với external state hay giữ ref bất biến sau observation. Không tự phục hồi lỗi; Git objects chưa publish có thể còn nếu fail.

## Sử dụng ngay trong công việc này
S46 sử dụng chính source function được lưu trong artifact (bỏ export khi nạp vào JS isolate) để xuất bản các file của S46 bằng connector thật, không tạo fixture hoặc chạy model khác. Kết quả chỉ được công nhận khi helper trả verifiedHead và danh sách file, và ref được xác minh. SHA thực tế là Git provenance của hồ sơ, không tự nhét SHA của chính commit vào nội dung tạo commit. Không tuyên bố function đã thử hết failure paths hoặc atomic CAS ngoài contract connector; không đo latency/token hay causal savings. Tái sử dụng sau này phải nạp source đã review từ revision được phép, không eval untrusted code.

[PROPOSAL] Đơn vị tái sử dụng ban đầu gồm phương pháp chọn đúng hành động, contract, implementation khi cần, evidence theo phạm vi. Một lần chạy thành công không chứng minh tổng quát; các trường hợp ngoài contract cần specialize/đổi công cụ. Tại đây chọn factor phần lặp thực sự thay vì viết generator sinh checkpoint text hoặc tự động hóa quyết định nghiên cứu. Không chọn kiến trúc sản phẩm. Tiếp theo dùng helper khi cần xuất bản checkpoint có nội dung thật, không tạo checkpoint chỉ để chạy helper. Nghiên cứu tiếp cách nhận diện và tách subproblem có contract phù hợp, chỉ bổ sung abstraction khi có lợi ích dự kiến có căn cứ. D01–D13, L01/H12/P0–P4 OPEN; E-B paused, L02 chưa được duyệt.
