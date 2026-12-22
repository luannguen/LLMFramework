# CASE/1 · Phương pháp

## C-JOURNEY-HANDOFF
- v1 · 2026-12-22 · idea · áp dụng khi một ý định đi qua nhiều màn hình, vai trò hoặc bước bất đồng bộ.
- Vấn đề. Kiểm riêng từng nút có thể bỏ sót việc mất ngữ cảnh giữa người khởi tạo và người tiếp nhận. Mục tiêu là chứng minh mỗi bước tạo ra kết quả có thể tìm lại.
- Lựa chọn. Danh mục tính năng giúp kiểm độ phủ. Bổ sung một hành trình mẫu với mã giả lập ổn định để đối chiếu người nhận, trạng thái và hành động tiếp theo. Chi phí tăng theo số trạng thái, nên ưu tiên nhánh rủi ro trước.
- Phương pháp đề xuất, chưa là quy tắc sản phẩm. Tại mỗi điểm chuyển, ghi tác nhân, ý định, đối tượng, điều kiện, dữ liệu ghi, nơi đọc lại, người xử lý và cách khôi phục. Tách quyền xem, quyền thao tác và điều kiện hoàn tất. Đối chiếu toàn bộ trạng thái hợp lệ với từng màn hình liên quan.
- Kiểm chứng cần có. Thử quay lại, tải lại, gửi lại, đổi người xử lý, đóng và thu hồi trên dữ liệu giả lập có quyền. Định nghĩa trạng thái kết thúc và trường hợp ẩn có chủ đích. Trạng thái không có nơi tiếp nhận cần được giải thích. Một luồng chỉ đọc có thể kết thúc ngay khi người xem nhận đủ thông tin.
- Giới hạn. Chưa kiểm tính tổng quát. Không suy ra hành vi thực tế hay quyết định kinh doanh từ mẫu này. Bằng chứng triển khai riêng nằm ngoài phạm vi bản ghi.
- Nguồn: Đề xuất phương pháp tổng quát ngày 2026-12-22, áp dụng cấu trúc luannguen/LLMFramework@71f2acc40f1258a74b561445eda1e84039e00ce7 · memory/REUSE.md §7. Không dùng làm chứng cứ của ứng dụng.
