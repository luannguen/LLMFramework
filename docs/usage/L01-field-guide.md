# L01 — Hướng dẫn sử dụng thực tế (v0.3, working draft)
2026-11-30 | S38–S60 | Dẫn xuất vận hành từ [Problem Foundation](../foundation/L01-problem-foundation.md), không thay thế nguồn chuẩn. Chưa nghiệm thu, không phải kiến trúc sản phẩm hay kết luận L01 vượt baseline.

## Prompt áp dụng trực tiếp cho coding agent
[Nguồn hướng dẫn vận hành duy nhất — SKILL.md](../../.agents/skills/l01/SKILL.md), gói thực hành v0.3.0. Prompt S38 được chuyển vào skill ở S40; S50 bổ sung hướng dẫn discovery/composition dựa trên S45–S49. S60 tích hợp bài học A1–A4 và S57–S59 về dependency, memory và selective learning. Bản cũ giữ trong Git history; không duy trì hai bản sao, không thay treatment D S12.

## Cài vào Antigravity hoặc agent tương thích
- Copy riêng thư mục `.agents/skills/l01/` từ repo này vào thư mục dự án cần làm việc, giữ đường dẫn `.agents/skills/l01/SKILL.md`. Không cần clone toàn bộ LLMFramework vào dự án đích, không ghi đè skill cùng tên nếu chưa xem khác biệt.
- Trong Antigravity App/CLI, có thể gọi `/l01` kèm yêu cầu thực tế sau khi skill được nhận diện. Với giao diện khác, yêu cầu agent đọc và áp dụng file SKILL.md. Xem [tài liệu Antigravity](https://antigravity.google/docs/skills) về cơ chế khám phá và kích hoạt. Workspace scope được chọn để không thay đổi toàn bộ dự án khác trên máy.
- Không cần API key riêng, script cài đặt, runtime LLMFramework hoặc dữ liệu từ repo nghiên cứu. Nếu agent không hỗ trợ Skills, copy phần Markdown sau frontmatter làm hướng dẫn trong chat. Khi nâng cấp, cập nhật từ cùng một file chuẩn; kiểm tra thay đổi trước khi thay bản đã cài.
- Gói tương thích cấu trúc cơ bản theo [Agent Skills specification](https://agentskills.io/specification), tham chiếu ngày 2026-11-30. Chưa chạy trên Antigravity thực tế; việc tự kích hoạt và tuân thủ phụ thuộc client/model.

## Cách dùng
Dùng skill đã cài hoặc phần Markdown của SKILL.md cùng yêu cầu thật và context được phép. Áp dụng tỷ lệ thuận rủi ro; không cần chạy A/B/D mỗi lần. Đây là prompt thực hành mới, không phải treatment D S12; không gộp kết quả thực hành với pilot cũ. Không đưa dữ liệu riêng tư vào repo công khai.

Ví dụ sử dụng cho một task nhiều phần: yêu cầu agent áp dụng /l01 vào yêu cầu thật; tìm và đọc contract các capability có sẵn; ghép phần phù hợp theo điều kiện đầu vào/đầu ra, quyền và tác động; bổ sung đúng gap còn thiếu, kiểm acceptance đầu cuối. Không cần in một plan nhiều tầng cho task đơn giản. S50 minh họa composition bằng việc cập nhật skill hiện có rồi dùng lại helper checkpoint của repo để xuất bản; chưa phải client activation hoặc benchmark.

## Điều kiện đánh giá trong công việc
Dùng task thật có phạm vi/acceptance rõ, kiểm chứng kết quả bằng test/review/observation phù hợp. Ghi ngắn khi L01 giúp tránh làm sai bài toán, tái sử dụng, hoặc gây trì hoãn không cần thiết; giữ cả kết quả âm. Khi có lỗi material, phân biệt model capability, evidence/context, phương pháp, tool/enforcement trước khi quyết định bổ sung. Chỉ mở thực nghiệm riêng nếu cần phân biệt nguyên nhân hoặc quyết định build/reuse/no-build. Đây không phải yêu cầu người dùng chạy thêm một loạt test thủ công.

## Điểm dừng
Đầu ra sử dụng được là bản hướng dẫn này; không đòi hoàn thành mọi giả thuyết mới được thử trong công việc có kiểm soát. Nghiệm thu L01 chính thức vẫn cần quyết định owner và bằng chứng theo [Evaluation](../foundation/L01-evaluation.md); chưa xác nhận H12. Nếu không thấy giá trị bổ sung, giản lược hoặc dùng phương pháp hiện có. Không tự chọn runtime/stack hoặc bắt đầu L02. Không dùng prompt làm thay thế hard authorization gate.
