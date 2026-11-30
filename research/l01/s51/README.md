# S51 — Học năng lực có căn cứ: tích lũy có chọn lọc, không tích lũy vô hạn
2026-11-30 | parent 25b9a1462a85c6864ae56e5510209ecbcd7cbf84 | D13 | L01/H12 OPEN

## 1. Problem frame
S46–S50 minh họa assistant phát hiện workflow lặp, tạo helper, sửa guard, tìm và reuse, ghép nhiều năng lực, lưu skill v0.2.0. Đây là hoạt động do assistant điều phối cùng owner trong một research repo; chưa chứng minh self-learning độc lập, transfer xuyên project hoặc giảm chi phí. Câu hỏi có giá trị trước khi đầu tư cơ chế học tự động: những hệ đã có giải quyết đến đâu, và phần nào đáng giữ trong LLMFramework? Không có task phần mềm mới cụ thể được giao; không tự tạo task hành chính hoặc sửa repo khác. Nghiên cứu chọn lọc prior art để tránh xây lại, không mở L02 chính thức.

## 2. Căn cứ ngoài repo (E64–E67)
Đọc trang tác giả SkillWeaver và các abstract/preliminary HTML của CODESKILL, GSE, SWE-Skills-Bench; nguồn/version/giới hạn ở docs/research/R00-evidence.md. 
| Nguồn | Cơ chế đã được mô tả | Hệ quả cho lựa chọn |
|---|---|---|
| SkillWeaver | Trích xuất API từ kinh nghiệm sử dụng website, sửa qua feedback | Ý tưởng executable skill accumulation đã có; không claim novelty; web domain không chứng minh coding |
| CODESKILL | Học chính sách chọn/trích xuất/cập nhật skill từ coding trajectories bằng RL, reward có execution feedback | H6 có prior art trực tiếp; cần so với phương pháp hiện có thay vì tự tạo manager; training riêng chưa được phép/chọn |
| GSE | Quan hệ skill, consolidation và verification | Phải tính tới tương tác và regression; graph là ứng viên, không yêu cầu bắt buộc |
| SWE-Skills-Bench | Đối chứng có/không skill trên task có acceptance | Thêm skill có thể vô ích hoặc gây hại do context/version; lưu skill không đồng nghĩa học được điều hữu ích |

[INFERENCE] Không có căn cứ gọi việc tích lũy skill là đóng góp mới của LLMFramework. Các báo cáo có phạm vi, đối chứng khác nhau; không cộng/xếp hạng số cải thiện xuyên paper. H3/H6/H12 vẫn chưa kiểm chứng tại repo. Không cần thêm benchmark mới ở thời điểm này.

## 3. Quyết định vận hành đề xuất: học từ outcome, chỉ giữ phần đáng giữ
Dùng OP02/03/06/09/11/13/14 đã có, R00-hypotheses §4 và S48 contract. Không tạo operator/function/schema mới.
| Quan sát sau task | Hành động cân nhắc | Căn cứ cần giữ |
|---|---|---|
| Đã có năng lực phù hợp và outcome đạt | Dùng lại; không tạo skill trùng | Source/version, acceptance nếu material |
| Thiếu tri thức cục bộ hoặc thông tin chưa tìm thấy | Bổ sung nguồn/thông tin hoặc navigation nhỏ | Scope, provenance, không suy absence từ search rỗng |
| Capability có lỗi contract | Sửa nguồn chuẩn và kiểm đúng regression | Counterexample, patch, evidence, dependency |
| Phần chung có thể tái sử dụng nhưng chưa có | Candidate extraction, ưu tiên reuse/compose công cụ sẵn có | Purpose, invariant/variant, contract, evidence, cost dự kiến |
| Outcome thất bại hoặc chưa kiểm chứng | Lưu failure/unknown phù hợp, không promote thành capability đã xác nhận | Điều kiện thất bại và thông tin còn thiếu |
| Capability bị superseded, không hợp môi trường, overhead | Giới hạn phạm vi, sửa hoặc ngừng sử dụng | Version/dependency, giữ lịch sử |

Không ép mọi task tạo ra artifact học. Một task thành công có thể là no-change hoặc chỉ sử dụng tri thức vốn có. Phân biệt học phương pháp, lưu implementation, tái sử dụng kết quả; không lưu quyền cũ như credential. Tự phát hiện candidate không đồng nghĩa tự có quyền install/deploy/đổi policy. Mọi promotion dựa trên acceptance phù hợp, review theo risk và quyền hiện hành; chỉ thử transfer khi có task phù hợp. Không khẳng định bộ quy tắc này tối ưu, đây là working method candidate.

## 4. Áp dụng vào quyết định hiện tại
S46 helper là research-only artifact có success path; S47 là corrective learning có regression hạn chế; S49 là correction discovery route; S50 skill thay đổi có structural check nhưng behavioral benefit chưa biết. Chưa đủ căn cứ promote bất kỳ cái nào thành production-safe/general capability. Tiếp tục reuse theo scope, giữ một nguồn, không tự nâng v0.2.0 khi chưa có gap thực. Không chọn engine, autonomous skill bank, graph/vector DB hay huấn luyện RL chỉ vì prior art có.
[PROPOSAL] Hướng tiếp theo ưu tiên một task phần mềm thật, ngoài vòng quản trị checkpoint: sử dụng L01 v0.2.0 và công cụ hiện có; ghi gap nếu có, tạo/sửa đúng artifact trong phạm vi đã được cấp quyền, kiểm acceptance; ở task tương thích sau, xem việc reuse thực sự tránh được gì. Không bắt người dùng chạy pilot thủ công hoặc cung cấp token API. Cần owner xác định task/repo/phạm vi nếu chuyển sang công việc khác; nếu chỉ tiếp tục chung không có task hoặc material question mới, giữ trạng thái sẵn sàng dùng skill, không sinh thêm hồ sơ lặp. 
[OPEN] Đối chứng tự học/skill update và transfer efficacy, chi phí toàn vòng đời; formal L01/H12/P0–P4 OPEN, E-B paused, L02 chưa được duyệt. D01–D13 không đổi.
