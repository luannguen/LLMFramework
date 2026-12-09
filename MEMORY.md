# MEMORY — M09

Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành trên main; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, truy xuất đúng lúc, hiệu chỉnh và học kinh nghiệm. Không xây lại suy luận. Duy trì không gian cho suy luận bằng truy xuất chọn lọc, không nạp cả kho.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. Xem [D-0001](memory/decisions/D-0001.md) và [D-0002](memory/decisions/D-0002.md), [D-0003](memory/decisions/D-0003.md), [D-0004](memory/decisions/D-0004.md).
- Repository đã được GitHub xác nhận private. Mỗi miền tri thức có nhánh `memory/<domain>`, file MAP.md và leaf nhỏ (có record ID khi cần); một nguồn hồi tưởng hiện hành cho mỗi node. Nhánh không phải ranh giới bảo mật; không lưu secret, kiểm quyền dữ liệu khi chuyển nguồn.
- Truy xuất: MEMORY → MID (đúng địa chỉ, đủ nghĩa, revision/hạn review hợp lệ) → nếu thiếu INDEX → MAP → leaf/record → nguồn khi cần → packet đủ dùng. Nạp ngược: dài hạn → hợp nhất và quan hệ → MID chọn lọc → MEMORY. Khi quay lui, giữ packet và provenance, bỏ nội dung trung gian khỏi đầu ra/phiên mới; không hứa xóa context đã nạp của ChatGPT.

## Hiện trạng và việc tiếp theo
- Đã học VENA từ sáu tài liệu canonical và trao đổi; chuyển node cũ thành các leaf trên `memory/vena`. Node cũ tại repo VENA là lịch sử. Đã hiệu chỉnh mức xác nhận cho giá gói, báo cáo test và nhận định truy cập website thiếu bằng chứng.
- `memory/llm` lưu bài học thực tế về trí nhớ LLM; quy tắc hoạt động nằm trên main/AGENTS.md.
- Công cụ thử nghiệm [recall.js](tools/recall.js) dùng GitHub connector trong Code Mode, lọc kết quả leaf/record trước khi đưa vào LLM, ghim commit/blob, giới hạn ký tự. Đã kiểm chứng live trên GitHub với VENA/PRODUCT.md/P-QR: evidence 402 ký tự, packet 829 (node cũ 6.163); 5.475 ký tự điều phối không trả ra. Không phải số token. Chi tiết xem K-LLM. Không tự đăng ký công cụ trong ChatGPT.
- MID có 3 record VENA, 2 mục công việc; giới hạn thử nghiệm 8 bản chiếu, 4 việc, 6.000 ký tự. MAP VENA có 8 cạnh định tính theo intent. Live: P-QR hit không đọc INDEX/MAP/leaf (5 lần gọi GitHub), P-LINK miss đọc dài hạn (8 lần gọi); midView chọn đúng công việc VENA. 8/8 test IO mô phỏng pass, gồm revision/expiry/budget/dedup. Chi tiết K-LLM. Hợp nhất bài học dài hạn trước cập nhật MID.
- Context checkpoint theo work ID; MID.focus định tuyến việc tiếp tục. Công cụ context.js chọn đúng packet, plan checkpoint; khi nói tiếp tục đọc MEMORY, AGENTS rồi checkpoint, không nạp cả MID. Live resume đã chọn đúng LLM-MID, packet 2.113 ký tự, 5 lần gọi GitHub (không tính tải script/AGENTS), không đọc INDEX/MAP/leaf; 11/11 test IO mô phỏng pass. Chưa kiểm chứng chat mới. Kinh nghiệm lưu K-LLM.
- Next: thử phiên mới chỉ nạp MEMORY + quy tắc + packet và dữ kiện người dùng cần thiết; đánh giá tính đúng, mức đủ, chọn miền/record và lợi ích cache trên nhiều câu hỏi, đo token nếu client cho phép. Chỉ xây runtime quản lý context bên ngoài khi cần kiểm soát input thật.
- Open: chưa kiểm chứng tự nạp ở mọi phiên, token nội bộ, chất lượng qua phiên sạch, ghi đồng thời. Mục tiêu thử nghiệm MEMORY 1.500–3.000 token tối đa, ưu tiên ngắn hơn; packet theo độ phức tạp, không cắt mất nguồn hoặc bất định.

## Điều hướng
- [AGENTS.md](AGENTS.md): đọc–làm–hợp nhất–quên–ghi.
- [memory/MID.json](memory/MID.json): công việc hiện tại và bản chiếu chọn lọc; không mặc định nạp toàn file.
- [memory/INDEX.md](memory/INDEX.md): định tuyến nhánh tri thức và archive.
- [tools/CONTEXT.md](tools/CONTEXT.md): khôi phục/checkpoint cho yêu cầu tiếp tục.
- [tools/RECALL.md](tools/RECALL.md): cách dùng công cụ và giới hạn.

## Làm mới
Sau thay đổi quan trọng, cập nhật leaf đúng nguồn, xác minh ref, viết lại MEMORY ngắn gọn. Giữ bằng chứng; loại chi tiết đã xong hoặc dư khỏi ngữ cảnh nóng, không xóa lịch sử. Nếu thất bại, báo rõ.
