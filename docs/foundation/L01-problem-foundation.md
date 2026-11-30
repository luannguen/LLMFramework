# L01 — Problem Foundation
Canonical research draft v0.7 | 2026-11-29 | OPEN, chưa nghiệm thu.
D05 yêu cầu ưu tiên lớp này. Tên L01 và các điều kiện bên dưới do assistant đề xuất. Đây là nguồn tham chiếu duy nhất hiện hành cho nội dung L01, không phải chân lý tuyệt đối, không phải kiến trúc runtime hoặc spec triển khai. Sau review/validation mới freeze revision làm baseline cho lớp sau; cập nhật bằng decision record, giữ Git history.

## 1. Problem statement
Cho một request r, evidence E có hạn và quyền/budget nhất định, làm thế nào xác định một problem frame có căn cứ, phát hiện các bất định có thể làm thay đổi mục tiêu/ràng buộc/decision, và quyết định đã đủ cho hành động tiếp theo chưa? Mục đích là giảm sai bài toán và tổng chi phí nhận diện, không tối đa số câu hỏi hoặc độ dài spec. Không mặc định giải pháp phải là phần mềm; không mặc định cần tạo LLMFramework mới.

Input có thể là goal, symptom, problem, constraint, đề xuất phương tiện hay yêu cầu triển khai đã đủ rõ. L01 không quyết định thư viện, framework hay generator; chỉ cho phép tiến vào tìm/đánh giá giải pháp khi đủ căn cứ cho bước đó. Discovery và solution exploration có thể lặp: feasibility mới có thể làm thay đổi problem frame. Quyết định chính sách/giá trị thuộc người có thẩm quyền; con người và AI đều có thể đề xuất hoặc nhận diện vấn đề, không dự đoán mọi developer sẽ bỏ code.

## 2. Khung tham chiếu tối thiểu (Problem Frame — thuật ngữ làm việc)
Mượn phép so sánh toán học, không đồng nhất bài toán xã hội với phương trình đóng.
| Thành phần | Câu hỏi | Ví dụ / giới hạn |
|---|---|---|
| Reference frame | Xét ai, ở đâu, thời điểm/revision nào, workflow và môi trường nào? | project P, role manager, màn hình assign, policy revision |
| Entities & semantics | Đối tượng có nghĩa gì, nhận dạng thế nào? | account không đồng nhất project member |
| Current state | Hiện trạng nào đã quan sát, có bằng chứng? | không chọn được assignee; không suy diễn nguyên nhân |
| Desired state | Ai cần đạt điều gì, tại sao? | chọn thành viên hợp lệ để giao task |
| Gap/opportunity | Chênh lệch hiện tại và mong muốn, hoặc cơ hội mới | không bắt buộc có bug; có thể là nhu cầu mới |
| Domain / scope | Input, actors, data, hành vi, state nào thuộc hoặc ngoài phạm vi? | chỉ project P; cả case empty, forbidden |
| Constraints | Điều kiện bất biến và giới hạn tài nguyên/thẩm quyền? | tenant isolation, policy, ngân sách, deadline |
| Outcome domain | Kết quả nào có thể chấp nhận; đâu là không chấp nhận? | chọn được eligible member; từ chối outsider; không mặc định output là list |
| Measures & oracle | Đo đại lượng nào, đơn vị gì, điều kiện nào, ngưỡng nào, ai xác nhận? | task success rate, seconds, scope violations, baseline và acceptance |
| Evidence & uncertainty | Điều nào biết/không biết, nguồn, freshness, conflict, ảnh hưởng? | policy đã duyệt khác với inference từ code |
| Decision authority | Ai xác nhận mục tiêu, policy, risk và trade-off? | PO xác nhận workflow; security owner xác nhận access policy |
| Readiness & invalidation | Đủ để làm gì? Còn điều kiện gì? Khi nào mở lại? | đủ tìm giải pháp, chưa đủ deploy; policy revision đổi thì xem lại |

Không bắt buộc 12 mục dạng biểu mẫu cho task đơn giản. Mỗi trường có thể confirmed/observed/inferred/assumed/unknown/conflict/not-applicable (kèm lý do); thông tin thiếu không tự động là blocker. Frame phải tối thiểu đủ cho action dự định. Không đặt KPI giả cho dữ liệu chưa đo hoặc tự phê duyệt preference.

## 3. Ba câu hỏi và phép kiểm tra

### Q1: Biết hiểu đúng bằng cách nào?
Không dùng self-confidence hoặc đồng thuận nhiều model làm chứng minh. Kiểm tra (a) traceability từ request/observation đến mục tiêu; (b) grounding từng mệnh đề có hậu quả bằng nguồn đúng scope, revision, thời điểm, authority; (c) consistency, scope, feasibility sơ bộ, không trộn solution vào goal trừ constraint bắt buộc; (d) phân biệt được positive/negative/counterfactual scenario; (e) stakeholder/authority xác nhận phần họ sở hữu khi cần; (f) định nghĩa outcome oracle độc lập trước implementation. Kết quả chỉ là được hỗ trợ bởi evidence trong phạm vi, không phải biết ý định riêng tư hoặc chứng minh tuyệt đối.

Phép kiểm tra ngược: nếu đạt outcome đề xuất, vấn đề có thực sự biến mất hoặc cơ hội có đạt không? Nếu chương trình pass technical test nhưng outcome fail, problem/solution vẫn sai. Nếu goal vẫn đạt mà không có feature PO gợi ý, feature không phải requirement tất yếu. Với nghiệp vụ mở, quan sát/pilot và feedback sau thực hiện là cần thiết; acceptance trước code không đảm bảo outcome ngoài đời.

Liên hệ formal requirements: nếu W là domain assumptions và S là specification, kiểm tra W ∧ S ⊨ R (requirement) và W ∧ S khả thỏa, tránh suy luận vacuous. L01 tập trung xác định/validate W và R; S thuộc bước sau. Quan hệ này chỉ có ý nghĩa trong mô hình formal được xác định, không chứng minh W đúng trong thực tế hoặc R là nhu cầu đúng. Nền tảng E20.

### Q2: Biết chưa hiểu đủ bằng cách nào?
Tìm unknown theo taxonomy: goal, entity, state, scope, authority, constraints, acceptance, feasibility, source conflict/freshness, change. Đối với mỗi unknown, tạo ít nhất một diễn giải khác có căn cứ khi thích hợp; hỏi liệu thay đổi câu trả lời có làm đổi goal, scope, policy, outcome, hoặc action kế tiếp không. Đó là materiality, không phải checklist hoàn chỉnh mọi chi tiết. Nếu hai thế giới cùng evidence nhưng outcome khác nhau, không thể bảo đảm phân biệt chỉ bằng suy luận. Có unknown unknowns: đối chiếu domain expert, incident, counterexamples, independent review, telemetry trong phạm vi; không thể chứng minh đã tìm hết chúng.

Evidence record tối thiểu cho claim quan trọng: nội dung, loại (fact/requirement/preference/inference/assumption), source/locator, revision/time, scope, authority, trạng thái, conflict, ảnh hưởng, trigger invalidation. Không có thứ bậc nguồn chung cho mọi câu hỏi: runtime xác nhận hành vi hiện tại, không xác nhận policy đúng; policy xác định hành vi được phép, không chứng minh code đang làm đúng. User input về goal không tự ghi đè access rule. Kiểm tra quyền trước đọc, dùng dữ liệu ít nhất cần thiết.

### Q3: Biết khi nào dừng phân tích?
Readiness là quan hệ giữa frame và action, không phải một điểm số toàn cục. Đủ cho read-only inspection không đồng nghĩa đủ cho chọn solution, mutate, release hay truy xuất dữ liệu thật. Các trạng thái đề xuất:
- DISCOVER: có unknown material có thể giải qua nguồn được phép; chọn inspect/observe/reproduce hoặc ask tập trung.
- NEED_DECISION: preference/policy còn thiếu hoặc conflict cần owner quyết định.
- READY_FOR_SOLUTION: goal, scope và constraints đủ để so sánh giải pháp; có oracle phù hợp, unknown còn lại được liệt kê/giới hạn, không cần hỏi chi tiết implementation chưa ảnh hưởng.
- CONDITIONAL: chỉ được phép làm action ít rủi ro, có điều kiện, reversible và có giới hạn; ghi giả định, rollback, trigger.
- BLOCKED: không thể làm action dự định vì thiếu quyền hoặc critical evidence; có thể tiếp tục phần an toàn khác.
- NO_CHANGE: evidence cho thấy yêu cầu đã đạt, premise sai hoặc không cần thay đổi; xác nhận outcome hoặc giải thích bằng chứng. Không coi đây là mặc định khi còn thiếu thông tin.

Gate logic đề xuất cho action a: authority, hard constraints, material unknowns relevant to a, success/verification plan, evidence adequacy và bounded residual risk phải đáp ứng ngưỡng phù hợp với a. Nếu chưa có evidence/authorization critical: không cho phép action đó; budget hết không biến thiếu thông tin thành pass. Nếu câu hỏi tiếp không có khả năng đổi quyết định hoặc lợi ích kỳ vọng không đáng chi phí và không còn blocker, dừng discovery cho action đó. Nếu mọi action rủi ro đều bị chặn, báo blocker/escalate, không hỏi vô hạn. Nếu có urgency, chọn containment hợp lệ trong scope, không tự bypass policy. Giới hạn số lượt/tool/time do task owner hoặc policy xác định; chưa có số mặc định.

Có thể dùng Value of Information và sequential decision (E24), nhưng chưa có probability/loss đáng tin; dùng qualitative scenario/dominance và risk gate trước. Confidence 95% tự báo không phải tiêu chí đủ. Cần kiểm chứng stop rule qua benchmark, không cam kết tối ưu toàn cục.

## 4. Đầu ra và vòng đời
Đầu ra tối thiểu: goal/problem frame, evidence trọng yếu, material unknown/conflict, acceptance oracle, decision/next action kèm điều kiện và lý do. Trình bày ngắn cho low-risk, chi tiết cho high-risk. Baseline được quản lý version, không lưu một bản truth tĩnh cho cả thế giới. Khi evidence, revision, stakeholder goal, policy hay runtime đổi: xác định claim/action bị ảnh hưởng và mở lại đúng phạm vi; giữ lịch sử thay vì overwrite không dấu vết. Có thể dùng text, structured data hoặc công cụ sẵn có; chưa chọn representation/implementation.

### 4.1. S43 — Nội dung bàn giao tối thiểu (đề xuất làm rõ §4)
S42 đặt câu hỏi phương pháp nhận thức hay lớp có đầu ra xác định. Hai điều này không loại trừ nhau; §4 vốn đã yêu cầu problem frame và next action. [PROPOSAL] Tách **phương pháp tạo nhận thức** khỏi **nội dung nhận thức được bàn giao** và **phương tiện biểu diễn**. Chưa cần xác định phương tiện (text/JSON/schema/graph/engine). Nội dung phải đủ cho hành động đích, không bắt buộc mọi trường cho mọi task.

| Nội dung | Điều người tiếp nhận cần biết |
|---|---|
| Problem frame | Vấn đề/mục tiêu thực sự, hiện trạng, kết quả mong muốn; reference frame và scope liên quan |
| Constraints | Điều kiện bắt buộc, preference/trade-off và thẩm quyền; phân biệt đã xác nhận với chưa xác nhận |
| Evidence | Căn cứ đủ cho claim có hậu quả, nguồn và hiệu lực/phạm vi, phân biệt inference/assumption |
| Material unknowns | Điều chưa biết hoặc conflict có thể đổi hành động; hướng giải nếu còn cần |
| Acceptance | Outcome nào được chấp nhận và cách kiểm tra phù hợp; chưa có oracle thì không tuyên bố đã đạt |
| Decision | Action đích cụ thể, readiness, lý do, giới hạn; nếu chưa đủ thì discovery/need-decision/block đúng phạm vi |
| Revision | Điều kiện làm mất căn cứ của quyết định và phần cần đánh giá lại; provenance/phiên bản khi material |

Các nhóm trên là tổ chức lại §2–4 và Semantics §4, không thêm loại tri thức/operator/function/metric, không phải schema bắt buộc. Claim và decision phải có căn cứ truy ngược được tương ứng với hậu quả; không bắt người nhận diễn lại toàn bộ discovery. Output có thể là NO_CHANGE, discovery, hoặc BLOCKED, không mặc nhiên chuyển sang lựa chọn giải pháp. Một frame tốt chưa tự cấp quyền thực thi, chưa chứng minh kết quả ngoài đời. Người nhận có thể trả về bất định material phát sinh do feasibility, không cần chờ L01 giải mọi unknown trước khi nghiên cứu giải pháp.

[OPEN] Chưa có consumer L02 được xác định hoặc kết quả kiểm chứng tính đầy đủ liên lớp. Đây là semantic handoff candidate, không tuyên bố contract runtime hay acceptance L01. [S43](../../research/l01/s43/README.md) là ví dụ tự áp dụng trên quyết định dự án hiện tại, không phải independent evaluation. Giữ §6 và Evaluation §4 về freeze; không dùng handoff để tự phê duyệt L02.

### 4.2. S44 — Nhu cầu của người tiếp nhận (đề xuất)
Đầu ra L01 phải đủ cho action đích, không phải đủ để biết trước mọi solution. Người tiếp nhận cần phân biệt (i) mục tiêu/acceptance, (ii) điều kiện loại trừ phương án, (iii) tiêu chí và preference dùng để so sánh, (iv) căn cứ/unknown có thể làm đổi lựa chọn. Chi phí, feasibility, dependency hoặc kiểm chứng đặc thù của candidate có thể chỉ xuất hiện sau khi khảo sát; nếu làm đổi frame thì phản hồi vào L01. Khi nhiều phương án hợp lệ có trade-off chưa được owner xác định, không tự gán trọng số hay tuyên bố tối ưu duy nhất. Xem [S44](../../research/l01/s44/README.md) đối chiếu hồi cứu S39/S40. Đây là làm rõ ranh giới §4.1, không thêm trường bắt buộc, không chứng minh sufficiency phổ quát, không phê duyệt L02.

### 4.3. S60 — Môi trường vận hành tối thiểu (working proposal)
[S57](../../research/l01/s57/README.md), [S58](../../research/l01/s58/README.md) và [S59](../../research/l01/s59/README.md) phân biệt nhận thức, nội dung tri thức, bộ nhớ và công cụ. L01 sử dụng các vai trò hỗ trợ ngay trong discovery. Memory cung cấp locator/content/provenance; L01 đánh giá relevance, support, scope, applicability, materiality và readiness. Retrieval không đồng nghĩa grounding; grounding không tự cấp quyền. Công cụ quan sát/kiểm chứng/thực thi theo contract và quyền bên ngoài. Không định danh memory/capability là L02.

Mô hình thực hành: request + target frame + authorized context/tools → khôi phục trạng thái khi cần → xác định unknown material → tìm và đọc nguồn đúng revision → đánh giá căn cứ/điều kiện áp dụng → cập nhật frame → quyết định hành động đích theo §3 → bàn giao theo §4.1. Feedback có thể mở lại phần phụ thuộc. Không bắt buộc mọi bước cho task đơn giản.

Có thể dùng context làm working state, docs/source/skill/test làm knowledge/procedure, Git/checkpoint làm provenance/lịch sử, README làm navigation, active handoff làm current view. Không mặc định nguồn mới hơn đúng hơn; không dùng kết quả search làm chứng cứ trực tiếp. Khi premise đổi, giữ phần còn support và lịch sử theo [Semantics](L01-semantics-and-transition.md). Tích hợp bài học material vào nguồn chuẩn phù hợp theo [Knowledge System](L01-knowledge-system.md), giữ trạng thái epistemic/approval. Không tạo thêm engine chỉ vì cần bộ nhớ.

Đây là working proposal dùng LLM và công cụ hiện có, không phải API/schema/runtime. §1/§3/§6 không đổi. Formal acceptance và H12 OPEN; chưa chứng minh autonomy, transfer hoặc comparative benefit.

## 5. Đánh giá, phản biện và giới hạn
Xem [Evaluation](L01-evaluation.md), [Cases](L01-cases.md). Cần đo đúng problem, detection material unknown, readiness correctness, effort và downstream outcome. Không thưởng verbosity, hỏi nhiều, không làm gì hoặc chặn mọi thứ. Nếu workflow hiện có (HVE Core/ClarifyGPT/agent mặc định + prompt) đạt tương đương ở cost thấp hơn, không cần viết framework mới. Không có benchmark đã chạy, không thể khẳng định con người hay LLM vượt trội tổng quát.

## 6. Điều kiện freeze đề xuất
Chủ dự án review định nghĩa và phạm vi; review prior art và đối chứng; thống nhất oracle, protocol, hard gates, threshold trước holdout; pilot, sửa rubric và đánh giá lại độc lập; công bố evidence, failures, limitations; quyết định chấp nhận baseline cho lớp sau hoặc sửa lại. Không cần chứng minh tuyệt đối; cần mức tin cậy được định nghĩa cho phạm vi dùng. L01 chưa qua bất kỳ gate nghiệm thu thực nghiệm nào.

## 7. Materiality Test — mức ảnh hưởng và giá trị của tri thức (D06, draft)
Định nghĩa vận hành đề xuất: một unknown material đối với action/decision a trong frame F tại thời điểm t nếu có trạng thái khả dĩ tương thích với evidence mà khi biết thêm, lựa chọn hợp lệ, tham số, phạm vi, điều kiện an toàn, chi phí/hậu quả, acceptance hoặc mức readiness của a có thể thay đổi đủ đáng kể theo tiêu chí của task. Materiality không phải thuộc tính vĩnh viễn của một dữ kiện. Dùng cả phản chứng premise, không chỉ thay đổi tên action. Độ quan trọng của thông tin khác với giá trị thu thập: critical constraint chưa biết vẫn là blocker dù nguồn đắt hoặc không có quyền.

Tách bốn câu hỏi:
1. Relevance: thông tin có liên quan tới mục tiêu/action theo quan hệ ngữ nghĩa/nhân quả/ràng buộc nào? Có alternative state hợp lý không?
2. Impact: nếu giá trị khác đi thì decision, outcome, parameter, risk, evidence requirement thay đổi gì và bao nhiêu? Có hiệu ứng joint, dependency, ngưỡng hoặc hậu quả hiếm nhưng nghiêm trọng?
3. Acquisition: nguồn nào có thẩm quyền/khả năng phân biệt, độ tin cậy, chi phí, thời gian, quyền/privacy, freshness và thông tin trả về? Có phép thử rẻ hơn hoặc safe default?
4. Readiness: cần giải unknown ngay, để sau, chấp nhận assumption có giới hạn, hay block đúng action? Stop khi đủ cho hành động cụ thể, không khi hết budget đơn thuần.

Phản chứng: nắng/mưa không đổi cách đập trứng trong bếp kiểm soát; có thể đổi điều kiện bảo quản, nguồn nhiệt hoặc vận hành ngoài trời trong frame khác. Loại trứng có thể không material khi mục tiêu chỉ dọn vỏ đã bỏ. Số lượng phụ thuộc khẩu phần, recipe, waste tolerance; không suy ra một số nếu thiếu. Không hỏi mọi thuộc tính. Hai dữ kiện đơn lẻ có thể không đổi quyết định nhưng kết hợp thì đổi (ngoài trời + không có mái). Xét set unknowns theo dependency/scenario, không chỉ xếp hạng từng cột. Sự không chắc chắn cao không đồng nghĩa giá trị thông tin cao. Một fact đã rõ không cần hỏi lại; một unknown low-probability nhưng hậu quả critical vẫn cần safety gate. Khi không thể thu evidence, chọn bounded action hợp lệ hoặc dừng, không suy đoán để pass.

Quan hệ với Q3: Materiality là input của readiness, không phải điều kiện đủ duy nhất; authority, hard constraints, evidence quality, acceptance và residual risk vẫn là các gate. Có thể ưu tiên thông tin bằng VoI/decision sensitivity; không tự gán xác suất hoặc điểm số giả. Xem E29–E33 và evaluation bổ sung.

## 8. Phương pháp luận, miền tri thức và tính phổ quát (D06, draft)
Mục tiêu phổ quát là một quy tắc nhận diện/đánh giá dùng được xuyên miền, không phải LLM biết mọi quy tắc domain. Mỗi claim cần phương pháp xác minh phù hợp. Domain routing là chọn loại tri thức và nguồn dựa trên mục tiêu, thực thể, tác động, chứ không chỉ từ khóa. Một problem có thể nhiều miền; F&B (khẩu phần, vệ sinh, quy trình bếp) có thể cần nhiệt học, cơ khí hoặc logistics nếu thiết bị/quy mô là biến material. Payment cần UX/tâm lý, distributed systems, nghiệp vụ tài chính, security và compliance. Không duyệt tất cả lĩnh vực cho mọi task.

Quy trình nghiên cứu đề xuất: goal → câu hỏi decision-critical → domain/quan hệ → phương pháp → nguồn và dữ liệu được phép → metric/unit/điều kiện → evidence → cập nhật frame/readiness. Có thể dùng suy diễn cho invariant hình thức, quy nạp/thống kê cho pattern hành vi, giả thuyết giải thích cho nguyên nhân, thử nghiệm can thiệp cho quan hệ nhân quả khi phù hợp, field observation/interview cho workflow và goal, policy review cho allowed/forbidden. Phương pháp luận phải cho biết khi nào mỗi phương pháp không đủ. Không coi một checklist hoặc một triết lý là phương pháp phổ quát đã chứng minh.

## 9. Thực tiễn và giới hạn tri thức của LLM (D06, draft)
LLM không có đặc quyền nhận biết thực tại chỉ vì có kiến thức hoặc internet. Tool output là biểu diễn quan sát có scope/revision/time, có sai số và có thể bị nhiễu, thiếu hoặc giả. Phân biệt (a) tri thức nền/kinh nghiệm từ literature (prior); (b) claim stakeholder/report (reported); (c) observed behavior có công cụ đo/phép kiểm tra, dữ liệu phù hợp; (d) thử nghiệm mô phỏng, không tự suy rộng production; (e) kết quả thực địa trong điều kiện sử dụng và acceptance của người có quyền; (f) policy/norm (điều phải tuân theo, không phải mô tả hiện trạng); (g) suy luận/hypothesis. Không có ranking chung: log không xác định user intent, interview không chứng minh DB commit, quy tắc nghiệp vụ không chứng minh hệ thống thực thi đúng, internet không chứng minh project đang có cùng hiện tượng.

Operational practical validation: nêu claim + điều kiện bác bỏ; chọn observation/experiment và metric phù hợp; kiểm tra nguồn, thiết bị/công cụ, sample, time/revision, representativeness, bias/confounders, quyền và khả năng tái lập; so sánh outcome với acceptance; cập nhật mức độ hỗ trợ và phạm vi claim, ghi negative/inconclusive results. Một quan sát có thể bác bỏ mệnh đề phổ quát nhưng không chứng minh mọi trường hợp; pass trong sandbox không chứng minh production. Không đòi can thiệp vào production để chứng minh mọi điều. Khi thiếu quan sát thực địa, ghi rõ limitation, dùng sandbox/fixtures/owner feedback và chọn mức quyết định tương ứng. Không chạy giao dịch thật để thử lỗi double-click; dùng mock/sandbox, fault injection và oracle transaction state.

Ví dụ payment: giả thuyết một số user retry khi không có feedback cần đo tỷ lệ retry theo latency/UX/network trong scope (không khẳng định mọi user hoặc x giây chung). Yêu cầu invariant độc lập: cùng ý định chuyển tiền đã được nhận diện phải không tạo nhiều hiệu ứng tài chính ngoài policy, nhưng giao dịch thứ hai được ủy quyền riêng có thể hợp lệ. Disable nút không đủ để loại retries/race; idempotency, atomicity, reconciliation là ứng viên ở lớp giải pháp, chưa chọn. Kiểm chứng thực tiễn gồm trace cùng operation, timeout sau commit, request đồng thời, retry/restart, trạng thái không xác định và giao dịch hợp lệ khác; kiểm tra ledger/sandbox và user feedback. Nguồn Stripe chỉ minh họa cơ chế, không xác nhận app hiện tại. Xem cases bổ sung.

## 10. Tự áp dụng và kế thừa
L01 cần tự áp dụng đối với chính dự án: hỏi liệu biết thêm về HVE Core có đổi quyết định build/reuse không (có thể đổi đáng kể); đã đủ cho source review, chưa đủ kết luận efficacy hoặc freeze. Review tại [L01 HVE Core](../research/L01-hve-core-review.md) xác nhận có nhiều phương pháp giống hướng nghiên cứu. Không coi các tên Materiality Test, adaptive reasoning, readiness là phát minh mới. Cần đánh giá phương pháp tồn tại trước viết module mới. Mọi phần trên vẫn là canonical draft, chưa nghiệm thu.

## 11. D07 — Hệ tri thức tích lũy
[ L01 Knowledge System ](L01-knowledge-system.md) là phần canonical được ủy quyền về phân loại tri thức, ứng viên tiên đề, định nghĩa/ký hiệu, mệnh đề hình thức, phương pháp và quy trình review. File hiện tại tiếp tục là entrypoint về problem frame, materiality, evidence, methodology và readiness. Không có hai nguồn chuẩn cho cùng một định nghĩa: formal catalog dẫn tới phần vận hành tại đây; nếu phát hiện mâu thuẫn phải ghi conflict và review cả dependency, không ngầm chọn một bản. M01–M14 và cases vẫn ở file riêng đã liên kết. D07 chỉ xác nhận phương pháp tổ chức; các mục AX/THM/PR mới chưa được nghiệm thu. Không xem model mạnh, best practice, consensus hay source có uy tín là axiom hoặc proof về môi trường thực.

## 12. D08 — Mục đích và tính có thể hiệu chỉnh
Mục đích, phạm vi, outcome và non-goals đề xuất được duy trì tại [README](../../README.md), không tạo bản sao cạnh tranh. L01 là tầng nhận diện vấn đề có căn cứ và readiness theo action, không phải lời hứa biết tuyệt đối hoặc chọn giải pháp tối ưu toàn cục. Các phép biến đổi tri thức tại [Knowledge Operations](L01-knowledge-operations.md); formal catalog/việc review tiên đề tại [Knowledge System](L01-knowledge-system.md). Khi model thiếu trạng thái thật hoặc evidence sai, không thu hẹp một cách mù quáng; mở lại mô hình/khung tham chiếu và kiểm tra dependency. Mục tiêu hiện tại là review, không chọn runtime. Các nội dung S07 vẫn draft, chưa nghiệm thu.

## 13. D09 — Logic và điều kiện vận hành
[Logic and Decision](L01-logic-and-decision.md) là nguồn canonical draft cho trạng thái hỗ trợ evidence, phép logic, bảng readiness và contract hàm. Phân biệt claim đúng trong thực tại, trạng thái evidence, phê duyệt và quyền hành động. Bảng chân trị là công cụ cho connective đã xác định, không thay thế ontology, quantifier, domain reasoning, evidence quality, TMS, materiality hoặc empirical validation. L01 cần giữ open-world default khi chưa có chứng minh completeness, scope/temporal identity và provenance. Mục đích tại README là working baseline, chưa freeze.

## 14. D10 — Ngữ nghĩa và chuyển trạng thái tối thiểu
[Semantics and Transition](L01-semantics-and-transition.md) quy định bản nháp về claim identity/scope/time, relation semantics, grounded derivations và invalidation. Mục tiêu là ngăn sai nhận diện và quyết định quá sớm; không tăng số operator/logic nếu không có case material. [Pilot protocol](../research/L01-pilot-protocol.md) là draft kiểm chứng đầu-cuối, chưa thực hiện. Fixture S09 là kiểm tra hữu hạn, không phải implementation hoặc chứng nhận L01.

## 15. S10 — Căn cứ đánh giá và giới hạn
[Oracle](../research/L01-oracle.md) là tài liệu bổ sung cho evaluation, không đổi truth/logic hoặc định nghĩa mục đích. Đánh giá đúng mục tiêu và readiness phải xét evidence có thể biết ở thời điểm quyết định, không chỉ hidden answer; kết quả đúng do đoán không tự là nhận diện có căn cứ. S10 dry-run công cụ chấm, chưa benchmark LLM; không tăng độ phức tạp L01 trước khi tìm gap qua pilot.

## S14 — Capability elicitation (H12, OPEN)
L01 có thể tổ chức và kiểm soát cách sử dụng năng lực hiện có, không mặc định thay cơ chế suy luận. H12 là giả thuyết được yêu cầu tiếp tục nghiên cứu, không phải tiên đề. Phân biệt model capability, evidence availability, utilization, state continuity và enforcement; một failure không tự chỉ nguyên nhân. Dùng intervention nhỏ nhất có thể kiểm chứng theo [S14 review](../research/L01-s14-capability-elicitation.md). Prompt không thay hard authorization gate; không xây thêm công cụ trước khi gap được đo. Không thay mục đích README.

## S21 — H12 refinement: capability sufficiency and fit
The owner proposes that L01 help models recognize whether available intrinsic capability, knowledge and evidence suffice for the action, and identify necessary context/code inspection rather than assume more reasoning or more code is needed. This is a hypothesis, not an axiom or forecast. Self-confidence alone does not establish evidence sufficiency, authority, or correctness. Reuse existing Frame/Ground/Materiality/Validate/Readiness; see [H12](../research/L01-s14-capability-elicitation.md) and [S21 evidence](../../research/l01/s21/README.md). Model upgrades may change useful intervention; re-evaluate within scope. No new operator or requirement to inspect every codebase.

## S22 — D12: hoàn thiện từng bước bằng tự áp dụng
Chủ dự án yêu cầu sử dụng L01 để hoàn thiện L01 từng bước, không dành nghiên cứu để dự báo sự tiến bộ/AGI. Model evolution là giả định thiết kế làm việc, không là tiên đề; kiểm tra năng lực thực tế khi model/task thay đổi, H12 OPEN. Mỗi increment chọn một nhu cầu material, dùng năng lực/công cụ hiện có trước, tạo đầu ra sử dụng được và kiểm chứng đúng phạm vi, ghi điều còn thiếu/điều kiện mở lại. Tự áp dụng S22 dùng chính Frame/Ground/Materiality/Validate/Readiness, Git và replay đã có; xem [S22](../../research/l01/s22/README.md). Chưa nghiệm thu phương pháp; không đồng nhất nghiên cứu/prototype với product implementation. Không đổi mục đích README hoặc thêm hệ logic.
