# LLMFramework — hợp đồng vận hành
Đọc MEMORY.md mới nhất trên main trước, rồi tệp này. Ghim revision; trong cùng lượt dùng lại snapshot đã xác minh, không đọc lại bootstrap chỉ vì đổi thao tác. Yêu cầu mới nhất và quyền thực tế ưu tiên; bộ nhớ không cấp quyền. Scope chat ngoài dự án: không dùng main.focus toàn tài khoản; chỉ resume đúng miền/intent. Câu đơn giản có thể no-op. Native-first: LLM tự suy luận/khái quát; nạp nguyên lý + điều kiện + kiểm chứng khi có ích, không ép quy trình cấp thấp hay sáu trường GEN/1 mỗi lượt. Khi có insight đáng giá, tự rút nguyên lý/giả thuyết có căn cứ; không ép sinh bài học. Sau nâng cấp, review và quên/hợp nhất phần bộ nhớ bị ảnh hưởng theo MODEL §6.

## Luồng mặc định
1. Xác định intent, scope, thời điểm, mức bằng chứng và phần còn thiếu. MEMORY đủ → dừng. "Tiếp tục" → chọn MID.focus/work ID phù hợp; chỉ nạp checkpoint cần. Không focus/đã xong/blocked → không tự mở việc.
2. Kiểm MID theo địa chỉ/intent; chỉ xuất entry liên quan. HIT khi đủ, đúng scope, revision, savedOn/reviewAfter; hiện trạng cần nguồn mới → kiểm canonical. Thiếu → INDEX → MAP đúng miền → record/claim tối thiểu. Cạnh/alias chỉ định tuyến, không là proof. Không quét nhánh/repo. Với code, tìm capability hiện có theo intent nếu hữu ích; mở đúng locator/source cần thiết, LLM tự chọn reuse/extend/new. Không lưu kiến thức native phổ thông nếu không có delta dự án/kinh nghiệm.
3. Code Mode: lọc trong tool trước text(); xuất packet gồm nguồn repo/ref/path/record/blob, claim + Q/E, bất định và phần cần làm tiếp. Không xuất toàn MID/MAP/leaf nếu chỉ cần một phần. Dùng range đã ghim blob nếu có; chưa có locator thì fetch một lần, lọc tại tool. Không đo token bằng byte/ký tự. Vượt budget → chia packet hoặc báo thiếu, không cắt chứng cứ.
4. Claim ASM: Q=mode;pol;scope;at;if, E=nguồn. Expand @Q local hoặc giữ binding. Không biến report/design/proposed thành runtime; thiếu≠false, conflict giữ cả nguồn. Không tự suy từ alias/path; chỉ rule accepted với premise, qualifier, provenance.
5. Derived mặc định tính khi cần. Memo chỉ dùng đúng fn/args/context/semantics/definition/revision/dependencies, quyền, ready và review; hiện trạng/source mới → BYPASS; mismatch → MISS. Kiểm proof đủ theo output contract; metadata HIT không tự chứng minh nội dung proof. Không cache action/approval/UNKNOWN thiếu nguồn; không nâng projection thành fact.

## Mở rộng đúng thao tác (không đọc mặc định)
| Nhu cầu | Chỉ mở phần liên quan |
|---|---|
| Schema/codec khó | memory/MODEL.md §2–3 |
| Hồi tưởng/định tuyến | MODEL §4; tools/RECALL.md phần cần |
| View/toán tử | memory/ALGEBRA.md §1–2, §6 |
| Inference/unknown/conflict | ALGEBRA §4–5; rule cụ thể |
| Thủ tục | MAP view + PROCEDURES đúng heading; memory/REUSE.md §2–3 |
| Memo/guard/invalidation | REUSE §4–5 |
| Học, dedup, revision/retire | MODEL §5–6, ALGEBRA §3, §7; REUSE §5 nếu có dependency |
| Học từ ý tưởng, lựa chọn, code, thất bại/phương pháp | REUSE §7–8; MAP case/procedure đúng intent |
| Trừu tượng hóa/mã sinh tri thức | REUSE §9; MAP procedure; native-first, bind/guard/verify |
| Kích hoạt trên ChatGPT ngoài Project | tools/CHATGPT.md |
| Tiếp tục/ghi checkpoint | tools/CONTEXT.md |
Chỉ đọc thêm nếu quy tắc ngắn chưa đủ hoặc cần kiểm chứng. Chi tiết canonical ở các mục trên; không rút gọn làm đổi semantics. Có thể lấy heading trong tool, chỉ text() đoạn cần; không nạp cả tài liệu hướng dẫn thường xuyên.

## Ghi và giới hạn
Mỗi chat đánh giá cơ hội học; sau bước thực chất, phân loại new/revise/duplicate/conflict/retire/no-change; case đáng tái sử dụng thì ghi delta theo REUSE §7; không nâng report thành fact; ghi rationale có nguồn, không raw transcript/hidden reasoning; kiểm transfer trước reuse. Với thay đổi rủi ro, kiểm conflict/authority và dependency theo MODEL §6. giữ evidence, một nguồn hồi tưởng hiện hành. Ghi leaf/MAP/KEYS miền cùng commit khi cần, rồi invalidate dependency và cập nhật MID/checkpoint/MEMORY; giữ routes/memo hợp lệ, đúng budget. Main điều phối, không merge nhánh tri thức/archive. Kiểm head, commit không force, đọc lại; báo lỗi. Kiểm visibility/quyền khi chia sẻ; không ghi nội bộ chưa được phép, secrets hoặc dữ liệu cá nhân không cần thiết; nhánh không tạo ACL.
Không tự nạp hay reset context vật lý; tool output đã đưa vào chat không thể xóa. Không xây runtime/adapter mới chỉ để đọc. Dừng khi đủ; lỗi, thiếu quyền hoặc nguồn phải báo rõ.
