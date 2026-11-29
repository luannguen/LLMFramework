# Quy tắc làm việc — LLMFramework

1. Đọc README, docs/RESEARCH-STATE.md và tài liệu nghiên cứu liên quan trước khi tiếp tục.
2. Hiện tại R00: đặt vấn đề, thu thập bằng chứng, phản biện, chưa xây sản phẩm. Không tự chọn stack, kiến trúc, roadmap thực thi hoặc biến đề xuất cũ thành yêu cầu.
3. Phân biệt [OBS] quan sát đã có bằng chứng, [HYP] giả thuyết, [PROPOSAL] đề xuất, [DECISION] quyết định được chủ dự án xác nhận, [OPEN] chưa giải quyết, [RESULT] kết quả có thể tái lập.
4. Mỗi giả thuyết có phạm vi, đối chứng, điều kiện sai và thước đo. Không công bố mức cải thiện chưa đo.
5. Lưu tài liệu, thảo luận kỹ thuật, nguồn, kết quả dương/âm và code thực nghiệm (nếu được phép) vào Git; mỗi phiên cập nhật RESEARCH-STATE và nhật ký. Dùng commit có ý nghĩa, không force-push, giữ lịch sử, không tạo nhiều bản chuẩn mâu thuẫn.
6. Nguồn công khai cần link, ngày truy cập, giới hạn bằng chứng; phân biệt đọc tài liệu, audit source, chạy thử, benchmark. Không sao chép code bên ngoài khi chưa xem giấy phép.
7. Repo công khai: không commit secrets, dữ liệu thật, log nhạy cảm hoặc mã nguồn riêng tư chưa có phép. Thí nghiệm cô lập; không đụng production.
8. Đề xuất và phân tích bằng tiếng Việt; thuật ngữ kỹ thuật giữ tiếng Anh khi cần. Khi báo cáo commit, xác minh ref và ghi rõ điều chưa kiểm chứng.

9. D05: ưu tiên xây dựng và kiểm chứng lớp nhận diện vấn đề L01 trước các lớp sau. Đọc docs/foundation/L01-problem-foundation.md làm nguồn tham chiếu bản nháp duy nhất cho L01; không sao chép thành spec cạnh tranh. Áp dụng tỷ lệ thuận với rủi ro, ghi rõ điều đã biết/chưa biết, quyết định được phép tiếp theo và điều kiện mở lại. L01 chưa được nghiệm thu; không biến ví dụ, ngưỡng đề xuất hay giả thuyết thành chính sách bắt buộc của sản phẩm.

10. D07: Sau mỗi phiên có nội dung nghiên cứu, phân loại tri thức mới theo [hệ thống tri thức L01](docs/foundation/L01-knowledge-system.md). Tách loại mệnh đề, tình trạng bằng chứng và trạng thái phê duyệt. Không tự phong giả thuyết thực nghiệm hoặc nguyên tắc làm tiên đề/định luật/định lý. Cập nhật nguồn chuẩn theo phạm vi, liên kết ID và dependency, nhật ký và trạng thái; giữ phản chứng, kết quả âm, provenance và lịch sử thay đổi. Mã hóa ID tối thiểu cho tri thức có giá trị tái sử dụng, không biến mọi câu nói thành hồ sơ hành chính. Các ứng viên tiên đề hiện chưa được chủ dự án chấp thuận riêng.

11. D08: làm rõ mục đích trước giải pháp; giữ epistemic fallibility và khả năng sửa cả mô hình/tiên đề ứng viên. Không dùng quan sát cục bộ, đồng thuận hoặc thiếu phản chứng làm tiên đề. Khi evidence mới đến, phân biệt world change, revision of belief, model correction, policy change; revalidate claims phụ thuộc, không xóa lịch sử. Đọc L01-knowledge-operations.md cho phép biến đổi khái niệm (chưa phải API). Mục đích đề xuất tại README là working draft, chưa được owner xác nhận chi tiết. Không khởi tạo code vì danh sách operator.

12. D09: tiếp tục theo mục đích đã nêu, nghiên cứu logic, chân trị, hàm và điều kiện sử dụng. Đọc L01-logic-and-decision.md trước khi áp dụng trạng thái T/F/N/B. Đây là trạng thái hỗ trợ bằng chứng trong phạm vi, không phải phán quyết về thực tại hoặc người; không đồng nhất N với F, B với quyền thực hiện, merge evidence với OR, hoặc bảng chân trị với policy quyết định. Mọi rule cần semantics, scope, điều kiện và oracle. Chưa lựa chọn logic engine hoặc runtime; finite checks chỉ xác nhận tính chất toán tử đã nêu, không phải benchmark L01.
