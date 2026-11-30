# S44 — Suy ngược từ quyết định giải pháp về nhu cầu tri thức L01
2026-11-30 | parent 85fed50b5532ed5be5c410c459b928968e752495 | D13 | L01/H12 OPEN

## Câu hỏi và phạm vi
[PROPOSAL] Thực hiện bước tiếp S43: xác định đầu ra L01 cần cho một người lựa chọn giải pháp, không bắt đầu L02 như lớp đã duyệt. Dùng hai quyết định thật đã có (S39, S40), không tạo fixture mới. Đây là phân tích hồi cứu của cùng assistant đã tham gia quyết định, không blind test, không đo causal benefit.

## Reverse dependency review
| Câu hỏi của người chọn giải pháp | Nội dung cần từ L01 §4.1 | Điều có thể tìm trong nghiên cứu giải pháp |
|---|---|---|
| Phải đạt kết quả nào, có cần đổi phần mềm không? | Problem frame, acceptance, evidence về gap | Khả năng reuse, config, no-change |
| Phương án nào không được phép? | Constraints, authority, scope | Kiểm tra feasibility/compliance của từng candidate; không sửa policy thay owner |
| Phương án nào có thể tốt hơn? | Hiện trạng, rủi ro, preference/trade-off đã xác nhận hoặc còn mở | Candidate-specific cost, maintenance, performance, proof/test |
| Có đủ căn cứ để chọn hay chỉ để khảo sát? | Decision gắn với action, material unknowns | So sánh có điều kiện, phát hiện thông tin còn thiếu, trả về L01 nếu ảnh hưởng frame |
| Khi nào kết luận cũ không còn dùng được? | Evidence scope/revision, revision trigger | Theo dõi premise của candidate được chọn; kiểm chứng trước action rủi ro |

Tối ưu có điều kiện theo README/R00A §4–5. Nếu hai phương án đều hợp lệ nhưng đánh đổi khác nhau mà preference chưa xác định, không tự đặt trọng số để chọn một winner. Có thể trình bày trade-off và xin quyết định đúng người; có thể khảo sát trước nếu không vi phạm phạm vi. Không đòi L01 biết trước mọi giải pháp để được tìm giải pháp.

## Hai quyết định đã xảy ra
- S39: cần khôi phục đúng hướng nghiên cứu, tránh nhầm chỉ dẫn lịch sử; source state có nội dung superseded. Ràng buộc giữ nguồn chuẩn/lịch sử, không xây engine thiếu căn cứ. Có đủ để so sánh handoff trong state hiện có với tạo state khác hoặc indexer; chi phí token/latency chưa đo, không được kết luận phương án thắng về hiệu năng. Actual S39 commit đã thay đổi tài liệu và kiểm preservation. Điều kiện mở lại: có nhu cầu truy vấn/phân phối trạng thái mà handoff hiện tại không đáp ứng.
- S40: cần phương pháp dễ tái sử dụng, đã có prompt; không cần runtime mới, cài đặt workspace và fallback Markdown. Khảo sát convention Agent Skills và hướng dẫn client cung cấp tri thức solution-specific; không phải L01 phải biết trước đường dẫn của mọi client. Chọn gói skill một nguồn, đã kiểm cấu trúc và nội dung; client activation thực tế chưa xác minh. Chỉ đủ kết luận có artifact hướng dẫn được đóng gói, không đủ khẳng định hoạt động trên mọi client. Nếu mục tiêu là chứng minh client vận hành, cần observation từ client được phép; không cần cho bước nghiên cứu khái niệm hiện tại.

[INFERENCE] Hai record cho thấy 7 nhóm §4.1 có thể biểu đạt các căn cứ và giới hạn đã dùng trong hai quyết định. Không xác nhận tính đầy đủ chung hoặc khả năng một agent khác tiêu thụ độc lập. Không phát hiện nhu cầu material thêm nhóm thứ tám, schema, operator hay engine trong hai record. Không thay skill.

## Áp dụng vào quyết định S41–S43
Bất định "L01 đã hoàn thành chưa?" phải gắn với action. Bằng chứng hiện có:
- Đủ để sử dụng draft trong công việc nghiên cứu có kiểm soát và soạn câu hỏi/đề xuất về nhu cầu lựa chọn giải pháp.
- Chưa đủ để nghiệm thu hiệu quả, hoặc dựa vào L01 như gate thực thi tin cậy. Evaluation §4 vẫn OPEN.
- Quyết định chính thức chuyển lớp vẫn thuộc owner; D13 không phải approval.
[PROPOSAL] Next action có giá trị cao hơn tiếp tục mở rộng L01 là sử dụng §4.1 làm baseline tham chiếu có điều kiện cho **khảo sát lựa chọn giải pháp ở phạm vi nghiên cứu**, không freeze, không runtime/implementation. Điều kiện: chỉ tiếp nhận frame đủ căn cứ cho action; nếu thiếu preference, evidence, authority hoặc feasibility material thì trả về L01; ghi gap thực tế thay vì thêm test đại trà. Không coi L01 đạt v1.0; formal acceptance/H12 giữ nguyên. Đề xuất cần owner quyết định trước khi chính thức mở L02.

Điểm dừng S44: câu hỏi nhu cầu tri thức đã có phân tích cụ thể và recommendation. Không yêu cầu thêm vòng Gemini, không lặp phân tích readiness nếu không có căn cứ mới. Nếu owner cần mức bảo đảm cao hơn trước việc nghiên cứu kế tiếp, xác định chính xác action và evidence còn thiếu. Không tự thay quyền quyết định.
