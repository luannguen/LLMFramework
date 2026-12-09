# Recall + consolidation (M17 — tham chiếu theo nhu cầu)
Đọc MEMORY trước. Nếu cần, dùng MID; LLM chọn địa chỉ bằng nghĩa câu hỏi, không phải matching tự động. Active work chỉ trả phần cần tiếp tục. Nếu chưa biết địa chỉ, lấy key/active liên quan hoặc INDEX/MAP tối thiểu. Mid-hit chỉ khi địa chỉ đúng, nội dung đủ, asOf trước reviewAfter, branch head khớp. Nếu cần trạng thái hiện tại từ nguồn, đặt requireSource=true và đọc canonical tiếp; revision GitHub không chứng minh nguồn ngoài repo chưa đổi.

## Schema MID (v1)
`{schema:1, updatedOn, active:[], entries:[], focus?}`; `active` chứa `{id,domain,state,goal,next}`; `entries` chứa `{key,source,evidence,savedOn,reviewAfter}`; `focus` tùy chọn, trỏ đến ID trong active khi có việc hiện hành. Không đoán tên khóa. `source` gồm repo, branch, commit, path, record (có thể null), blob. Chỉ xuất phần cần thiết; JSON compact khi phù hợp. Client khác Code Mode có thể triển khai IO tương đương, không được giả định script chạy nguyên trạng.

## ASM/1 (M14)
Theo [MODEL](../memory/MODEL.md). Record heading và Nguồn: giữ tương thích cú pháp v1; chọn claim và E trước khi trả packet, không đọc KEYS cho recall. `MID.routes` tùy chọn (tối đa 4, chung budget), chỉ gợi ý có điều kiện/revision. Record mode trả cả record; agent lọc claim và codec theo MODEL nếu cần. Dùng công cụ sẵn có để lọc/giải mã theo MODEL. Sau planMid, duyệt lại route hints còn hợp lệ từ MID cũ (nếu có) rồi tính lại budget; script cũ không tự giữ routes. Không coi việc đọc được ASM là đã nghiệm thu.

## ALG/1 (M15)
Theo [ALGEBRA](../memory/ALGEBRA.md); nếu cần dùng view/REF, FILTER, UNION, JOIN có type/scope; CHECK nguồn. @Q là binding local, expand trước fingerprint/DCT, giữ definition khi cắt record hoặc expand. Hash/KEYS tính trên tuple mở rộng. Unknown/conflict theo support context; rule/proof mới chỉ có căn cứ, không suy diễn từ recall edge. MAP là sparse edge list, không cần dense matrix. View không copy fact, cache/hint kiểm revision; cập nhật dependency trước MID. Recall trả record text; agent xử lý ALG/1 bằng công cụ hiện có; không coi đó là runtime inference.

## MEMO/1 (M16)
Theo [REUSE](../memory/REUSE.md): `MID.memo` tùy chọn (tối đa 2, chung 6000 ký tự), khác base entries/routes. Chỉ match đúng fn/args/context/semantics/definition/revision/freshness/quyền; nếu cần nguồn mới hoặc hiện trạng, bypass memo lịch sử. Chọn procedure/view, compute on demand mặc định; projection/inference có proof, không ghi thành base. Khi planMid tái tạo MID, Agent phải duyệt routes/memo còn hợp lệ, kiểm lại budget; planMid không tự giữ memo. Không gia hạn TTL theo hit, không cache UNKNOWN thiếu nguồn hay quyết định thực thi.

## Code Mode — chọn đúng mode
Không mặc định nạp cả recall.js vào LLM chỉ để làm một truy xuất đơn giản; có thể gọi connector và lọc trong Code Mode trực tiếp. Script là helper hiện có, không auto-register. Khi client cho phép thực thi script mà không nạp source, ưu tiên cách đó; chỉ thực thi code đã kiểm tra.
- Bootstrap: MEMORY rồi AGENTS; nếu đã xác minh snapshot, truyền `bootstrap:{ref,memoryBlob}` cho read-only modes. Đây là snapshot do caller xác nhận, không phải kiểm head main mới mỗi lần. Khi ghi phải kiểm lại head.
- `midView`: {domain?,id?,key?,includeMemo?,memoId?,bootstrap?,maxChars}; chỉ active/address, memo metadata opt-in, không trả evidence/result.
- `recall`: {task,branch,leaf,record?,asOf,maxChars,bypassMid?,requireSource?,bootstrap?,locator?}; locator={blob,start,end} bao gồm heading record và heading kế tiếp. Nếu không khớp blob/boundary hoặc record cuối không có heading tiếp, fallback full fetch; không tự tạo index thứ hai. bypassMid/requireSource bỏ hẳn đọc MID; range fallback trả lý do nếu blob/boundary lệch hoặc lỗi đọc. requireSource chỉ gắn cờ cần canonical, không tự audit.
- `section`: {ref,path,headings:["## 5."],maxChars}; exact heading hoặc prefix + space, phải duy nhất; toàn file được fetch trong tool, chỉ xuất phần chọn. Nếu biết line range được ghim blob thì dùng connector start_line/end_line trực tiếp. Không giả định range giảm bytes truyền từ GitHub backend.
- `memo`: {id,domain,fn,args,context,semantics,asOf,maxChars,bootstrap?,requireSource?,bypassMemo?}; projection MEMO/1, so signature có kiểu, state/date/head, kiểm definition và premise blob qua tree metadata. Không hỗ trợ proof inference/cross-domain/rule ngoài domain → MISS. Current/source/explicit bypass → BYPASS. HIT là metadata guard: chỉ trả result/limits/proof; agent phải kiểm proof đủ theo output contract, không dùng nếu thiếu lineage. Quyền phải còn hiệu lực qua connector; không cache quyền. Guard không kiểm lại nội dung canonical bên ngoài Git.
- `planMid`: giữ contract cũ; proposal không ghi, agent phải duyệt routes/memo, focus và budget.
- Output `{result,metrics}`: file_reads, head_reads, tree_reads, ranges, file_content_bytes (UTF-8 content connector trả), metadata_content_bytes (JSON reserialize tree, không raw wire), output_json_bytes (result JSON compact, không envelope). Không phải token hoặc bytes mạng. Đo bytes bằng encodeURIComponent, không cần TextEncoder.
- Dùng `git/ref/heads/memory/vena` cho branch slash; tránh endpoint /branches/ với %2F nếu connector không hỗ trợ.

## Nạp hai chiều
1. Xác định claim, phạm vi, thời điểm, nguồn và mức xác nhận; chỉ lưu khi có giá trị tái sử dụng hoặc cần tiếp tục việc.
2. Đọc record gần nhất, chọn new/revise/duplicate/conflict/retire. Duplicate cùng nghĩa/phạm vi không tạo record; revision giữ ID; conflict giữ nguồn và trạng thái chưa giải quyết; retire không xóa bằng chứng. Số lần nhắc không tăng độ tin cậy.
3. Lưu ở nhánh miền, cập nhật MAP/cạnh có loại, điều kiện, relevance HIGH/MEDIUM. Dùng địa chỉ nguồn thay copy record. Kiểm head, commit, đọc lại. Chỉ đi cạnh có ích, không traversal tự động.
4. Đổi mode thành planMid; request {asOf,reviewAfter,active:[{id,domain,state,goal,next}],select:[{branch,leaf,record?}]}. Chọn toàn bộ tập bản chiếu muốn giữ. Script đọc lại từ long-term đã commit, dedup địa chỉ, giới hạn 8 entries/4 active/6000 ký tự. Trả proposal, không ghi; duyệt phần bị loại, giữ việc chưa xong. Nếu quá budget, chọn lại, không cắt nguồn.
5. Commit MID.json và MEMORY cùng một main commit với expected head = baseRef. Nếu head đổi, lập plan lại. Nếu long-term đổi sau plan, mid-hit bị vô hiệu. Không atomic xuyên nhánh: ghi long-term trước, cache sau. Nếu fail báo rõ và retry từ nguồn.

## Quên
Bỏ bản chiếu không cần thiết khỏi MID, không xóa record nguồn. Packet chỉ trả nội dung cần; dữ liệu trung gian không text() ra. ChatGPT không thể xóa context đã nạp; client/API mới có thể dựng request không kèm raw history.
