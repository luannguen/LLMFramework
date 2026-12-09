# MEMORY — M02

Cập nhật: 2026-12-10 | Điểm vào duy nhất của trạng thái hiện hành trên main.
Đây là bản tổng hợp để khôi phục công việc, không phải bằng chứng độc lập.

## Mục đích và ràng buộc cốt lõi
- Xây hệ phụ trợ cho LLM mạnh có sẵn: nhớ xuyên phiên, truy xuất đúng lúc, hiệu chỉnh tri thức và học kinh nghiệm; không xây lại khả năng suy luận.
- Bộ nhớ ngắn hạn có giới hạn; bộ nhớ dài hạn tổ chức thành node liên kết, chỉ đọc khi cần. Không nghiên cứu kéo dài hoặc tạo công cụ khi chưa có giá trị thực tế.
- Phân biệt yêu cầu, quyết định, giả thuyết và kết quả kiểm chứng. Không tự cấp quyền; không ghi bí mật hoặc dữ liệu riêng tư vào repo công khai.

## Quyết định đang hiệu lực
- Chủ dự án yêu cầu chuyển hướng memory-first, lưu main cũ ở nhánh khác, dùng hướng mới làm main và áp dụng bộ nhớ ngay. Xem [D-0001](memory/decisions/D-0001.md).
- L01/L02 cũ là tài sản tham chiếu, không phải roadmap hiện hành. Chỉ truy xuất khi giúp giải quyết việc đang làm.

## Trạng thái và việc tiếp theo
- Đã áp dụng đọc M00 trên nhánh thử nghiệm; ngày 2026-12-10, trong cuộc trò chuyện mới, đọc thành công M01 trên main trước AGENTS.md theo chỉ dẫn trực tiếp của chủ dự án. Đã khôi phục mục tiêu, quyết định, trạng thái và bước tiếp theo mà không đọc archive hoặc node dài hạn. Đây là kiểm tra khôi phục có chỉ dẫn, chưa chứng minh tự nạp hay khả năng khôi phục khi không có ngữ cảnh bổ trợ.
- Main mới được thiết kế gọn với MEMORY, AGENTS, README, chỉ mục và node quyết định. Lịch sử cũ đã được xác minh lưu ở archive/l01-s68 trước khi chuyển main.
- Next: xử lý một yêu cầu thực tế của chủ dự án theo MEMORY và AGENTS; chỉ truy xuất node liên quan, thực hiện và hợp nhất bộ nhớ nếu có thay đổi quan trọng. Sau đó kiểm tra khôi phục trong phiên mới, đặc biệt khả năng tự nạp và tiếp tục đúng việc với ít ngữ cảnh bổ trợ. Chỉ bổ sung mẫu node/quy tắc truy xuất khi có nhu cầu, không dựng graph runtime trước.
- Open: chưa xác nhận tự nạp ở ChatGPT/client khác, chưa đo token/chi phí/chất lượng, chưa kiểm thử đồng thời. Ngân sách file thử nghiệm 1.500–3.000 token, điều chỉnh theo thực tế.

## Điều hướng
- [AGENTS.md](AGENTS.md): quy trình đọc–làm–hợp nhất–quên–ghi.
- [memory/INDEX.md](memory/INDEX.md): điểm vào đồ thị dài hạn và tài sản cũ.
- [D-0001](memory/decisions/D-0001.md): quyết định đổi hướng và lưu trữ baseline.

## Cách làm mới
Sau công việc có thay đổi quan trọng: ghi tri thức có giá trị vào đúng nguồn, xác minh liên kết, rồi thay nội dung MEMORY bằng trạng thái mới. Loại việc đã xong, trùng lặp và chi tiết có thể truy xuất khỏi ngữ cảnh nóng; không xóa bằng chứng. Không cập nhật chỉ để tăng phiên bản. Nếu ghi thất bại, báo rõ.
