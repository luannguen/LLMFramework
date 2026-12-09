# Recall + consolidation (M16)
Đọc MEMORY trước. Nếu cần, dùng MID; LLM chọn địa chỉ bằng nghĩa câu hỏi, không phải matching tự động. Active work chỉ trả phần cần tiếp tục. Nếu chưa biết địa chỉ, lấy key/active liên quan hoặc INDEX/MAP tối thiểu. Mid-hit chỉ khi địa chỉ đúng, nội dung đủ, asOf trước reviewAfter, branch head khớp. Nếu cần trạng thái hiện tại từ nguồn, đặt requireSource=true và đọc canonical tiếp; revision GitHub không chứng minh nguồn ngoài repo chưa đổi.

## Schema MID (v1)
`{schema:1, updatedOn, active:[], entries:[], focus?}`; `active` chứa `{id,domain,state,goal,next}`; `entries` chứa `{key,source,evidence,savedOn,reviewAfter}`; `focus` tùy chọn, trỏ đến ID trong active khi có việc hiện hành. Không đoán tên khóa. `source` gồm repo, branch, commit, path, record (có thể null), blob. Chỉ xuất phần cần thiết; JSON compact khi phù hợp. Client khác Code Mode có thể triển khai IO tương đương, không được giả định script chạy nguyên trạng.

## ASM/1 (M14)
Theo [MODEL](../memory/MODEL.md). Record heading và Nguồn: giữ tương thích cú pháp v1; chọn claim và E trước khi trả packet, không đọc KEYS cho recall. `MID.routes` tùy chọn (tối đa 4, chung budget), chỉ gợi ý có điều kiện/revision. Script hiện tại chưa hiểu claim-level, codec hoặc route; record mode vẫn trả cả record. Dùng công cụ sẵn có để lọc/giải mã theo MODEL. Sau planMid, duyệt lại route hints còn hợp lệ từ MID cũ (nếu có) rồi tính lại budget; script cũ không tự giữ routes. Không coi việc đọc được ASM là đã nghiệm thu.

## ALG/1 (M15)
Theo [ALGEBRA](../memory/ALGEBRA.md); nếu cần dùng view/REF, FILTER, UNION, JOIN có type/scope; CHECK nguồn. @Q là binding local, expand trước fingerprint/DCT, giữ definition khi cắt record hoặc expand. Hash/KEYS tính trên tuple mở rộng. Unknown/conflict theo support context; rule/proof mới chỉ có căn cứ, không suy diễn từ recall edge. MAP là sparse edge list, không cần dense matrix. View không copy fact, cache/hint kiểm revision; cập nhật dependency trước MID. Công cụ cũ chỉ trả record text, Agent xử lý ALG/1 bằng công cụ hiện có; chưa chạy kiểm thử tương thích/hành vi.

## MEMO/1 (M16)
Theo [REUSE](../memory/REUSE.md): `MID.memo` tùy chọn (tối đa 2, chung 6000 ký tự), khác base entries/routes. Chỉ match đúng fn/args/context/semantics/definition/revision/freshness/quyền; nếu cần nguồn mới hoặc hiện trạng, bypass memo lịch sử. Chọn procedure/view, compute on demand mặc định; projection/inference có proof, không ghi thành base. Khi planMid tái tạo MID, Agent phải duyệt routes/memo còn hợp lệ, kiểm lại budget; script cũ không tự hiểu hoặc giữ memo. Không gia hạn TTL theo hit, không cache UNKNOWN thiếu nguồn hay quyết định thực thi.

## Code Mode
Chạy recall.js với request {task,branch,leaf,record?,asOf,maxChars,bypassMid?,requireSource?}. Ngày ISO hiện tại do client cung cấp. Packet trả route, reason, provenance, evidence, cờ source_verification_required. Ký tự không phải token. Chưa tự đăng ký plugin. Để khôi phục công việc hoặc tìm địa chỉ trong MID, đổi mode thành midView; request {id?,domain?,maxChars}. id chỉ trả công việc khớp; domain lọc công việc và địa chỉ, không trả nội dung evidence. Đây là checkpoint nhớ lại, không phải xác nhận runtime.

## Nạp hai chiều
1. Xác định claim, phạm vi, thời điểm, nguồn và mức xác nhận; chỉ lưu khi có giá trị tái sử dụng hoặc cần tiếp tục việc.
2. Đọc record gần nhất, chọn new/revise/duplicate/conflict/retire. Duplicate cùng nghĩa/phạm vi không tạo record; revision giữ ID; conflict giữ nguồn và trạng thái chưa giải quyết; retire không xóa bằng chứng. Số lần nhắc không tăng độ tin cậy.
3. Lưu ở nhánh miền, cập nhật MAP/cạnh có loại, điều kiện, relevance HIGH/MEDIUM. Dùng địa chỉ nguồn thay copy record. Kiểm head, commit, đọc lại. Chỉ đi cạnh có ích, không traversal tự động.
4. Đổi mode thành planMid; request {asOf,reviewAfter,active:[{id,domain,state,goal,next}],select:[{branch,leaf,record?}]}. Chọn toàn bộ tập bản chiếu muốn giữ. Script đọc lại từ long-term đã commit, dedup địa chỉ, giới hạn 8 entries/4 active/6000 ký tự. Trả proposal, không ghi; duyệt phần bị loại, giữ việc chưa xong. Nếu quá budget, chọn lại, không cắt nguồn.
5. Commit MID.json và MEMORY cùng một main commit với expected head = baseRef. Nếu head đổi, lập plan lại. Nếu long-term đổi sau plan, mid-hit bị vô hiệu. Không atomic xuyên nhánh: ghi long-term trước, cache sau. Nếu fail báo rõ và retry từ nguồn.

## Quên
Bỏ bản chiếu không cần thiết khỏi MID, không xóa record nguồn. Packet chỉ trả nội dung cần; dữ liệu trung gian không text() ra. ChatGPT không thể xóa context đã nạp; client/API mới có thể dựng request không kèm raw history.
