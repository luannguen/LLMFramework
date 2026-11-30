# S55 — A4: Diagnosis tại ranh giới Python–SQLite
2026-11-30 | parent 817c0e9e36e5e4ae3ffe3bb397d8c94490c616a1 | R00/L01/H12 OPEN

## Frame
[OBS] S54 đạt 11 test methods, S52/S53 giới hạn bằng chứng chưa bao gồm ID cực lớn. Đọc source hiện hành: after được kiểm là int không âm, sau đó bind vào SQLite. Chọn diagnostic probe cho boundary này, không tạo lỗi giả vào code, không có incident production hay user report. Đây là assistant-selected white-box investigation, không phải blind root-cause benchmark; biết source trước probe.

## Reproduce và định vị
Khôi phục local S54 source/test, git hash-object khớp blob 666526d26c9aea35d51cabfa71ad42fdc3cbb0ef / 0dcd3d1ba5cacceeaf97fc5cbd155394bc1e4855. Python 3.13.5 / SQLite 3.46.1. Baseline 11 tests OK (0.003s).
[RESULT] Với DB in-memory có bảng products/orders, cả list_products, list_orders, list_paid_orders trả [] khi after=9223372036854775807 (2**63-1); cả ba raise OverflowError: Python int too large to convert to SQLite INTEGER khi after=9223372036854775808 (2**63). Stack trace đến db.execute trong _list_scoped. Probe tách query/business logic bằng SELECT ?:
- bind 2**63-1 → (9223372036854775807,)
- bind 2**63 → cùng OverflowError.
[INFERENCE] Bằng chứng đủ định vị lỗi tại chuyển đổi tham số integer Python sang SQLite; không cần giả thuyết lỗi tenant, filter paid hay page size. Python int có thể vượt miền signed 64-bit mà SQLite binding này chấp nhận. Guard chỉ kiểm type và lower bound, thiếu compatibility giữa input domain và dependency. Không suy ra mọi OverflowError trong mọi runtime có cùng nguyên nhân.

## Decision và acceptance
[PROPOSAL] Contract cụ thể cho sandbox SQLite: after là exact int trong [0,2**63-1]; out-of-range raise ValueError như pagination invalid khác. Đây là lựa chọn của assistant, không phải requirement owner: phương án trả [] cho cursor lớn hơn mọi ID cũng có thể hợp lý nếu contract là mathematical unbounded cursor; không tự claim một lựa chọn duy nhất. Chọn reject để rõ miền cursor backend, không catch mọi OverflowError hay convert sang float/string, không đổi DB. Giữ limit 1–50, default 20, scope, order, filter trước limit, projection và ba wrapper. Không thay auth/RLS hay product stack.

Thêm một test method trước patch: cả ba wrapper accept 2**63-1 (fixture trả []), reject 2**63 và 2**100 bằng ValueError. Existing implementation: 12 methods, errors=3 (ba subtests gặp OverflowError tại 2**63; chưa đến 2**100). 11 old methods vẫn pass. Patch một guard: after < 0 → not 0 <= after <= 2**63 - 1.
[RESULT] Final actual execution python -m unittest -v: 12 methods OK, 0.005s. All 11 existing methods unchanged, new method passes all three wrapper boundaries and six rejection checks. Source/test cùng paths research/l01/s52, không tạo implementation song song.
Tested Git blobs:
- scoped_list.py bcb2c634604f8182165ee2e25ed4675eafa00df5
- test_scoped_list.py 869f0f48385af201275f22253fe3932e9156924c
Runner times not performance benchmark. Boundary fixture does not test row at maximum ID or dynamic cursor encoding. No independent review, model comparison, production/concurrency/full security audit; trusted tenant precondition remains.

## Knowledge
[RESULT] Previous suite did not cover dependency input domain, real reproducible gap found and fixed. [PROPOSAL] When a failure appears at a capability boundary, isolate dependency with minimal discriminating probe, compare expected vs observed at boundary, and adjust contract only with authorized scope. Type compatibility is insufficient when representable ranges differ. A passing regression suite is not proof of absence of errors. Reuse central guard propagates fix, but must test all consumers. No new operator/skill/engine needed on this case; H12 causal benefit still open.

Next: synthesize A1–A4 findings against original D04/H1/H3/H6/H12 and separate demonstrated engineering results from missing comparative evidence. Avoid additional sandbox feature expansion or forced pilots; identify smallest material next research decision. D01–D13 unchanged; P0–P4/H12 OPEN, E-B paused, L02 not approved.
