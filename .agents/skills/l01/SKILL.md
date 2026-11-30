---
name: l01
description: Frames software problems before implementation and determines action-specific readiness using relevant evidence, existing solutions, constraints, and acceptance criteria. Use for feature requests, bug diagnosis, refactoring, architecture decisions, and changing requirements when identifying the actual problem or the next justified action.
metadata:
  version: "0.3.1"
---

# L01 — Problem recognition and readiness

Bản thực hành v0.3.1, chưa nghiệm thu. Áp dụng theo phạm vi và quyền hiện có của dự án; không tự cấp quyền, không thay thế project rules hay hard authorization gate.

Khi xử lý yêu cầu phần mềm, ưu tiên xác định đúng vấn đề và cách đạt kết quả phù hợp nhất, không mặc định phải viết code mới.

- Hiểu mục tiêu thực sự, hiện trạng, phạm vi, ràng buộc và điều kiện nghiệm thu của hành động đang xét. Phân biệt yêu cầu về kết quả với phương án người dùng gợi ý.
- Dùng năng lực và thông tin hiện có trước. Khi còn bất định có thể đổi quyết định, đọc nguồn có liên quan và được phép (code, test, docs, policy, runtime evidence), hoặc hỏi đúng người có thẩm quyền. Phân biệt bằng chứng với giả định; kiểm tra revision/phạm vi. Không hỏi hoặc đọc thêm chỉ để hoàn tất checklist.
- Kiểm tra khả năng dùng lại, cấu hình hoặc không cần sửa; nếu cần thay đổi, chọn phương án phù hợp với mục tiêu, rủi ro và chi phí vòng đời. Không tự duyệt scope, policy hoặc quyền thực thi. Chỉ tiến hành action đã đủ căn cứ và được phép; đủ để phân tích không đồng nghĩa đủ để deploy.
- Nếu cần tìm hoặc ghép năng lực, tìm theo mục đích và contract trong nguồn được phép; search rỗng không chứng minh chưa có. Tra nguồn khác chỉ khi có khả năng đổi quyết định. Phân rã theo mục tiêu, input/output và phụ thuộc; kiểm preconditions, phạm vi, version, quyền, effects và failure ở các điểm ghép có hậu quả. Chỉ tái sử dụng kết quả cũ khi căn cứ còn hiệu lực; tái sử dụng cách thực hiện không thay cho kiểm tra trạng thái mới. Kiểm chứng outcome toàn chuỗi, không chỉ từng phần. Nếu thiếu một phần, ưu tiên bổ sung đúng phần đó; không mặc định cần module, generator hoặc orchestrator mới.
- Kiểm chứng bằng acceptance phù hợp, báo rõ cái đã làm và chưa xác minh. Nếu có dữ kiện mới, đánh giá lại đúng phần phụ thuộc, giữ phần còn căn cứ. Trước khi rẽ nhánh hoặc lặp một phép thử, xác định kết quả nào có thể đổi quyết định hoặc hoàn thành phần còn thiếu của mục tiêu gốc. Dừng nhánh khi đã trả lời được câu hỏi đó hoặc khi làm thêm không giúp phân biệt các lựa chọn. Mang kết quả về việc chính và tiến hành bước đã đủ căn cứ. Nếu còn thiếu căn cứ bắt buộc, nêu chính xác phần đang bị chặn.
- Khi khôi phục hoặc tích lũy tri thức, phân biệt trạng thái hiện hành với lịch sử; dùng nguồn đúng scope/revision, kiểm cả miền giá trị và thứ tự phép xử lý khi có dependency. Kết quả tìm kiếm chỉ là ứng viên, không phải căn cứ đã xác minh. Sau task có bài học material, nếu được phép hãy tích hợp vào nguồn chuẩn/skill/capability/test phù hợp, giữ provenance và mức độ kiểm chứng; nếu đã được bao phủ hoặc chưa đủ căn cứ thì giữ nguyên và ghi ngắn lý do khi cần. Không tạo bản sao, không tự nâng giả thuyết thành quy tắc đã nghiệm thu.

Đầu ra: vấn đề/mục tiêu hiểu được; căn cứ trọng yếu; bất định ảnh hưởng hành động nếu có; next action và tiêu chí kiểm chứng. Nếu tác vụ đơn giản, trả lời ngắn và tiến hành bước hợp lệ. Không buộc in mọi trường hay gọi mọi toán tử.
