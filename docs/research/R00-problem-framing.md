# R00 — Đặt vấn đề: AI software engineering

Status: OPEN / draft, 2026-11-29. Đây là phân tích và danh mục câu hỏi; không phải spec.

## 1. Vấn đề trung tâm
Cho yêu cầu I (có thể thiếu rõ ràng), trạng thái dự án S (source, dữ liệu, schema, dependency, policy, runtime, lịch sử), môi trường E (model, agent, công cụ, ngân sách), tìm thay đổi ΔS có thể được chấp nhận bởi người dùng và hệ thống kiểm chứng. Tối ưu chi phí toàn vòng đời ở cùng ngưỡng chất lượng, bảo mật, khả năng vận hành và bảo trì, thay vì tối thiểu LOC hoặc token. Một yêu cầu không đủ đặc tả có thể cần hỏi, không ép agent tự điền chính sách.

Một change chỉ được gọi là hoàn thành khi đáp ứng hành vi và constraints đã xác định, không tạo regression vượt mức cho phép, có bằng chứng kiểm tra, có phương án rollback nếu cần, người khác có thể tiếp quản. Test pass là bằng chứng một phần, không phải chứng minh mọi hành vi đúng.

## 2. Phân rã công việc (không giả định đã biết bottleneck)
Intent → tìm hiểu repo → xác định ràng buộc → phân tích/thiết kế → tìm reuse → chọn cách thay đổi → thực hiện → tích hợp → verify → review → release → quan sát/vận hành → sửa/nâng cấp → chuyển tri thức.
Các bước có vòng lặp, song song, thay đổi yêu cầu; đọc/kiểm tra có thể đắt hơn viết. Cần đo phần nào lặp lại, phần nào không, chi phí nào dịch chuyển.

## 3. Bản đồ vấn đề cần nghiên cứu
| ID | Vấn đề / failure mode | Câu hỏi kiểm chứng |
|---|---|---|
| P01 | Intent mơ hồ, yêu cầu ẩn | AI có nhận diện thiếu chính sách thay vì tự suy diễn? |
| P02 | Khám phá project, context lớn/stale | Có tìm đúng module, invariant, dependency và owner với ít context hơn? |
| P03 | Kiến thức công nghệ cũ hoặc API bịa | Có tra API khớp phiên bản lockfile, kiểm chứng compatibility? |
| P04 | Không reuse, viết trùng hoặc reuse sai | Có phát hiện semantic similarity và điều kiện áp dụng thực tế? |
| P05 | Phân rã sai hoặc quá vụn | Độ hạt nào giảm coordination, không phá atomicity? |
| P06 | Sai code/sai nghiệp vụ dù compile | Chọn representation, thư viện, synthesis hay direct code theo nhiệm vụ? |
| P07 | Sửa nhiều file thiếu nhất quán | Có phát hiện impact, đảm bảo migration và cập nhật contract đồng bộ? |
| P08 | Auth, tenant, PII, validation, secret | Chính sách được cưỡng chế hay chỉ nhắc trong prompt? Có negative tests? |
| P09 | Performance và concurrency | Đo runtime, race, query plan, latency thực; tránh tối ưu token mà làm chậm app. |
| P10 | Kiểm chứng sai, test tự xác nhận | Oracle độc lập, test ẩn, regression, mutation và review có bắt lỗi được không? |
| P11 | Mất trạng thái sau session/handoff | Làm sao chuyển decision/invariant/evidence, invalidation theo revision? |
| P12 | Bảo trì, regeneration, custom code drift | Ai sở hữu spec/output, upgrade/rollback và manual edits thế nào? |
| P13 | Tool dùng sai, tác dụng phụ | Quyền, dry-run, transactional changes, giới hạn sandbox, provenance? |
| P14 | Tích lũy kiến thức sai, overfit, duplicate | Khi nào đáng trích xuất, tái dùng, retire? Không coi lần pass là universal. |
| P15 | Chi phí model, infra, human review | Giá trị ròng theo thời gian, số lần reuse, tỷ lệ fail và overhead? |
| P16 | Interop, lock-in, adoption | Có hỗ trợ repo cũ, model/tool khác, human edit và đường thoát? |

## 4. Đặc điểm đối tượng AI (giả thuyết cần định lượng theo model)
Thế mạnh: chuyển đổi text/code, đề xuất nhiều hướng, dùng công cụ, khai thác pattern, viết test/draft, thực hiện thay đổi theo quy tắc. Hạn chế: output xác suất, hiểu ngữ cảnh không đầy đủ, không tự biết trạng thái máy nếu thiếu công cụ, có thể tự tin sai, chọn sai API, mất lịch sử khi context thay đổi, thiếu oracle nghiệp vụ. Không đồng nhất AI với LLM: agent còn có shell, compiler, editor, Git, search, memory, permission, feedback. Một model mạnh không tự giải quyết mọi thiếu sót môi trường. Tách lỗi model, dữ liệu đầu vào, interface, công cụ, framework, yêu cầu và kiểm chứng.

## 5. Phân loại tác vụ
- Greenfield/scaffold: lặp cấu trúc cao; dễ generator, chưa chứng minh business đúng.
- Existing repo feature: cần conventions, compatibility, context, custom behavior.
- Debug/regression: cần tái hiện, evidence và causal diagnosis; sinh lại module có thể làm tệ hơn.
- Refactor/migration: transformation xác định có thể dùng codemod; semantic change cần oracle, migration state và rollout.
- Novel business/design: quy tắc chưa rõ, khó formal hóa; cần suy luận và phản hồi người dùng.
- Production incident/ops: an toàn, quyền, reversible, logs; không đồng nghĩa viết code.
- UI/UX, async jobs, cross-service integration: visual/behavioral acceptance, ordering, failure handling; không chỉ CRUD.

## 6. Case nghiên cứu đề xuất: lấy danh sách user
Hai câu 'lấy danh sách user' có thể khác mục đích, người gọi, phạm vi tenant, quyền, field visibility, soft delete, pagination/order, search semantics, count, joins, consistency, indexes và audit. Nếu hợp đồng nghiệp vụ thiếu thì không có generator nào tự quyết đúng; nếu hợp đồng đầy đủ thì library, DSL, generator và direct code đều là ứng viên. Cần kiểm tra tenant A/B, role allow/deny, row/field scope, cursor ties/nulls, max limit, dữ liệu lỗi, race, query shape, API backwards compatibility. Dùng dữ liệu giả; chưa chọn implementation.

## 7. Ràng buộc và khoảng trống
Chưa biết tỷ lệ bottleneck ở mỗi giai đoạn, tần suất pattern thật, mức abstraction phù hợp, khi nào model tự tổng quát hóa đáng tin, liệu cải tiến tool interface đủ tốt không. Không mặc định Python, TypeScript, graph, vector DB, MCP, multi-agent hay ngôn ngữ mới. Các giải pháp có thể kết hợp hoặc bị loại; kể cả chỉ dùng công cụ sẵn có. Scope R00 là hiểu và đo, không xây một framework lớn chỉ vì tên dự án.

## 8. Điều chỉnh trọng tâm theo D04
P01–P16 giữ nguyên mã nhưng được nhìn lại theo thứ tự mục tiêu/nhận diện vấn đề → giải pháp nghiệp vụ/hệ thống → phương pháp thực hiện → kiểm chứng. Đây là thứ tự phụ thuộc về logic, không phải quy trình waterfall cứng. Có thêm bài toán quyết định dưới bất định và giới hạn thẩm quyền. Chi tiết, H8–H11 và case study tại [R00A](R00A-problem-discovery-and-decision.md). Không mặc định yêu cầu của PO là một đặc tả, hoặc intent luôn tồn tại duy nhất và đã hình thành đầy đủ.
