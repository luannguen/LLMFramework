# S52 — Bài toán phần mềm cô lập: từ list sản phẩm tới tái sử dụng cho đơn hàng
2026-11-30 | parent 0d4b6f9cd82b865748cad73d4008401d4e4a4356 | R00 / L01 / H12 OPEN

## Scope and problem frame
[PROPOSAL] Owner yêu cầu tiếp tục, không chỉ định dự án hay task mới. Chọn một lát cắt synthetic từ A1 (CRUD/list lặp) trong docs/research/R00-evaluation.md và phản biện generator R00-hypotheses §3. Không coi đây là yêu cầu nghiệp vụ thật của owner, production task hoặc phê duyệt L02/stack. Không đọc/sửa repo khác. Dùng bản thực hành L01 v0.2.0 như hướng dẫn trong phiên hiện tại, không chạy model độc lập hay kích hoạt client.

Goal: cung cấp query đọc danh sách sản phẩm rồi đơn hàng có scope tenant, pagination ổn định theo id tăng dần trên fixture tĩnh, projection theo entity, giới hạn page size 1–100, giá trị query bind bằng parameter. Hai tenant có id trùng; order có internal_note không thuộc output. Acceptance do assistant đặt trước từng implementation increment; tests cùng tác giả, không holdout. Contract giới hạn: DB SQLite in-memory, id nguyên dương duy nhất trong tenant, after nguyên không âm, tenant_id chuỗi không rỗng được caller đáng tin cung cấp, không có concurrent changes. Không nhận identity/tenant từ request chưa kiểm quyền; scope filter không phải authentication/authorization/RLS. Không yêu cầu CRUD đầy đủ, HTTP endpoint, sort/filter tùy ý, transaction snapshot hoặc performance benchmark.

## Solution decision and actual implementation
Tận dụng Python sqlite3 và unittest hiện có, không viết query engine, ORM, generator hay dependency mới. 
- Increment 1: list_products dùng truy vấn cố định, bound values, guard pagination; chưa tạo generic abstraction khi chỉ có một use case. Chạy 4 test product: scope, pagination, bound tenant, invalid arguments. 4/4 OK.
- Increment 2: yêu cầu synthetic thêm list_orders với cùng scope/pagination contract nhưng projection khác. Tách phần bất biến thành _list_scoped; giữ list_products signature và behavior trên test, thêm list_orders. Tên bảng/cột từ allowlist cố định nội bộ, không phải input người dùng; tất cả giá trị truy vấn bound. Không sinh file code cho mỗi entity, không giữ hai implementation cạnh tranh. 
- [Source](scoped_list.py), [tests](test_scoped_list.py). Chạy thật trong môi trường cô lập Python 3.13.5, SQLite 3.46.1: python -m unittest -v (từ thư mục này), cuối 7/7 test method OK, gồm 4 product regression và 3 order. test_invalid_arguments và test_order_invalid_arguments_and_bound_tenant có subtests. Không tính mỗi assertion/subtest là test độc lập. Stage 1 là bản trước refactor đã chạy trong sandbox, không commit bản source song song; kết quả stage 1 là log quan sát phiên này, bản cuối có thể tái lập.

## Evidence
Final tested Git blob hashes (git hash-object in sandbox):
- scoped_list.py: 4d990869fa14738237e71fc3fcbb2309e7ea5c7c
- test_scoped_list.py: 2cbee5f87f137dc654e0b4125a2679449c3279d6

Final run (actual):
test_bound_tenant ... ok
test_invalid_arguments ... ok
test_order_invalid_arguments_and_bound_tenant ... ok
test_order_pagination ... ok
test_order_scope_and_projection ... ok
test_pagination ... ok
test_tenant_scope ... ok
Ran 7 tests in 0.003s; OK.
Thời gian là output test runner, không phải benchmark performance, không so token/time agent. Không chạy database production, không có dữ liệu thật, không chứng minh an toàn toàn bộ query/tenant isolation. Không kiểm concurrency, schema sai, cursor snapshot, index/performance, ID cực lớn, permissions hoặc adversarial coverage đầy đủ. Contract chỉ áp dụng fixture/schema đã mô tả.

## Knowledge retained and next
[RESULT] Một lần trích xuất và tái sử dụng implementation trong bài toán phần mềm không phải quản lý checkpoint; 4 test cũ vẫn đạt khi bổ sung 3 test mới. Không có chứng cứ L01 gây cải thiện so với agent thường hoặc học độc lập. [INFERENCE] Với hai list có cùng điều kiện, reusable runtime function là ứng viên đủ cho scope này; generator chưa giải quyết gap material nào. Đây không phải kết luận runtime reuse luôn tối ưu. H1/H3/H6/H12 chưa được kiểm chứng so sánh.
[PROPOSAL] Tiếp theo sử dụng chính sandbox này cho thay đổi A2 thực chất (ví dụ quy tắc nghiệp vụ đặc thù của order), kiểm xem contract cũ còn đủ hay cần specialize, và bảo toàn product behavior. Không biến mọi biến thể thành config engine; giữ test và source một nơi, không tạo thêm skill nếu chưa có căn cứ. Không thêm benchmark thủ công Gemini. D01–D13, formal P0–P4/H12 OPEN, E-B paused, L02 chưa duyệt.
