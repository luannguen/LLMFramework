# K-LLM — tri thức thủ tục
## PROC-CONSUMER-PREFLIGHT
- version: 1; status: candidate; intent: tạo/sửa artifact có consumer máy đọc; read-only preflight.
- args: artifact hoặc draft; consumer/version; scope; expected outcome; evidence refs.
- preconditions: có quyền đọc, xác định consumer và version thật; nếu thiếu trả UNKNOWN, không đoán. Khi có nhiều consumer, kiểm những consumer chịu ảnh hưởng.
- steps: (1) lấy contract/validator canonical và constraints; (2) so draft field/type/required marker/state/size; (3) chạy validator hoặc parser thực trên draft cô lập, kiểm cả invalid/mismatch nếu phù hợp; (4) phân biệt pass schema với pass nghiệp vụ; (5) nếu mismatch, sửa artifact hoặc đề xuất thay contract khi được phê duyệt; (6) sau write hợp lệ, readback và kiểm đúng consumer; ghi delta case nếu có bài học.
- output: consumer/ref, mismatches, impact, tests/outcomes, limits, recommendation (ready_for_authorized_write / blocked / unknown). Không tự commit hoặc deploy; no-change khi không có vấn đề. Nếu không chạy được validator, báo static-only.
- stop: đã đủ evidence hoặc thiếu authority/consumer; không lặp kiểm vô ích. Không áp dụng mù cho prose.
Nguồn: C-CONTRACT-CONSUMER; R-EXPERIENCE (AWM, Reflexion, nghiên cứu skill transfer 2026). Chưa có bằng chứng reuse độc lập; chỉ promotion có kiểm chứng hoặc quyết định có thẩm quyền.

## PROC-BOOTSTRAP-BIND
- version: 1; status: candidate; GEN/1 profile; intent: tạo bootstrap cho một repo memory thuộc người cài.
- args: template ref/version; repo identifier owner/repo. Scope: manual ChatGPT starter; không phải Base44 runtime.
- preconditions: template được phép chia sẻ, placeholder chính xác một lần, repo identifier đúng cú pháp; quyền và tồn tại repo cần CHECK riêng trước dùng thật. Missing/invalid → UNKNOWN_OR_INVALID, không mặc định repo tác giả.
- expression: substitute(template, "<OWNER>/<REPO>", repo) → candidate text; giữ invariant còn lại. Interpreter: phép thay chuỗi literal, không eval input. Không coi output là quyền, không tự cài đặt.
- verification: roundtrip với owner bootstrap; synthetic repo không chứa pointer tác giả; invalid/missing reject; kiểm UI length và target repo thực tế trước activation. Nguồn đích, dữ liệu nghiệp vụ, quyền và kết quả cài không được tái tạo từ recipe.
- stop: text candidate và guard đủ; nếu thiếu repo thật chỉ xuất template. Không cache kết quả trivial; lưu procedure và evidence, snapshot release giữ file gốc theo yêu cầu.
Nguồn: C-BOOTSTRAP-BINDING; R-GENERATIVE-ABSTRACTION; portable/memory-m17@356531e1e6a79a245ef68932bf54d64f2717282f. Không nâng thành procedure phổ quát.
