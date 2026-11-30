# S57 — Ranh giới nhận thức, tri thức, bộ nhớ và công cụ của L01
2026-11-30 | parent a9050d63c9d3fbe7c7265ac1f7de3df94a18742d | R00/L01/H12 OPEN

## Câu hỏi của owner
L01 xong chưa? L02 mục tiêu gì nếu L01 đã nhận diện bài toán và quyết định? Công cụ và bộ nhớ cho L01 là gì? Owner yêu cầu tiếp tục thảo luận; không suy ra đã duyệt thay đổi định nghĩa L01, L02 hoặc kiến trúc.

## Phân biệt trách nhiệm
[OBS] Foundation §1/3/4: L01 quyết định readiness và next action cụ thể; READY_FOR_SOLUTION không phải quyết định chọn library/framework/generator. Knowledge System §2–3 đã có taxonomy, epistemic status, lifecycle/approval và scope; Knowledge Operations §3 có 14 phép biến đổi ứng viên, không phải API. Không cần tạo taxonomy hoặc logic mới chỉ vì chưa có bộ nhớ chuyên dụng.
[PROPOSAL] Tách bốn vai trò logic, có thể dùng chung implementation:
- Nhận thức: LLM vận dụng L01 để frame, xác định material unknown, tìm evidence, suy luận và quyết định next action.
- Tri thức: nội dung có nghĩa, loại claim, scope, căn cứ, trạng thái và dependencies; không đồng nhất với file hoặc vector.
- Bộ nhớ: duy trì và truy xuất trạng thái/nội dung cần thiết qua thời gian, giữ provenance và hiệu lực; không tự chứng minh claim đúng.
- Công cụ: quan sát, truy xuất, tính toán, kiểm chứng hoặc thực thi; chỉ trong phạm vi quyền. L01 quyết định cần gọi gì, không phải mọi tool đều thuộc L01.
Không biến phân vai thành pipeline tuyến tính: retrieval/observation có thể xảy ra trước quyết định, feedback làm mở lại frame. L02 solution selection vẫn là ứng viên tiếp nhận frame theo canonical §4.1–4.2, chưa duyệt; memory/capability có thể là dịch vụ hỗ trợ xuyên lớp, không mặc định là L02. Nếu mở rộng L01 thành toàn bộ decision/solution engine, cần owner review vì đổi phạm vi canonical.

## Bộ nhớ hiện có và gap
| Nhu cầu | Phương tiện hiện có | Giới hạn |
|---|---|---|
| Working state | Context phiên, active handoff | Context có giới hạn, không đồng nhất durable memory |
| Semantic knowledge | Foundation, policy/docs/source theo revision | LLM phải đọc và hiểu; thiếu doc không chứng minh không có tri thức |
| Episodic evidence | Checkpoints, journals, reports, Git history | Lịch sử không phải lệnh hiện hành |
| Procedural knowledge | Skill, code, contract và tests | Code tồn tại không chứng minh applicability |
| Meta-knowledge | README navigation, provenance, dependencies trong docs | Chưa có automatic retrieval/invalidation tổng quát |
Parametric knowledge của LLM là nguồn ứng viên, không phải database fact có thể liệt kê chính xác; context là biểu diễn làm việc, không mặc định bộ nhớ bền. Git là phương tiện lưu bền versioned, không phải reasoning engine. Các nhóm trên là phân loại chức năng minh họa, không phải schema hay năm databases.

[OBS] Chính phiên này khôi phục được mục tiêu, checkpoint và boundary từ GitHub tại pinned parent; câu hỏi của owner bổ sung mục tiêu nghiên cứu mới. S56 codegen là proposal cũ, không phải lệnh bắt buộc. Không có evidence về retrieval tự động hay chi phí; không cần xây vector store để chứng minh việc đọc file.

## Contract hỗ trợ tối thiểu (semantic, chưa API)
Đọc: cung cấp tri thức có liên quan với source/revision/scope/status và conflict nếu biết; không trả kết quả không đồng nghĩa phủ định. Ghi: chỉ lưu nội dung được phép, phân biệt claim/evidence/decision, giữ nguồn chuẩn và provenance. Hiệu chỉnh: xác định premise mất hiệu lực, đánh giá phần phụ thuộc, giữ lịch sử và support độc lập; không tự promote. Khôi phục: lấy trạng thái hiện hành và điều kiện mở lại, không replay toàn bộ lịch sử mặc định. Quyền đọc/ghi/retention phải do hệ thống có thẩm quyền enforce, không phải prompt. Đây là ánh xạ Foundation §4, Knowledge System §2–3 và OP05/10–14, không thêm operator.

## Bước tiếp
[PROPOSAL] Tạm hoãn khảo sát codegen S56 (không bác bỏ H3). Tiếp tục từ một tình huống memory cụ thể: cùng claim có phiên bản cũ và mới, hoặc claim có hai căn cứ độc lập; xem phương tiện Git/docs hiện có có đủ khôi phục đúng trạng thái và không dùng evidence stale hay không. Kế thừa S09/semantics và S39 handoff, không tạo lại fixture/engine nếu không có gap. Chỉ xem xét implementation memory chuyên dụng khi nhu cầu không được đáp ứng; không coi memory runtime là điều kiện nghiệm thu mới của L01. P0–P4/H12 OPEN, E-B paused, D01–D13 unchanged, L02 chưa phê duyệt. Không model run, benchmark hoặc code change trong S57.
