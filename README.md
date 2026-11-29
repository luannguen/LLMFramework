# LLMFramework

**Trạng thái:** R00 — nghiên cứu vấn đề, chưa phê duyệt kiến trúc hoặc thực thi sản phẩm (2026-11-29).

Câu hỏi trung tâm (D04): **Làm thế nào để AI nhận diện đúng vấn đề trong ngữ cảnh thực tế và lựa chọn cách giải quyết bài toán phần mềm tối ưu?** Tối ưu có điều kiện theo mục tiêu, ràng buộc, bằng chứng, chi phí và rủi ro vòng đời; không đồng nhất với sinh code. Có thể không cần thay đổi phần mềm.

Hai ý tưởng khởi đầu: AI tạo và tái sử dụng công cụ sinh code; môi trường/framework được tối ưu cho AI. Đây là giả thuyết, không phải phương án được duyệt. Cần so sánh với thư viện runtime, công cụ hiện có, cải thiện context, đặc tả, kiểm chứng và agent thông thường, kể cả phương án không xây framework.

## Hồ sơ nghiên cứu

- [L01 — Problem Foundation (canonical draft)](docs/foundation/L01-problem-foundation.md)
- [L01 — Hệ thống tri thức và tiên đề (canonical draft)](docs/foundation/L01-knowledge-system.md)
- [L01 — Đối chiếu HVE Core](docs/research/L01-hve-core-review.md)
- [L01 — Phương pháp đánh giá](docs/foundation/L01-evaluation.md)
- [L01 — Case study và tự áp dụng](docs/foundation/L01-cases.md)
- [R00 — Đặt vấn đề](docs/research/R00-problem-framing.md)
- [R00A — Từ yêu cầu đến quyết định](docs/research/R00A-problem-discovery-and-decision.md)
- [R00 — So sánh giả thuyết](docs/research/R00-hypotheses.md)
- [R00 — Bằng chứng và công trình liên quan](docs/research/R00-evidence.md)
- [R00 — Thiết kế thực nghiệm sơ bộ](docs/research/R00-evaluation.md)
- [Nhật ký thảo luận](docs/discussions/2026-11-29.md)
- [Trạng thái và quyết định](docs/RESEARCH-STATE.md)
- [Quy tắc đóng góp cho agent](AGENTS.md)

Git là hồ sơ nối tiếp của dự án. Lưu thảo luận có nội dung kỹ thuật, giả thuyết, phản biện, quyết định, bằng chứng, kết quả âm và code thử nghiệm khi có. Không biến ghi chú chưa kiểm chứng thành đặc tả triển khai. Repo công khai: không đưa bí mật, dữ liệu khách hàng, log production hay mã nguồn riêng tư chưa được phép vào đây.

Chưa chọn ngôn ngữ, stack, tên thương hiệu, giấy phép, kiến trúc, target hoặc cam kết về hiệu năng. Tài liệu R00 là bản mở để tiếp tục phản biện.
