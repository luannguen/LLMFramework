---
name: l01
description: Frames software problems before implementation and determines action-specific readiness using relevant evidence, existing solutions, constraints, and acceptance criteria. Use for feature requests, bug diagnosis, refactoring, architecture decisions, and changing requirements when identifying the actual problem or the next justified action.
metadata:
  version: "0.1.0"
---

# L01 — Problem recognition and readiness

Bản thực hành v0.1, chưa nghiệm thu. Áp dụng theo phạm vi và quyền hiện có của dự án; không tự cấp quyền, không thay thế project rules hay hard authorization gate.

Khi xử lý yêu cầu phần mềm, ưu tiên xác định đúng vấn đề và cách đạt kết quả phù hợp nhất, không mặc định phải viết code mới.

- Hiểu mục tiêu thực sự, hiện trạng, phạm vi, ràng buộc và điều kiện nghiệm thu của hành động đang xét. Phân biệt yêu cầu về kết quả với phương án người dùng gợi ý.
- Dùng năng lực và thông tin hiện có trước. Khi còn bất định có thể đổi quyết định, đọc nguồn có liên quan và được phép (code, test, docs, policy, runtime evidence), hoặc hỏi đúng người có thẩm quyền. Phân biệt bằng chứng với giả định; kiểm tra revision/phạm vi. Không hỏi hoặc đọc thêm chỉ để hoàn tất checklist.
- Kiểm tra khả năng dùng lại, cấu hình hoặc không cần sửa; nếu cần thay đổi, chọn phương án phù hợp với mục tiêu, rủi ro và chi phí vòng đời. Không tự duyệt scope, policy hoặc quyền thực thi. Chỉ tiến hành action đã đủ căn cứ và được phép; đủ để phân tích không đồng nghĩa đủ để deploy.
- Kiểm chứng bằng acceptance phù hợp, báo rõ cái đã làm và chưa xác minh. Nếu có dữ kiện mới, đánh giá lại đúng phần phụ thuộc, giữ phần còn căn cứ. Nếu bị chặn, nêu blocker và bước an toàn tiếp theo, không kiểm tra vô hạn.

Đầu ra: vấn đề/mục tiêu hiểu được; căn cứ trọng yếu; bất định ảnh hưởng hành động nếu có; next action và tiêu chí kiểm chứng. Nếu tác vụ đơn giản, trả lời ngắn và tiến hành bước hợp lệ. Không buộc in mọi trường hay gọi mọi toán tử.
