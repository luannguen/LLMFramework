# MEMORY — M21
Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành, không phải bằng chứng độc lập.

## Mục tiêu
Bổ trợ LLM sẵn có bằng bộ nhớ xuyên phiên, học, truy xuất, hiệu chỉnh, phát hiện xung đột và tái sử dụng tri thức. Không xây lại suy luận; file-first, chưa xây runtime mới.

## Trạng thái
- Main điều phối; archive tham chiếu. D-0001..D-0012 hiệu lực theo phạm vi; ASM/1, ALG/1, MEMO/1 không đổi semantics. M17 progressive disclosure, caller-pinned snapshot, selective MID/section/memo guard; LLM-MID done.
- Chủ dự án báo GeneX phát hiện xung đột/tri thức lỗi thời, giảm sai sót lập trình; chưa audit độc lập. Chủ dự án chưa cần benchmark tiếp, ưu tiên học từ công việc.
- M18: lifecycle ở MODEL §6; CASE/1 ở REUSE §7 ghi ý tưởng → cân nhắc → quyết định → code → kiểm chứng → reuse. Case VENA C-FARMMAP observed_partial, chưa xác minh quyết định/code ảnh. Không là fact/procedure mới. Xem D-0009.
- MID v1 giữ giới hạn 8 entries/4 active/4 routes/2 memo/6000 ký tự. 3 VENA entries tái tạo từ snapshot mới; route/memo cũ loại khỏi hot store do revision đổi. VENA-PRODUCT reported_pending; không tự chuyển việc.
- M19: học phương pháp (REUSE §8), scope guard context.js; case lỗi contract consumer M18 đã ghi ở K-LLM, procedure candidate. Không ép ghi mỗi chat; no-change hợp lệ. [Bootstrap ChatGPT](tools/CHATGPT.md) đã chuẩn bị, chủ dự án báo đã cài, chưa kiểm ngoài Project. Portable add-on manual M19 lưu exact/template/starter trên nhánh portable/memory-m17.
- M20: GEN/1 profile mã sinh của procedure/rule (REUSE §9), tách invariant/binding/environment/interpreter/verification. Case bootstrap binding verified trong phạm vi text/manifest, procedure candidate; không ép nén hoặc suy fact thiếu nguồn.
- M21: native-first (REUSE §9), GEN/1 là hợp đồng lưu nguyên lý và điều kiện, không phải engine suy luận. PROC-CONSUMER-PREFLIGHT/2 candidate, kiểm hai consumer binding trên artifact Git thật (4/4 expected), chưa chứng minh transfer độc lập.
- Focus LLM-M18 (chỉ nội bộ dự án): M22 kết hợp nguyên lý khi việc thật cần; giữ scope/guard/verification. FarmMap chỉ nâng khi có evidence. Không tự mở task khác hoặc resume sai miền.
- Open: chưa auto-load, reset vật lý, cưỡng chế lifecycle, concurrent writes hay benchmark tổng thể. GitHub metadata kiểm 10/12: private/default main; không suy ra thời điểm đổi visibility hay ACL theo nhánh.

## Điều hướng
Đọc [AGENTS](AGENTS.md) tiếp theo. Sau đó chỉ mở theo intent: [MID](memory/MID.json), [INDEX](memory/INDEX.md), [RECALL](tools/RECALL.md), [CONTEXT](tools/CONTEXT.md). [D-0012](memory/decisions/D-0012.md) ghi delta M21; không nạp toàn văn MODEL/ALGEBRA/REUSE mặc định.
