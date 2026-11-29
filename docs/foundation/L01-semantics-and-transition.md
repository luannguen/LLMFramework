# L01 — Ngữ nghĩa, quan hệ và chuyển trạng thái
Canonical companion draft v0.1 | S09 | OPEN. Mục đích theo README và D10. Không xây ontology mọi ngành; chỉ mô hình hóa điều thay đổi việc nhận diện, evidence hoặc readiness. Không phải schema/API.

## 1. Problem: giá trị đúng trên mệnh đề sai
Truth tables ở S08 chỉ tính đúng nếu các atom thực sự nói về đúng đối tượng. "User có quyền" không đủ phân biệt account, member, actor, resource/action, tenant/project, policy version, effective time. Hai nguồn nói khác nhau có thể không mâu thuẫn vì khác scope; cùng một tên có thể chỉ hai cá thể; khác tên có thể chỉ cùng cá thể. Cần entity mapping có căn cứ, không hợp nhất bằng text similarity. OWL (E47) có formal identity/open-world, không mặc định dùng OWL hoặc suy toàn bộ equality cho business objects.

Claim key khái niệm: predicate meaning/version + typed arguments/entity IDs + reference frame + effective time/snapshot + applicable qualifiers. Evidence criterion/version nằm trong evaluation view, không nhất thiết là một phần của bản thân proposition. Cùng claim có thể được đánh giá khác nhau dưới tiêu chuẩn khác; không gộp flags qua view. Evidence record: source, actual observation, observation time, effective time, recorded/retracted time, method, scope, authority, limitations, dependencies. Tách evidence về hành vi hệ thống, policy, preference và assumption; không dùng policy statement làm runtime proof.

Ví dụ: EligibleMember(u1,project-A,t1) khác EligibleMember(u1,project-B,t1) và EligibleMember(u1,project-A,t2). Không suy account exists → eligible. Nếu key không xác định, trả ambiguity/unknown và chọn query có materiality, không tự chọn entity. Không bắt mọi claim phải có timestamp chính xác nếu time không material; ghi scope/validity thích hợp. SHACL (E49) kiểm tra cấu trúc/constraint, không xác thực thực tế.

## 2. Quan hệ phải có ngữ nghĩa
| Quan hệ | Ý nghĩa / giới hạn |
|---|---|
| identity/equivalence | chỉ thay thế khi cùng referent và ngữ cảnh cho phép; không dùng alias gần giống |
| is-a / instance-of | phân loại trong ontology, không đồng nhất cá thể |
| attribute / membership | trạng thái thuộc tính hoặc quan hệ, có thể đổi mà identity không đổi |
| supports / refutes | evidence đủ chuẩn cho signed claim, không mặc định entailment |
| entails / requires | rule formal dưới điều kiện rõ; không suy ngược tùy tiện |
| causes / correlates | cần method riêng để kiểm tra nhân quả; dependency graph không chứng minh causal |
| derived-from / depends-on | provenance/justification, dùng cho invalidation, có thể có nhiều đường |
| supersedes / effective-at | version/time, không nhất thiết bác bỏ claim lịch sử |

Chỉ lưu quan hệ cần cho decision; không dùng một edge "related-to" để suy ra quyền hoặc truth. Rule contract: premises, conclusion, quantifiers/variable binding nếu có, scope, applicability, polarity, exception/defeater, proof/justification và rule version. Phân biệt hard entailment, defeasible inference, heuristic suggestion, policy guard; không áp modus ponens cho material implication FDE như S08. Không chọn logic engine.

## 3. Grounded support và phản ví dụ circularity
Một naive TMS có thể giữ q vì r và giữ r vì q dù root đã mất. Ví dụ signed ground rules p→q, q→r, r→q; root evidence p bị rút. Không có root khác thì {q,r} là self-supporting cycle, không phải chứng cứ độc lập. Trong finite positive ground fragment, bắt đầu S0 bằng signed literals có active root support; S(n+1)=S(n) ∪ {head(rule) | all premises ∈ S(n)}. Dừng tại fixed point. Tập hữu hạn, mỗi bước thêm hoặc dừng; least fixed point là closure nhỏ nhất chứa roots theo rules này. Nếu rút root, recompute từ roots; không dùng closure cũ làm seed. Nếu còn independent root, giữ kết luận có derivation hợp lệ. Tách +p và -p, không dùng explosion. Rule p→q ở đây là rule stipulated trên positive support, không phải connective implication; conflict p=B có thể vẫn tạo positive support q, không tự cấp quyền. Dùng explicit gate/defeater nếu action cần non-conflicting evidence. Prior art Datalog (E50), TMS E40. Đây là mô hình nhỏ cho kiểm tra, không giải quyết default negation, unrestricted recursion, causal inference, noisy evidence hay ranking nguồn. Không chọn incremental algorithm.

## 4. Chuyển trạng thái
K_t chứa record và justification; view theo snapshot/criterion tạo support flags; readiness cho action a gắn với versions của frame/policy/evidence và dependencies. Sự kiện ADD, RETRACT, CORRECT, WORLD_UPDATE, POLICY_UPDATE, MODEL_REPAIR, REFRAME khác nhau. Thay đổi active roots hoặc rule validity → tính lại impacted derivation → đánh giá evidence view → invalidate/reopen đúng action bị ảnh hưởng → kiểm tra readiness mới. Giữ historical record; không xóa claim cũ chỉ vì current view khác. Nếu no material change, giữ kết quả có căn cứ. Chưa có event schema/transaction semantics, không tự coi audit log là đủ an toàn concurrent execution.
Readiness tại revision t không phải permission bất biến tại t+1; cần re-check trước hành động rủi ro khi premise có thể đổi. Nếu không đủ evidence, next action là inspect/ask/conditional/block tùy scope; tránh mutation.

## 5. Kết quả nghiên cứu hữu hạn S09 (đã chạy)
Script [s09-state-fixture.mjs](../../research/l01/s09-state-fixture.mjs), [result](../../research/l01/s09-state-fixture.result.json). Chạy trong JS isolate với source run() cùng code được lưu, dùng node để tái lập nếu có. 276 assertions pass, 9 snapshots và 256 gate combinations; distribution {"CANDIDATE_READY":1,"NEED_EVIDENCE":35,"RESOLVE_CONFLICT":108,"BLOCKED":112}. Một assertion là một so sánh, một snapshot kiểm tra 6 values; không gọi mỗi value một test độc lập. Gate exhaustive check chỉ xác nhận candidate-ready iff all four T; 5 precedence samples, 4 gate transition checks. Không kiểm tra đủ residual risk, budget, authority freshness, external tool permissions, route discover vs need-decision, or safety of actual mutation. Không benchmark LLM; oracle và code cùng tác giả, không độc lập. No product code, no architecture choice. Research-only script to reproduce a limited result.

## 6. Giới hạn và bước kế
Thiếu semantic extraction từ tiếng tự nhiên, proof/evidence admissibility, domain authority, actual uncertainty calibration và independent oracle. Không mở rộng thêm engine trước khi thấy error material. Thử end-to-end với agent hiện có + L01 và baseline mạnh; [pilot protocol](../research/L01-pilot-protocol.md). Mục tiêu là quyết định tốt hơn, không là số triple, số rule, số phép logic hay số assertion.
