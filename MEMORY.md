# MEMORY — M14
Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, truy xuất đúng lúc, học và hiệu chỉnh tri thức; không xây lại suy luận. Chủ dự án yêu cầu nâng cấp mô hình trước, chưa kiểm thử hoặc xây công cụ mới.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. D-0001..D-0004 giữ hiệu lực; [D-0005](memory/decisions/D-0005.md) áp dụng [ASM/1 — MODEL](memory/MODEL.md) bên trong bộ nhớ dài hạn. Không tạo tầng lưu trữ mới.
- Repo public (đã xác minh 10/12/2026), chưa audit phạm vi công khai; không ghi thêm dữ liệu nội bộ chưa được phép. Nhánh không tạo ACL. Một nguồn hồi tưởng hiện hành, canonical là thẩm quyền.
- MEMORY → AGENTS; tiếp tục dùng MID.focus/checkpoint đúng work ID. Hồi tưởng ưu tiên MID đúng scope/revision/đủ nghĩa, nếu thiếu thì INDEX → MAP concept/edge → leaf/record/claim → evidence/nguồn. Cạnh có điều kiện, không duyệt bắc cầu; hash không là nghĩa. Lọc trước packet, dừng khi đủ.
- ASM: concept ID ổn định; claim có mode/polarity/scope/at/condition; E tham chiếu nguồn; KEYS fingerprint cho dedup; P0 prose/P1 compact/P2 dictionary tùy lợi ích. D0–D5, revision/conflict/retire; ghi dài hạn trước, cập nhật MAP/KEYS và MID/checkpoint sau. Không nạp hash/graph toàn bộ; xem MODEL khi cần.
- MID schema v1: 8 entries/4 active/4 route hints tối đa, tổng 6.000 ký tự. Route hints chỉ candidate/useful, kiểm revision và điều kiện; không tăng độ tin cậy claim.

## Trạng thái và bước tiếp theo
- M10–M12: khôi phục logic cùng chat/chat mới/Antigravity ở tầng đọc có điều kiện; script Code Mode chưa portable nguyên trạng. M13: nghiên cứu associative model và fixture cấu trúc, không phải benchmark LLM. Chi tiết K-LLM.
- M14: memory/vena chuyển 6 leaf sang 17 nhóm record, 56 claim + fingerprint, 13 recall edge; giữ P-FARM/P-QR/P-STORY/P-LINK và địa chỉ leaf, prose cũ chỉ lịch sử. MID 3 bản chiếu ghim revision mới, 2 route hints candidate; VENA-PRODUCT vẫn reported_pending, chưa audit Base44. Không thêm dữ liệu nghiệp vụ mới.
- LLM-MID done, không focus; không tự chuyển công việc. M14 áp dụng dữ liệu/quy ước, không thay recall.js/context.js, không chạy kiểm thử hành vi theo yêu cầu. Next: khi chủ dự án yêu cầu, kiểm chứng model mới đối chứng về hồi tưởng, chống trùng, nén, suy luận và hiệu chỉnh; không mặc định xây adapter/runtime.
- Open: chưa đo token/lợi ích thực tế/codec roundtrip thực thi, tự động chống trùng, ghi xuyên client/đồng thời, auto-load, context vật lý; không coi quy ước là cơ chế cưỡng chế.

## Điều hướng
- [AGENTS.md](AGENTS.md), [MODEL.md](memory/MODEL.md): vận hành.
- [MID.json](memory/MID.json), [CONTEXT.md](tools/CONTEXT.md), [context.js](tools/context.js): trạng thái/tiếp tục.
- [INDEX.md](memory/INDEX.md), [RECALL.md](tools/RECALL.md), [recall.js](tools/recall.js): truy xuất/hợp nhất.

Sau việc thực chất: hợp nhất tri thức có giá trị, cập nhật checkpoint/MID khi cần; kiểm head, commit không force, đọc lại. Báo rõ nếu ghi lỗi.
