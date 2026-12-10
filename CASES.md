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
