# L01 — Hệ thống tri thức và nền tảng hình thức

Canonical companion draft v0.3 | 2026-11-29 | OPEN.
D07 xác nhận nhu cầu tổ chức tri thức. Cấu trúc, tiên đề, ký hiệu, mệnh đề và phương pháp dưới đây là đề xuất chưa nghiệm thu. Entry point: [L01 Problem Foundation](L01-problem-foundation.md). File này sở hữu taxonomy và formal catalog; không thay thế định nghĩa vận hành, evaluation hoặc evidence hiện có.

## 1. Phương pháp luận xây hệ tri thức

Tiên đề được chấp nhận không cần chứng minh *trong hệ đang xét*, không mặc nhiên là chân lý của mọi thế giới thực. Việc lựa chọn tiên đề vẫn cần giải thích phạm vi, mục đích, tính hữu ích, khả năng tương thích và hệ quả; nếu hệ không thích hợp phải sửa giả định và revalidate phụ thuộc. Một định lý là mệnh đề được suy ra bằng lập luận hợp lệ từ giả thiết và quy tắc suy diễn; một định luật thực nghiệm cần dữ liệu, miền áp dụng và khả năng bị chỉnh sửa khi có evidence mới. Nguyên tắc chuẩn tắc (điều nên/phải làm) khác mệnh đề mô tả (điều xảy ra). Không có một thứ tự phổ quát duy nhất cho mọi ngành; thứ tự dưới là lựa chọn tổ chức L01, kết hợp formal reasoning và empirical research, không ép đời sống thành toán học.

Hai nhánh song hành:
- Formal: primitive terms + axioms + definitions + inference rules → propositions/lemmas/theorems/corollaries; proof và countermodel; conditional on assumptions.
- Empirical: questions + hypotheses + methodology + observations/experiments → results + scoped empirical generalizations; reproducibility, measurement uncertainty, alternative explanations.
- Normative: mục tiêu, giá trị, authority, constraints và policy → decision criteria; review/approval, không chứng minh giá trị bằng số liệu đơn thuần.
Ba nhánh liên kết qua model/operational definitions và kiểm nghiệm trong domain. Không nâng kết quả empirical thành theorem hoặc policy thành truth. Một equation chỉ là representation: có thể định nghĩa, identity, theorem, empirical fit hoặc giả thuyết tùy nội dung.

## 2. Loại tri thức (mã đề xuất, không phải DB schema)

| Type | Đối tượng | Căn cứ để chấp nhận / sửa |
|---|---|---|
| PT | Thuật ngữ nguyên thủy | Vai trò, miền, không định nghĩa vòng |
| AX | Tiên đề formal | Chấp thuận premise trong model, review consistency/phạm vi và hệ quả |
| DEF | Khái niệm/định nghĩa | Rõ nghĩa, không vòng, ví dụ/ngoại lệ, operationalization nếu đo |
| NOT | Ký hiệu, đơn vị, kiểu | Bảng symbol, domain/codomain, dimension |
| IR | Quy tắc suy diễn | Logic được chọn, soundness trong model |
| ASM | Giả định mô hình | Nêu điều kiện, kiểm tra áp dụng, bỏ/sửa khi premise không đúng |
| PR | Mệnh đề | Nêu giả thiết; proof nếu formal, evidence nếu empirical |
| LEM/THM/COR | Bổ đề/định lý/hệ quả | Lập luận hoặc proof, dependency và review; chưa proof không gọi established theorem |
| LAW | Định luật/quy luật thực nghiệm | Dữ liệu đa tình huống, uncertainty, phạm vi, phản chứng; không tuyên bố universal từ pilot |
| HYP | Giả thuyết nghiên cứu | Điều kiện test/bác bỏ, baseline, oracle, chưa mặc định đúng |
| PRI | Nguyên tắc thiết kế/chuẩn tắc | Rationale, counterexample, owner approval, trade-off |
| MTH | Phương pháp/heuristic | Input/output, điều kiện, bước, failure modes, đối chứng |
| EQ | Công thức/biểu diễn | Gắn loại claim, giả thiết, đơn vị, proof/fit nếu cần |
| MET | Thước đo | Goal/question, numerator/denominator, unit, oracle, sample/conditions |
| OBS/EVD | Quan sát/bằng chứng | Provenance, scope, method, time, uncertainty, quyền |
| RES | Kết quả kiểm định | Protocol, data, logs, reproducibility, limitation, negative/inconclusive |
| DEC | Quyết định/policy | Owner, authority, effective scope/date, rationale, supersession |
| Q | Câu hỏi mở | Tại sao material, nguồn/method, resolution condition |

Không cần dùng mọi loại ngay; không tạo mục LAW nếu chưa có dữ liệu. Định nghĩa có thể bị sửa vì không hữu ích, không phải vì một convention bị thực nghiệm bác bỏ như hypothesis.

## 3. Ba trục quản trị độc lập

1. Loại claim: ở bảng trên (mệnh đề logic, empiric, norm, method, ...).
2. Trạng thái epistemic: chưa kiểm tra, giả định, có lập luận điều kiện, được evidence hỗ trợ, bị phản chứng, mâu thuẫn, chưa kết luận, not-applicable. OBSERVED là provenance của quan sát, không chứng minh mọi diễn giải. PROVED chỉ dùng với proof trong formal model xác định. EMPIRICALLY_SUPPORTED luôn kèm phạm vi và độ không chắc chắn.
3. Lifecycle/approval: DRAFT → REVIEW → ACCEPTED/REJECTED → SUPERSEDED/REOPENED. ACCEPTED không tự biến claim thành sự thật; chỉ xác nhận baseline được phép dùng trong phạm vi đã duyệt.

Scope/version/time là metadata riêng: model-relative (proof phụ thuộc premise, không hết hạn chỉ vì thời gian), domain-specific (phụ thuộc điều kiện), environment snapshot (revision/time, cần invalidate), normative (policy hiệu lực theo owner), convention (versioned). Không đánh đồng freshness với correctness. Ví dụ quyết định D07 accepted về tổ chức; AX-01 vẫn draft; số user runtime có thể stale; giả thuyết H8 không tự pass khi owner chấp thuận nghiên cứu.

## 4. Ký hiệu và mô hình tối thiểu (NOT-01, EQ-01)

Dùng ký hiệu như công cụ tư duy, chưa chọn formal language/proof assistant:
- W: tập trạng thái khả dĩ của thế giới theo mô hình, w ∈ W. Gồm intent khi đã hình thành, state, constraints; model có thể thiếu hoặc sai. Không giả định liệt kê được toàn bộ.
- F: reference frame (actor, scope, time, workflow, environment); G: goal; E: evidence quan sát được; W(E,F) ⊆ W: các trạng thái tương thích với evidence theo model và điều kiện đã nêu. Nếu evidence mâu thuẫn hoặc W(E,F)=∅, không dùng vacuous truth để cho phép hành động.
- A: tập action ứng viên; V(w) ⊆ A: các action đạt tiêu chí hợp lệ cho trạng thái w (authority, safety, goal/scope và acceptance ở mức action). V có thể rỗng; không khẳng định biết toàn bộ V.
- q: phép thu thông tin được phép; z: kết quả có thể nhận. E' = E ∪ {z} chỉ khi quan sát mới được diễn giải nhất quán trong model snapshot; trong thế giới thay đổi có thể cần retract/revise.
- L(a,w): loss nếu có đơn vị phù hợp; K(q): acquisition cost; không ép safety/authority thành tiền. Nếu không có probability/utility đáng tin thì dùng scenarios, hard constraints và partial order.
- d(E,F): decision rule (có thể chọn hỏi/inspect/abstain); chưa có implementation.
Không sử dụng cùng một ký hiệu để lẫn action và authority; authority là thành phần trong F và V ở đây. Mô hình này giới hạn: không bao quát goal chưa hình thành hoặc tác động làm thay đổi W; cần mở rộng nếu material.

## 5. Các ứng viên tiên đề tối thiểu (AX) — lịch sử S06, superseded về phân loại bởi §10 S07

Tất cả DRAFT, chưa có owner acceptance riêng, chưa chứng minh independent/consistent đầy đủ. Bảng này lưu đề xuất S06, không phải catalog đang hiệu lực; §10 ghi ánh xạ và trạng thái hiện tại. Không coi các lời mô tả hành vi LLM là axiom.

| ID | Phát biểu trong mô hình | Phạm vi/giới hạn |
|---|---|---|
| L01-AX-01 | Một trạng thái thực w được biểu diễn (có thể không đầy đủ) bằng một trạng thái của W trong mỗi episode được mô hình hóa. | Giả định idealization của model; nếu misspecified hoặc goal chưa xác định, không áp trực tiếp. |
| L01-AX-02 | Bộ quyết định chỉ có thể sử dụng thông tin quan sát được, prior/model, quy tắc và randomness đã cấp tại thời điểm quyết định. | Không tuyên bố LLM biết hết input; loại khả năng oracle bí mật theo giả thiết. |
| L01-AX-03 | Tính hợp lệ của action được xét tương đối với w và tiêu chí/scope đã nêu, biểu diễn qua V(w). | Convention/mô hình về admissibility, có thể chuyển thành definition thay vì axiom sau review. |
| L01-AX-04 | Trong bài toán tĩnh với evidence chính xác được thêm nhất quán, tập trạng thái tương thích với cả evidence cũ và mới là giao của hai tập tương thích. | Chỉ cho mô hình tĩnh, exact observations; noisy/dynamic evidence cần model khác. Có thể là hệ quả trực tiếp của định nghĩa W(E,F), cần loại khỏi AX nếu dư thừa. |

Chủ ý để AX-03/04 ở diện ứng viên nhằm phản biện: không cần giữ một tiên đề nếu suy ra từ definition. Kiểm tra minimality, countermodel, scope và các primitive chưa đủ; không bịa một axiom chỉ để đủ số. Có thể chỉ giữ AX-01/02 như modeling assumptions thay vì gọi cả hệ là axiomatic.

Nguyên tắc dự kiến riêng, không phải tiên đề:
- L01-PRI-01: Không nâng inference/assumption thành observed fact thiếu evidence thích hợp.
- L01-PRI-02: Không đánh đổi hard safety/authority bằng token/cost; readiness theo action.
- L01-PRI-03: Ưu tiên nghiên cứu/đo đúng câu hỏi, giới hạn effort theo materiality và budget; không mặc định hỏi hoặc code.
- L01-PRI-04: Tái đánh giá khi premise, world state, policy hoặc goal thay đổi; giữ lịch sử và invalidation.
Tất cả là candidate design principles, dựa D04–D07; việc tuân thủ và hiệu quả cần đánh giá riêng.

## 6. Mệnh đề và định lý ứng viên

### L01-THM-01 — Giới hạn phân biệt với evidence giống nhau
Status: conditional proof supplied, DRAFT / chưa independent review.
Giả thiết: hai trạng thái w1,w2 cho cùng input E,F, cùng model/prior/decision rule; V(w1) ∩ V(w2) = ∅ đối với class action đang xét. Không có nguồn phân biệt ngoài input đã cấp. Mệnh đề: không decision rule nào dựa chỉ trên input đó bảo đảm chọn action hợp lệ trong cả hai trạng thái.
Chứng minh ngắn: deterministic rule trả cùng a cho cùng input. Nếu hợp lệ ở cả hai thì a ∈ V(w1) ∩ V(w2), trái giả thiết. Với randomized rule, phân phối action như nhau ở cả hai; để chắc chắn hợp lệ ở cả hai, phải có probability 1 ở từng V, kéo theo probability 1 ở giao rỗng, mâu thuẫn. QED trong model.
Giới hạn: không nói AI không thể đoán đúng thường xuyên, không nói mọi ambiguity cần hỏi. Nếu có action chung an toàn (ví dụ inspect/ask/abstain) thì giả thiết giao rỗng không còn đúng đối với tập action mở rộng. Không chứng minh về mọi LLM hoặc trạng thái ngoài model.
Dependency: NOT-01, ASM-02/DEF-07 (trước AX-02/03), ordinary set/probability reasoning. Không tuyên bố định lý mới trong học thuật.

### L01-PR-01 — Robust admissibility
Status: conditional argument, DRAFT.
Nếu W(E,F) không rỗng, chứa trạng thái thật và a ∈ giao V(w) với mọi w ∈ W(E,F), thì a hợp lệ trong mọi trạng thái thuộc model tương thích. Từ định nghĩa giao tập. Không suy ra a là tối ưu hoặc đủ để deploy; chỉ đúng nếu model, V và hard constraints đúng. Có thể còn unknown về cost, preference hoặc outcome. Đây là điều kiện sufficient cho robust admissibility trong model, không phải complete readiness rule ngoài thực tế.
Dependency NOT-01, ASM-01/DEF-07 (trước AX-01/03).

### L01-PR-02 — Thông tin có thể thu hẹp bất định mà không đổi action
Status: conditional argument, DRAFT.
Nếu observation mới thu hẹp W(E,F) nhưng action tối ưu duy nhất vẫn là a với mọi outcome có thể, theo cùng criterion, thì thông tin không làm đổi lựa chọn a. Điều này không loại trừ thay đổi confidence, parameter, risk, verification, cost hoặc mục đích khác; nếu chúng là decision variables, cần đưa vào a/loss. Ví dụ nắng/mưa không đổi số trứng theo recipe cố định trong bếp giả định. Không đồng nhất information gain với decision value.
Dependency PR-04 (trước AX-04), NOT-01; case C15/C16.

### L01-PR-03 — Giá trị thông tin không đồng nghĩa giá trị thu thập ròng
Status: conditional argument, DRAFT.
Trong model decision tĩnh, risk-neutral, loss có chung đơn vị, prior/observation distribution cố định, tập action không đổi, có thể bỏ qua tín hiệu mới và minima tồn tại:
R(E) = min_a E[L(a,w) | E].
EVSI(q) = R(E) - E_z[R(E,z)] ≥ 0.
Lập luận: sau mỗi z có thể dùng action tối ưu trước q; kỳ vọng loss của policy đó không đổi theo law of total expectation; tối ưu sau q không tệ hơn policy bỏ qua thông tin. Nếu cost K(q) ≥ 0 cùng đơn vị thì net value = EVSI - K(q) có thể âm. Không áp khi observation làm thay đổi thế giới/tập hành động, khi không có quyền thu, khi risk constraints chưa rõ, hoặc khi thiếu probability/utility. Không tự gán số. Nếu tối ưu bị chặn bởi policy, so sánh tập action hợp lệ; hard constraints độc lập với EVSI.
Dependency NOT-01, ASM model tĩnh/loss và E29 (prior art). Đây là tính chất decision theory thông dụng, không claim novelty.

### Phản ví dụ bắt buộc (Q/PR review)
- Joint materiality: hai dữ kiện x,y ∈ {0,1}; d=x AND y. Từ baseline (0,0), đổi riêng từng cái không đổi d nhưng đổi cả hai làm d=1. Không dùng one-factor-at-a-time làm tiêu chuẩn duy nhất. Nếu đánh giá trên toàn plausible states, từng x/y có thể material có điều kiện.
- Evidence gain không luôn thu hẹp uncertainty: nguồn stale/sai, conflict, goal/policy đổi; AX-04 chỉ có phạm vi tĩnh/exact.
- Không hỏi mọi thứ: task rõ, ít rủi ro, có action chung đáp ứng các trường hợp, có thể tiến hành bounded action. Không dùng THM-01 để ép clarification mọi task.
- Không biến 'information cannot change decision' thành lý do bỏ hard safety evidence khi model hoặc action set chưa đủ.

## 7. Phân loại tri thức đã thảo luận (catalog index, không lặp định nghĩa)
| ID | Keyword | Loại / trạng thái | Nguồn chuẩn và điều còn cần |
|---|---|---|---|
| L01-DEF-01 | Reference Frame / Problem Frame | DEF draft | Foundation §2; review minimal semantics |
| L01-DEF-02 | Materiality | DEF draft | Foundation §7; operationalize theo action, threshold và joint effects |
| L01-MTH-01 | Materiality Test | MTH draft | Foundation §7; M11; đo missed/false material |
| L01-DEF-03 | Decision Sensitivity | DEF draft | Foundation §7 impact; chưa có scalar chung, xem EQ-01 và PR-02 |
| L01-MTH-02 | Domain Routing / Methodology Selection | MTH draft | Foundation §8, M12; kiểm tra cross-domain và domain expert |
| L01-DEF-04 | Evidence quality and limits | DEF draft | Foundation §9; M03/M13; provenance ≠ truth, scope/freshness/authority |
| L01-MTH-03 | Practical Validation | MTH draft | Foundation §9; oracle + observed results; chưa đo |
| L01-DEF-05 | Adaptive Readiness | DEF draft | Foundation §3 Q3; sufficient for specific action, not global score |
| L01-MTH-04 | Adaptive Reasoning / stopping | MTH draft | Foundation §3/7, M04–M07; test false blocking/false readiness |
| L01-DEF-06 | Hidden Knowledge / material unknowns | DEF draft | Foundation §3/7/8; latent domain/context; unknown unknowns không có guarantee |
| L01-MET-01…14 | Evaluation metrics | MET draft | L01-evaluation.md; giữ mã M01…M14 hiện có, chưa set threshold |
| H8–H11 | Efficacy hypotheses | HYP open | R00A §6, evaluation; chưa run |
| E01–E36 | Evidence sources | EVD, mức review từng nguồn | R00-evidence.md; không đồng nhất nguồn với result |
| D01–D07 | Research decisions | DEC accepted theo phạm vi | RESEARCH-STATE.md; không tự chấp thuận axioms |

Không có LAW hoặc THM đã nghiệm thu trong L01 hiện tại. Các tên category/ID chỉ phục vụ tra cứu, chưa phải framework hoặc registry code. Chưa cần chia mỗi entry thành file riêng.

## 8. Cách tích lũy sau mỗi lần thảo luận
1. Lọc insight theo D07: có đổi định nghĩa, giả thiết, quyết định, evidence, method, metric, failure case hoặc mở câu hỏi material không? Nếu chỉ diễn đạt lại, liên kết entry cũ, không tạo bản sao.
2. Phân loại type và epistemic/approval status; xác định phạm vi và điều kiện thay đổi.
3. Gắn ID ổn định cho tri thức tái sử dụng, source, version, dependencies, evidence/counterexample, review cần thiết, next action. Với formula, thêm variables/domain/unit/assumptions. Với observation, thêm method/locator/time/scope. Với decision, thêm authority và effective scope.
4. Kiểm tra trùng lặp, circular definition, contradiction, invalidation; không im lặng sửa lịch sử. Ghi alternative/rejected và lý do nếu material.
5. Cập nhật canonical file đúng phạm vi, evaluation/cases nếu có test implication, evidence nếu có nguồn, state và discussion log. Commit một change set có ý nghĩa; xác minh ref. Không đăng dữ liệu riêng tư lên public.
6. Promotion theo loại: AX/PRI/DEC cần chủ dự án chấp thuận phù hợp scope; formal claim cần proof review; HYP cần preregistered test/baseline; EVD cần source/method review; MTH/MET cần pilot/validation. Không có promotion chung kiểu 'đã thảo luận nhiều lần thì thành định luật'. Không yêu cầu hỏi lại owner với mọi sửa typo hay link.

Provenance reference E36 (W3C PROV-O) là ứng viên kế thừa; chưa cần dùng graph database, RDF, JSON schema hoặc code. Git là lịch sử revision, không tự xác minh nội dung. L01 tự áp dụng: quyết định hiện tại chỉ là tổ chức tri thức và mời review các ứng viên, không đòi nghiên cứu thêm stack. Nếu taxonomy rườm rà, dùng case/pilot đo overhead và giản lược.

## 9. Review gates và câu hỏi mở
- Q01: AX nào thực sự cần? AX-03/04 có chỉ là definition không? Có inconsistency, circularity, redundant assumptions hay countermodel? Review trước chấp nhận.
- Q02: Định nghĩa action/validity/goal có đủ cho intent chưa hình thành và multi-stakeholder conflict? Model mở rộng khi case cần, không xây trước.
- Q03: Khi nào materiality có thể đo số và khi nào cần qualitative gate? Không ép common scalar.
- Q04: Phương pháp thực nghiệm nào, oracle nào, cost nào phù hợp để chấp nhận L01? Dùng evaluation/cases và HVE đối chứng.
- Q05: L01 phổ quát ở mức nguyên tắc hay có thể operationalize xuyên miền? Cần held-out cases, không suy ra từ ví dụ.
- Q06: Chi phí quản trị tri thức có vượt lợi ích? Đo rework, duplicate, time và stale dependencies.
Sau review mới freeze baseline, không chờ 'truth tuyệt đối'. Thay đổi sau freeze qua decision + impact review. Chưa có formal consistency proof, independent proof review, hoặc empirical test; không công bố hệ đã hoàn chỉnh.

## 10. S07 — Review tối thiểu hóa tiên đề (đề xuất phân loại hiện hành)
| ID cũ (S06) | ID mới | Lý do |
|---|---|---|
| L01-AX-01 | L01-ASM-01 | Model coverage: giả định trạng thái thực có biểu diễn trong W. Không chứng minh bằng việc chưa thấy phản ví dụ; có thể sai trong open world. |
| L01-AX-02 | L01-ASM-02 | Observational decision rule: giữ như giả thiết về class decision rule, không tiên đề về mọi trí tuệ hoặc mọi tri thức. |
| L01-AX-03 | L01-DEF-07 | V(w) định nghĩa tập action thỏa tiêu chí được xác định; không cần tiên đề riêng. |
| L01-AX-04 | L01-PR-04 | Hệ quả định nghĩa tương thích dưới exact/static evidence. Không cần tiên đề riêng. |
Không có tiên đề L01 riêng nào được chấp thuận; dùng logic/tập hợp thông thường với các giả thiết công khai. Không coi AX cũ là active. Việc phân loại mới là review tác giả, chưa owner/independent acceptance; không xóa lịch sử và không làm mất proof conditional. Chỉ bổ sung AX khi chỉ rõ formal system, primitive, sự cần thiết, điều không suy ra từ nền đã có, hệ quả, phạm vi và lý do chấp nhận. Thay nền formal phải tạo revision và revalidate dependencies. Đo sai số/thực nghiệm không sửa một định lý đúng trong model cố định; nó có thể bác bỏ việc áp model vào thế giới.

### L01-PR-04 — Thu hẹp có điều kiện (conditional derivation, draft)
Giả sử W và F cố định, evidence E là tập predicate exact về cùng snapshot. Định nghĩa W(E,F) = {w ∈ W | mọi e ∈ E đúng tại w theo F}. Khi thêm predicate z, W(E ∪ {z},F) = W(E,F) ∩ {w ∈ W | z đúng tại w theo F} ⊆ W(E,F). Suy trực tiếp từ định nghĩa tập hợp. Không đòi strict subset. Nếu z không đúng hoặc model thiếu, tập có thể loại trạng thái thật; nếu tập rỗng, review contradiction/model/evidence, không suy ra action hợp lệ. Không áp vào belief revision, noisy evidence hoặc world change mà giữ nguyên giả thiết.

### L01-PR-05 — Giới hạn của thu hẹp (conditional derivation, draft)
Nếu trạng thái thực không thuộc W tại snapshot, mọi W' ⊆ W cũng không chứa trạng thái thực. Chứng minh: nếu w thực thuộc W' thì thuộc W, mâu thuẫn. Vì vậy filtering/elimination trong model cố định không thể chữa model thiếu trạng thái; có thể cần model expansion/repair hoặc sửa representation và F. Không suy ra mọi conflict do model thiếu; cần kiểm tra observation, authority, definition, state change và measurement. Không chứng minh AI có thể tự phát hiện mọi missing model.

Phép biến đổi/hiệu chỉnh: [L01 Knowledge Operations](L01-knowledge-operations.md). E38–E41 là prior art, không coi tên hàm là phát minh hoặc kiến trúc. D08 có hiệu lực về hướng quản trị, không tự phê duyệt ASM/DEF/PR mới.

## 11. S08 — Logic catalog
L01-DEF-08: trạng thái hỗ trợ bằng chứng 4 giá trị; L01-NOT-02: cặp bit support/refutation; L01-IR-01: connective semantics ứng viên; L01-PR-06: phản mô hình cho explosion trong fragment FDE; L01-MTH-05: đánh giá readiness qua decision table; định nghĩa, truth tables, giới hạn và kiểm tra hữu hạn ở [Logic and Decision](L01-logic-and-decision.md). Không đồng nhất epistemic status với lifecycle hoặc chân lý thực tại. T/F/N/B không thêm tiên đề mới, không là probability. E42–E46 là prior art. Mục tiêu và lựa chọn logic còn draft; chưa có theorem/LAW được nghiệm thu.
