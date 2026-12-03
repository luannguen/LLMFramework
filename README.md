# LLMFramework

**Trạng thái:** R00 — nghiên cứu vấn đề, chưa phê duyệt kiến trúc hoặc thực thi sản phẩm (2026-12-03).

Câu hỏi trung tâm (D04): **Làm thế nào để AI nhận diện đúng vấn đề trong ngữ cảnh thực tế và lựa chọn cách giải quyết bài toán phần mềm tối ưu?** Tối ưu có điều kiện theo mục tiêu, ràng buộc, bằng chứng, chi phí và rủi ro vòng đời; không đồng nhất với sinh code. Có thể không cần thay đổi phần mềm.

Hai ý tưởng khởi đầu: AI tạo và tái sử dụng công cụ sinh code; môi trường/framework được tối ưu cho AI. Đây là giả thuyết, không phải phương án được duyệt. Cần so sánh với thư viện runtime, công cụ hiện có, cải thiện context, đặc tả, kiểm chứng và agent thông thường, kể cả phương án không xây framework.

## Mục đích và giới hạn nghiên cứu (working baseline S08)

LLMFramework nghiên cứu và kiểm chứng phương pháp giúp AI và con người nhận diện đúng vấn đề, chủ động tìm đủ bằng chứng, lựa chọn hành động/giải pháp phù hợp với mục tiêu và hoàn cảnh, rồi đánh giá kết quả và hiệu chỉnh tri thức khi có căn cứ mới. Đích là chất lượng quyết định và hiệu quả toàn vòng đời, không phải lượng code hay tài liệu tạo ra. Phạm vi ứng dụng/kiểm chứng chính trước mắt: AI-assisted software engineering; hướng phổ quát của phương pháp L01 là giả thuyết phải kiểm tra xuyên miền, không mở rộng sản phẩm sang mọi lĩnh vực.

L01 nghiên cứu cách biến yêu cầu hoặc hiện tượng chưa đầy đủ thành một bài toán có căn cứ, đủ cho một hành động tiếp theo xác định, với mục tiêu, hệ quy chiếu, phạm vi, ràng buộc, oracle, material unknowns, bằng chứng và điều kiện mở lại. L01 không phải công cụ tìm chân lý tuyệt đối, không buộc tìm giải pháp tối ưu toàn cục, không tự quyết chính sách thay stakeholder, không mặc định viết phần mềm. Có thể đầu ra là câu hỏi, problem frame có điều kiện, quyết định đủ để tìm giải pháp, no-change, hoặc blocker có căn cứ. Hành động discovery ít rủi ro có thể được phép trước khi đủ cho implementation.

Thành công L01: so với đối chứng mạnh, giảm lỗi nhận diện mục tiêu/phạm vi và false readiness, không làm tăng false blocking/chi phí quá mức chấp nhận, phát hiện và hiệu chỉnh kết luận mất căn cứ khi có thông tin mới; chứng minh bằng protocol và oracle độc lập, không dựa vào tự đánh giá. Ngưỡng/đối tượng/budget còn mở; đã có quan sát pilot thăm dò, chưa có benchmark hành vi AI đối chứng được xác nhận. D09 cho phép tiếp tục dựa trên mục đích S07 như working baseline, không freeze toàn bộ chi tiết. Nếu HVE Core, prompt ngắn hoặc phương pháp sẵn có đáp ứng, kết quả nghiên cứu vẫn có giá trị dù không xây framework mới.

Sản phẩm nghiên cứu cần có: nền tảng tri thức versioned, phương pháp có thể áp dụng, bộ đánh giá và kết quả có thể kiểm tra (kể cả âm), kết luận về reuse/adapt/build/no-build. Không mặc định phải có runtime, DSL, agent riêng, marketplace, proof assistant hay codegen.

## Vai trò trong dự án có LLM

**D15 · 2026-12-01.** Chủ dự án xác nhận đích sử dụng là đưa LLMFramework vào tầng cao nhất của các dự án có LLM hỗ trợ sau này, với yêu cầu đáp ứng những tiêu chí đã đặt. L01 là phần đầu tiên đang được phát triển. Dự án có thể tiến hành tự áp dụng, kiểm tra tích hợp và đánh giá có đối chứng ngay trong phạm vi nghiên cứu.

**Cách tích hợp đề xuất.** Chỉ dẫn chung định hướng cách agent hiểu yêu cầu, kiểm tra căn cứ, chọn hoặc bàn giao bước xử lý, quan sát kết quả và mở lại quyết định khi cần. Mỗi dự án tiếp nhận cung cấp mục tiêu nghiệp vụ, nguồn chuẩn, quyền công cụ và quy trình phê duyệt của mình. Hiện đã có [cách gắn L01 ở gốc dự án](docs/usage/L01-field-guide.md) và [đối chiếu tiêu chí với bằng chứng](docs/foundation/L01-evaluation.md#s64--mức-sẵn-sàng-cho-dự-án-tiếp-nhận). D15 xác nhận mục đích sử dụng. Kiến trúc thực thi, ngưỡng nghiệm thu và quyết định phát hành vẫn mở.

**D16 · 2026-12-03.** L02 được định hướng phổ quát hơn phát triển phần mềm. [SDD software execution profile](docs/research/L02-sdd-profile.md) là ứng viên quy trình/công cụ cho case phần mềm, không phải định nghĩa L02 hoặc quyết định chọn runtime. Tiếp tục L01 đến mục tiêu và nghiệm thu theo bằng chứng.

## Tiếp tục từ checkpoint

Đọc [Bàn giao hiện hành trong RESEARCH-STATE](docs/RESEARCH-STATE.md#bàn-giao-hiện-hành--đọc-phần-này-trước) và checkpoint liên kết ở đầu file để lấy việc tiếp theo. Chỉ tra lịch sử khi có câu hỏi material; không tự động chạy lại các pilot đã tạm dừng. Hồ sơ checkpoint ở `docs/checkpoints/`; dùng mã trong commit message để tra đúng revision. Xem AGENTS.md về quy tắc khôi phục; không cần nhớ toàn bộ chat, không tự rollback main.

## Bản thực hành (chưa nghiệm thu)

- [L01 v0.3.1 — Agent Skill](.agents/skills/l01/SKILL.md): gói thực hành dùng với coding agent, không cần runtime mới; chưa nghiệm thu.
- [Cài đặt và sử dụng](docs/usage/L01-field-guide.md): cách đưa skill vào dự án, dùng với Antigravity hoặc copy phần hướng dẫn vào chat.

Mô hình vận hành tối thiểu: xem §4.3 trong [Problem Foundation](docs/foundation/L01-problem-foundation.md).

## Tìm năng lực hiện có theo mục đích

Điểm vào cho người và agent khi cần làm việc với repo này. Dùng link để đọc contract/source tại revision liên quan; bảng chỉ định tuyến, không phải registry runtime, không cấp quyền thực thi.

| Nhu cầu | Nguồn hiện có | Ranh giới |
|---|---|---|
| Nhận diện bài toán và hành động đủ căn cứ | [L01 Agent Skill](.agents/skills/l01/SKILL.md) | Hướng dẫn LLM, chưa chứng minh hiệu quả |
| Hiểu cách hiệu chỉnh claim khi evidence thay đổi | [Semantics and Transition](docs/foundation/L01-semantics-and-transition.md), [S09 fixture](research/l01/s09-state-fixture.mjs) | Kiến thức và minh họa finite signed rules; không phải engine tổng quát |
| Ghi lại observation và decision của pilot | [S11 replay và hướng dẫn](research/l01/s11/README.md) | Moderator-only, recorder, không chấm đúng sai hay thực thi action; pilot thủ công đang paused |
| Đối chiếu trace chuẩn hóa với oracle | [S10 checker và hướng dẫn](research/l01/s10/README.md) | Public development fixtures, không chấm raw LLM text, không thay thế recorder |
| Xuất bản checkpoint text đã review | [publishTextCheckpoint — source](research/l01/s46/checkpoint-transaction.mjs), [contract S48](research/l01/s48/README.md#5-capability-card--dùng-ngay-không-registry) | Research-only, caller xác nhận scope/permission/parent và nội dung; không tự force/retry |

Nếu tìm kiếm không trả kết quả, kiểm tra điểm vào này và tree theo revision trong phạm vi được phép trước khi kết luận thiếu capability. Đọc source/contract để xác nhận applicability; tên tương tự hoặc link tìm thấy không đồng nghĩa phù hợp. Không mặc định phải chạy các fixture khi chỉ cần hiểu phương pháp. Không thay đổi oracle, pilot status hay L01 acceptance.

## Hồ sơ nghiên cứu

- [L01 — Problem Foundation (canonical draft)](docs/foundation/L01-problem-foundation.md)
- [L01 — Hệ thống tri thức và tiên đề (canonical draft)](docs/foundation/L01-knowledge-system.md)
- [L01 — Phép biến đổi tri thức và hiệu chỉnh](docs/foundation/L01-knowledge-operations.md)
- [L01 — Logic, chân trị và bảng quyết định](docs/foundation/L01-logic-and-decision.md)
- [L01 — Ngữ nghĩa, quan hệ và chuyển trạng thái](docs/foundation/L01-semantics-and-transition.md)
- [L01 — Oracle và kiểm định](docs/research/L01-oracle.md)
- [L01 — Pilot protocol](docs/research/L01-pilot-protocol.md)
- [L01 — Bằng chứng thực nghiệm bên ngoài và giới hạn metric](docs/research/L01-s13-external-evidence.md)
- [L01 — Đối chiếu HVE Core](docs/research/L01-hve-core-review.md)
- [L01 — Phương pháp đánh giá](docs/foundation/L01-evaluation.md)
- [L01 — Case study và tự áp dụng](docs/foundation/L01-cases.md)
- [R00 — Đặt vấn đề](docs/research/R00-problem-framing.md)
- [R00A — Từ yêu cầu đến quyết định](docs/research/R00A-problem-discovery-and-decision.md)
- [R00 — So sánh giả thuyết](docs/research/R00-hypotheses.md)
- [R00 — Bằng chứng và công trình liên quan](docs/research/R00-evidence.md)
- [R00 — Thiết kế thực nghiệm sơ bộ](docs/research/R00-evaluation.md)
- Nhật ký thảo luận: [2026-11-29](docs/discussions/2026-11-29.md), [2026-11-30](docs/discussions/2026-11-30.md), [2026-12-01](docs/discussions/2026-12-01.md), [2026-12-03](docs/discussions/2026-12-03.md)
- [Trạng thái và quyết định](docs/RESEARCH-STATE.md)
- [Quy tắc đóng góp cho agent](AGENTS.md)

Git là hồ sơ nối tiếp của dự án. Lưu thảo luận có nội dung kỹ thuật, giả thuyết, phản biện, quyết định, bằng chứng, kết quả âm và code thử nghiệm khi có. Không biến ghi chú chưa kiểm chứng thành đặc tả triển khai. Repo công khai: không đưa bí mật, dữ liệu khách hàng, log production hay mã nguồn riêng tư chưa được phép vào đây.

Chưa chọn ngôn ngữ, stack, tên thương hiệu, giấy phép, kiến trúc, target hoặc cam kết về hiệu năng. Tài liệu R00 là bản mở để tiếp tục phản biện.
