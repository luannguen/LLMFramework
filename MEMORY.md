# MEMORY — M19
Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành, không phải bằng chứng độc lập.

## Mục tiêu
Bổ trợ LLM sẵn có bằng bộ nhớ xuyên phiên, học, truy xuất, hiệu chỉnh, phát hiện xung đột và tái sử dụng tri thức. Không xây lại suy luận; file-first, chưa xây runtime mới.

## Trạng thái
- Main điều phối; archive tham chiếu. D-0001..D-0010 hiệu lực theo phạm vi; ASM/1, ALG/1, MEMO/1 không đổi semantics. M17 progressive disclosure, caller-pinned snapshot, selective MID/section/memo guard; LLM-MID done.
- Chủ dự án báo GeneX phát hiện xung đột/tri thức lỗi thời, giảm sai sót lập trình; chưa audit độc lập. Chủ dự án chưa cần benchmark tiếp, ưu tiên học từ công việc.
- M18: lifecycle ở MODEL §6; CASE/1 ở REUSE §7 ghi ý tưởng → cân nhắc → quyết định → code → kiểm chứng → reuse. Case VENA C-FARMMAP observed_partial, chưa xác minh quyết định/code ảnh. Không là fact/procedure mới. Xem D-0009.
- MID v1 giữ giới hạn 8 entries/4 active/4 routes/2 memo/6000 ký tự. 3 VENA entries tái tạo từ snapshot mới; route/memo cũ loại khỏi hot store do revision đổi. VENA-PRODUCT reported_pending; không tự chuyển việc.
- M19: học phương pháp (REUSE §8), scope guard context.js; case lỗi contract consumer M18 đã ghi ở K-LLM, procedure candidate. Không ép ghi mỗi chat; no-change hợp lệ. [Bootstrap ChatGPT](tools/CHATGPT.md) đã chuẩn bị, cài đặt tài khoản và kiểm ngoài Project còn mở.
- Focus LLM-M18 (chỉ nội bộ dự án): M20 học từ việc thật và kiểm transfer; FarmMap chỉ nâng khi có evidence. Không tự mở task khác hoặc resume sai miền.
- Open: chưa auto-load, reset vật lý, cưỡng chế lifecycle, concurrent writes hay benchmark tổng thể. GitHub metadata kiểm 10/12: private/default main; không suy ra thời điểm đổi visibility hay ACL theo nhánh.

## Điều hướng
Đọc [AGENTS](AGENTS.md) tiếp theo. Sau đó chỉ mở theo intent: [MID](memory/MID.json), [INDEX](memory/INDEX.md), [RECALL](tools/RECALL.md), [CONTEXT](tools/CONTEXT.md). [D-0010](memory/decisions/D-0010.md) ghi delta M19; không nạp toàn văn MODEL/ALGEBRA/REUSE mặc định.
