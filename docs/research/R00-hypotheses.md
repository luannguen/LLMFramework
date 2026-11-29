# R00 — Các giả thuyết cạnh tranh

Status: OPEN / tất cả chưa được kiểm chứng trong LLMFramework.

## 1. Phân biệt cơ chế
Runtime abstraction: dùng cùng một implementation trong nhiều call site.
Scaffolding/code generation: một chương trình tạo source/artifacts theo input; có thể tạo một lần hoặc tái sinh.
Codemod: biến đổi source có sẵn, có thể dùng AST/semantic tree.
Declarative/DSL: đặc tả được compiler/interpreter chuyển thành hành vi; có thể sinh source hoặc chạy runtime.
Agent interface: cách cung cấp action, schema, context, feedback; không nhất thiết có generator.
Library/tool learning: tạo hoặc trích xuất công cụ từ tác vụ, quản trị vòng đời; không phải tự cập nhật trọng số model.

## 2. Ma trận giả thuyết
| ID | Phương án | Điểm mạnh dự kiến | Điểm yếu / điều kiện thất bại | Đối chứng |
|---|---|---|---|---|
| H0 | Dùng agent và framework hiện tại, cải thiện quy trình | Không thêm nền tảng, linh hoạt | Vẫn lặp, có thể drift | workflow hiện hữu |
| H1 | Runtime reuse / composition | Một nơi sửa, giảm duplication | Coupling, abstraction phình, runtime overhead | direct code cùng stack |
| H2 | Generator có sẵn (Nx/OpenAPI...) | Consistency, bulk output, deterministic với input/env cố định | Setup, custom variants, regeneration, lỗi nhân rộng | H0/H1 |
| H3 | AI tạo generator khi cần | Giảm công tạo thủ công, có thể tái dùng | Chi phí tạo/verify, overgeneralization, supply chain, sai domain | H1/H2, human-made generator |
| H4 | Structured spec/IR/DSL | Ràng buộc, tooling, nhiều output | Tốn định nghĩa/compiler, hạn chế expressiveness, drift | H1/H2, TypeSpec/OpenAPI |
| H5 | Giao diện/context/policy dành cho AI | Giảm search và action sai; context theo task | Index stale, schema lớn, overhead, mất linh hoạt | agent + LSP/search/skills/MCP hiện có |
| H6 | Học/tích lũy capability xuyên task/project | Có thể amortize knowledge, versioned reuse | Discovery, invalidation, incompatibility, privacy, duplication, lỗi phổ biến | registry/skills thủ công, H3 |
| H7 | Hybrid chọn cơ chế theo task | Cân bằng flexibility và reuse | Sai routing, hệ thống phức tạp, khó đo attribution | từng H0–H6 |

Không xếp hạng khi chưa đo. H0 có quyền thắng. H3 không chứng minh H6; H5 có thể hữu ích dù H3 thất bại. Các nhánh này không phải module bắt buộc.

## 3. Phản biện generator
Ví dụ API list: nếu 20 endpoint chia sẻ query engine thì một runtime helper + config có thể tốt hơn sinh 20 bản sao. Nếu cần contracts SDK, types và schema tương ứng nhiều ngôn ngữ từ nguồn chuẩn, codegen có thể hợp lý. Nếu 1 lần chỉnh sửa đặc thù, script/patch trực tiếp có thể rẻ hơn. Nếu đổi tên API ở 200 call sites, codemod có thể phù hợp hơn tạo file mới. Nếu lỗi race trong session renewal, cần tái hiện và phân tích state transitions trước khi chọn công cụ. Các ví dụ chỉ là dự báo, không phải quy tắc đã chứng minh.

Generator chỉ chuyển công sức từ viết từng output sang thiết kế generator, khai báo input và kiểm tra. Deterministic không đồng nghĩa đúng, an toàn, idempotent hoặc cập nhật tương thích. Cùng generator lỗi có thể lan sang nhiều output. Cần phân biệt scaffold one-shot, generated-only reproducible, mixed ownership, incremental transform; mỗi chế độ có chính sách upgrade khác nhau. Generator viết bằng Python không tự ưu việt hơn TypeScript, shell hay framework native: xét AST, version, toolchain, sandbox, integration.

## 4. Mô hình kinh tế sơ bộ (đơn giản hóa)
D(N)=N*d; G(N)=F+N*g+M(N). F là chi phí tạo + kiểm chứng + tích hợp generator ban đầu; d,g là chi phí trung bình mỗi task ở cùng ngưỡng chất lượng (bao gồm search, token, runtime, review, sửa lại); M là chi phí bảo trì tăng thêm tương đối, xử lý drift, migration và blast radius. Tất cả dùng cùng đơn vị (tiền hoặc giờ; không cộng token trực tiếp với tiền). Nếu tạm bỏ M và d>g, điểm hòa vốn là N=F/(d-g); lợi ích ròng chỉ khi N lớn hơn mức đó. Ví dụ giả định F=120 phút, d=30 phút, g=10 phút => hòa vốn 6 lần, chưa tính M. Nếu d<=g và M>=0 thì không hòa vốn theo mô hình này. Nếu runtime reuse có chi phí thấp hơn, lấy nó làm đối chứng chính. Khi d,g khác theo task hoặc thời gian, dùng tổng từng task; phân tích độ nhạy, cold/warm, failure rate. Không đánh đồng tiết kiệm token với tiết kiệm toàn bộ chi phí.

## 5. AI-first framework phải trả lời điều gì?
AI dùng framework theo cú pháp tự viết hay action có schema? Có cách tìm capability theo ý định, version và policy? Có kiểm tra precondition/postcondition, giới hạn effects, trả feedback máy đọc được, dry-run, rollback? Có progressive context, semantic search, dependency graph cập nhật đúng? Người có thể hiểu và sửa code không cần model? Khi model tiến bộ, framework còn giá trị hay cản trở? Có dùng trực tiếp language/compiler/framework đã có? Không khẳng định tất cả là bắt buộc; đo riêng contribution của từng biến.
