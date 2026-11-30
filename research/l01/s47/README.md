# S47 — Phân rã theo mục tiêu và invariant, không theo số dòng code
2026-11-30 | parent 267ba20a665e12aaaa86953e6f01482d030e2caf | L01/H12 OPEN

## Bài toán thật
S46 có capability xuất bản checkpoint; dùng lại cho S47 thay vì viết lại Git workflow. Trước khi reuse, xem đúng contract và source. AGENTS §13 yêu cầu tạo checkpoint mới, không ghi đè checkpoint cũ. [OBS] S46 chỉ kiểm tra checkpointPath không có trong cây cha; entries có thể chứa checkpoint khác đã tồn tại với mode 100644. Đây là lỗ hổng guard của helper, không phải sự cố đã xảy ra trên GitHub. Tác động: một batch vô tình chứa nội dung checkpoint cũ có thể qua guard và đi tới tạo tree. Caller review vẫn cần thiết; không gọi helper là policy enforcement hoàn chỉnh.

## Phân rã phụ thuộc (đề xuất phương pháp, không phải kiến trúc)
| Bài toán con | Input → output | Điều kiện ghép |
|---|---|---|
| Nhận diện công việc và phạm vi | Request, repo rules → action có căn cứ | LLM + L01, authority; không cache quyết định cũ |
| Tạo nội dung thay đổi | Frame, evidence → text batch được review | Không tự sinh checkpoint chỉ để thử tool |
| Xác định batch hợp lệ | Batch, checkpointPath, parent tree → admissible candidate | Bảo toàn lịch sử, đúng parent; guard cụ thể |
| Xuất bản candidate | Batch hợp lệ + parent → Git commit | Dùng lại GitHub API; không force |
| Kiểm chứng | Candidate và branch observation → kết quả có provenance | Nội dung/parent/tree đúng, ref quan sát khớp |
Phụ thuộc dữ liệu: 1 → 2 → 3 → 4 → 5; kiểm candidate nằm trước ref update bên trong 4. Nếu guard lỗi, chỉ sửa 3 rồi kiểm phần phụ thuộc, không viết lại 1/2/4/5. Đây là decomposition và composition theo contract; không mặc định là dynamic programming. DP cần bài toán con lặp có state đủ, recurrence và điều kiện tái sử dụng kết quả phù hợp. Với Git head/policy thay đổi, một kết luận ready hoặc kết quả side effect cũ không được memoize như hàm thuần. Reuse implementation khác reuse result. 

## Thay đổi cụ thể
Cập nhật cùng file research/l01/s46/checkpoint-transaction.mjs, giữ signature; thêm guard từ chối mọi path dưới docs/checkpoints/ khác checkpointPath trong batch. Phạm vi là đúng một checkpoint mới theo D11; không tạo bản helper song song. Không mở rộng thành Git framework. 
[RESULT] Dùng adapter giả trong JS isolate, chặn ngay ở lời gọi create_tree, không ghi Git thật khi probe:
- Source S46 nguyên bản với checkpoint cũ bổ sung: {"extraPath":"docs/checkpoints/L01-S46.md","attemptedWrites":["create_tree"],"error":"MOCK_STOP_BEFORE_WRITE"}.
- Source sửa: [{"extraPath":"docs/checkpoints/L01-S46.md","attemptedWrites":[],"error":"Additional checkpoint path is forbidden: docs/checkpoints/L01-S46.md"},{"extraPath":"docs/checkpoints/L01-S48.md","attemptedWrites":[],"error":"Additional checkpoint path is forbidden: docs/checkpoints/L01-S48.md"},{"extraPath":null,"attemptedWrites":["create_tree"],"error":"MOCK_STOP_BEFORE_WRITE"}].
Ba control sau sửa: reject old checkpoint, reject additional new checkpoint, valid batch đến first write sentinel. Kịch bản mô phỏng chỉ chứng minh guard/luồng control này; không chứng minh server sẽ chấp nhận overwrite, không có incident thực tế và không phải benchmark LLM. [Regression script](checkpoint-batch-regression.mjs) dùng helper tại revision chứa S47; có thể chạy Node ESM, nhưng phiên này chạy function bodies trong JS isolate, không chạy Node CLI.
Publish chính S47 bằng helper đã sửa với batch thực được review, candidate content verification và expected-head non-force. Git provenance là bằng chứng cho thành công đường thật khi kết quả được xác minh. Không có thay đổi checkpoint lịch sử; chỉ bổ sung S47. Các rủi ro khác chưa audit (path ancestor collision, transport failure, concurrent update, secret/semantic review); không tuyên bố production safe.

## Tri thức tái sử dụng
- Tách subproblem theo mục tiêu, input/output, dependency và invariant có hậu quả; không tách mọi bước thành module.
- Chỉ tái sử dụng kết quả nếu premise và context còn hiệu lực; với mutation dùng lại quy trình có guard, không dùng lại kết quả thực thi cũ.
- Khi một capability sai contract, revise phần gây sai, giữ scope và evidence còn hiệu lực. OP06/09/11/13/14 là khái niệm tham chiếu, không thêm toán tử.
[PROPOSAL] Tiếp theo nghiên cứu nhận diện subproblem tương đương theo contract và state, phân biệt reuse trực tiếp với specialize/compose; ưu tiên bài toán thật, không tạo thêm helper hoặc test nếu không có gap. Không xem S47 là nghiệm thu L01 hay mở L02. D01–D13, P0–P4/H12 OPEN, E-B paused. 
