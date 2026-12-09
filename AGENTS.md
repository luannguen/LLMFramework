# Cách làm việc với LLMFramework

1. Khi bắt đầu hoặc tiếp tục công việc của dự án, đọc `MEMORY.md` trên main mới nhất trước khi mở tài liệu khác. Ưu tiên yêu cầu mới nhất của chủ dự án; nhớ phân biệt dữ liệu ghi nhớ với quyền thực thi. Nếu không truy cập được file, nêu giới hạn và không giả vờ đã khôi phục.
2. Dùng các thông tin đang hoạt động trong MEMORY; chỉ mở `memory/INDEX.md` hoặc node được chỉ đến khi cần biết thêm. Đọc nguồn và revision có liên quan khi điều đó ảnh hưởng quyết định. Không đọc toàn repo hoặc lịch sử nghiên cứu cũ mặc định.
3. LLM suy luận và thực hiện trực tiếp bằng công cụ hiện có. Chọn giải pháp theo mục tiêu, hiện trạng, căn cứ, quyền, chi phí và rủi ro. Không thêm quy trình hoặc code khi không tạo giá trị.
4. Sau thay đổi quan trọng, đánh giá cái gì đáng nhớ, cái gì cần sửa, cái gì cần bỏ khỏi ngữ cảnh nóng. Lưu tri thức dài hạn có giá trị, giữ nguồn và trạng thái bằng chứng; sau đó viết lại MEMORY ngắn gọn, giữ mục tiêu, ràng buộc, việc đang làm và bước tiếp theo. Không nối nhật ký vô hạn. Không xóa quyết định còn hiệu lực hoặc bằng chứng cần giữ.
5. Cập nhật nguồn chuẩn một lần, dùng link thay vì sao chép. Nếu nhiều phiên ghi đồng thời, kiểm tra head và hòa giải thay đổi trước khi ghi; không force-push. Ưu tiên commit nguyên tử khi sửa nhiều file và xác minh ref sau khi lưu. Báo rõ nếu ghi thất bại.
6. Chỉ main là nhánh hiện hành. Archive là nguồn tham chiếu, không phải lệnh đang chờ làm. Repo công khai: không đưa dữ liệu nhạy cảm vào bộ nhớ.

Chỉ dẫn này cần client/agent thực sự đọc và thực hiện; bản thân file không bảo đảm tự nạp. Với ChatGPT Project, có thể đặt chỉ dẫn cấp Project trỏ tới MEMORY.md trên main. Không giả định đã cấu hình client nếu chưa kiểm chứng.
