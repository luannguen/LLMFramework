# K-LLM — tri thức thủ tục
## PROC-CONSUMER-PREFLIGHT
- version: 2; status: candidate; GEN/1; intent: chuẩn bị artifact có consumer máy đọc, kiểm tương thích trước publish.
- invariant: contract thực của consumer tại phiên bản đích quyết định tính tương thích; kiểm draft bằng consumer thực khi khả thi, không thay guard để hợp thức hóa output.
- binding/environment: artifact hoặc draft, consumer/version, contract, scope, expected outcome, quyền đọc và khả năng chạy kiểm tra. Nhiều consumer → kiểm các consumer bị ảnh hưởng.
- constraint/exception: thiếu contract/authority → UNKNOWN; không có machine consumer → NOT_APPLICABLE; không chạy được → static-only. Nếu contract phải đổi, cần quyết định có thẩm quyền. Không mặc định consumer ở case cũ.
- verification: kết quả parser/validator thực + negative case có ý nghĩa; tách pass contract khỏi pass nghiệp vụ. Sau write được phép, kiểm lại khi cần. Output: source/ref, mismatch/impact, tests/outcome, limits và recommendation; không tự commit/deploy.
- expression: LLM tự chọn cách phân tích, thao tác và kiểm phù hợp trong guard; không bắt buộc tái hiện chuỗi lệnh hoặc suy luận của case. Stop khi đủ hoặc blocked; không lặp vô ích.
Nguồn: C-CONTRACT-CONSUMER (v2, hai consumer bindings với artifact lịch sử thật); C-BOOTSTRAP-BINDING (kiểm manifest/template); R-NATIVE-REASONING. Candidate vì chưa chứng minh transfer ngoài framework; version 1 ở Git 27dda74fe5dd44891c7c4584df812ac50ccb0194.

## PROC-BOOTSTRAP-BIND
- version: 1; status: candidate; GEN/1 profile; intent: tạo bootstrap cho một repo memory thuộc người cài.
- args: template ref/version; repo identifier owner/repo. Scope: manual ChatGPT starter; không phải Base44 runtime.
- preconditions: template được phép chia sẻ, placeholder chính xác một lần, repo identifier đúng cú pháp; quyền và tồn tại repo cần CHECK riêng trước dùng thật. Missing/invalid → UNKNOWN_OR_INVALID, không mặc định repo tác giả.
- expression: substitute(template, "<OWNER>/<REPO>", repo) → candidate text; giữ invariant còn lại. Interpreter: phép thay chuỗi literal, không eval input. Không coi output là quyền, không tự cài đặt.
- verification: roundtrip với owner bootstrap; synthetic repo không chứa pointer tác giả; invalid/missing reject; kiểm UI length và target repo thực tế trước activation. Nguồn đích, dữ liệu nghiệp vụ, quyền và kết quả cài không được tái tạo từ recipe.
- stop: text candidate và guard đủ; nếu thiếu repo thật chỉ xuất template. Không cache kết quả trivial; lưu procedure và evidence, snapshot release giữ file gốc theo yêu cầu.
Nguồn: C-BOOTSTRAP-BINDING; R-GENERATIVE-ABSTRACTION; portable/memory-m17@356531e1e6a79a245ef68932bf54d64f2717282f. Không nâng thành procedure phổ quát.
