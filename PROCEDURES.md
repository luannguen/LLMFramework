# K-LLM — tri thức thủ tục
## PROC-CONSUMER-PREFLIGHT
- version: 1; status: candidate; intent: tạo/sửa artifact có consumer máy đọc; read-only preflight.
- args: artifact hoặc draft; consumer/version; scope; expected outcome; evidence refs.
- preconditions: có quyền đọc, xác định consumer và version thật; nếu thiếu trả UNKNOWN, không đoán. Khi có nhiều consumer, kiểm những consumer chịu ảnh hưởng.
- steps: (1) lấy contract/validator canonical và constraints; (2) so draft field/type/required marker/state/size; (3) chạy validator hoặc parser thực trên draft cô lập, kiểm cả invalid/mismatch nếu phù hợp; (4) phân biệt pass schema với pass nghiệp vụ; (5) nếu mismatch, sửa artifact hoặc đề xuất thay contract khi được phê duyệt; (6) sau write hợp lệ, readback và kiểm đúng consumer; ghi delta case nếu có bài học.
- output: consumer/ref, mismatches, impact, tests/outcomes, limits, recommendation (ready_for_authorized_write / blocked / unknown). Không tự commit hoặc deploy; no-change khi không có vấn đề. Nếu không chạy được validator, báo static-only.
- stop: đã đủ evidence hoặc thiếu authority/consumer; không lặp kiểm vô ích. Không áp dụng mù cho prose.
Nguồn: C-CONTRACT-CONSUMER; R-EXPERIENCE (AWM, Reflexion, nghiên cứu skill transfer 2026). Chưa có bằng chứng reuse độc lập; chỉ promotion có kiểm chứng hoặc quyết định có thẩm quyền.
