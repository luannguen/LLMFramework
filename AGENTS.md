# LLMFramework — hợp đồng vận hành
Đọc MEMORY.md trên main rồi tệp này; ghim revision, dùng lại snapshot đã xác minh trong cùng lượt. Yêu cầu mới nhất, scope và quyền thực tế ưu tiên; memory không cấp quyền. LLM tự suy luận, chọn cách làm, chọn điều đáng học; LF chỉ bổ sung bộ nhớ. Câu đơn giản có thể no-op.

## Đọc và làm
1. Xác định intent/miền và phần còn thiếu. Chỉ resume work ID/focus đúng scope khi thực sự tiếp tục; không tự mở việc khác. MEMORY đủ thì dừng. Nếu cần tri thức, chọn MID đủ, đúng địa chỉ/revision/reviewAfter; nếu thiếu → INDEX → MAP → record nhỏ nhất. Yêu cầu hiện trạng hoặc nguồn mới → CHECK canonical. Không quét toàn kho mặc định.
2. Với code, tìm capability hiện có khi hữu ích, mở locator/source cần thiết; LLM chọn reuse/extend/new theo điều kiện. Memory miss không là bằng chứng module không tồn tại. Không nạp kiến thức native phổ thông hoặc ép suy luận cấp thấp.
3. Lọc tool output trước khi đưa vào context (nhiều record dùng `recallMany`, câu hẹp không đọc cả leaf/checkpoint ngoài intent); giữ repo/ref/path/record/blob, claim + Q/E (expand hoặc giữ binding), uncertainty. Alias/edge không là proof; không nâng report/design thành runtime; thiếu ≠ false; giữ conflict. Chỉ suy bằng rule accepted đúng premise/scope. Derived tính khi cần; memo dùng đúng fn/args/context/semantics/version/dependency/quyền/freshness và proof; mismatch → MISS/BYPASS. Không cache approval/action/UNKNOWN thiếu nguồn.
4. Nếu có insight đáng giá, LLM tự rút nguyên lý/giả thuyết và kiểm chứng. Không bắt xuất sáu trường GEN/1 mỗi lượt hay tạo bài học bắt buộc.

## Mở thêm khi cần
| Nhu cầu | Nơi đọc |
|---|---|
| Kiến trúc, schema, lifecycle, quên | MODEL §1–6 (chọn mục) |
| Hồi tưởng, locator, budget | MODEL §4; tools/RECALL.md |
| View/rule/proof/conflict | ALGEBRA §1–7 (chọn mục) |
| Procedure/memo/invalidations | REUSE §2–5 |
| Case/học/nguyên lý/capability | REUSE §7–9; MAP miền |
| Tiếp tục/checkpoint | tools/CONTEXT.md |
| Cài ChatGPT | tools/CHATGPT.md |
Chỉ mở đoạn cần, không nạp toàn handbook. Không đo token bằng byte/ký tự; nếu vượt budget, chia packet hoặc báo thiếu, không cắt chứng cứ.

## Ghi và tiến hóa
**Gate chống lặp lỗi (M25):** trước khi publish record/MAP, chạy `tools/recall.js` mode `preflight` trên đúng draft (CASE/1 kể cả sửa nhỏ); FAIL/PARTIAL hoặc chưa chạy consumer → không nhận đã qua gate, không publish phần máy đọc chưa hợp lệ. Checkpoint dùng `context.js` validate/plan. Sau commit miền, `refreshMid` và review checkpoint/dependencies; giữ TTL, không tự đổi revision hoặc bỏ memo/route. Recheck head + đúng bytes trước ghi, đọc lại và chạy lại consumer. Chi tiết ở tools/RECALL.md; không cần đọc case lịch sử mỗi lần.
Sau bước thực chất, đánh giá new/revise/duplicate/conflict/retire/no-change. Chỉ lưu delta có ích, không raw transcript/hidden reasoning, secret, dữ liệu cá nhân hoặc nội bộ trái quyền. Ghi một nguồn hiện hành, evidence, scope, điều kiện; case/GEN có căn cứ, không promote máy móc. Sau nâng cấp review consolidation/quên phần bị ảnh hưởng, không xóa lịch sử cần thiết. Kiểm conflict/authority/dependency theo MODEL §6, REUSE §5; cập nhật leaf/MAP/KEYS nếu cần, rồi MID/checkpoint đúng budget và scope. Kiểm head, commit không force, đọc lại; không tuyên bố atomic xuyên nhánh. Main điều phối, không merge nhánh tri thức/archive; branch không phải ACL. Không tự nạp hoặc reset context vật lý; tool output đã vào chat không thể xóa. Không xây runtime để thay LLM. Dừng khi đủ; báo thiếu quyền/nguồn/lỗi.
