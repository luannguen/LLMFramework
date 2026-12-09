# MEMORY — M04

Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành trên main; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, truy xuất đúng lúc, hiệu chỉnh và học kinh nghiệm. Không xây lại suy luận. Duy trì không gian cho suy luận bằng truy xuất chọn lọc, không nạp cả kho.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. Xem [D-0001](memory/decisions/D-0001.md).
- Repository đã được GitHub xác nhận private. Mỗi miền tri thức có nhánh `memory/<domain>`, file MAP.md và leaf nhỏ; một nguồn hồi tưởng hiện hành cho mỗi node. Nhánh không phải ranh giới bảo mật; không lưu secret, kiểm quyền dữ liệu khi chuyển nguồn.
- Truy xuất: xác định câu hỏi → định tuyến INDEX → MAP → leaf → nguồn gốc nếu cần → packet đủ dùng. Khi quay lui, giữ packet và provenance, bỏ nội dung trung gian khỏi đầu ra/phiên mới; không hứa xóa context đã nạp của ChatGPT.

## Hiện trạng và việc tiếp theo
- Đã học VENA từ sáu tài liệu canonical và trao đổi; chuyển node cũ thành các leaf trên `memory/vena`. Node cũ tại repo VENA là lịch sử. Có hiệu chỉnh mức xác nhận cho dữ kiện thiếu nguồn.
- `memory/llm` lưu bài học thực tế về trí nhớ LLM; quy tắc hoạt động nằm trên main/AGENTS.md.
- Công cụ thử nghiệm [recall.js](tools/recall.js) dùng GitHub connector trong Code Mode, lọc kết quả trước khi đưa vào LLM, ghim commit/blob, giới hạn ký tự. Không tự đăng ký công cụ trong ChatGPT.
- Next: kiểm chứng truy xuất chọn lọc bằng yêu cầu thực tế, so sánh packet với đọc node toàn phần; thử phiên mới chỉ nạp MEMORY + packet và dữ kiện người dùng cần thiết. Chỉ xây runtime quản lý context bên ngoài nếu cần reset thực sự.
- Open: chưa kiểm chứng tự nạp ở mọi phiên, token nội bộ, chất lượng qua phiên sạch, ghi đồng thời. Mục tiêu thử nghiệm MEMORY 1.500–3.000 token tối đa, ưu tiên ngắn hơn; packet theo độ phức tạp, không cắt mất nguồn hoặc bất định.

## Điều hướng
- [AGENTS.md](AGENTS.md): đọc–làm–hợp nhất–quên–ghi.
- [memory/INDEX.md](memory/INDEX.md): định tuyến nhánh tri thức và archive.
- [tools/RECALL.md](tools/RECALL.md): cách dùng công cụ và giới hạn.

## Làm mới
Sau thay đổi quan trọng, cập nhật leaf đúng nguồn, xác minh ref, viết lại MEMORY ngắn gọn. Giữ bằng chứng; loại chi tiết đã xong hoặc dư khỏi ngữ cảnh nóng, không xóa lịch sử. Nếu thất bại, báo rõ.
