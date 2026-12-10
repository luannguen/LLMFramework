# MEMORY — M22
Cập nhật: 2026-12-10. Trạng thái hiện hành, không phải bằng chứng độc lập.

## Mục tiêu
Bổ trợ LLM bằng bộ nhớ xuyên phiên, học nguyên lý từ công việc, kiểm chứng, tái sử dụng và hiệu chỉnh. Native-first, file-first; không xây lại suy luận hoặc runtime.

## Trạng thái
- Main điều phối; archive tham chiếu. D-0001..D-0013 theo phạm vi; ASM/1, ALG/1, MEMO/1 không đổi semantics. CASE/1, GEN/1 dùng hợp đồng hiện có. M17 progressive disclosure; scope guard từ M19.
- M22: khuyến khích LLM tự khám phá/khái quát khi có giá trị (REUSE §8–9); giả thuyết ≠ nguyên lý đã kiểm chứng. Mỗi nâng cấp review consolidation/quên theo MODEL §6; không bắt buộc ghi hay xóa mỗi lượt.
- PROC-CONSUMER-PREFLIGHT/2 candidate; 4/4 kiểm tra M21 trong cùng framework, chưa transfer độc lập. FarmMap observed_partial; VENA-PRODUCT reported_pending. GeneX hiệu quả do chủ dự án báo, chưa audit; không chạy benchmark tổng thể.
- MID v1: 8 entries/4 active/4 routes/2 memo/6000 ký tự. Không tự chuyển miền. Focus LLM-M18 nội bộ: kết hợp nguyên lý khi việc thật cần, kiểm chứng consolidation và học delta.
- ChatGPT: chủ dự án báo đã cài bootstrap; chưa kiểm ngoài Project. Portable manual M19 tại portable/memory-m17. Repo private theo CHECK 10/12; branch không phải ACL.
- Open: chưa chứng minh auto-load/reset vật lý, nén tổng quát, enforcement tự động, ghi đồng thời hoặc transfer liên dự án/model. Không tự mở task.

## Điều hướng
Đọc [AGENTS](AGENTS.md). Khi cần: [MID](memory/MID.json) → [INDEX](memory/INDEX.md) → MAP/record; [RECALL](tools/RECALL.md), [CONTEXT](tools/CONTEXT.md), [Bootstrap ChatGPT](tools/CHATGPT.md). [D-0013](memory/decisions/D-0013.md) ghi delta M22; lịch sử M17–M21 qua INDEX và Git, không nạp mặc định.
