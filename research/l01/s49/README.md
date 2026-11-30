# S49 — Capability Discovery: tìm thấy không đồng nghĩa sử dụng được
2026-11-30 | parent 3c01f75905178212b07aeca812d4bee2807b746c | D13 | L01/H12 OPEN

## 1. Nhu cầu thực
Agent cần tìm năng lực xuất bản checkpoint cho S49 và căn cứ/công cụ hiện có về hiệu chỉnh tri thức. Tại parent, README có link tới foundation và skill nhưng chưa có điểm vào trực tiếp theo mục đích cho helper S46/S47 và các công cụ nghiên cứu. Thử tìm qua công cụ GitHub hiện có trước khi cân nhắc registry hoặc semantic index. Không coi đây là blind discovery test: assistant biết lịch sử và các artifact. Không đo recall, precision hay causal benefit.

## 2. Kết quả tìm kiếm trực tiếp
[OBS] GitHub code-search connector, repository_name luannguen/LLMFramework, topn=5, default branch, ngày 2026-11-30:
| Query | Số kết quả trả về |
|---|---:|
| publish a verified research checkpoint | 0 |
| publishTextCheckpoint | 0 |
| invalidate dependent claims after evidence changes | 0 |
| grounded support | 0 |

Cả từ khóa đúng tên hàm cũng không trả kết quả. Không xác định được nguyên nhân (index, query matching, phạm vi connector hay khác); không kết luận GitHub search nói chung kém, artifact không tồn tại hoặc cần vector database. Không thử vô hạn các biến thể. Fallback: đọc Git tree tại pinned parent, không truncated; tìm thấy 7 file .mjs và một SKILL.md, hai file .result.json trong tập lọc. Đọc nội dung helper và S09 fixture, S10/S11 README, S12 runbook để xác định ranh giới. S48 có capability card dẫn source. Không chạy lại fixture hoặc pilot.

## 3. Lựa chọn theo contract
- Xuất bản S49: publishTextCheckpoint phù hợp với batch text đã review, parent mới và đúng một checkpoint; dùng nguyên source S47, không tạo helper mới.
- Hiệu chỉnh claim: S09 minh họa closure từ active roots trong finite positive signed fragment. Source chứa state/rules cố định trong run(), không phải API nhận tri thức tùy ý. Dùng lại phương pháp và căn cứ, không quảng bá fixture thành TMS engine.
- S10 checker và S11 recorder có mục đích khác, không dùng làm execution gate hoặc thay nhau. S12 runbook là lịch sử protocol; trạng thái paused hiện hành ưu tiên.
[INFERENCE] Khoảng trống quan sát được ở lần tìm này là access/discoverability qua một route cụ thể, không phải thiếu code. Không mặc định cần học/build năng lực mới.

## 4. Đầu ra
[RESULT] Bổ sung một điểm vào theo mục đích trong README hiện có: 5 nhu cầu, link tới source/contract/guide gốc, phạm vi và giới hạn ngắn. Không nhân bản implementation, không định nghĩa lại canonical contracts, không tạo DB/index/registry hoặc bắt agent dùng bảng đầy đủ cho mọi task. Giữ nguyên skill và helper. Link đích đã đọc/hiện có; không tuyên bố kiểm anchor tự động hoặc đo hiệu quả discovery của README sau thay đổi. Dùng lại helper để xuất bản S49 và xác minh các file/ref nếu thành công.

## 5. Tri thức có thể tái sử dụng và bước kế
[PROPOSAL] Discovery là quá trình tìm ứng viên, không phải chứng minh applicability. Search negative chỉ có nghĩa không có kết quả trả về theo nguồn/query hiện tại; dùng nguồn khác nếu material. Mô tả theo mục đích, contract và ranh giới có thể giúp agent điều hướng; chưa đo. Giữ một nguồn implementation/contract, navigation chỉ dẫn chiếu. 
Next: chuyển sang composition trên một bài toán thực có nhiều capability khác contract, xác định input/output mapping, dependency, effects, failure và acceptance của toàn chuỗi; không mặc định cần orchestrator. Nếu chưa có task thật, không tạo thêm index, helper hoặc benchmark chỉ để chứng minh discovery. L01/H12/P0–P4 OPEN, E-B paused, D01–D13 unchanged, L02 chưa duyệt.
