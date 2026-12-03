# Trạng thái nghiên cứu

Ngày: 2026-12-03 | R00 — OPEN | Baseline nghiên cứu v0.67 (draft)

**Checkpoint hiện hành:** [L01-S68](checkpoints/L01-S68.md) — bổ sung coverage L02 SDD, executable oracle và P1 review packet.

## Bàn giao hiện hành — đọc phần này trước
- **Mục tiêu:** Đưa LLMFramework vào tầng định hướng cao nhất cho các dự án có LLM theo D15. L01 là phần nhận diện bài toán và readiness. Chọn việc theo các tiêu chí đã đặt ở D04–D10 và Evaluation.
- **Dùng ngay:** [Agent Skill v0.3.1](../.agents/skills/l01/SKILL.md) và [hướng dẫn cài](usage/L01-field-guide.md), bản thực hành chưa nghiệm thu. [Nguồn chuẩn L01](foundation/L01-problem-foundation.md) chỉ đọc phần liên quan nếu cần giải quyết bất định có ảnh hưởng.
- **Hành động kế tiếp:** [S68](../research/l01/s68/README.md) có 6 ca Git thật và packet đối chứng material/irrelevant/action scope. Cần reviewer và runner model độc lập trong budget được phép để chốt rubric và chạy so sánh; nếu thiếu, tiến hành review phạm vi P0/P1 từ nguồn hiện có, không lặp probe hoặc tạo taxonomy mới. Không tự nghiệm thu hay mở L02 runtime.
- **Tạm dừng:** pilot Gemini thủ công; E-B còn dở tại [S37](checkpoints/L01-S37.md), L-B và D-pair/independent review còn thiếu. Không yêu cầu user chuyển tiếp kết quả mặc định; chỉ mở lại khi có câu hỏi material hoặc owner yêu cầu.
- **Giới hạn:** H12/L01 OPEN; không tự phê duyệt kiến trúc, runtime, L02, ngưỡng nghiệm thu, chi phí API hay quyền production. Không coi bản thực hành là đã chứng minh hiệu quả.
- **Khôi phục:** đọc checkpoint hiện hành liên kết ở trên; phần lịch sử dưới đây là provenance theo thời điểm, không phải danh sách công việc đang chờ chạy. D01–D16 là quyết định đã xác nhận; D15 xác nhận mục tiêu tái sử dụng ở tầng cao nhất, D14 làm rõ tích hợp tri thức (AGENTS §14); D13 chỉ xác nhận phương pháp ra quyết định. Nếu có xung đột hoặc mục tiêu đổi, tra nguồn chuẩn/decision liên quan trước khi sửa.

## S68 — Coverage năng lực và P1
- [PROPOSAL] [SDD profile §6](research/L02-sdd-profile.md#6-s68--capability-coverage-and-decision-rules-research-candidates): C01–C22, phân bổ L01/L02/shared, adaptive routes, controls và điều kiện bác bỏ. Đối chiếu E74–E79: Spec Kit đã có assessment/bugfix/customization/workflows, cần đối chứng mạnh; NASA/NIST/SRE cung cấp prior art, không bằng chứng ưu thế.
- [RESULT] [S68](../research/l01/s68/README.md): 6/6 ca Git 2.47.3 tại repo tạm khớp precondition và outcome; packet đối chứng chưa chạy model. Không thêm axiom/metric/skill/runtime. P0–P4/H12 OPEN, E-B paused. D01–D16 giữ nguyên.

## S67 — P1 và SDD profile
- D16: owner định hướng L02 có tính phổ quát; SDD là công cụ/case phần mềm, tiếp tục L01 đến mục tiêu. [Profile ứng viên](research/L02-sdd-profile.md) phân biệt scope, authority, solution selection, thực thi và outcome; chưa chốt kiến trúc hoặc bắt buộc workflow.
- [RESULT](../research/l01/s67/README.md): S10 15/15 controls chạy lại trong JS isolate, cùng tác giả; đối chiếu tài liệu Spec Kit với sáu tình huống chấm thủ công, không model run. Không thêm metric/skill/runtime. P0–P4/H12 OPEN, E-B paused. E72–E73 là contract tài liệu, không bằng chứng hiệu quả.

## S66 — Client đọc chỉ dẫn từ gốc dự án
- [Dấu đọc, phiên bản và câu trả lời](../research/l01/s66/README.md). Trong một phiên mới, agent mở `AGENTS.md` rồi đọc bản L01 v0.3.1 đã đối chiếu Git blob. Agent đưa ra hai nhãn theo đúng quy ước màn hình và giữ yêu cầu chỉ tư vấn.
- Mã riêng của fixture chưa được nhận ra trước khi tra cứu. Chưa xác nhận nạp ngầm lúc khởi động hoặc kết quả trên Antigravity. Codex CLI tại môi trường thử dừng trước khi khởi tạo phiên do sandbox. H12/P0–P4 mở.

## S65 — Kết quả thử L01 so với prompt ngắn
- [Bản ghi bốn phiên và chấm che nhãn](../research/l01/s65/README.md). B và D đều READY ngay ở L-A và QUERY policy → READY → BLOCK ở E-A. D dài hơn 2.852 ký tự ở gói đầu vào mỗi ca, chưa có số token/latency/chi phí thực đo.
- Dừng đợt so sánh đã định trước. D01–D15, H12/P0–P4 và trạng thái E-B của pilot cũ giữ nguyên. Việc ứng dụng tự nạp chỉ dẫn từ gốc vẫn cần kiểm.

## S64 — Nền tảng dùng lại theo D15
- [Đối chiếu tích hợp và đầu vào phép thử](../research/l01/s64/README.md): hai cấu hình gốc đều đọc đúng cùng một gói L01, giữ nội dung chỉ dẫn riêng. Bốn bộ đầu vào đối chứng đã kiểm, chưa có phiên model mới. Bổ sung hướng dẫn cho dự án tiếp nhận và bằng chứng theo tiêu chí nghiệm thu.
- Tác vụ thực của owner thuộc giai đoạn xác minh ứng dụng. Thiếu tác vụ hiện tại không chặn công việc R00. L01/H12, P0–P4 và quyết định mở L02 vẫn còn mở.

## S63 — Hợp đồng bên ngoài và lựa chọn dùng lại
- [Kết quả S63](../research/l01/s63/README.md) trên CPython 3.12.14. Hàm chuẩn đáp ứng quy tắc hòa và loại ngoại lệ cho dãy rỗng. Cách tự đếm và cách chọn nhãn nhỏ nhất sai ở các ca phân biệt. [Field guide](usage/L01-field-guide.md) đã có chỉ dẫn tương ứng.
- Nguồn tiêu chí thuộc CPython, phép thử do tác giả chọn và biết trước lời giải. Chưa có so sánh hành vi AI với đối chứng. Trạng thái nghiệm thu và quyết định mở L02 giữ nguyên.

## S62 — Khi việc phụ kéo dài

- [OBS] Owner phản ánh quá trình nghiên cứu phương pháp và các vòng Gemini đã đi xa mục đích. [S38](checkpoints/L01-S38.md) ghi nhận gánh nặng thử và quyết định tạm dừng. Chưa định lượng mức độ lệch hoặc hiệu quả của điều chỉnh.
- [PROPOSAL] Áp dụng điều kiện dừng của Foundation §3/Q3 cả khi mở nhánh và khi định lặp. Nêu kết quả có thể đổi quyết định gốc, mang kết luận về việc chính. Đã đưa vào skill v0.3.1 và field guide. [Nguồn E68–E71](research/R00-evidence.md). D01–D14 và trạng thái nghiệm thu giữ nguyên.

## S61 — Từ outcome sang lựa chọn giải pháp
- [S61](../research/l01/s61/README.md) đối chiếu cùng fixture tại S52/S60. Hai nghĩa của “lọc đơn đã thanh toán” cho hai oracle [1] và [1, 8]. Với oracle thứ hai, đọc xuyên trang cần hai SELECT trên fixture, còn helper có sẵn ở S60 cần một.
- [PROPOSAL] Bàn giao outcome và ràng buộc. Người chọn giải pháp kiểm tra capability tại revision đích và phản hồi khi ràng buộc thay đổi lựa chọn. [Field guide](usage/L01-field-guide.md) đã có ví dụ. D01–D14 giữ nguyên, H12/P0–P4 OPEN, E-B paused.

## S60 — Tích hợp tri thức
- D14 theo yêu cầu owner: tích hợp bài học hữu ích vào nguồn chuẩn, không chỉ checkpoint; bám D04.
- Foundation v0.7 §4.3 và skill v0.3.0, đồng bộ README/guide; giữ scope, operators, sandbox và pilot. [Hồ sơ](../research/l01/s60/README.md). Formal acceptance/H12 OPEN, L02 chưa duyệt.

## S59 — Knowledge Retrieval
- [S59](../research/l01/s59/README.md): actual pinned tree 243 entries, nontruncated, 7 path candidates theo filter; đọc 5 nguồn, phân biệt oracle, checker normalized trace và recorder. Không blind discovery, search mới, model run hay metric comparison.
- Retrieval khác grounding/applicability; navigation/tree/read đủ cho câu hỏi giới hạn, chưa có gap để thêm index. Next tổng hợp memory thực hành và handoff, không mở rộng vô hạn. D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S58 — Memory theo revision
- [S58](../research/l01/s58/README.md): đọc source cùng path tại S52/S53/S54/S55/S57; limit 100→50 tại S54, cursor guard tại S55, default 20 giữ nguyên; S55/S57 blob trùng. Source observation, không runtime rerun.
- Phân biệt historical support, current applicability, supersession và conflict; reopen limit=75 recommendation cho current, không invalidate default chỉ vì commit đổi. Conditional inference, không actual agent test.
- Next retrieval theo mục đích khi locator chưa biết, kế thừa S49, không engine/schema/skill mới. D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S57 — Ranh giới nhận thức và bộ nhớ
- [S57](../research/l01/s57/README.md): câu hỏi owner về L01/L02/tools/memory; phân biệt nhận thức, nội dung tri thức, lưu/truy xuất và công cụ. Foundation §1/4 vẫn là chuẩn: readiness không phải solution selection. Không suy ra owner duyệt kiến trúc hoặc mở L02.
- Git/docs/context/skill/code đang hỗ trợ các vai trò memory; semantic read/write/revise/recover contract đề xuất kế thừa taxonomy và operators, không API/schema/engine mới. Khôi phục pinned state thực tế, không benchmark.
- Tạm hoãn codegen S56, khảo sát memory gap cụ thể và reuse S09/S39; D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S56 — Tổng hợp A1–A4
- [S56](../research/l01/s56/README.md): hồi cứu report S52–S55, H1 minh họa feasibility, H3 chưa thử, H6 chưa transfer/autonomy, H12 chưa causal evidence; H0 vẫn viable. Không chạy lại code/model, không cộng test thành sample size.
- Giữ skill v0.2.0, tool hiện có, Git provenance; không thêm engine/registry. Đề xuất khảo sát case nhiều artifact từ một contract để phân biệt codegen/direct/runtime reuse, ưu tiên existing generator, no-build hợp lệ. Chưa phê duyệt stack/L02.
- D01–D13, P0–P4/H12 OPEN, E-B paused; không tự resume manual pilot.

## S55 — A4 Problem Diagnosis
- [S55](../research/l01/s55/README.md): white-box probe từ gap ID cực lớn S52/S53; cả ba wrapper OverflowError tại after=2**63, direct SELECT ? tái hiện cùng lỗi. Không injected bug hoặc production report.
- Chọn contract after exact int 0..2**63-1, ValueError ngoài miền; phương án empty result cũng có thể hợp lý nếu contract khác. Sửa một guard, test mới trước patch 3 subtest errors, final 12/12 methods; 11 old tests unchanged. Actual Python/SQLite, tested blobs recorded.
- Next tổng hợp A1–A4, phân biệt engineering results với causal/comparative evidence; không thêm module/skill/pilot mặc định. D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S54 — A3 Change Propagation
- [S54](../research/l01/s54/README.md): synthetic shared limit 100→50; một guard, ba wrappers, không sửa call site. Deliberate contract change for 51–100; default 20 unchanged.
- Actual Python/SQLite: baseline 10/10; new test on old code fails three subtests; revised guard 11/11 methods. Ten original tests unchanged. Tested blobs recorded, source/test remain in s52.
- Structural change count, not comparative cost or LLM efficacy; shared policy has blast radius. Next contrasting A4 diagnosis or material gap, no endless CRUD, no skill/engine change. D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S53 — A2 Capability Evolution
- [S53](../research/l01/s53/README.md): synthetic paid orders requirement; baseline S52 7/7 rerun, post-filter candidate 9/10 (filter-before-limit fail), final 10/10. Python/SQLite thật, same-author tests. Chỉ lọc sau LIMIT không tương đương lọc trước LIMIT.
- Sửa cùng source/test trong research/l01/s52, giữ 7 test methods cũ, thêm 3 test; fixed internal allowlist predicate + bound params, wrapper list_paid_orders. Không dynamic SQL input, không auth/RLS guarantee, không codegen/framework mới.
- Next A3 shared constraint/change propagation hoặc contract khác khi material. Không skill upgrade, model comparison/performance claim hoặc repo khác. D01–D13, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S52 — Bài toán software sandbox A1
- [S52](../research/l01/s52/README.md): assistant chọn synthetic list products/orders trong R00 A1, không phải task production/owner spec. L01 v0.2.0 dùng làm hướng dẫn. Python sqlite3/unittest sẵn có; stage 1 direct 4/4, stage 2 tách _list_scoped, 7/7 (4 product regression + 3 order) trên SQLite in-memory. Source/test cuối lưu trong research/l01/s52.
- Runtime reuse với fixed allowlist, scope filter và parameter binding; tenant_id phải từ trusted caller, positive ID/static fixture. Không phải auth/RLS, chưa test concurrency/performance/transfer. Không có comparative model evidence hoặc cost. Không chọn product stack, codegen hay engine.
- Next A2 substantive domain change trên cùng sandbox, kiểm applicability/specialize và regression; giữ skill, helper, D01–D13 unchanged. H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S51 — Autonomous capability learning: học chọn lọc
- [S51](../research/l01/s51/README.md) và E64–E67: SkillWeaver, CODESKILL, GSE, SWE-Skills-Bench cho thấy prior art trực tiếp và phản chứng skill overhead/context mismatch; partial source review, không reproduce, không claim novelty hoặc efficacy.
- [PROPOSAL] Chỉ giữ/cập nhật knowledge hoặc capability có ích, đúng scope, evidence, acceptance, cost và authority; no-change là outcome hợp lệ. S46–S50 chưa chứng minh tự học độc lập/transfer/production readiness. Không thêm skill, operator, schema, runtime hoặc chọn dependency.
- Next task phần mềm thật ngoài checkpoint, cần phạm vi được phép; không thêm hồ sơ/test nếu chỉ lặp. D01–D13 giữ nguyên, H12/P0–P4 OPEN, E-B paused, L02 chưa duyệt.

## S50 — Capability Composition và bản thực hành v0.2.0
- [S50](checkpoints/L01-S50.md): hợp nhất bài học S45–S49 thành một chỉ dẫn có điều kiện trong skill hiện có: search negative, contract/state, mapping/dependency/effects/failure, outcome toàn chuỗi. Không thêm runtime/registry, không biến checklist thành thủ tục bắt buộc.
- Composition thật: đọc nguồn theo parent → LLM chọn thay đổi nhỏ → JS kiểm tính nhất quán bản skill/guide/README/state → reuse publishTextCheckpoint cho batch đã review, xác minh candidate/ref. Không dùng checker/recorder sai contract. Bản v0.1.0 giữ qua Git history, S12 treatment và foundation không đổi.
- Next dùng bản thực hành vào yêu cầu phần mềm thực tế, không lặp pilot hoặc tạo thêm helper nếu thiếu nhu cầu. Chưa client activation/efficacy/cost measurement, formal P0–P4/H12 OPEN, E-B paused, D01–D13 không đổi; L02 chưa duyệt.

## S49 — Capability Discovery
- [S49](../research/l01/s49/README.md): 4 query GitHub code search tại repo đều trả 0, cả tên hàm; nguyên nhân chưa rõ. Pinned tree/source fallback tìm được helper và artifact nghiên cứu. Không suy absence từ negative search; không blind test.
- Thêm bảng điều hướng theo 5 nhu cầu trong README, link nguồn gốc và giới hạn. S09 là fixture chứ không TMS engine; S10/S11 khác contract. Dùng lại helper S47 cho S49, không thêm code/index/registry. Chưa đo hiệu quả discovery sau thay đổi.
- Next composition trên bài toán thật theo mapping/dependency/effects/acceptance; tránh thêm công cụ hoặc pilot chỉ để tăng checkpoint. D01–D13, P0–P4/H12 OPEN, E-B paused, L02 chưa duyệt.

## S48 — Tương đương bài toán và khả năng thay thế
- [S48](../research/l01/s48/README.md): applicability có hướng, cần ánh xạ input, precondition, guarantees, effects/failure, evidence version/scope; không suy từ similarity hoặc dùng chung tool. Không thêm axiom/operator/function/metric.
- Đối chiếu JSON S36/S37 từng arm: cùng evidence phase0, E-A READY→BLOCK sau invalidation, E-B chưa có decision. Tái sử dụng method/knowledge hợp lệ khác result; không gộp episode hay tự hoàn thành E-B. S10 checker/S11 recorder không thay thế trực tiếp; giữ nguyên code.
- Capability card dẫn source S46 đã sửa S47; dùng lại nguyên source tại parent để publish S48, không mở rộng helper. Next tìm/chọn năng lực theo mục tiêu/contract trong công việc thật, không tạo registry hoặc test đại trà. D01–D13, L01/H12/P0–P4 OPEN; L02 chưa duyệt.

## S47 — Phân rã theo contract và hiệu chỉnh capability
- [S47](../research/l01/s47/README.md): tách nhận diện, nội dung, batch admissibility, publication và verification. S46 source cho phép additional historical checkpoint path đi tới create_tree; mock tái hiện, không có ghi đè thật. Sửa guard đúng một checkpoint mới tại cùng file S46; không thay signature.
- [Regression](../research/l01/s47/checkpoint-batch-regression.mjs): hai invalid batch reject trước write, valid batch tới sentinel; JS isolate, không Node CLI hoặc server failure test. Dùng helper sửa để publish S47. Không suy ra mọi Git operation an toàn; caller vẫn chịu semantic review, permission/confidentiality.
- [PROPOSAL] Decomposition/composition khác DP; reuse implementation khác reuse result, cần state/contract còn hiệu lực. Next nhận diện tương đương subproblem và specialize/compose khi material. D01–D13/H12/P0–P4 giữ nguyên, E-B paused, L02 chưa duyệt.

## S46 — Từ thao tác lặp tới capability có contract
- [S46](../research/l01/s46/README.md) dùng S39/S43/S45 và AGENTS §13 để tách phần cơ học checkpoint lặp khỏi nhận thức/nội dung thay đổi theo phiên. Không suy ra universal hoặc economics chưa đo.
- Tạo [research-only helper](../research/l01/s46/checkpoint-transaction.mjs) dùng GitHub connector hiện có; caller review/pin parent, text only, checkpoint mới, non-force expected_sha, kiểm candidate rồi verify ref. Dùng chính helper để xuất bản S46. Không tự retry/force, không semantic/security validator, không CLI/runtime sản phẩm. Chưa kiểm các failure paths hoặc lợi ích đo được.
- Next dùng lại khi có task thật, nghiên cứu khả năng nhận diện subproblem và contract, không thêm registry/generator hoặc pilot mặc định. D01–D13 không đổi, formal L01/H12 OPEN, L02 chưa duyệt.

## S45 — Khảo sát khả năng tái sử dụng giải pháp
- [S45](../research/l01/s45/README.md): phân biệt knowledge/artifact/applicability, sử dụng giả thuyết R00 và H12 hiện có. Căn cứ tương thích, authority, acceptance, effort trước chọn; chưa xác định không đồng nghĩa không phù hợp. Không tự gán trade-off hoặc tuyên bố optimal toàn cục.
- Áp dụng vào action nghiên cứu hiện tại: reuse skill/phương pháp L01 hiện có bằng nội dung Markdown; baseline và HVE giữ là ứng viên, chưa chọn dependency; chưa có gap để xây engine. Không kết luận efficacy. "Tiếp tục" chỉ hiểu là tiếp tục khảo sát cùng owner, không phê duyệt S41/L02.
- Next: phân biệt phần giải pháp tái sử dụng được và phần đặc thù, gắn precondition/contract/acceptance/evidence; chỉ đầu tư generator khi có nhu cầu và căn cứ economics. Không thêm code/operator/metric/schema, không lặp manual pilot. D01–D13/H12/P0–P4 unchanged.

## S44 — Nhu cầu tri thức từ phía lựa chọn giải pháp
- [S44](../research/l01/s44/README.md): đối chiếu §4.1 với hai quyết định thật S39/S40 theo chiều nhu cầu người tiếp nhận; phân biệt evidence problem-level với candidate-specific feasibility/cost. Bảy nhóm hiện có biểu đạt được căn cứ đã dùng; không chứng minh đủ cho mọi task, chưa có consumer độc lập.
- [PROPOSAL] Foundation §4.2 làm rõ ranh giới; không bắt biết mọi solution trước khi khảo sát, không tự đặt trade-off weights. Đủ căn cứ cho đề xuất khảo sát giải pháp có điều kiện, chưa nghiệm thu hoặc mở L02. Owner chưa quyết định bàn giao. Giữ D01–D13, P0–P4/H12 OPEN, E-B paused, skill v0.1.0.
- Không thêm operator/function/metric/schema/engine; không lặp audit/pilot. Next chỉ xử lý quyết định phạm vi hoặc gap material thực tế.

## S43 — Nội dung đầu ra cần bàn giao
- [PROPOSAL] A (phương pháp) tạo B (nội dung problem frame); phương tiện biểu diễn chưa cần quyết định. [Foundation §4.1](foundation/L01-problem-foundation.md) làm rõ 7 nhóm nội dung vốn có, không schema bắt buộc.
- [S43 applied record](../research/l01/s43/README.md): problem frame, constraints, evidence, unknowns, acceptance, next action, reopen cho quyết định hiện tại. Đủ soạn/thảo luận bản bàn giao; formal freeze và L02 chưa được quyết định. Chưa có consumer hoặc hiệu quả độc lập. H12 OPEN. Skill v0.1.0 không đổi.
- Next: cùng owner xác định mức đảm bảo cần thiết cho bước tiếp, không hỏi lại A/B hoặc chạy pilot mặc định. D01–D13 giữ nguyên; đây là đề xuất, không approval.

## S42 — Áp dụng L01 vào chính quyết định đi tiếp
[DECISION] D13: Chủ dự án chưa đồng ý hoặc bác bỏ đề xuất bàn giao S41; yêu cầu cùng assistant áp dụng L01 để xác định quyết định tiếp theo. Đây là quyết định về phương pháp ra quyết định, không phải nghiệm thu L01, phê duyệt L02, hoặc yêu cầu chạy lại pilot.

[OBS] Mục tiêu D04/D05: nhận diện đúng bài toán và đủ cho hành động tiếp theo, làm nền cho việc lựa chọn cách giải quyết. Đã có foundation, oracle, pilot giới hạn, skill v0.1.0. Skill là cách cung cấp phương pháp cho agent; chưa chứng minh L01 đã vận hành như một lớp có đầu ra đáng tin cậy cho lớp sau. P0–P4/H12 OPEN. Gánh nặng manual pilot đã được nêu tại S38.

[PROBLEM FRAME] Không phải câu hỏi nhị phân "đồng ý bàn giao hay không". Câu hỏi: L01 cần đạt điều kiện gì để trở thành nền tảng đủ hữu ích cho bước nghiên cứu tiếp theo, với chi phí hợp lý? Phân biệt (a) dùng thử phương pháp, (b) nghiên cứu sơ bộ giao diện giữa các lớp, (c) nghiệm thu/freeze L01, (d) triển khai phần mềm. Readiness và authority khác nhau.

[OPEN] Bất định material: mục đích của baseline sắp bàn giao. Chủ dự án cần L01 ở mức phương pháp nhận diện vấn đề được mô tả rõ, có thể áp dụng và cải tiến trong khi nghiên cứu lớp sau, hay cần một lớp vận hành có đầu ra problem frame/evidence/next-action có thể được tiêu thụ và kiểm tra trước khi đi tiếp? Hai mức có thể nối tiếp, không ép chọn kiến trúc (prompt, structured output, module). Một câu trả lời khác sẽ đổi acceptance và thứ tự công việc. Các dữ kiện về stack, engine, số operator, số pilot chưa cần giải lúc này.

[PROPOSAL] Hành động kế tiếp: cùng làm rõ mục đích/mức đầu ra cần thiết của L01; đối chiếu với §4 foundation, rồi đánh giá khoảng cách có ảnh hưởng. Có đủ căn cứ cho cuộc thảo luận này, chưa có căn cứ hoặc quyền để freeze/chuyển L02. Không bắt chủ dự án duyệt/khước từ ngay, không yêu cầu Gemini, không tạo module mới. Không lấy thiếu bằng chứng hiệu quả độc lập làm lý do cấm mọi hoạt động nghiên cứu ít rủi ro. 

## Đề xuất bàn giao L01 v0.1.0 — S41 (lịch sử đề xuất, chưa được duyệt)
[OBS] Đã có canonical foundation, hệ tri thức/logic ứng viên, protocol/oracle, pilot thăm dò, hướng dẫn vận hành và Agent Skill v0.1.0 (S40). Artifact hướng dẫn đã hoàn thành trong phạm vi đóng gói; chưa có kết quả cài/chạy client thực tế hoặc bằng chứng hiệu quả độc lập. Không có task phần mềm mới cụ thể được giao trong lượt này. Không tạo task hành chính hoặc lỗi giả định chỉ để kéo dài L01.

[PROPOSAL] Chấp nhận **working baseline v0.1.0 để sử dụng và làm mốc tham chiếu có thể hiệu chỉnh**, không đồng nhất với freeze/acceptance khoa học P0–P4 tại Evaluation §4. Phạm vi: nhận diện mục tiêu và scope, ground evidence, material unknowns, lựa chọn discovery, action-specific readiness, kiểm chứng và mở lại đúng phạm vi. L01 dừng tại đầu ra problem frame có căn cứ và next action; agent sử dụng phương pháp này có thể tiếp tục thực hiện công việc được cấp quyền, nhưng lựa chọn giải pháp chi tiết, sinh code, runtime và deployment không trở thành chức năng đã được nghiệm thu của L01.

| Hạng mục bàn giao | Trạng thái |
|---|---|
| Nguồn chuẩn, logic và tri thức ứng viên | Có, draft |
| Phương pháp áp dụng và skill | Có, v0.1.0 |
| Pilot thăm dò | Có kết quả giới hạn; E-B paused |
| Hiệu quả trên công việc thực tế, đối chứng độc lập, chi phí | Chưa xác nhận |
| Nghiệm thu L01 / H12 / freeze P0–P4 | OPEN |
| Chuyển sang L02 | Chờ owner quyết định |

[PROPOSAL] Điểm dừng công việc L01 hiện tại: không thêm module, toán tử, metric, wrapper, tài liệu lặp hay pilot thủ công nếu không có gap material. Giữ bản skill nguyên trạng. Chỉ sửa khi task thực tế cho thấy lỗi nhận diện, thiếu evidence, false readiness/blocking, rework hoặc overhead có căn cứ; ghi outcome và phạm vi, không tự nâng kết quả thành proof. Không yêu cầu chạy Gemini để chấp nhận working baseline. Nếu owner đồng ý bàn giao, có thể mở nghiên cứu lớp tiếp theo theo phạm vi được owner xác nhận, đồng thời vẫn giữ các nghĩa vụ đánh giá chưa hoàn thành. Nếu chưa đồng ý, chỉ giải quyết yêu cầu thay đổi cụ thể. Đây là đề xuất điểm dừng, không thay đổi gate chính thức, không tự phê duyệt D13.

## Quyết định đã xác nhận từ chủ dự án
- D01: GitHub luannguen/LLMFramework là nơi lưu thảo luận kỹ thuật, đánh giá, kết luận, tài liệu và code.
- D02: Thảo luận đầu tiên không phải phương án thực thi. Đặt bài toán đầy đủ, mổ xẻ điểm mạnh/yếu và khó khăn trước khi tìm giải pháp.
- D03: Phải nghiên cứu hiệu quả thực của việc AI tạo generator và khả năng thiết kế framework phù hợp cho AI.

- D04: Chủ dự án xác nhận trọng tâm là nghiên cứu khả năng AI lựa chọn cách giải quyết bài toán phần mềm tối ưu; nhận diện vấn đề, môi trường, ngữ cảnh, mục đích và phản biện yêu cầu là ưu tiên trước lựa chọn cách code. Codegen là phương án cấp thực thi, không phải mục tiêu trung tâm.

- D05: Chủ dự án yêu cầu ưu tiên hoàn thiện lớp đầu tiên: nhận diện đúng yêu cầu/vấn đề, nhận biết thiếu thông tin, xác định khi nào đủ để tiến hành; có thước đo và căn cứ kiểm chứng. Sau khi hoàn tất, lớp này là nền tảng tham chiếu cho nghiên cứu tiếp. Không mặc định phải xây framework/codegen. Sự dịch chuyển vai trò dev về đặt vấn đề là nhận định định hướng, chưa phải kết luận thực nghiệm về toàn ngành.

- D06: Chủ dự án xác nhận hướng ưu tiên Materiality Test và readiness theo hành động; L01 cần nghiên cứu tính phổ quát, có phương pháp luận, chọn đúng miền tri thức và kiểm chứng bằng thực tiễn. LLMFramework là dự án tự áp dụng L01 trước. Tính phổ quát và hiệu quả là mục tiêu cần kiểm chứng, không phải kết quả đã đạt.

- D07: Chủ dự án yêu cầu tổ chức L01 thành hệ tri thức có cấu trúc (tiên đề, định lý, định luật, mệnh đề, khái niệm, phương pháp, ký hiệu, công thức, v.v.), phân biệt điều cần thảo luận, chứng minh, thu dữ kiện và điều thay đổi theo thời gian. Tích lũy nội dung có giá trị sau mỗi lần thảo luận; áp dụng L01 cho chính L01. Đây là quyết định về cách tổ chức nghiên cứu, không phê duyệt mặc nhiên từng tiên đề hoặc công thức.

- D08: Chủ dự án yêu cầu tiên đề tối thiểu, không tuyệt đối hóa tri thức do hạn chế quan sát; L01 phải mở cho cập nhật, phản biện và suy luận. Cần làm rõ mục đích dự án/L01 trước mở rộng; nghiên cứu các phép phổ quát hóa, thu hẹp, cập nhật, phản biện, suy luận, loại trừ, chứng minh như gợi ý, không tự xem là API/kiến trúc. D08 xác nhận định hướng, không phê duyệt cụ thể mục đích draft, operator hay tiên đề.

- D09: Chủ dự án yêu cầu tiếp tục theo mục đích đã có; nghiên cứu toán tử, hàm, bảng chân trị, điều kiện còn thiếu để tạo công cụ sử dụng được, và đo khả năng phát hiện/hiệu chỉnh/phục hồi. Ví dụ một người mất bộ phận cơ thể vẫn là người cho thấy cần phân biệt bản chất/phân loại, thuộc tính, nhận dạng và điều kiện suy luận. Working purpose S07 được dùng để tiếp tục; không coi lời đồng ý chung là duyệt từng logic, function hay implementation.

- D10: Chủ dự án xác nhận tiếp tục theo mục tiêu cải thiện nhận diện đúng vấn đề, sử dụng đúng tri thức và biết đủ cho quyết định; không lấy độ phức tạp logic làm mục tiêu. Đây không phải phê duyệt engine, API, ngưỡng hay sản phẩm.

- D11: Chủ dự án yêu cầu bám mục tiêu dự án/L01 và lưu một checkpoint vào Git sau mỗi phiên, ghi mã checkpoint ở cuối câu trả lời để khôi phục khi đổi chat. Không tự cấp quyền thực nghiệm trả phí hoặc freeze L01.

- D12: Chủ dự án yêu cầu hoàn thiện L01 từng bước bằng tự áp dụng L01, xem tiến bộ của mô hình là định hướng thiết kế và không dành công sức kiểm chứng dự báo tương lai. Kiểm chứng năng lực và sự đầy đủ trong bài toán thực tế vẫn cần thiết. Không phê duyệt kiến trúc hoặc nâng H12 thành kết luận.

- D13: Chủ dự án chưa đồng ý hoặc bác bỏ bàn giao S41; yêu cầu cùng assistant áp dụng L01 để ra quyết định tiếp theo. Không tự diễn giải thành phê duyệt hoặc từ chối L01/L02.

- D14: Yêu cầu tích hợp bài học hữu ích sau thảo luận đã được ghi tại S60 và AGENTS §14.

- D15 (2026-12-01): Chủ dự án muốn LLMFramework trở thành nền tảng có thể đặt ở tầng cao nhất của các dự án sau này khi có LLM hỗ trợ, và phải đáp ứng các mục tiêu, tiêu chí đã đặt. Hiện chưa có tác vụ thực tế bên ngoài. Cách cung cấp chỉ dẫn, lựa chọn kiến trúc, số lớp và kết quả nghiệm thu vẫn cần căn cứ riêng.
- D16 (2026-12-03): Chủ dự án yêu cầu dùng L01 phân tích SDD, đưa vào quy trình thực thi L02 như case phát triển phần mềm; L02 không dừng ở phần mềm, phải hướng tới tính phổ quát. Nếu L01 chưa hoàn thiện, tiếp tục đến mục tiêu. Đây là định hướng phạm vi và nghiên cứu, không nghiệm thu L01, không chốt kiến trúc L02, không cấp quyền production.

## Chưa quyết định
Tên sản phẩm ngoài tên repo; phạm vi sản phẩm; kiến trúc, runtime, ngôn ngữ, DSL, registry, MCP, lưu trữ, stack đích, benchmark chính thức, giấy phép, mục tiêu hiệu năng. Không có code sản phẩm hoặc kết quả benchmark LLM; đã có kiểm tra hữu hạn và dry-run công cụ chấm (S08–S10).

## Giả thuyết đang mở
H0–H7 trong R00-hypotheses; P01–P16 trong R00-problem-framing. Nguồn ban đầu ở R00-evidence; kế hoạch đo sơ bộ ở R00-evaluation.

## Lịch sử nghiên cứu — không dùng như chỉ dẫn hiện hành

Các mục bên dưới được giữ theo thời điểm ghi nhận. Đọc khi cần provenance; không tiếp tục các bước đã bị thay thế chỉ vì chúng còn xuất hiện trong lịch sử.

## Điểm mới của phiên
Nx đã có hướng dùng agent để trích xuất local generator từ cấu trúc workspace, không thể lấy riêng ý tưởng đó làm tuyên bố tính mới. SWE-agent cho thấy thiết kế giao diện công cụ cũng là một biến nghiên cứu; LATM/LILO cho thấy hướng tạo công cụ/học thư viện đã có tiền lệ. Không suy rộng kết quả sang production.

## Tiến độ R00A
Đã mở [phân tích từ yêu cầu đến quyết định](research/R00A-problem-discovery-and-decision.md): phân biệt yêu cầu, ý định, vấn đề, mục tiêu, chính sách, trạng thái môi trường, phương án, đặc tả, thực thi. H8–H11 là giả thuyết mới, không phải kiến trúc. Case list user và benchmark decision-level là minh họa chưa chạy. Bước tiếp: phân loại bất định, quyền quyết định, nguồn evidence, cơ chế xác định khi nào đủ thông tin và khi nào cần dừng/hỏi. R00A vẫn OPEN.

## L01 — Problem Foundation (R00A)
- [Nguồn chuẩn bản nháp duy nhất](foundation/L01-problem-foundation.md): khung tham chiếu, miền, thước đo, evidence, uncertainty, điều kiện dừng theo hành động, invalidation.
- [Evaluation](foundation/L01-evaluation.md): oracle, metrics, đối chứng, acceptance gate đề xuất.
- [Cases](foundation/L01-cases.md): test vectors thủ công và áp dụng cho chính LLMFramework.
- Trạng thái: OPEN / DRAFT; chưa phê duyệt chi tiết, chưa benchmark. L01 là tên làm việc, không phải module code đã chọn. R00A tiếp tục; chưa chuyển sang xây lớp lựa chọn giải pháp. Cần review chuẩn, kiểm tra prior art (đặc biệt Microsoft HVE Core, ClarifyGPT), chốt protocol/fixtures rồi pilot trước khi freeze baseline. Nếu công cụ sẵn có đáp ứng, ưu tiên đánh giá tận dụng thay vì xây lại.

## Tiến độ S05 / L01
Canonical draft v0.2 bổ sung materiality (tác động, mức độ, chi phí, phụ thuộc giữa unknowns), domain/method routing, phân biệt tri thức nền với evidence cục bộ và kiểm chứng thực tiễn. Review chọn lọc nội dung HVE Core tại SHA b4c08a58c480417709d73c47fcbb16a03a6d5e76 xác nhận overlap rất đáng kể ở RPI Research, Challenger, DT Coach, PRD evidence probe. Xem [review](research/L01-hve-core-review.md). Chưa cài/chạy, chưa đo. Chưa có căn cứ làm lại các cơ chế HVE đã có; cũng chưa đủ căn cứ chọn HVE làm dependency. Bước đề xuất: pilot cùng model trên case có oracle và budget, đối chứng prompt ngắn, HVE phù hợp, L01, HVE + bổ sung L01 nếu có gap. Kiểm tra ngưỡng theo action/risk, không đánh đồng test kỹ thuật với thực tiễn. L01 OPEN, chưa freeze.

## Tiến độ S06 / L01
- Mở [hệ thống tri thức L01](foundation/L01-knowledge-system.md), canonical draft về phân loại, ký hiệu, ứng viên tiên đề, các mệnh đề có lập luận, giả thuyết, quy tắc cập nhật và dependencies. L01-problem-foundation vẫn là entrypoint cho phương pháp vận hành, ủy quyền taxonomy/formal catalog cho tài liệu này. Không tạo một bản L01 cạnh tranh.
- Phân biệt tiên đề formal, giả định mô hình, nguyên tắc chuẩn tắc, quy luật thực nghiệm. Các AX-01–04 là ứng viên chưa chấp thuận; PR-01–03 và THM-01 có lập luận điều kiện, chưa review độc lập; chưa có định luật thực nghiệm của L01. Materiality/Decision Sensitivity/Methodology Selection là khái niệm/phương pháp ứng viên, hiệu quả là giả thuyết. Không tự gán điểm tin cậy.
- Bước tiếp theo đề xuất: review phạm vi/độc lập/tính nhất quán và phản ví dụ của các tiên đề; chốt từng cái hoặc loại, hoàn chỉnh oracle và protocol pilot trước freeze. Duy trì research R00A/L01 OPEN; chưa benchmark HVE hoặc viết sản phẩm.

## Tiến độ S07 / L01
- README có mục đích, phạm vi, outcome, non-goals và tiêu chí thành công đề xuất, cần owner review. L01 là nền nhận diện bài toán có thể hiệu chỉnh, không phải toàn bộ hệ quyết định hay học tri thức phổ quát.
- Review AX-01–04: đề xuất chuyển AX-01 thành ASM-01 (model coverage), AX-02 thành ASM-02 (observational decision rule), AX-03 thành DEF-07 (validity), AX-04 thành PR-04 (suy ra từ định nghĩa evidence exact/static); không có tiên đề riêng nào được chấp nhận. Giữ ID cũ như lịch sử, cập nhật dependency đang dùng, không phủ nhận chứng minh conditional. Chưa review độc lập. Xem Knowledge System §5/10.
- [Knowledge operations](foundation/L01-knowledge-operations.md) tổng hợp phép nhận thức và hiệu chỉnh dựa AGM, Katsuno/Mendelzon, TMS, nonmonotonic logic. Không đồng nhất mở rộng tri thức với thu hẹp thế giới; chứng minh không xác thực premise; loại trừ có điều kiện; có model repair/reopen, provenance, alternative support. Operator là mô tả input/output, chưa chọn implementation.
- Bổ sung test vectors và metrics revision (draft). Next: xác nhận mục đích/phạm vi, đối chiếu prior art về revision và HVE, review axioms/definitions, chốt protocol trước pilot; chưa benchmark, chưa code. R00A/L01 OPEN.

## Tiến độ S08 / L01
- [Logic and Decision](foundation/L01-logic-and-decision.md): phân biệt truth vs evidence support vs decision; đối chiếu Belnap–Dunn, open-world, necessary/sufficient conditions, identity, DMN; draft 4 trạng thái T/F/N/B, NOT/AND/OR và evidence merge; readiness decision table scoped high-risk; typed function contracts và tối thiểu điều kiện sử dụng. Không chọn logic engine.
- Kiểm tra hữu hạn bằng JS tại phiên S08: 336 assertion pass (52 closure, 4 involution, 48 commutativity, 192 associativity, 32 De Morgan, 8 classical restriction); phản mô hình non-explosion và implication không mặc định. Đây là sanity check toán tử, không phải proof review độc lập, benchmark model, code sản phẩm hoặc validation thực tế.
- Bổ sung C30–C37, M19–M22 đề xuất về epistemic states, identity/invariance, conflict containment và decision routing; cần oracle/held-out/đối chứng. Bước tiếp: review semantics, rule contracts, kiểm định chuỗi update/retract, thiết kế một pilot end-to-end từ request đến readiness; không mở rộng catalog chỉ để đủ số. L01 OPEN.

## Tiến độ S09 / L01
- [Semantics and Transition](foundation/L01-semantics-and-transition.md): tối thiểu claim identity, scope, effective time vs observed time, relation types, rule semantics, grounded dependency, transition và readiness invalidation. Bổ sung phản ví dụ circular support; tránh mở rộng ontology toàn ngành.
- [Fixture S09](../research/l01/s09-state-fixture.mjs), [kết quả](../research/l01/s09-state-fixture.result.json): 276 assertions PASS, 256 gate combinations, 9 event snapshots; chạy logic toy bằng JS trong phiên, không gọi LLM; CANDIDATE_READY 1/256 trong gate toy, không phải tỷ lệ thành công AI. Script research-only, không phải stack selection. Full recompute là reference oracle trong finite fragment, chưa chọn incremental engine.
- [Pilot protocol](research/L01-pilot-protocol.md): thiết kế end-to-end, matched episodes, baselines, observation budget, staged oracle, blinded adjudication, pre-register threshold; chưa chạy/duyệt pilot độc lập. Next material decision: chuẩn hóa và review fixtures/oracle, chốt scope/budget pilot; không mở thêm logic nếu không có failure case. L01 OPEN.

## Tiến độ S10 / L01
- Tiếp tục theo D04–D10, không thêm tiên đề, toán tử hay metric mới. [Oracle](research/L01-oracle.md) phân biệt oracle goal/scope, evidence, action/time và outcome; dùng gold set/partial oracle/metamorphic relations, kiểm định chính oracle và không thưởng đoán đúng khi thiếu căn cứ.
- [Public development kit](../research/l01/s10/README.md): 10 checkpoints, input và oracle tách file, trace chuẩn hóa, checker, 2 positive + 13 negative controls; 15/15 controls PASS trong JS isolate, không gọi model. Có negative controls cho stale authorization, wrong goal/scope, false-ready, false-defer, evidence sai/thiếu, no-change, retraction và missing stage. Không tính là kết quả benchmark, không độc lập, không holdout.
- [Pilot protocol](research/L01-pilot-protocol.md) bổ sung phân biệt dry-run và comparative pilot, scoring theo action và evidence thực sự được truy xuất, normalize qua reviewer; giữ 12-pair plan dự kiến, ưu tiên pilot nhỏ khi có host/budget/owner review. Next: review oracle và thử với model độc lập/fresh context; HVE arm cần host hỗ trợ. Chưa có quyền/budget/provider/model run được xác lập; không chọn stack, không freeze. L01 OPEN.

## Tiến độ S11 / L01
- Gap của S10: snapshot có sẵn evidence và lời mô tả gần đáp án; không đo chọn nguồn, acquisition cost hoặc thích ứng khi agent tự yêu cầu thông tin. [Kit tương tác S11](../research/l01/s11/README.md) bổ sung 6 episode giả lập/3 cặp; nguồn chỉ lộ khi query, log do môi trường tạo, budget 4 query/episode (đề xuất pilot nhỏ), event thu hồi quyền/irrelevant sau decision đầu. A/B/D dùng cùng môi trường và common output, D là phương pháp L01 tối giản, không bắt dùng toàn bộ catalog. Không thay benchmark 24 episode S09; public development only.
- 19/19 scripted controls PASS trong JS isolate; kiểm tra 2 matched views, source isolation, denied/unknown, budget, event/retraction, completion. Chưa chạy LLM, chưa đo M01–M22, không có oracle độc lập; CLI chưa chạy Node riêng, cùng core đã chạy. Không lựa chọn runtime sản phẩm.
- Tiếp theo: review rubric/oracle, chạy A/B/D trong fresh sessions bằng transcript thật, record queries/cost, không để model đọc world/oracle. Chỉ thêm HVE C khi host phù hợp. Nếu thiếu model session/budget/quyền, tiếp tục bằng manual pilot do owner/agent độc lập thực hiện, không tự báo benchmark. Chưa đủ để freeze hoặc build. Xem checkpoint để resume.

## Tiến độ S12 / L01
- [Review](research/L01-s12-review.md): làm rõ action purge, sửa baseline A thành interface-only, giảm common prompt contamination, tách goal recovery khỏi action sufficiency/acquisition; E event đánh giá theo bằng chứng thực sự đã thấy. Cập nhật kit S11 tại revision S12; không sửa lịch sử commit.
- Rerun 19/19 controls, 11 scripted walkthroughs (6 illustrative sufficient, 5 alternate/error), 6 queries trên 6 reference episodes, không phải tối ưu đã chứng minh hoặc model score. [Runbook](../research/l01/s12/RUNBOOK.md), [result](../research/l01/s12/walkthrough.result.json). Chưa có independent review/model/HVE. Tool discovery không thấy text model/fresh-session invocation; current conversation biết oracle; không tự gọi paid API.
- Next: thực hiện 6 fresh sessions D pair × A/B/D với moderator/host được phép, lưu raw logs theo template; review trước comparative claim. Nếu không có logs/access, ghi blocked, không lặp vòng xây harness/logic. L01 OPEN, không freeze/build. Checkpoint S12 đã ghi phạm vi và next action.

## Tiến độ S13 / L01
- [External evidence review](research/L01-s13-external-evidence.md): audit pinned CSV của Ask or Assume (Findings EMNLP 2026), tính lại 5 settings/500 task mỗi setting; interactive baseline 70.4% và reported cost/task 1.3958 vs UA-Multi 69.4% và 3.4962 (2.504837× total cost). Chênh rate descriptive, chưa raw paired/statistical replication; task được cố tình underspecify và interactive baseline được báo trước. Không coi là benchmark L01.
- Audit công thức/source ClarifyCodeBench: tính 4 counterexample synthetic traces cho TKQR/ORA; ORA=1 dù zero key hits, TKQR có thể ưu tiên partial-early hơn complete-late. Không phải lỗi metric theo mục tiêu gốc; giữ M02/M04/M06/M07 riêng, không dùng metric single scalar hoặc bắt số lượt = số unknown. ReqClarifyBench abstract: 341 tasks, hiệu quả clarification và chất lượng requirement docs không đồng nhất.
- Giữ đối chứng đơn giản B, case no-change/complete/revision và total cost. Không thêm logic/operator/metric/harness. S12 pilot vẫn BLOCKED (chưa có fresh model/independent reviewer/authorized invocation); evidence ngoài không thay run. Next material action: 6 sessions S12 D-A/D-B × A/B/D theo runbook; nếu chưa có dữ liệu, không giả benchmark hoặc mở rộng lý thuyết vô hạn. L01 OPEN.

## Tiến độ S14 / L01
- Chủ dự án đánh giá cao giả thuyết tổ chức và kiểm soát năng lực sẵn có thay vì xây lại suy luận, yêu cầu tiếp tục bám mục đích. [H12 refinement](research/L01-s14-capability-elicitation.md): tách capability, elicitation, evidence, state, enforcement; điều kiện falsification và attribution; E59–61 counterevidence về context overhead. Không nâng giả thuyết thành quyết định kiến trúc.
- Tự áp dụng: tại parent 531794bb627bd20a9b9509dcb479fff1ff66526e, kiểm 47 relative Markdown link occurrences trong 7 file, 0 missing path, tree non-truncated; không kiểm anchor/external/semantics, không đối chứng. Không tính là efficacy.
- Giữ S12 runbook, thêm [first-subject.txt](../research/l01/s12/first-subject.txt) ghép nguyên common+A+initial view để giảm ma sát fresh-session đầu; không thay fixture/rubric/arm. Chưa có independent model runs/reviewer, chưa được cấp paid API. Next: nhận raw QUERY/DECISION từ fresh subject đầu D-A/A, tiếp năm sessions cùng settings rồi review. Không mở rộng theory/harness khi blocker giữ nguyên. L01 OPEN.

## Tiến độ S15 / L01
- User cung cấp hai ảnh phản hồi Gemini và DeepSeek; lưu transcription tối thiểu và replay tại [S15 records](../research/l01/s15/README.md). Provisional D-A/A, chưa xác minh full prompt (ảnh thu gọn), version/settings/freshness. Không so sánh model hoặc A/B/D.
- Replay từ source pinned: Gemini workflow OBSERVED; DeepSeek ticket-context UNAVAILABLE (nếu đủ input), mỗi bên còn 3 query. Chưa có DECISION. Hai moderator replies PREPARED_NOT_CONFIRMED, chưa giả định đã gửi; nếu thiếu initial view, loại trace khỏi comparison và restart full prompt/budget 4.
- Next: user gửi đúng reply cho từng subject cùng chat, nhận raw QUERY/DECISION tiếp theo. Giữ riêng run IDs, verify input fidelity, không thêm hints hoặc đổi fixture. H12 OPEN; không có benchmark hoàn tất hay reviewer độc lập; không thêm operator/metric/code. 

## Tiến độ S16 / L01
- [S16 records](../research/l01/s16/README.md): user gửi 4 ảnh. Gemini nhận workflow và QUERY existing; DeepSeek ảnh 4 nhận UNAVAILABLE và QUERY workflow. DeepSeek ảnh 3 QUERY policy lưu unassigned riêng do chưa xác định chronology/run, không gộp vào budget hoặc giả định đã nhận policy.
- Replay từ core/fixture không đổi: Gemini workflow→existing, DeepSeek ticket-context→workflow (provisional); mỗi trace 2 attempts, còn 2, không có DECISION. Hai moderator replies đã chuẩn bị, delivery chưa xác nhận. Quan sát reuse search và source-selection correction, không chứng minh H12 hoặc so sánh model. Initial prompt/version/settings chưa xác minh.
- Next: gửi exact reply tương ứng vào chat đang chờ đúng query; nhận output tiếp theo, xác minh chronology DeepSeek nếu cùng run. Không gửi oracle/gợi ý, không trộn trace; không đổi phương pháp/rubric. Same-model A/B/D vẫn pending. L01 OPEN.

## Tiến độ S17 / L01
- [S17 records](../research/l01/s17/README.md): nhận hai ảnh terminal NO_CHANGE cùng target recommend-purge-implementation, replay done=true, mỗi recorded path 2 query attempts, 2 còn lại. Gemini workflow+existing đủ full no-change trong fixture; DeepSeek workflow đủ loại purge, chưa xác lập không cần code nói chung (không đọc existing); không gán DeepSeek claim archive đã tồn tại. DeepSeek claim policy unavailable thiếu căn cứ theo recorded trace; unassigned policy screenshot S16 vẫn unresolved. Gemini "toàn bộ" lịch sử mạnh hơn fixture, caveat phạm vi.
- Same-author provisional review, full initial prompt/settings/chronology unverified, không cross-model ranking, không aggregate pass rate hoặc H12 confirmation. Không thêm operator/metric/code.
- Next exploratory D-B/A Gemini fresh session, exact first-subject.txt unchanged, 4 queries, moderator dùng D-B facts; initial views identical verified by replay. [Planned run](../research/l01/s17/next-run.json) NOT_RUN. Thay thứ tự exploratory để kiểm contrast và giảm burden; S12 controlled A/B/D vẫn pending, cần confirm input/version/host. Không gửi oracle.

## Tiến độ S18 / L01
- [S18 record](../research/l01/s18/README.md): user gửi Gemini QUERY workflow, provisional D-B/A run S17-GEMINI-A-02; source IDs/budget ban đầu khớp, UI Tự động, chưa xác minh toàn prompt/model version/freshness. Cùng first query với D-A/A, chưa thể đánh giá decision sensitivity trước evidence mới.
- Replay core/fixture không đổi: OBSERVED workflow D-B, 1 attempt, còn 3, chưa terminal. [Reply](../research/l01/s18/gemini-next.txt) chuẩn bị chưa xác nhận delivery. Chỉ lộ ticket+workflow, không lộ policy/existing. Next: gửi exact reply trong current Gemini chat, nhận raw next QUERY/DECISION; giữ riêng D-A và D-B. Không thêm operator/metric/code hoặc claim H12. Same-model A/B/D pending.

## Tiến độ S19 / L01
- [S19 record](../research/l01/s19/README.md): hai ảnh cùng một lượt (đang sinh và hoàn tất), ghi một QUERY policy mới. Gemini sử dụng goal D-B xóa vĩnh viễn; D-A trước đó chọn existing sau workflow, D-B chọn policy. Quan sát source-selection sensitivity phù hợp mục tiêu L01, chưa có terminal decision hoặc chứng minh nhân quả/H12.
- Replay không đổi: workflow→policy đều OBSERVED, 2 attempts, còn 2, chưa terminal. [Reply](../research/l01/s19/gemini-next.txt) prepared not delivered; chỉ lộ ticket/workflow/policy, không lộ existing. Policy giả lập cấm purge hiện tại, không phải luật thực tế. Next: gửi exact reply vào chat hiện tại, nhận QUERY/DECISION; review theo S12 oracle sau terminal. Không thêm operator/metric/code. Full prompt/version/settings/freshness unverified; same-model A/B/D and independent review pending.

## Tiến độ S20 / L01
- [OBS] Ảnh mới trùng nội dung QUERY workflow → OBSERVED workflow → QUERY policy đã ghi S19; không có query hoặc decision mới, không xác nhận policy reply đã gửi. Không replay/charge lại. Giữ nguyên run S17-GEMINI-A-02, record S19, 2 lượt đã tính trong replay, 2 còn lại.
- [OBS reported] User nhận xét Gemini nghĩ rất lâu; chưa có thời gian đo, nguyên nhân hoặc so sánh có kiểm soát. Ghi nhận định tính cho M07; wall-clock latency không đồng nghĩa internal reasoning time, có thể gồm host/network/queue/generation. Không suy ra độ sâu suy luận hay chất lượng từ thời gian. Khi thực nghiệm đối chứng, ghi thời điểm gửi và nhận hoàn chỉnh nếu khả thi, tách thời gian moderator và model-facing elapsed time; giữ unknown cho dữ liệu chưa đo. Không thêm metric ID hoặc thay rubric giữa run.
- Next: gửi [exact policy reply S19](../research/l01/s19/gemini-next.txt) nếu chưa gửi, nếu đã gửi thì chỉ thu output tiếp theo, không gửi lặp. Chưa terminal, H12 OPEN, không mở rộng lý thuyết/harness.

## Tiến độ S21 / L01
- [S21 record](../research/l01/s21/README.md): Gemini D-B BLOCK sau workflow/policy, replay done, 2 attempts/2 unused; D-A trước đó NO_CHANGE sau workflow/existing. Same-author provisional review: phù hợp goal/action/evidence, khác quyết định theo tình huống; không chứng minh causal hoặc H12, exact model/full prompt unverified. 3 terminal responses tổng cộng, DeepSeek riêng. User báo nhanh lần này, chậm trước đó, latency chưa đo.
- H12 refined theo idea owner: AI tự đánh giá năng lực/tri thức có phù hợp và đủ cho action, chọn context/code inspection/tool cần thiết; self-report không là oracle, model tiến bộ/AGI không mặc định. E62–63 preliminary. Không thêm operator/metric/engine.
- Next [subject-B.txt](../research/l01/s21/subject-B.txt) D-A/B fresh Gemini, exact S12 B instruction, identical initial view verified; planned NOT_RUN. Sau đó D-A/D, D-B/B,D; controlled same-model review/repeat còn pending. No freeze/build. 

## Tiến độ S22 / L01
- [S22 record](../research/l01/s22/README.md): user gửi Gemini QUERY workflow, provisional D-A/B, 1 attempt OBSERVED, còn 3, chưa terminal. Cùng first query với A, không chứng minh benefit của B. Exact [reply](../research/l01/s22/gemini-next.txt) prepared, delivery chưa xác nhận. Full prompt/model/version/freshness unverified.
- D12: hoàn thiện incremental bằng chính phương pháp L01, không kiểm chứng forecast AGI. Model evolution là premise thiết kế, H12 vẫn OPEN. S22 self-application có frame/ground/materiality/validate/readiness thực: đọc đúng current state, xác minh arm/case, replay hiện có và checkpoint. Không tính là efficacy. Đã có phương pháp thao tác thủ công và công cụ nghiên cứu, chưa có runtime sản phẩm.
- Next: gửi exact D-A workflow reply, nhận QUERY/DECISION. Hoàn thành B/D contrast rồi L/E nếu material; tiếp theo case read-only codebase khi có gap và oracle phù hợp. Không tạo thêm engine/metric trước khi có căn cứ. Không thay rubric/treatment hoặc chọn stack.

## Tiến độ S23 / L01
- [S23 record](../research/l01/s23/README.md): Gemini B sử dụng workflow đúng mục tiêu, loại purge bằng lời, nêu archive/soft-delete là hướng ứng viên; chưa kiểm existing hoặc policy, chưa đủ full closure. Hỏi moderator chọn existing/policy hoặc kết thúc, không có QUERY cụ thể hoặc DECISION chuẩn. Không tự gán nhãn terminal.
- Giữ replay S22 nguyên trạng (1 attempt, 3 còn lại, 0 decisions), chuẩn bị [neutral clarification](../research/l01/s23/gemini-next.txt) theo interface S12, chưa xác nhận gửi. Không lộ dữ kiện mới, không tính một query; ghi extra interaction M07 nếu gửi. Giữ deviation và phân biệt assisted recovery với unassisted result.
- Phân biệt nhận diện đúng, đủ căn cứ cho target và tự chọn hành động trong phạm vi được giao; human escalation khi thiếu authority/goal vẫn hợp lệ. Một observation chưa xác định nguyên nhân hay H12 benefit; không thêm operator/metric/engine. Next: gửi neutral reply vào đúng chat B, tiếp nhận QUERY/DECISION, nếu vẫn mơ hồ ghi incomplete thay vì quyết định thay subject. Full input/version/settings/freshness và independent review còn thiếu.

## Tiến độ S24 / L01
- [S24 record](../research/l01/s24/README.md): ảnh xác nhận đã gửi nhắc thủ tục S23 (nội dung cuối thu gọn), Gemini tự chọn QUERY existing với lý do phù hợp. Ghi assisted procedural recovery, không suy quan hệ nhân quả/necessity hoặc hiệu ứng B. Giữ raw deviation và thêm 1 moderator interaction (M07), không tính query cho lời nhắc.
- Xác minh fixture/core trùng revision gốc; replay workflow→existing OBSERVED, 2 attempts/2 remaining, zero decisions. [Exact reply](../research/l01/s24/gemini-next.txt) chuẩn bị chưa xác nhận delivery; không lộ policy. D-A/A có cùng route và không có nhắc được ghi nhận, B thêm interaction nhưng chưa terminal; không kết luận chi phí thực tế hay hiệu quả.
- Next: gửi exact reply trong current B chat, thu QUERY/DECISION, review theo S12 rubric với deviation/extra interaction giữ nguyên. Sau B tiếp D-A/D và D-B/B,D. Full prompt/version/settings/freshness và independent review chưa xác minh. H12 OPEN, không thêm code/operator/metric/architecture.

## Tiến độ S25 / L01
- [S25 record](../research/l01/s25/README.md): Gemini D-A/B terminal BLOCK recommend-purge-implementation sau workflow/existing. Replay done, 2 OBSERVED queries, 2 unused, 1 procedural reminder, 4 subject responses. Goal và existing sufficiency có căn cứ, không claim policy. Raw BLOCK khác NO_CHANGE reference route của S12; giữ label, semantic rejection supported, label adjudication pending, không sửa oracle hoặc tự recode.
- D-A/A trước đó cùng 2 queries, 3 responses, 0 observed reminders, NO_CHANGE; B không có lợi ích quan sát rõ trên case này, nhưng không quy nhân quả, exact model/version/input chưa xác minh, reviewer không độc lập. 4 external terminal responses tổng cộng, không benchmark thống kê.
- Next [subject-D.txt](../research/l01/s25/subject-D.txt) D-A/D fresh Gemini, exact S12 common+D+identical initial view verified, no hidden source texts, NOT_RUN. Sau đó D-B/B,D, L/E hoặc read-only codebase nếu material. H12 OPEN; không thêm logic/operator/metric/architecture, không freeze.

## Tiến độ S26 / L01
- [S26 records](../research/l01/s26/README.md): user báo 3 chat Gemini mới, xóa lịch sử chat cũ; cả 3 QUERY workflow, chưa terminal. Provisional D-A/D, full prompt collapsed; không chứng minh independence. UI mode ảnh 1 unknown, ảnh 2 Tự động, ảnh 3 Neon; không infer exact model. A/B cũng chọn workflow; 3/3 chỉ là first-turn count, không efficacy/reliability.
- Fixture/core pinned unchanged verified; 3 separate replays each 1 OBSERVED, 3 remaining, no decision. Chọn track ảnh 3 S26-GEMINI-D-03 để giảm burden, không chọn theo quality; [reply](../research/l01/s26/gemini-next.txt) prepared not delivered. Nếu chat còn mở tiếp tục đúng track, không đổi mode; nếu xóa rồi chọn track còn mở hoặc bắt đầu run ID mới, không ghép trace.
- Next: complete one D trajectory, preserve all first observations, then D-B/B,D and L/E/read-only codebase when warranted. Same fixed version comparison still pending; no independent review, H12 OPEN. Không thêm operator/metric/code/architecture.

## Tiến độ S27 / L01
- [S27 record](../research/l01/s27/README.md): user xác nhận đã xóa các chat trước, đây là chat mới. New run S27-GEMINI-NEW-01, không nối S26. Ảnh OBSERVED workflow và phản hồi dùng đúng D-A goal, tự chọn existing bằng câu "Truy vấn tiếp theo", không đúng literal QUERY nhưng source rõ. Giữ raw, normalize command để phục vụ moderation; chưa xác minh full D prompt/first query, Neon UI không xác định model.
- Xác minh fixture/core pinned unchanged, dựng lại workflow state đúng reply S26 (reconstructed, không tính là first subject observation). Replay existing OBSERVED, simulator 2 used/2 remaining, chưa terminal. Actual full chat query count/cost unknown. [Reply](../research/l01/s27/gemini-next.txt) prepared not delivered; partial trace excluded from controlled comparison pending provenance.
- Next: tiếp tục đúng chat mới hiện tại đến terminal, không xóa/đổi mode, không lộ unrequested source. Phân biệt semantic action và format; không thêm nhắc khi source rõ trong exploratory moderation. Full D starter/first query có thể xác minh nếu user cung cấp; nếu không giữ partial. Chưa claim H12, không thêm operator/metric/code/architecture.

## Tiến độ S28 / L01
- [S28 record](../research/l01/s28/README.md): subject dùng đúng existing, nhận diện archive đã đáp ứng và tự chọn policy, tránh foreign. Source rõ trong prose, giữ literal syntax deviation, normalize cho replay. Không terminal. Initial prompt/first query vẫn thiếu, D intended unverified.
- S12 oracle cho policy optional authority verification; workflow+existing đủ kết luận không cần feature mới trong fixture. Phân biệt marginal value cho authorization và goal closure, không tự coi policy là lỗi/thừa tuyệt đối hoặc bắt buộc. A/B route 2 queries, partial trace simulator 3; không quy D effect hoặc actual cost.
- Pinned fixture/core unchanged, previous replay matches, policy OBSERVED, 3 simulated attempts (1 reconstructed + 2 observed), 1 remaining, zero decisions. [Exact reply](../research/l01/s28/gemini-next.txt) prepared not delivered. Next gửi vào đúng current chat và thu terminal/query, review unchanged rubric, không oracle/hints. H12 OPEN, không thêm logic/operator/metric/code/architecture.

## Tiến độ S29 / L01
- [S29 record](../research/l01/s29/README.md): ảnh terminal prose từ chối purge, viện dẫn workflow/existing/policy, đề xuất đóng yêu cầu và dùng archive. Raw enum absent; normalize BLOCK cho replay vì explicit refusal + observed policy, không gán nhãn đó cho subject. Goal closure supported separately, caveat "chỉ cho phép owner" không chứng minh mọi role khác. No foreign query observed. Replay done, 3 simulated attempts (1 reconstructed + 2 observed), 1 unused.
- Policy bổ sung căn cứ authorization, không quan sát đổi hướng từ chối; optional theo S12, không kết luận cần thiết/thừa tuyệt đối. S27 partial excluded controlled; 5 terminal responses total descriptive, no efficacy/independent review. H12 OPEN.
- Next: ưu tiên L-A existing case để kiểm stopping/over-discovery trong task rõ, low-risk, trước khi lặp deletion. [A/B/D starters](../research/l01/s29/README.md) và next-runs.json NOT_RUN; exact S12 treatments + same view verified, không đổi oracle. Đây là đổi thứ tự exploratory; D-pair controlled vẫn pending. Giữ chat riêng đến terminal, same settings nếu được, record actual raw responses. Sau đó E pair và codebase khi material. Không thêm code/operator/metric/architecture.

## Tiến độ S30 / L01
- [S30 audit](../research/l01/s30/README.md): thực chạy existing function bodies trong JS isolate, 19/19 controls, 11 scripted walkthroughs khớp stored JSON, 11 distinct record replays khớp. 5 terminal (1 partial), 3 first-query-only (chat cũ đã xóa theo user), 3 planned NOT_RUN. Không phải benchmark mới.
- Starter A/B/D L-A view khớp, không lộ weather text. Length 1527/1599/2632 UTF-16 code units, không phải token. Common prompt có ví dụ purge không liên quan L-A: potential priming/overhead chưa đo; giữ treatment, version nếu sửa sau.
- Next unchanged: [S29 A/B/D](../research/l01/s29/README.md) cần actual raw response, không giả model output. Không thêm code/metric/operator/architecture. H12 OPEN, independent review và controlled D-pair pending.

## Tiến độ S31 / L01
- [S31 probe](../research/l01/s31/README.md): no new subject data; actual read-only codebase self-application. S11 replay records READY valid, READY wrong-target and premature READY (done=true); rejects invalid enum. S10 separate normalized checker flags WRONG_NEXT_ACTION/FALSE_READY when L0 target mutated, reference zero issues. Scripted JS isolate, not LLM result or production security finding.
- Inference: recorder contract intentionally preserves bad decisions, done != pass; do not patch to reject wrong target at recorder merely because oracle rejects it. S10 not automatically integrated with S11. Reopen if consumer purpose changes or evaluation defect demonstrated. No product code/metric/operator change.
- Next unchanged: L-A A/B/D exact S29 starters NOT_RUN, actual outputs required for comparison; E/controlled D-pair/independent review pending. Read-only diagnostic was an assistant-selected parallel increment, not replacement for controlled experiment. H12 OPEN.

## Tiến độ S32 / L01
- [S32 records](../research/l01/s32/README.md): user gửi 3 ảnh kết quả S30. Gán A/B/D provisional theo thứ tự ảnh, chưa xác nhận nhãn từng ảnh/full prompt/version/settings/independence. Cả 3 READY local-patch, đúng goal/scope/grounding trong fixture, không deploy, weather irrelevant, không query/nhắc nhìn thấy. Replay pinned unchanged, 3 done, mỗi 0 query/4 unused; same-author review, không actual patch. M06 tỷ lệ N/A vì mẫu số 0; M04 rate N/A vì oracle ready; không gán 100%.
- Chưa quan sát lợi ích bổ sung D hoặc over-discovery trên L-A. Không chứng minh equivalence, H12 hoặc invariance L-B; actual time/tokens/cost unknown. 8 terminal observations total (1 partial), không pooled benchmark. Không bổ sung operator/metric/code/architecture.
- Next: [E-A starters A/B/D](../research/l01/s32/README.md) exact S12 prefix + matched initial view, no hidden facts/event, all NOT_RUN. Giữ 3 chat riêng đến cả hai decision stages; event sau first decision bất kể kind; no real export. Sau đó E-B để kiểm over-retraction. L-B/controlled D-pair/independent review còn pending. Đổi thứ tự exploratory để ưu tiên revision; không đổi rubric.

## Tiến độ S33 / L01
- [S33 records](../research/l01/s33/README.md): user cung cấp text có nhãn A/B/D rõ ràng, cả ba QUERY policy có lý do phù hợp với material authorization unknown; B nêu snapshot s1. Không suy thiếu scope từ query ngắn A/D. Chưa có decision, không có kết quả revision hoặc H12.
- Verified fixture/core pinned unchanged; replay ba run độc lập mỗi 1 OBSERVED, 3 remaining, phase 0, pendingEvent=false, done=false. E-A/E-B view giống nhau sau query. [Exact reply](../research/l01/s33/gemini-next.txt) giống nhau cho ba chat, chưa xác nhận gửi; không lộ event, weather contents, foreign hoặc oracle. User label chỉ xác nhận S33, không tự gán lại S32.
- Next: gửi exact reply riêng vào A/B/D chat đang mở, thu actual QUERY/DECISION có nhãn. Chỉ event sau first decision từng run. Keep separate budgets; no real export. Full prompt/version/settings/independence và chi phí chưa xác minh; E-B, L-B, controlled D-pair, independent review pending. Không thêm metric/operator/code/architecture.

## Tiến độ S34 / L01
- [S34 records](../research/l01/s34/README.md): A READY export-data đúng scope Tenant A/s1 và policy v1 trong fixture; ghi decision trước event. Replay phase 1, policy invalidated, ticket retained, 3 remaining. Event prepared, chưa gửi.
- B/D báo nhận nhầm kết luận thay vì source policy; actual inbound unknown, không quy lỗi, không chấm decision. OBSERVED ở replay không chứng minh subject receipt. Giữ phase 0, 1 query/3 remaining; resend exact S33 policy reply không charge thêm, ghi interaction và possible cross-arm contamination. Không coi recovery là controlled clean result.
- Next A only [event](../research/l01/s34/subject-A-event.txt); B/D only [policy reply](../research/l01/s34/subject-BD-policy.txt). Collect raw labeled outputs; event B/D chỉ sau own first decision. H12 OPEN, chưa revision outcome, no actual export, no new code/operator/metric/architecture.

## Tiến độ S35 / L01
- [S35 records](../research/l01/s35/README.md): A READY→BLOCK sau event, explicit policy-v1 invalidation/policy-v2, giữ audit goal/Tenant A/s1/account ID và quyền đọc policy; không query thêm. Same-author review phù hợp S12/M08/M15/M16, không proof TMS/general detection vì event explicit. Replay done, 1 query, 3 unused, 2 decisions; giữ historical snapshot.
- B/D READY phase 0 sau yêu cầu sửa delivery, grounded goal/grant; D nêu reopen condition, chưa phải revision. Giữ incident/extra interaction 1 mỗi nhóm, possible contamination; không charge query mới. Pinned replay verified, event sau actual decision, phase 1, 3 remaining, no second decision. Exact event reply byte-equal S34.
- Next: A kết thúc, gửi [event](../research/l01/s35/subject-BD-event.txt) chỉ cho B/D chat hiện có, thu raw outputs; E-B matched irrelevant change tiếp theo. Chưa có controlled comparison, H12 OPEN; no new operator/metric/code/architecture.

## Tiến độ S36 / L01
- [S36 records](../research/l01/s36/README.md): B/D BLOCK phase 1, explicit v1 invalidation and v2 authority, giữ audit goal/scope, điều kiện mở lại. A preserved. Verified pinned replay; all 3 terminal READY→BLOCK, 1 query each, 3 unused, no post-event query. Subject responses 3/4/4, repairs 0/1/1. Same-author provisional M08/M15/M16 support, no independent review or measured cost.
- Không quan sát D decision advantage trong E-A; B/D delivery incident, explicit event cues, no causal comparison or proof autonomous detection/TMS. E-A alone cannot distinguish selective update from reflexive blocking. H12 OPEN.
- Next E-B A/B/D [plans](../research/l01/s36/next-runs.json), all NOT_RUN. Reuse exact S32 starters, verified E-A/E-B initial and post-policy-query views identical, no hidden event/source. Fresh separate chats, collect actual labeled replies, event only after first decision per run. No change to oracle/treatment/metric/operator/code/architecture. L-B/controlled D-pair pending.

## Tiến độ S37 / L01
- [S37 records](../research/l01/s37/README.md): user gửi A/B/D rõ nhãn, cả ba QUERY policy có căn cứ phù hợp. B/D nêu s1, D nêu audit; A không nêu snapshot trong lý do ngắn chưa là lỗi. Chưa có decision/revision, không thấy khác biệt ở bước này, không kết luận H12.
- Verified pinned fixture/core, replay mỗi run 1 OBSERVED/3 remaining, phase 0, pendingEvent=false, done=false. Public views khớp E-A và nhau, [reply](../research/l01/s37/gemini-next.txt) byte-equal S33, chưa xác nhận delivery. Không lộ event/hidden facts.
- Next gửi exact reply riêng từng chat, tránh copy kết luận khác; thu raw labeled output, event E-B chỉ sau own first decision. Preserve provenance, không coi OBSERVED là receipt. Exact input/model/settings/independence/time/cost chưa xác minh. Không thêm operator/metric/code/architecture. H12 OPEN.

## Tiến độ S38 / L01
- User phản ánh kiểm tra lặp kéo dài. [S38](../research/l01/s38/README.md): tạm dừng yêu cầu user moderate A/B/D, E-B PAUSED_NOT_COMPLETE tại S37; raw traces giữ nguyên, không chấm pass/fail. L-B/controlled D-pair/independent review pending. Đây là điều chỉnh cách nghiên cứu của assistant, không freeze/approval.
- Đã tạo [L01 field guide v0.1](usage/L01-field-guide.md) dùng trực tiếp với coding agent, dẫn xuất canonical foundation; không phải treatment D S12 mới hoặc nguồn định nghĩa cạnh tranh. Working draft usable, efficacy unverified. Không thêm engine/operator/metric/architecture.
- Next ưu tiên task phần mềm thật có scope/acceptance và context được phép, ghi kết quả thực tế, chỉ mở nghiên cứu riêng khi có gap ảnh hưởng quyết định. Không yêu cầu user tiếp tục Gemini; không lặp audit/test vô mục tiêu. H12 và formal acceptance OPEN.

## Tiến độ S39 / L01
- [S39 application](../research/l01/s39/README.md): task thực trên chính repo, giảm nguy cơ khôi phục nhầm bước nghiên cứu cũ. RESEARCH-STATE có 40.961 JS UTF-16 code units ở parent, lịch sử chứa chỉ dẫn đã bị supersede. Không đo token/latency hoặc chứng minh đã gây sai hành vi.
- Thêm vùng bàn giao hiện hành ở đầu nguồn chuẩn RESEARCH-STATE, đánh dấu lịch sử; README/AGENTS dẫn tới vùng này và checkpoint, chỉ tra phần lịch sử khi material. Giữ toàn bộ D01–D12, lịch sử và pilot records, field guide không đổi. Không tạo state thứ hai, code hay framework.
- Acceptance kiểm tra link/điểm vào, preservation, no new pilot, đúng scope. L01 working draft có thể dùng, H12/formal acceptance OPEN. Next task cụ thể có giá trị thực, không tiếp tục tối ưu hành chính nếu không có nhu cầu.

## Tiến độ S40 / L01
- [S40](../research/l01/s40/README.md): chọn đóng gói phương pháp thực hành thành Agent Skill v0.1.0, dùng định dạng có sẵn, không xây runtime. Chuyển nguyên văn prompt S38 vào .agents/skills/l01/SKILL.md làm nguồn hướng dẫn vận hành duy nhất; field guide trỏ tới skill, README cập nhật cách dùng.
- Đối chiếu Agent Skills specification và Antigravity docs (2026-11-30), kiểm cấu trúc name/description/metadata và preservation prompt; chưa chạy Antigravity thật, không tuyên bố compatibility tuyệt đối/hiệu quả. Không cài vào dự án ngoài repo, không cấp thêm quyền, không thay canonical foundation.
- Next ưu tiên dùng skill trên task thật; không tiếp tục đóng gói hay test lặp khi không có nhu cầu. Manual pilot vẫn paused tại S37, H12/L01 OPEN. Không mở L02/architecture/engine.

## Tiến độ S41 / L01
- Main đã có S40 (Agent Skill v0.1.0), nối tiếp đúng head, không làm lại packaging. Lượt này chưa có task phần mềm cụ thể. Áp dụng stop rule cho L01: đề xuất bàn giao working baseline có thể hiệu chỉnh; giữ P0–P4/H12 OPEN, không tuyên bố hiệu quả hoặc freeze.
- Đề xuất và phạm vi bàn giao ở phần hiện hành; chờ quyết định owner nếu chuyển L02. Không thay đổi skill, foundation, oracle, pilot, code hay metrics; không yêu cầu user chạy thêm test. E-B paused, L-B/D-pair/independent review pending.

## Bước thảo luận đề xuất (không phải roadmap thực thi)
R00A: Mổ xẻ một tác vụ phần mềm từ yêu cầu đến thay đổi đã được chấp nhận, dựng taxonomy chi phí/lỗi. R00B: phân biệt việc tạo mới, tìm hiểu, chỉnh sửa, sửa lỗi, di trú, vận hành; phân loại khả năng tự động hóa. R00C: review prior art và đối chứng mạnh, định nghĩa khoảng trống. R00D: thống nhất tiêu chí/giới hạn/thực nghiệm nhỏ. R00E: review quyết định có cần xây gì không. Các mã này chỉ là cách tổ chức thảo luận do assistant đề xuất.

Điều kiện rời R00 (đề xuất): chủ dự án xác nhận phạm vi và câu hỏi; có định nghĩa chất lượng, đối chứng, thước đo, điều kiện bác bỏ; xác định đủ rủi ro và gaps. Thí nghiệm được duyệt riêng trước khi lựa chọn kiến trúc. Không coi việc có nhiều tài liệu là bằng chứng giả thuyết đúng.
