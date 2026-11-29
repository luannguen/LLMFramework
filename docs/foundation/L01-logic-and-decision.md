# L01 — Logic, bảng chân trị và bảng quyết định
Canonical companion draft v0.2 | S08 | OPEN. Source of definitions for support-state semantics and function contracts. Linked from Problem Foundation and Knowledge Operations. Working purpose per README. No engine, API, runtime, or new axiom selected.

## 1. Đối tượng, thuộc tính, điều kiện và nhận dạng
Ví dụ A mất một bộ phận cơ thể: nếu A đã được xác định là người và vẫn là cùng cá thể, mất chi không phủ nhận phân loại sinh học hay nhân phẩm. Không dùng số chi, khả năng vận động, trí tuệ hoặc năng lực để đánh giá giá trị con người. Tách ba câu hỏi: (i) A thuộc loại đối tượng nào? (ii) A tại t1 có phải cùng cá thể ở t2? (iii) evidence nào xác nhận (i)/(ii)? Không định nghĩa toàn bộ personhood hoặc giải quyết tranh luận triết học identity trong L01. Tham khảo E44.
Ví dụ formal trong logic cổ điển: H(x)=x là người, C(x)=x có đủ hai tay và hai chân. Trường hợp người mất chi phản bác H→C, robot hình người phản bác C→H. C không phải điều kiện cần hoặc đủ của H. Một điều kiện P cần cho Q nếu Q→P; đủ nếu P→Q; hai chiều mới tương đương trong model. Thuộc tính quan sát có thể là evidence chứ không phải constitutive criterion. Không suy ngược implication tùy tiện. Không cần thêm nhiều thuộc tính tùy tiện để định nghĩa H.
Cần ontology/domain semantics, predicates, entity ID/identity criteria, temporal/scope context, quan hệ giữa claim và evidence, necessity/sufficiency, invariance và exceptions. Với phần mềm: user đổi email không tự thành user mới nếu ID và identity mapping hợp lệ; mất membership không tự mất account; quyền có thể đổi dù identity không đổi. Không coi ID bất biến là luật mọi hệ thống. Đo preservation và sensitivity theo domain (M20).

## 2. Ba lớp phân biệt
- Truth/model: p có đúng trong thực tại/model xác định? Có thể dùng logic cổ điển trong miền đóng, đầy đủ.
- Epistemic: evidence có hỗ trợ p hoặc ¬p trong cùng frame, snapshot và tiêu chuẩn nào? Không biến support thành truth.
- Decision: có đủ căn cứ, thẩm quyền, safety, acceptance cho action? Không suy từ support T một claim đơn lẻ sang authorization.
Các trạng thái stale, confidence, source type, policy, not applicable và lifecycle là metadata khác, không tự thêm truth values. N không phải FALSE, B không khẳng định thực tại mâu thuẫn.

## 3. L01-DEF-08 / NOT-02 — bốn trạng thái hỗ trợ ứng viên
Mượn Belnap–Dunn/FDE (E42–43) và diễn giải theo evidence, chưa chọn toàn bộ logic làm inference engine. v(p)=(s,r) ∈ {0,1}²: s=1 nếu có support đạt chuẩn cho p; r=1 nếu có support đạt chuẩn cho ¬p. Bit 0 nghĩa chưa có support đạt chuẩn được ghi nhận trong evidence view, không nghĩa proof of absence. Chuẩn được xác định theo claim, scope, time, source, authority và method; không tự gán confidence. Nếu chỉ có dữ kiện kém hoặc chưa xác minh, giữ provenance nhưng không tự nâng bit.
| Value | Pair | Meaning |
|---|---|---|
| T | (1,0) | Có hỗ trợ p, chưa có hỗ trợ phủ định |
| F | (0,1) | Có hỗ trợ phủ định, chưa có hỗ trợ p |
| N | (0,0) | Chưa đủ support cả hai phía |
| B | (1,1) | Có support hai phía, cần xử lý conflict |
Bốn trạng thái là lossy projection; phải giữ underlying evidence, dependencies, dates và quality. Không merge claims khác entity/scope/time hoặc predicate meaning. E45 open-world: mặc định absence không là negative fact; closed-world chỉ dùng khi miền/completeness đã được xác định phù hợp (ví dụ snapshot được chứng minh đầy đủ cho query cụ thể).

## 4. L01-IR-01 — truth tables (conditional semantics)
NOT(s,r)=(r,s). AND((s,r),(t,u))=(s∧t,r∨u). OR((s,r),(t,u))=(s∨t,r∧u). Đây là phép trên values của công thức theo semantics BD, không phải phương pháp tổng hợp chất lượng nguồn. Hỗ trợ công thức có thể còn đến từ rule/evidence trực tiếp, không giả định compositional calculation từ atom là đủ cho mọi evidence system. Thứ tự cột/dòng T F N B.

| p | ¬p |
|---|---|
| T | F |
| F | T |
| N | N |
| B | B |

| AND | T | F | N | B |
|---|---|---|---|---|
| T | T | F | N | B |
| F | F | F | F | F |
| N | N | F | N | F |
| B | B | F | F | B |

| OR | T | F | N | B |
|---|---|---|---|---|
| T | T | T | T | T |
| F | T | F | N | B |
| N | T | N | N | T |
| B | T | B | T | B |

Ví dụ AND(F,B)=F không có nghĩa mâu thuẫn trong B biến mất; evidence atom vẫn lưu. OR(T,B)=T không cấp quyền hoặc tự giải conflict. AND/OR trên T,F trùng bảng nhị phân. Không coi N là 0.5, B là 100%, hoặc dùng numeric confidence.
L01-PR-06: trong FDE fragment nếu designated values có s=1, chọn p=B, q=F thì p và ¬p đều designated, q không. Phản mô hình cho p,¬p ⊨ q (explosion). Không nói mọi rule của L01 tự non-explosive. Không tự định nghĩa implication = ¬p∨q rồi áp modus ponens: p=B,q=F thì ¬p∨q=B designated nhưng q=F. Chọn rule calculus/implication riêng khi thực sự cần; chưa hỗ trợ quantifier/causal/temporal/modal reasoning chỉ bằng bảng này.

## 5. Evidence merge ≠ logical OR; TMS/revision
Cùng claim và frame, snapshot, threshold, thêm support đã qua kiểm tra và chưa rút: MERGE((s,r),(t,u))=(s∨t,r∨u). Merge chỉ là union của support flags, không phải credibility weighting. Bằng chứng không độc lập vẫn phải ghi dependency, không đếm số source là proof. Retraction không thể lấy MERGE inverse từ bits: cần underlying support records.
| MERGE | T | F | N | B |
|---|---|---|---|---|
| T | T | B | T | B |
| F | B | F | F | B |
| N | T | F | N | B |
| B | B | B | B | B |

Illustrative TMS trace: p có support e1 và e2 đủ độc lập, ¬p chưa có; v=T. Thêm e3 refuting cùng scope → B. Rút e1 → B (e2 còn). Rút e2 → F (e3 còn). Rút e3 → N. Nếu e3 thuộc t2 còn e1/e2 t1, không merge snapshot. Nếu e1 là premise của r, invalidate affected justification và đánh giá support khác; không rút mọi claim chỉ vì có một conflict. Không đồng nhất support loss với chứng minh phủ định. TMS/AGM/nonmonotonic prior art E38–41.

## 6. Function contracts và bảng quyết định (L01-MTH-05)
Quy ước nghiên cứu: OP mô tả phép; FN là công cụ có contract dùng một/nhiều OP, không phải định lý rằng function và operator là hai loại tách biệt. Một logical operator có thể chính là hàm. Observe có IO/failure, Challenge có heuristic/stochastic; không ép thành pure total functions. Với mỗi FN cần input types, scope/time, precondition/authority, output/status, postcondition/invariants, trace/provenance, error/unknown/conflict, budget, tests và version; mutation có effects/rollback nếu phù hợp. Không cần build registry/runtime khi chưa chứng minh lợi ích.

| FN (conceptual) | Input → output | Operators/guards |
|---|---|---|
| FN01 evaluate_claim | claim, frame, evidence, criteria → support state + support IDs, gaps | OP05/07/10; scope/time check; không tự xác nhận nguồn |
| FN02 assess_materiality | frame, action, unknowns, evidence → impact scenarios, unknown class, next information need | OP06/14; joint effects, no fabricated scalar |
| FN03 revise_claim | changed evidence, claim graph/justifications → delta, affected actions, status | OP11/12/13; preserve history, independent support; no destructive rewrite |
| FN04 assess_readiness | frame, action, evidence, policy, acceptance → action status, blockers, reason, reopen trigger | OP14; scope/authority/safety; no mutation |
FN01–04 là examples, không phải API đã implement. Cần syntax/semantics, types/domain/codomain, ontology/predicates, valid rules, evidence admissibility, time/identity, state transition, errors, conflict/revision, policy/decision, execution budget, oracle/test, feedback và version. Bảng chân trị không thay thế những phần này.

Decision table là policy về hành động, khác truth table tính connective. E46 DMN là prior art. Draft high-risk gate: các predicates riêng "action được cấp quyền", "hard constraints được đáp ứng", "material evidence đủ", "verification/acceptance plan đủ"; evaluate từng cái trong cùng frame. Apply priority top-down, không lấy AND aggregate che mất B/N:
| Priority | Điều kiện | Next action |
|---|---|---|
| 1 | Authorization hoặc hard constraint F (có căn cứ phủ định, không có support thuận) | BLOCKED action; giải thích deny; không mutation |
| 2 | B ở gate material | DISCOVER / NEED_DECISION theo nguồn và authority; block mutation, review conflict |
| 3 | N ở bất kỳ gate hoặc F ở sufficiency/verification | DISCOVER/NEED_DECISION nếu có đường resolve hợp lệ; nếu không có, BLOCKED action |
| 4 | T ở cả bốn gate | Candidate ready cho action đang xét nếu residual risk, budget, current scope và owner approval theo policy đều phù hợp; nếu không thì conditional/block |
Không áp quy tắc này để cấm research read-only chỉ vì chưa đủ production approval; assess action riêng. NO_CHANGE đòi evidence goal đã đạt hoặc premise sai. Không tuyên bố đây là complete decision policy cho mọi lĩnh vực; review gate-specific semantics và test high/low risk. FDE designated T/B không phải decision permission.

## 7. Finite sanity check S08 (performed)
Thực thi JS trong phiên nghiên cứu với values T=[1,0], F=[0,1], N=[0,0], B=[1,1], NOT swap, AND [s&t,r|u], OR [s|t,r&u], MERGE [s|t,r|u]. Enumerated all values, pairs, triples. 336 assertions pass: closure 52 (4 unary + 3×16 binary); involution 4; commutativity 48; associativity 192; De Morgan 32; classical restriction 8. Tables §4/5 đối chiếu output enumeration. Countermodel p=B, ¬p=B, q=F. Reproducible procedure: for x in V check NOT closure and double NOT; for every x,y and f in AND,OR,MERGE check closure/commutativity, for z in V check associativity; for x,y check both De Morgan equations; if x,y∈{T,F} check classical AND/OR. No code product, no model call, no independent proof or benchmark; this verifies only listed finite properties, not support extraction, truth, readiness, full inference calculus or real-world correctness.
Next validation: C30–37, M19–22 and M15–18; sequence evidence changes, independent supports and context changes; compare strong existing agent/HVE and short prompt. Need held-out oracle and domain review. L01 OPEN, no engine chosen.

## 8. S09 — Giới hạn semantic alignment và grounded support
Không tính T/F/N/B trước khi xác định proposition identity, predicate meaning, frame, effective snapshot, evidence criterion. Xem [Semantics and Transition](L01-semantics-and-transition.md). Một rule signed positive được stipulate có thể dẫn support q từ p khi p=B, nhưng điều này không cấp quyền thực hiện; critical preconditions và conflicts phải được đánh giá riêng. Không sử dụng một vòng derivation để tự giữ support sau khi mất tất cả roots. Toy fixture S09 kiểm tra các trường hợp này; không chọn consequence relation đầy đủ. Readiness output chỉ là candidate, cần kiểm tra policy/risk/budget/current revision trước action.
