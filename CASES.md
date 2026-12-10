# K-LLM — kinh nghiệm có bằng chứng
## C-CONTRACT-CONSUMER
- version: 1; maturity: verified (chỉ phạm vi tương thích schema/record của LLMFramework M18); observedOn: 2026-12-10.
- problem: thêm case và checkpoint có thể truy xuất bằng consumer hiện có, không sửa runtime.
- constraint: CASE/1, context.js/recall.js hiện hành; giữ schema và budget.
- actual choices: tạo checkpoint với state active và acceptance string; case dùng provenance thay marker Nguồn:. Sau ghi, phát hiện consumer từ chối; sửa artifact theo contract thay vì nới validation.
- counterexample A: main@333673c6d5df61b5ee0e51bc8649909c20493f8d:memory/context/LLM-M18.json có state active, acceptance string, thiếu kind; tools/context.js tại d5ba1bde0af6f1cab8364e208946125afee870b3 chỉ nhận ready/blocked/done và ready cần kind hợp lệ, acceptance array. Xung đột ở contract dữ liệu, không phải authority nghiệp vụ.
- counterexample B: memory/vena@870d11acb38e88aa627e4eeac9df9178460d7c71:CASES.md thiếu marker Nguồn:; recall.js longRead yêu cầu marker. Lần gọi thất bại được ghi tại D-0009. Không nới guard.
- corrected: main@d5ba1bde0af6f1cab8364e208946125afee870b3:memory/context/LLM-M18.json có ready, analyze, acceptance array; memory/vena@93417d20d00f62c277d9163aada3b3c5e6d349de:CASES.md có marker. D-0009 ghi live resume_ready và recall long. Đã đọc lại hai artifact trước/sau và consumer source 10/12/2026.
- impact: checkpoint không hợp lệ ảnh hưởng continuation; record thiếu marker ảnh hưởng long recall; không chứng minh ảnh hưởng runtime dự án khác.
- lesson: kiểm actual consumer contract trước publish thay vì suy từ tên field/schema mô tả; chạy parser/validator thật với payload dự định ghi và test mismatch fail-closed nếu có thể; chỉ thay consumer nếu yêu cầu thực sự đổi. Không kết luận nguyên nhân tâm lý hoặc suy diễn toàn bộ tư duy nội bộ.
- transfer: áp dụng khi có artifact máy đọc và consumer/validator truy cập được; môi trường/phiên bản/authority khác phải đối chiếu lại. Procedure PROC-CONSUMER-PREFLIGHT/1 là candidate scoped, không bảo đảm tránh mọi lỗi. Không áp dụng cho tài liệu prose không có machine contract.
Nguồn: các ref ghim trên, main:memory/decisions/D-0009.md tại d5ba1bde0af6f1cab8364e208946125afee870b3; báo cáo tool live trước đó và direct readback trong lượt hiện tại.

## C-BOOTSTRAP-BINDING
- version: 1; maturity: verified trong phạm vi template text và manifest của portable add-on; observedOn: 2026-12-10.
- problem: chuyển bootstrap dùng riêng thành bộ cài cho người khác mà không sao chép memory hoặc quyền repo tác giả.
- constraints: profile M19 thủ công; repo đích do người cài sở hữu; không share history/ACL; giữ reference M17/Base44 nguyên trạng.
- choice: tách invariant của bootstrap khỏi tham số owner/repo. Lưu file gốc và generic template + clean starter; không biến bản sao thành canonical architecture mới.
- implementation: portable/memory-m17@356531e1e6a79a245ef68932bf54d64f2717282f:chatgpt/CUSTOM-INSTRUCTIONS.txt, CUSTOM-INSTRUCTIONS-TEMPLATE.txt, INSTALL.md, starter/; MANIFEST.json thêm add-on. Tác giả báo đã cài custom instructions; ngoài Project chưa test.
- preflight: kiểm manifest/schema/đường dẫn, scan dấu hiệu nội bộ trên draft, kiểm placeholder duy nhất. Scan lần đầu báo nhầm chuỗi VENA trong từ provenance do substring case-insensitive; sửa regex boundary, không bỏ guard. Readback: owner roundtrip khớp nguyên văn, synthetic repo binding không chứa repo chủ cũ, empty/invalid newline reject; MID empty; 8 legacy sourceBlobs khớp manifest cũ. Không dùng test tên repo để chứng minh quyền hoặc repo tồn tại.
- lesson: tách invariant và binding; giữ các kiểm chứng ngoài phạm vi template. Admission: một reuse có ích, chưa đo tiết kiệm token. Đây là transfer nhỏ của PROC-CONSUMER-PREFLIGHT (manifest + draft + readback), không chứng minh mọi artifact.
- limits: chưa kiểm thử cài từ tài khoản khác, chưa audit license hoặc toàn bộ private history, không public repo. Synthetic binding không là repo thật.
Nguồn: yêu cầu chủ dự án 10/12/2026; portable commit 356531e1e6a79a245ef68932bf54d64f2717282f; kiểm tra Code Mode thực tế trước/sau ghi.
