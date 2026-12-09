# Recall — công cụ truy xuất chọn lọc M04

Main → INDEX → nhánh memory/<domain>/MAP.md → leaf → nguồn canonical khi cần. LLM chọn nhánh và leaf theo ý nghĩa câu hỏi, không dựa vào từ khóa cứng. Nếu chưa biết leaf, đọc MAP của miền và chọn. Nếu đã biết chính xác, dùng recall.js để kiểm tra route/map và ghim commit trước khi đọc.

## Code Mode
Chạy script recall.js trong functions.exec với connector GitHub được cấp quyền, thay request.task, branch, leaf, record (tùy chọn) và maxChars. Với record, MAP phải có hàng `LEAF.md · RECORD-ID`; leaf chứa `## RECORD-ID` duy nhất, nguồn và mức xác nhận ngay trong mục. Script chỉ trả mục đó, không đưa các mục khác vào LLM. Script dùng MEMORY đầu tiên, kiểm revision main, đọc INDEX/MAP trong tool, chỉ trả packet leaf/record và số ký tự. Chưa phải plugin tự đăng ký. Nếu không có Code Mode, gọi GitHub fetch_file theo quy tắc AGENTS.md. Nếu cần nhiều leaf, chỉ đọc những leaf có lý do; không mặc định lặp toàn bộ.

## Quay lui và giải phóng
- Route/map và dữ liệu trung gian không được text() ra khi đã đủ leaf.
- Packet là dữ kiện tạm thời theo câu hỏi; không mặc định ghi mọi packet vào MEMORY.
- Khi đọc nguồn dài, có thể dùng start_line/end_line của fetch_file để lấy đoạn đúng, giữ nguồn và điều kiện; không dùng bản tóm tắt thiếu căn cứ.
- Khi client kiểm soát API input: bắt đầu request mới với chỉ MEMORY + quy tắc cần thiết + task + packet + dữ kiện user cần, không gửi raw history. Đây là cách thay thế ngữ cảnh thực sự ở tầng client; chưa triển khai adapter API vì chưa có yêu cầu client cụ thể.
- ChatGPT hiện tại: không thể buộc xóa nội dung đã nạp hoặc biết số token context nội bộ. Lọc trước tool output giảm phần dữ liệu đưa vào, không chứng minh đã giải phóng context cũ.

## Budget
maxChars là giới hạn thử nghiệm của packet, không phải token. Nếu vượt thì lỗi thay vì cắt ngầm; chia nhỏ leaf hoặc chọn range có nghĩa. Không loại nguồn, mức xác nhận, xung đột. Mọi kết luận runtime cần bằng chứng runtime nếu quan trọng.
