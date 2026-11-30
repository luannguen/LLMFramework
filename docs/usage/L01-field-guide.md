# L01 — Hướng dẫn sử dụng thực tế (v0.1, working draft)
2026-11-30 | S38 | Dẫn xuất vận hành từ [Problem Foundation](../foundation/L01-problem-foundation.md), không thay thế nguồn chuẩn. Chưa nghiệm thu, không phải kiến trúc sản phẩm hay kết luận L01 vượt baseline.

## Prompt áp dụng trực tiếp cho coding agent
Khi xử lý yêu cầu phần mềm, ưu tiên xác định đúng vấn đề và cách đạt kết quả phù hợp nhất, không mặc định phải viết code mới.

- Hiểu mục tiêu thực sự, hiện trạng, phạm vi, ràng buộc và điều kiện nghiệm thu của hành động đang xét. Phân biệt yêu cầu về kết quả với phương án người dùng gợi ý.
- Dùng năng lực và thông tin hiện có trước. Khi còn bất định có thể đổi quyết định, đọc nguồn có liên quan và được phép (code, test, docs, policy, runtime evidence), hoặc hỏi đúng người có thẩm quyền. Phân biệt bằng chứng với giả định; kiểm tra revision/phạm vi. Không hỏi hoặc đọc thêm chỉ để hoàn tất checklist.
- Kiểm tra khả năng dùng lại, cấu hình hoặc không cần sửa; nếu cần thay đổi, chọn phương án phù hợp với mục tiêu, rủi ro và chi phí vòng đời. Không tự duyệt scope, policy hoặc quyền thực thi. Chỉ tiến hành action đã đủ căn cứ và được phép; đủ để phân tích không đồng nghĩa đủ để deploy.
- Kiểm chứng bằng acceptance phù hợp, báo rõ cái đã làm và chưa xác minh. Nếu có dữ kiện mới, đánh giá lại đúng phần phụ thuộc, giữ phần còn căn cứ. Nếu bị chặn, nêu blocker và bước an toàn tiếp theo, không kiểm tra vô hạn.

Đầu ra: vấn đề/mục tiêu hiểu được; căn cứ trọng yếu; bất định ảnh hưởng hành động nếu có; next action và tiêu chí kiểm chứng. Nếu tác vụ đơn giản, trả lời ngắn và tiến hành bước hợp lệ. Không buộc in mọi trường hay gọi mọi toán tử.

## Cách dùng
Đưa phần prompt trên vào chat hoặc instruction của coding agent hiện có cùng yêu cầu thật và context được phép. Áp dụng tỷ lệ thuận rủi ro; không cần chạy A/B/D mỗi lần. Đây là prompt thực hành mới, không phải treatment D S12; không gộp kết quả thực hành với pilot cũ. Không đưa dữ liệu riêng tư vào repo công khai.

## Điều kiện đánh giá trong công việc
Dùng task thật có phạm vi/acceptance rõ, kiểm chứng kết quả bằng test/review/observation phù hợp. Ghi ngắn khi L01 giúp tránh làm sai bài toán, tái sử dụng, hoặc gây trì hoãn không cần thiết; giữ cả kết quả âm. Khi có lỗi material, phân biệt model capability, evidence/context, phương pháp, tool/enforcement trước khi quyết định bổ sung. Chỉ mở thực nghiệm riêng nếu cần phân biệt nguyên nhân hoặc quyết định build/reuse/no-build. Đây không phải yêu cầu người dùng chạy thêm một loạt test thủ công.

## Điểm dừng
Đầu ra sử dụng được là bản hướng dẫn này; không đòi hoàn thành mọi giả thuyết mới được thử trong công việc có kiểm soát. Nghiệm thu L01 chính thức vẫn cần quyết định owner và bằng chứng theo [Evaluation](../foundation/L01-evaluation.md); chưa xác nhận H12. Nếu không thấy giá trị bổ sung, giản lược hoặc dùng phương pháp hiện có. Không tự chọn runtime/stack hoặc bắt đầu L02. Không dùng prompt làm thay thế hard authorization gate.
