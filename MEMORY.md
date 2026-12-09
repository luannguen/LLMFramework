# MEMORY — M15
Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, truy xuất đúng lúc, học, hiệu chỉnh và trừu tượng hóa tri thức; không xây lại suy luận. Ưu tiên kiến trúc/dữ liệu, chưa xây công cụ/runtime hoặc benchmark khi chưa được yêu cầu.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. D-0001..D-0004 giữ hiệu lực; [D-0005](memory/decisions/D-0005.md) áp dụng [ASM/1](memory/MODEL.md), [D-0006](memory/decisions/D-0006.md) áp dụng [ALG/1](memory/ALGEBRA.md) trên ASM; không tạo tầng lưu trữ mới.
- Repo public (đã xác minh 10/12/2026), chưa audit phạm vi công khai; không ghi thêm dữ liệu nội bộ chưa được phép. Nhánh không tạo ACL. Một nguồn hồi tưởng hiện hành; canonical là thẩm quyền.
- MEMORY→AGENTS; tiếp tục dùng MID.focus/checkpoint đúng work ID. Hồi tưởng ưu tiên MID đúng scope/revision/đủ nghĩa, nếu thiếu INDEX→MAP concept/view/edge→claim/evidence. Cạnh có điều kiện, không duyệt bắc cầu; sparse list tương đương ma trận hồi tưởng, không proof. Dừng khi đủ.
- ASM: ID ổn định, Q mode/pol/scope/at/if, E nguồn, KEYS fingerprint tuple mở rộng, P0/P1/P2 tùy lợi ích; @Q local factorization, expand trước hash/đọc, giữ binding hoặc mở rộng khi cắt packet. D0–D5, revision/conflict/retire; ghi dài hạn trước, cập nhật MAP/KEYS, dependency rồi MID/checkpoint.
- ALG: toán tử tập hợp/quan hệ có type/context; view/hàm chỉ refs, không copy kết quả; thiếu≠false, hỗ trợ dương/âm tách riêng, CONFLICT không suy tùy ý. Rule có căn cứ + premise/provenance; R-ID-SYM query-only strict identity; không tự suy từ path/alias/DRAFT hay mẫu hữu hạn. MODEL/ALGEBRA đọc khi cần.
- MID v1: 8 entries/4 active/4 route hints, tổng 6.000 ký tự. Hint chỉ candidate/useful, kiểm revision/điều kiện; không tăng confidence.

## Trạng thái và bước tiếp theo
- M10–M12: khôi phục logic cùng chat/chat mới/Antigravity ở tầng đọc có điều kiện; Code Mode chưa portable nguyên trạng. M13: nghiên cứu/fixture cấu trúc, không benchmark LLM. M14: ASM/1 trên 6 leaf VENA, 17 nhóm, 56 claim/fingerprint, 13 recall edge. Nghiên cứu K-LLM.
- M15: 11 @Q binding trong 10 nhóm, 6 view tham chiếu trong VENA MAP; giữ 56 claim/17 nhóm, fingerprint mở rộng khớp. Sáu leaf 17.994→17.674 B, giảm 320 B chưa tính MAP/tài liệu; không kết luận giảm token/tốc độ. MID 3 bản chiếu ghim revision mới, 2 route hints candidate; VENA-PRODUCT reported_pending, chưa audit Base44. Không thêm dữ kiện nghiệp vụ.
- LLM-MID done, không focus; M15 dữ liệu/quy ước, không thay recall.js/context.js. Next: khi chủ dự án yêu cầu, kiểm chứng M14/M15 đối chứng về hồi tưởng, chống trùng, nén, suy luận/hiệu chỉnh. Không tự mở task hoặc adapter/runtime.
- Open: chưa đo token/lợi ích, codec thực thi, tự động chống trùng/suy diễn, ghi xuyên client/đồng thời, auto-load, context vật lý. Không coi quy ước là cưỡng chế.

## Điều hướng
- [AGENTS.md](AGENTS.md), [MODEL.md](memory/MODEL.md), [ALGEBRA.md](memory/ALGEBRA.md): vận hành.
- [MID.json](memory/MID.json), [CONTEXT.md](tools/CONTEXT.md), [context.js](tools/context.js): trạng thái.
- [INDEX.md](memory/INDEX.md), [RECALL.md](tools/RECALL.md), [recall.js](tools/recall.js): truy xuất/hợp nhất.

Sau việc thực chất: hợp nhất tri thức có giá trị, cập nhật checkpoint/MID khi cần; kiểm head, commit không force, đọc lại. Báo rõ nếu ghi lỗi.
