# MEMORY — M16
Cập nhật: 2026-12-10. Điểm vào hiện hành; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, học, truy xuất, hiệu chỉnh, trừu tượng hóa và tái sử dụng tri thức; không xây lại suy luận. Ưu tiên kiến trúc/dữ liệu, chưa xây runtime mới.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. D-0001..D-0004 giữ hiệu lực; D-0005 [ASM/1](memory/MODEL.md), D-0006 [ALG/1](memory/ALGEBRA.md), [D-0007](memory/decisions/D-0007.md) [MEMO/1](memory/REUSE.md). Không tạo tầng lưu trữ mới.
- Repo public (đã xác minh 10/12/2026), chưa audit phạm vi công khai; không ghi thêm dữ liệu nội bộ chưa được phép. Nhánh không tạo ACL. Một nguồn hồi tưởng hiện hành; canonical là thẩm quyền.
- MEMORY→AGENTS; tiếp tục dùng MID.focus/checkpoint đúng work ID. Hồi tưởng MID đủ thì dừng; nếu cần derived/procedure, xem memo đúng key/context/revision hoặc INDEX→MAP concept/view/edge/procedure→claim/evidence. Cạnh có điều kiện, không proof; dừng khi đủ.
- ASM: ID, Q mode/pol/scope/at/if, E nguồn; KEYS fingerprint tuple mở rộng; @Q local expand trước đọc/hash; P0/P1/P2 tùy lợi ích. D0–D5 và revision/conflict/retire. ALG: toán tử có type/context, view chỉ refs, thiếu≠false, proof có rule/premise/provenance; R-ID-SYM query-only strict identity. Không suy từ alias/path/DRAFT hay mẫu hữu hạn.
- MEMO: base assertion khác procedure (contract/source/stop) và derived (projection/inference có lineage). Compute on demand mặc định. MID.memo tùy chọn, key gồm fn/args/context/semantics/definition/revisions; kiểm quyền/freshness/nguồn; mismatch→miss, current/source mới bypass lịch sử. Không cache action/approval/unknown thiếu nguồn. Ghi dài hạn trước, invalidate dependency rồi làm mới MID; không copy derived thành fact.
- MID v1: 8 entries/4 active/4 routes/2 memo, chung 6000 ký tự. Hint candidate/useful, memo admission seed/observed; không tăng confidence theo hit.

## Trạng thái và bước tiếp theo
- M10–M12: khôi phục logic qua chat/Antigravity đọc có điều kiện. M13 fixture cấu trúc; M14 ASM/1 6 leaf/17 nhóm/56 claim/fingerprint/13 recall edge; M15 11 @Q/10 nhóm, 6 view, leaf giảm 320 B nhưng MAP tăng. Chi tiết nghiên cứu K-LLM.
- M16: VENA thêm 3 procedure read-only, base/KEYS giữ nguyên. MID làm mới 3 base projections/2 route hints và seed 1 memo projection có proof 4 claim từ 3 leaf, lịch sử baseline, không phải runtime. VENA-PRODUCT reported_pending, chưa audit Base44; không thêm dữ liệu nghiệp vụ. 
- LLM-MID done, không focus; M16 dữ liệu/quy ước, giữ code hiện có. Next: chủ dự án mở chat mới kiểm thử read-only M16 (khôi phục, chọn thủ tục/derived, hit/miss, scope/conflict, dedup, chi phí). Chưa benchmark, không tự mở task hoặc chuyển sang VENA khi chỉ "tiếp tục".
- Open: chưa chứng minh lợi ích/token/tốc độ, cache hit xuyên chat, tự động dedup/inference/codec, ghi đồng thời/xuyên client, auto-load hoặc reset context vật lý; không coi quy ước là cưỡng chế.

## Điều hướng
- [AGENTS](AGENTS.md), [MODEL](memory/MODEL.md), [ALGEBRA](memory/ALGEBRA.md), [REUSE](memory/REUSE.md): chỉ đọc phần cần.
- [MID](memory/MID.json), [CONTEXT](tools/CONTEXT.md): trạng thái/tiếp tục.
- [INDEX](memory/INDEX.md), [RECALL](tools/RECALL.md): truy xuất/hợp nhất. Code Mode scripts hiện có không tự hiểu extension.
Sau việc thực chất: hợp nhất tri thức có giá trị, cập nhật MID/checkpoint khi cần; kiểm head, commit không force, đọc lại. Báo nếu ghi lỗi.
