# S14 — Tổ chức năng lực sẵn có thay vì xây lại suy luận
2026-11-29 | H12 OPEN | L01 chưa nghiệm thu.
Chủ dự án đánh giá cao định hướng tổ chức và kiểm soát năng lực LLM hiện có, nhấn mạnh đây là giả thuyết cần kiểm chứng. Không phải quyết định chọn framework hay external reasoning engine.

## 1. Bài toán chính xác hơn
Một thất bại quan sát được không tự xác định nguyên nhân. Cùng một đáp án sai có thể đến từ thiếu tri thức cục bộ, không chọn đúng nguồn, không áp dụng phương pháp đã biết, suy luận không đủ năng lực, hoặc thiếu cơ chế kiểm chứng/quyền. Không đồng nhất "model không làm" với "model không thể làm".
H12 (refinement H8/H9/H11/H5): trong một phạm vi task/model/tool/budget xác định, tổ chức và khai thác năng lực sẵn có bằng phương pháp tỷ lệ với bài toán có thể cải thiện nhận diện và quyết định, không cần thay model hoặc tái triển khai toàn bộ phép suy luận. Đây là giả thuyết thực nghiệm, không phải tiên đề. Có thể sai theo model/task. "Năng lực sẵn có" là operational: model thực hiện được một hành vi trong điều kiện thử xác định, không phải biết được biểu diễn nội bộ.

Phân biệt các nguyên nhân và can thiệp ứng viên (không phải taxonomy module):
| Gap quan sát | Can thiệp nhỏ nhất đáng thử | Điều kiện kiểm chứng |
|---|---|---|
| Mục tiêu sai dù thông tin đã có | Nhắc phân biệt goal vs requested means | Cùng evidence/model, thay prompt; M01 |
| Không biết policy cục bộ | Mở nguồn đúng scope, không dạy lại logic | So sánh trước/sau observation; M02/M03 |
| Có nguồn nhưng không tra | Materiality và source selection | B vs D, M06/M07 và outcome |
| Biết điều kiện nhưng vẫn bỏ qua | Gate/verification riêng, nếu cần | Check claim và hành động; M04/M10 |
| Mất trạng thái giữa các phiên | Checkpoint/version/provenance | Kiểm tra khôi phục, stale state; M08/M15/M16 |
| Không giải được suy luận dù đủ evidence và guidance | Công cụ chuyên biệt/model khác/human review | Test oracle phù hợp; không giả định thiếu năng lực chỉ từ một thất bại |
Không nên dùng LLM để giải lại phép tính deterministic nếu công cụ có sẵn phù hợp. Không nên thay việc hiểu mục tiêu của PO bằng schema validator. Prompt không phải security enforcement; nếu cần enforcement thì môi trường thực thi phải có thẩm quyền và kiểm tra độc lập. L01 chỉ xác định cần điều kiện gì và next action có căn cứ, không thay hệ thống authorization.

## 2. Căn cứ phản biện H12
E59 Gloaguen et al. "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?" arXiv:2602.11988, https://arxiv.org/abs/2602.11988 ; https://www.sri.inf.ethz.ch/publications/gloaguen2026agentsmd . Abstract/public lab summary: context files không cải thiện thành công một cách tổng quát trong các settings được nghiên cứu, chi phí inference tăng trên 20%. Không suy rộng sang mọi file hướng dẫn, đặc biệt file chứa chính sách không thể suy từ code. Không kiểm tra raw data, không tái chạy.
E60 "Do Context Files Help Coding Agents? A Two-Agent Ablation Study on Real Repositories" https://aclanthology.org/2026.realm-1.5/ . Abstract: 17 tasks, 3 repos, 288 evaluated runs, hai agent, failure triage quy nhiều lỗi về implementation skill hơn missing context. Phạm vi nhỏ, không đánh giá L01.
E61 METR Guidelines for capability elicitation https://metr.github.io/autonomy-evals-guide/elicitation-protocol/ . Hướng dẫn phân biệt đánh giá năng lực và mức elicitation, kiểm tra failure modes, budget. Không phải nghiên cứu xác nhận H12.
Các nguồn đọc trang công khai/abstract, không đọc PDF/full paper, không chạy. Kết hợp E56–58: hypothesis phải có khả năng bị bác bỏ, không mặc định context nhiều hoặc prompt dài tốt hơn.

## 3. Kiểm chứng H12 bằng thiết kế hiện có, không tạo benchmark mới
Giữ S12 A (interface-only), B (prompt ngắn), D (L01 procedure) cùng model/settings/sources/budget. A/B/D khác instruction; chưa thể quy hiệu ứng cho từng operator. Đo M01/M02/M03/M04/M05/M06/M07 và outcome/revision khi applicable. Sau quan sát failure mới thử ablation một thành phần D, hoặc cấp cùng evidence đầy đủ cho mọi arm để kiểm tra gap thu thập vs gap sử dụng. Việc cung cấp thông tin mới thay đổi điều kiện thí nghiệm, không chứng minh model đã có tri thức đó trong weights. Không dùng LLM tự đánh giá năng lực của chính nó làm oracle. 
- Nếu B đủ ở chất lượng và rủi ro tương đương, D tốn hơn: ưu tiên B, không xây thêm.
- Nếu D tốt hơn B ở subgroup, tái kiểm chứng và thử loại bỏ thành phần để tìm contribution. Không tuyên bố mọi operator cần thiết.
- Nếu mọi arm thất bại dù có đủ evidence, điều tra model, rubric, context, tool access và task difficulty; chưa kết luận không thể.
- Nếu failure thuộc state/authority, cân nhắc existing storage/gates/tools có thể thực hiện điều LLM không bảo đảm; chỉ xây gap đã đo.
Các điều kiện này chưa chốt threshold hay sample size; không coi six-run development pilot là đủ kết luận.

## 4. Tự áp dụng L01 — một quan sát thực trên repository
Tại parent 531794bb627bd20a9b9509dcb479fff1ff66526e, đã đọc README/AGENTS/state/checkpoint và runbook, dùng GitHub tree để kiểm tra đích các Markdown relative links không rỗng trong 7 file (README, AGENTS, RESEARCH-STATE, checkpoint S13, runbook S12, kit README, Knowledge System). Tree không truncated. Counts lần lượt 20,1,21,0,1,1,3; tổng 47 link occurrences, 0 đích file/path thiếu. Kiểm tra bằng JS normalize path và so membership; không kiểm anchor, external URL, code span, semantic correctness, mọi file repo, hoặc độc lập. Đây là quan sát thật về revision, không phải benchmark nhận diện.
Ví dụ trên minh họa phân vai: LLM xác định cần kiểm continuity và nguồn nào; GitHub cung cấp state; phép kiểm path dùng công cụ deterministic. Không cần tạo một engine mới. Chưa có đối chứng nên không kết luận L01 gây ra hiệu quả. Chính repo cũng ghi blocker pilot chưa thay đổi; không biến audit phụ thành tiến độ benchmark.

## 5. Bước có giá trị thông tin cao nhất
S12 runbook vẫn chuẩn; tạo first-subject.txt là bản ghép nguyên văn common prompt + A instruction + initial view của cặp D (không world ID, không đáp án), giảm ma sát vận hành, không thêm harness hay đổi treatment. Moderator có thể bắt đầu một fresh chat và chuyển QUERY về cuộc hội thoại nghiên cứu hoặc dùng replay theo runbook. Không cho subject biết L01 hoặc oracle. Run thứ nhất không đủ so sánh; cần cùng model và cặp A/B/D. Không có model run ở S14. Nếu chưa có transcript, blocker vẫn tồn tại. Không tự dùng API trả phí, không lặp việc mở rộng framework hoặc survey chung. H12 OPEN.

## S21 — Self-assessment of capability and applicability (H12 remains OPEN)
User proposes L01 help increasingly capable models recognize whether their intrinsic capability and knowledge suffice and fit a task, and how to acquire/inspect context efficiently for a good decision. Treat as refinement, not AGI forecast or conclusion. See [S21 review](../../research/l01/s21/README.md). Self-assessment is operational, not access to complete internal knowledge; test confidence vs actual evidence and behavior, distinguish general knowledge from repository-specific state, ability from permission, and action sufficiency from global optimality. Use existing materiality/readiness and M01–M07; model/version changes require revalidation of intervention. E62–63 are preliminary related work. No new engine or metric.

## S22 — Design premise, not prediction task
Owner expects model capabilities to improve and asks to use L01 incrementally on itself rather than spend effort validating forecasts. Treat evolution as a working design premise; no promise of AGI or monotonic improvement in every task. H12 still requires empirical checks of marginal intervention benefit in current task/model context. No need to predict future model abilities to make current decisions. [S22 self-application](../../research/l01/s22/README.md).
