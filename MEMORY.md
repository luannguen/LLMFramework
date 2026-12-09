# MEMORY — M17
Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành, không phải bằng chứng độc lập.

## Mục tiêu
Bổ trợ LLM sẵn có bằng bộ nhớ xuyên phiên, học, truy xuất, hiệu chỉnh và tái sử dụng tri thức. Không xây lại suy luận; file-first, chưa xây runtime mới.

## Trạng thái
- Main điều phối; archive chỉ tham chiếu. D-0001..D-0008 hiệu lực. ASM/1 (M14), ALG/1 (M15), MEMO/1 (M16) không đổi semantics.
- M16: VENA có 3 procedure, 1 seed memo lịch sử từ 4 claim/3 leaf; 3 base projections, 2 route hints. MID v1 giới hạn 8 entries/4 active/4 routes/2 memo, 6000 ký tự chung. VENA-PRODUCT reported_pending, chưa audit Base44.
- M17: progressive disclosure; AGENTS là hợp đồng vận hành ngắn, MODEL/ALGEBRA/REUSE chỉ mở phần cần. Cập nhật recall.js hiện có: caller-pinned snapshot, selective MID, section, range có guard, memo projection guard và metrics; không thêm tầng. Xem D-0008.
- LLM-MID done, không focus. Next: kiểm thử độc lập M17 trên chat/client sạch, so F01/F02 tách packet và đo token nếu client cung cấp. Không tự mở task hoặc chuyển VENA khi chỉ "tiếp tục".
- Open: hiệu quả token/thời gian và cache xuyên phiên chưa chứng minh; chưa có auto-load, reset vật lý, cưỡng chế tự động toàn bộ quy tắc, concurrent writes. Repo public, chưa audit phạm vi công khai.

## Điều hướng
Đọc [AGENTS](AGENTS.md) tiếp theo. Sau đó chỉ mở theo intent: [MID](memory/MID.json), [INDEX](memory/INDEX.md), [RECALL](tools/RECALL.md), [CONTEXT](tools/CONTEXT.md). Chi tiết semantics và mục cần đọc được định tuyến từ AGENTS; [D-0008](memory/decisions/D-0008.md) ghi thay đổi và bằng chứng M17.
