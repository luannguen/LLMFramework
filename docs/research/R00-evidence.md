# R00 — Bản đồ bằng chứng và prior art

Ngày truy cập: 2026-11-29. Khảo sát định hướng dựa trên tài liệu công khai, chưa clone, audit source, chạy benchmark, đối chiếu license hay version pin. Không phải systematic review; không kết luận tính mới toàn cầu.

| ID | Nguồn sơ cấp | Liên quan | Giới hạn |
|---|---|---|---|
| E01 | Nx: https://nx.dev/blog/agent-extract-nx-generator ; https://nx.dev/docs/kb/local-generators | Agent có thể được yêu cầu trích xuất generator từ project mẫu; gọi CLI, reuse | Ví dụ và tài liệu nhà cung cấp; chưa đo lợi ích dài hạn |
| E02 | Nx AI: https://nx.dev/blog/nx-and-ai-why-they-work-together ; https://nx.dev/docs/features/enhance-ai | Metadata, project context, dry-run, agent integration | Không thể coi tuyên bố marketing là benchmark độc lập |
| E03 | LATM, ICLR 2024: https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed91353f700d113e5d848c7e04a858b0-Abstract-Conference.html ; https://github.com/ctlllll/LLM-ToolMaker | Tool maker tạo utility Python; tool user dùng lại | Tác vụ nghiên cứu khác software lifecycle |
| E04 | LILO, ICLR 2024: https://proceedings.iclr.cc/paper_files/paper/2024/hash/819cebb05f993840e8a52d7564c5c282-Abstract-Conference.html ; https://github.com/facebookresearch/lilo | Synthesis, abstraction extraction và documentation | Không chứng minh production reuse; bài toán/DSL cụ thể |
| E05 | SWE-agent, NeurIPS 2024: https://papers.nips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html ; https://github.com/SWE-agent/SWE-agent | Giao diện agent-computer ảnh hưởng khả năng navigate/edit/test | Kết quả phụ thuộc model, tasks, harness; không mặc định tốt cho mọi framework |
| E06 | RepoCoder: https://arxiv.org/abs/2303.12570 | Retrieval lặp để bổ sung context repository cho code completion | Code completion không đại diện toàn vòng đời |
| E07 | OpenAPI Generator: https://openapi-generator.tech/docs/customization/ | Template, spec, kiểm soát output | Không tự hiểu nghiệp vụ hoặc xác minh security |
| E08 | TypeSpec: https://github.com/microsoft/typespec | API description, emitter, linter và single source of truth | Phạm vi API, chưa thử với task nghiên cứu |
| E09 | jscodeshift: https://github.com/facebook/jscodeshift ; OpenRewrite: https://docs.openrewrite.org/concepts-and-explanations/recipes | Biến đổi source có cấu trúc và reusable recipe | Cần kiểm thử preservation, dependency/semantic context |
| E10 | Agent Skills: https://github.com/anthropics/skills | Đóng gói hướng dẫn, script, tài nguyên và load theo tác vụ | Không tự chứng minh skill chính xác hoặc enforce policy |
| E11 | METR 2025: https://arxiv.org/abs/2507.09089 ; cập nhật 2026-02-24: https://metr.org/blog/2026-02-24-uplift-update/ | 16 dev, 246 tasks trong nghiên cứu đầu, thời gian tăng 19% với AI thời đầu 2025; cập nhật sau cho tín hiệu cải thiện nhưng selection bias làm ước lượng yếu | Không suy ra AI hiện tại chậm hơn hoặc generator tốt hơn |
| E12 | OpenAI: https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ ; https://openai.com/index/separating-signal-from-noise-coding-evaluations/ | Kiểm thử benchmark có thể loại lời giải đúng; contamination, cần oracle và review | Phân tích benchmark cụ thể, không phải mọi test đều sai |

## Ý nghĩa
E01 trực tiếp chạm ý tưởng đầu: không thể tuyên bố AI tự tạo generator là mới; nên xem Nx là đối chứng mạnh hoặc nền tảng có thể reuse. E05/E06/E10 chạm ý tưởng hai: môi trường cho AI không phải khoảng trống hoàn toàn. E03/E04 cho nền tảng tool/library learning. Câu hỏi còn mở: phối hợp các cơ chế như thế nào, ở đâu chúng tạo giá trị ròng, có cần sản phẩm mới không? Chưa có bằng chứng khẳng định kết hợp cụ thể nào là mới hoặc hiệu quả hơn.

## Khảo sát tiếp (chưa thực hiện)
Đối chiếu code, license và release của Nx, TypeSpec, OpenRewrite, LATM, LILO, skills; kiểm tra FixedCode, DSP CodeGen, DreamCoder và các AI-first language trong nhật ký S01; tìm thêm source generator, partial evaluation, program synthesis, model-driven/software product lines, language server, semantic code retrieval, tool routing, formal verification, incremental builds, agent benchmarks, secure generation. Ghi query, ngày, SHA/version, phạm vi, tiêu chí inclusion và negative findings. Không đưa library vào dependency chỉ dựa trên bài giới thiệu.

## Bổ sung R00A — upstream decision và requirements engineering (2026-11-29)
| ID | Nguồn | Liên quan | Giới hạn |
|---|---|---|---|
| E13 | Michael Jackson, Problem frames and software engineering, https://doi.org/10.1111/j.1468-0394.2008.00456.x | Tách vấn đề trong thế giới thực khỏi máy và đặc tả | Không phải phương pháp riêng cho LLM |
| E14 | Axel van Lamsweerde, KAOS, https://webperso.info.ucl.ac.be/~avl/gore.php ; https://research.dial.uclouvain.be/entities/publication/de49727c-3abf-4113-8b8d-8b24334e4f7e | Phân rã goal, obstacle, responsibility | Không tự suy ra policy/nguyện vọng thiếu dữ liệu |
| E15 | ClarifyGPT (FSE 2024), https://doi.org/10.1145/3660810 ; https://github.com/ClarifyGPT/ClarifyGPT | Phát hiện mơ hồ bằng khác biệt hành vi giữa code ứng viên, hỏi câu có mục tiêu | Chủ yếu code-generation tasks, có thể cùng đoán sai; chưa kiểm tra repo |
| E16 | ClarifyCodeBench, preprint 2026, https://arxiv.org/abs/2607.00711 ; https://github.com/fangz-cs/ClarifyCodeBench | Tác giả báo cáo năng lực sinh code và làm rõ yêu cầu không đồng nhất | Chưa tái lập; kết quả phụ thuộc benchmark/model; không kết luận chung cho GPT 6.2 hay model khác |
| E17 | ReqClarifyBench, preprint 2026, https://arxiv.org/abs/2610.13022 | Làm rõ yêu cầu ở repo-level, mô phỏng persona stakeholder | Simulator và benchmark không tương đương doanh nghiệp thực; chưa tái lập |
| E18 | Value of Information: A Framework for Human-Agent Communication, preprint 2026, https://arxiv.org/abs/2601.06407 | Cân nhắc lợi ích thông tin so với chi phí tương tác | Chưa có mô hình utility hoặc xác suất đã hiệu chỉnh cho LLMFramework |
| E19 | Bashar Nuseibeh, Weaving Together Requirements and Architectures, 2001, https://doi.org/10.1109/2.910904 | Yêu cầu và kiến trúc cùng tiến hóa, tránh waterfall | Không cung cấp sẵn policy quyết định cho agent |

Khảo sát trên abstract/trang dự án; chưa đọc toàn văn đầy đủ hoặc audit/run. Nhận diện intent không mới; cần đối chứng cả requirements engineering và agent có clarification. Khoảng trống cụ thể cần kiểm tra: quyết định xuyên tầng, cân nhắc no-change, evidence môi trường, thẩm quyền và chi phí/rủi ro vòng đời, không chỉ làm rõ input để sinh code. Không tuyên bố tính mới trước systematic review.

## Bổ sung L01 — nguồn đã tra cứu 2026-11-29
| ID | Nguồn | Liên quan và giới hạn |
|---|---|---|
| E20 | Pamela Zave, Foundations of Requirements Engineering: https://pamelazave.com/fre.html ; Zave & Jackson 1997, https://doi.org/10.1145/237432.237434 | Phân biệt domain knowledge, requirement, specification; trang tác giả và bibliographic record, chưa review toàn văn |
| E21 | ISO/IEC/IEEE 29148:2018, https://www.iso.org/standard/72089.html ; https://standards.ieee.org/ieee/29148/6937/ | Quy trình và đặc tính yêu cầu, áp dụng lặp; mới đọc mô tả công khai, không tuyên bố tuân thủ đầy đủ tiêu chuẩn trả phí |
| E22 | NASA SE Handbook, https://www.nasa.gov/reference/4-1-stakeholder-expectations-definition/ ; https://www.nasa.gov/reference/4-0-system-design-processes/ ; https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/ | Stakeholder, MOE, MOP, phân biệt verification/validation; đọc trang web, không áp quy trình aerospace đầy đủ vào mọi task |
| E23 | Victor Basili 1992, Goal/Question/Metric, https://drum.lib.umd.edu/items/8119803a-362b-42ec-b6ce-2311713e7236 ; https://swehb.nasa.gov/spaces/SWEHBVC/pages/50889003/7.14%2B-%2BImplementing%2BMeasurement%2BRequirements%2Band%2BAnalysis%2Bfor%2BProjects | Gắn metric với câu hỏi và mục tiêu; chưa đọc toàn văn báo cáo 1992 |
| E24 | Lehrer & Wang 2024, https://doi.org/10.1007/s00199-023-01543-8 | Stopping problem dưới trạng thái bất định; đọc abstract, không chuyển trực tiếp mô hình kinh tế thành policy agent |
| E25 | Farquhar et al. 2024, https://doi.org/10.1038/s41586-024-07421-0 | Semantic entropy phát hiện một phần hallucination; không đo được mọi unknown hoặc intent thiếu trong môi trường |
| E26 | Microsoft HVE Core, https://github.com/microsoft/hve-core ; https://github.com/microsoft/hve-core/blob/main/docs/agents/project-planning/brd-prd-builders.md | Tài liệu mô tả BRD/PRD agents với discover/define/validate, measurable requirements, session state, quality gates; đã đọc docs, chưa pin SHA/audit/run; ứng viên reuse và đối chứng trực tiếp |
| E27 | The Clarification Challenge, https://serval-uni-lu.github.io/clarification-competition/ ; ClarifyGPT https://doi.org/10.1145/3660810 | Đã có đánh giá hành vi làm rõ yêu cầu coding; chưa tái lập, không đại diện mọi workflow |
| E28 | Knowing but Not Showing, https://arxiv.org/abs/2605.25284 | Preprint: phân biệt nhận biết ambiguity với hành động hỏi; chỉ đọc abstract, chưa tái lập |

Nguồn trên được tra cứu trong phiên S04. Các nguồn cũ E01–E19 không được xác minh lại toàn bộ ở phiên này; tình trạng prior art vẫn sơ bộ. Không có tuyên bố tính mới hoặc số liệu hiệu năng L01.

## S05 — nguồn xác minh bổ sung (2026-11-29)
- E29: Decision analysis / VoI, https://doi.org/10.1016/j.ejor.2025.05.023 và https://pmc.ncbi.nlm.nih.gov/articles/PMC7612603/ . Review/overview, không tự định lượng xác suất hoặc utility của L01.
- E30: NASA validation https://www.nasa.gov/reference/5-4-product-validation/ và planning https://www.nasa.gov/reference/6-1-technical-planning/ . Điều kiện sử dụng và phương pháp validation; không áp toàn bộ quy trình aerospace.
- E31: Jakob Nielsen, https://www.nngroup.com/articles/response-times-3-important-limits/ . Heuristics về phản hồi; không chứng minh mọi user retry sau x giây, cần telemetry/usability study của app.
- E32: Stripe https://stripe.com/blog/idempotency . Ví dụ xử lý retries trong distributed system; không đảm bảo application khác an toàn, cần scope/identity/atomicity và test.
- E33: Microsoft HVE Core tại SHA b4c08a58c480417709d73c47fcbb16a03a6d5e76, các file source chọn lọc và transparency note; xem [review chi tiết](L01-hve-core-review.md). Mức overlap lớn hơn khảo sát S04. Chưa chạy benchmark.

## S06 — nền tảng phân loại và provenance (2026-11-29)
- E34: Stanford Encyclopedia of Philosophy, Proof Theory, https://plato.stanford.edu/entries/proof-theory/ và Zermelo’s Axiomatization of Set Theory, https://plato.stanford.edu/entries/zermelo-set-theory/ . Tham khảo phân biệt tiên đề, suy diễn, mô hình và consistency; khảo sát trích đoạn/trang công khai, không chứng minh L01 là hệ hình thức nhất quán.
- E35: Stanford Encyclopedia of Philosophy, Scientific Method, https://plato.stanford.edu/entries/scientific-method/ và Theory and Observation in Science, https://plato.stanford.edu/entries/science-theory-observation/ . Tham khảo kiểm định, phản chứng và giới hạn quan sát; không mặc định một trường phái là phương pháp khoa học duy nhất.
- E36: W3C PROV-O Recommendation, https://www.w3.org/TR/prov-o/ và PROV Primer https://www.w3.org/TR/prov-primer/ . Mô hình provenance theo entity/activity/agent, derivation, generation, invalidation; ứng viên kế thừa cho provenance khi cần, chưa chọn RDF/OWL hay implementation. Provenance không tự chứng minh claim đúng.

## S07 — giới hạn mô hình và belief revision (2026-11-29)
- E37: Aristotle, On the Heavens, Book II, parts 13–14, https://classics.mit.edu/Aristotle/heavens.2.ii.html ; https://plato.stanford.edu/entries/copernicus/index.html . Văn bản mô tả tranh luận hình dạng, Aristotle lập luận Trái Đất hình cầu và hệ địa tâm. Dùng để phân biệt mô hình vật lý với tiên đề formal, không giản lược lịch sử thành thiếu thiết bị duy nhất.
- E38: Alchourrón, Gärdenfors, Makinson (1985), On the Logic of Theory Change: Partial Meet Contraction and Revision Functions, https://doi.org/10.2307/2274239 ; tổng quan https://plato.stanford.edu/entries/logic-belief-revision/ . Expansion, contraction, revision; giả định formal về belief sets, không chuyển trực tiếp thành agent code.
- E39: Katsuno & Mendelzon, On the Difference between Updating a Knowledge Base and Revising It, https://www.cambridge.org/core/books/abs/belief-revision/on-the-difference-between-updating-a-knowledge-base-and-revising-it/8ADFFF65FA776C21E8646D6F4D2434AB . Phân biệt cập nhật khi thế giới đổi và chỉnh niềm tin về thế giới tĩnh; đọc abstract, chưa review toàn bộ postulates.
- E40: Doyle (1979), A Truth Maintenance System, https://dspace.mit.edu/entities/publication/5377b306-4ecc-4687-b1f5-78cbb4a0543a . Lưu lý do/justification và dependency-directed revision/backtracking; đọc abstract/metadata, chưa khảo sát implementation hay benchmark.
- E41: https://plato.stanford.edu/entries/logic-nonmonotonic/ . Defeasible inference có thể bị rút khi thông tin mới xuất hiện; chưa chọn một logic cụ thể.
Các nguồn đã tra cứu công khai trong S07, không copy implementation, không claim novelty; cần đánh giá phù hợp với L01 và HVE trước build.

## S08 — logic, điều kiện, nhận dạng và decision table (2026-11-29)
- E42: SEP Many-Valued Logic https://plato.stanford.edu/entries/logic-manyvalued/ và Truth Values https://plato.stanford.edu/entries/truth-values/ : Belnap–Dunn/FDE, bốn giá trị, conjunction/disjunction/negation; diễn giải support cho L01 là proposal riêng, không mặc định full FDE calculus.
- E43: SEP Paraconsistent Logic https://plato.stanford.edu/entries/logic-paraconsistent/ : non-explosion và các logic khác nhau; không tự chọn consequence relation cho toàn bộ L01.
- E44: SEP Necessary and Sufficient Conditions https://plato.stanford.edu/entries/necessary-sufficient/ ; Identity Over Time https://plato.stanford.edu/entries/identity-time/ ; Personal Identity https://plato.stanford.edu/entries/identity-personal/ : điều kiện cần/đủ, persistence và evidence question; không coi tranh luận bản thể học đã được giải quyết.
- E45: W3C OWL 2 Primer https://www.w3.org/TR/owl2-primer/ : open-world assumption; thiếu fact không đồng nghĩa phủ định. OWL không mặc định là paraconsistent, không chọn OWL làm engine.
- E46: OMG DMN https://www.omg.org/dmn/index.htm : decision tables/business decisions; ứng viên notation cho quyết định, không tuyên bố L01 tuân thủ DMN hoặc dùng standard này.
Nguồn web đã tra trong S08, mức review chọn lọc; chưa audit engine, chưa so sánh hiệu năng logic.

## S09 — semantic alignment, provenance và grounded inference (2026-11-29)
- E47: W3C OWL 2 Primer https://www.w3.org/TR/owl2-primer/Overview.html và Direct Semantics https://www.w3.org/TR/owl2-semantics/ : classes, relations, identity, open world, không mặc định tên khác nhau là entity khác; không tự chọn OWL.
- E48: W3C PROV-DM https://www.w3.org/TR/prov-dm/ và PROV constraints https://www.w3.org/TR/prov-constraints/ : version, generation, usage, invalidation; provenance validity không xác nhận nội dung đúng.
- E49: W3C SHACL Recommendation https://www.w3.org/TR/shacl/ : kiểm tra data graph theo shapes/constraints, không đồng nhất schema conformance với business truth; không chọn RDF.
- E50: Modern Datalog: Concepts, Methods, Applications https://drops.dagstuhl.de/storage/01oasics/oasics-vol138-rw2024%3Brw2025/html/OASIcs.RW.2024-2025.7/OASIcs.RW.2024-2025.7.html : least-model semantics và giới hạn recursion; finite positive ground fixture chỉ minh họa grounded closure, không tuyên bố tương đương full Datalog/TMS.
Tra cứu trang công khai; không audit implementation hay benchmark. Không sao chép code.

## S10 — test oracle và behavioral evaluation (2026-11-29)
- E51: Barr, Harman, McMinn, Shahbaz, Yoo, The Oracle Problem in Software Testing: A Survey (2015), https://discovery.ucl.ac.uk/id/eprint/1471263/ ; https://doi.org/10.1109/TSE.2014.2372785 . Abstract/record: oracle automation, specification/model/contract/metamorphic testing, oracle cost. Không coi software test oracle giải quyết intent xã hội.
- E52: Ribeiro, Wu, Guestrin, Singh, Beyond Accuracy: Behavioral Testing of NLP Models with CheckList (ACL 2020), https://aclanthology.org/2020.acl-main.442/ ; https://www.microsoft.com/en-us/research/publication/beyond-accuracy-behavioral-testing-of-nlp-models-with-checklist/ ; phương pháp minimum functionality, invariance, directional expectation. Đọc mô tả công khai và extended abstract https://ijcai.org/proceedings/2021/659 ; chưa audit/run CheckList, không tuyên bố transfer efficacy.
- E53: NASA SE Handbook stakeholder expectations https://www.nasa.gov/reference/4-1-stakeholder-expectations-definition/ ; requirements validation https://www.nasa.gov/reference/4-2-technical-requirements-definition/ ; product validation https://www.nasa.gov/reference/5-4-product-validation/ . Đối chiếu stakeholder goal, intended use, acceptance và V&V; không mặc định NASA process cho mọi task. Đọc trang web chọn lọc. Không phân tích toàn văn PDF.

## S11 — interactive evaluation (2026-11-29)
- E54: Yao et al., τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains, https://arxiv.org/abs/2406.12045 . Abstract mô tả agent tương tác với user simulator, API và policy, kiểm tra trạng thái cuối. Relevant đến evidence acquisition và kiểm định hành động; L01 khác ở việc đánh giá problem recognition/readiness trước hành động. Chỉ đọc abstract, không chạy benchmark.
- E55: Barres et al., τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment, https://proceedings.mlr.press/v306/barres26a.html . Abstract ICML 2026 mô tả môi trường chung động, task compositional và simulator ràng buộc bởi công cụ/state. Tham khảo thiết kế controlled observation/event; không claim chất lượng L01 từ kết quả bài báo, không copy implementation.

## S13 — evidence thực nghiệm và đối chứng (2026-11-29)
- E56: Edwards & Schuster, Ask or Assume? Findings EMNLP 2026, https://aclanthology.org/2026.findings-emnlp.15/ ; https://arxiv.org/abs/2603.26233 . Source review CSV ở repo nedwards99/ask-or-assume SHA ee8603e8f4d96ace56abef2ad900c75f25bc59be, reproduction.md; tính lại aggregate, không raw paired/re-run. See L01-s13-external-evidence.md for exact paths and scope.
- E57: ClarifyCodeBench, https://arxiv.org/abs/2607.00711 (preprint, bổ sung E16); repo fangz-cs/ClarifyCodeBench SHA 5e2d5b5ce6259daa034cebb69f65e5e4c6dec3e9, data/README.md và clarifycodebench/metrics.py. Tính synthetic counterexamples theo công thức, chưa run benchmark/LLM hoặc copy dataset. 
- E58: ReqClarifyBench https://arxiv.org/abs/2610.13022 (preprint 2026-10-09, bổ sung E17). Chỉ abstract: 341 repo-level tasks, persona simulator, clarification effectiveness vs requirement quality; chưa audit/full paper. Không suy ra L01/HVE efficacy.

## S14 — capability elicitation và context (2026-11-29)
- E59: Gloaguen et al., Evaluating AGENTS.md, https://arxiv.org/abs/2602.11988 ; https://www.sri.inf.ethz.ch/publications/gloaguen2026agentsmd . Abstract/lab summary; context file performance and cost counterevidence, không đọc raw/full protocol, không reproduce.
- E60: Do Context Files Help Coding Agents? https://aclanthology.org/2026.realm-1.5/ . Abstract, 17 tasks/3 repos/288 runs, implementation gap vs context; không suy ra L01 outcome.
- E61: METR capability elicitation guidelines https://metr.github.io/autonomy-evals-guide/elicitation-protocol/ . Methodological guidance, không empirical validation H12.
Details/limitations: docs/research/L01-s14-capability-elicitation.md.

## S21 — self-assessment and calibration (2026-11-29)
- E62: Kadavath et al., Language Models (Mostly) Know What They Know, https://arxiv.org/abs/2207.05221 (2022), abstract: partial transfer of P(IK) with calibration difficulty on new tasks; no validation of L01.
- E63: Causal evidence that language models use confidence to drive behaviour, https://www.nature.com/articles/s42256-026-01293-x ; https://arxiv.org/abs/2603.22161 (2026), public search excerpts/abstract: confidence-related signals and abstention in tested conditions. Not a claim of full self-knowledge or project-specific sufficiency. No full-paper audit, reproduction or tool integration.

## S51 — Autonomous capability learning và phản chứng skill overhead (2026-11-30)
- E64: SkillWeaver, https://osu-nlp-group.github.io/SkillWeaver/ ; https://arxiv.org/abs/2504.07079 . Đọc project page của tác giả: khám phá web, tổng quát hóa lần thực hiện thành Python API, sửa bằng feedback và tái sử dụng. Kết quả WebArena/live websites được tác giả báo cáo là cải thiện tương đối, không phải điểm phần trăm tuyệt đối; miền web khác coding. Chưa audit source/chạy lại.
- E65: CODESKILL, Li et al., https://arxiv.org/abs/2605.25430v2 (2026-09-25). Abstract: chính sách trích xuất và duy trì procedural skills được huấn luyện reinforcement learning, có reward từ chất lượng skill và execution feedback của downstream agent cố định; báo kết quả trên EnvBench, SWE-Bench Verified, Terminal-Bench 2. Không đồng nhất với agent không huấn luyện thêm model, chưa review full method/raw data/license.
- E66: Learning Globally Reusable Skills for Coding Agents, Yang et al., https://arxiv.org/abs/2608.06153v1 (2026-08-06). Abstract: GSE dùng quan hệ skill, hợp nhất theo cụm và replay-driven verification; báo cải thiện trên hai task test generation và false-positive bug filtering. Chưa audit implementation, không suy ra graph cần thiết cho LLMFramework.
- E67: SWE-Skills-Bench, https://arxiv.org/abs/2603.15401 . Bản nội dung HTML trả về khi truy cập ngày 2026-11-30 ghi 2026-03-16, preliminary/work in progress, 49 skill và khoảng 565 task; 39/49 không cải thiện pass rate, một số giảm chất lượng khi guidance sai version. Các số này chỉ thuộc bản đã đọc, không coi là kết quả mới nhất hoặc gộp với phiên bản mở rộng. Chưa reproduce. Phản chứng giả định thêm skill luôn tốt.
Xem [S51](../../research/l01/s51/README.md) về hệ quả cho H3/H6/H12. Tất cả là evidence bên ngoài phạm vi nghiên cứu cụ thể; không xác nhận L01, không copy code hay chọn dependency.

## S62 — Trôi mục tiêu và điều kiện dừng nhánh

Đối chiếu ngày 2026-11-30. Các nguồn giải thích thuật ngữ ở những phạm vi khác nhau.

- E68. Arike và cộng sự (2025) mô tả *goal drift* qua hành vi agent lệch khỏi mục tiêu được giao theo thời gian. Đọc định nghĩa và thiết kế ở phần mở đầu. Thí nghiệm dùng môi trường mô phỏng có mục tiêu cạnh tranh. Nguyên nhân của chuỗi hội thoại dự án vẫn chưa được xác định. [Evaluating Goal Drift in Language Model Agents](https://arxiv.org/abs/2505.02709)
- E69. Duncan và cộng sự (1996) dùng *goal neglect* cho trường hợp người tham gia hiểu và nhớ một yêu cầu nhưng bỏ sót nó khi thực hiện. Đọc abstract của nghiên cứu ở người. Sự tương đồng về hành vi không cho phép suy ra cơ chế nhận thức chung với LLM. [Cognitive Psychology / PubMed](https://pubmed.ncbi.nlm.nih.gov/8660786/)
- E70. Merton mô tả *displacement of goals* khi việc tuân thủ thủ tục dần trở thành mục đích tự thân trong tổ chức. Đọc đoạn về chuyển trọng tâm từ mục đích sang phương tiện trong bản in lại. Áp dụng vào vòng test là phép đối chiếu của dự án. [Bureaucratic Structure and Personality](https://www.d.umn.edu/cla/faculty/jhamlin/4111/Merton/Social%20Theory%20and%20Social%20Structure%20Bureaucratic%20Structure%20a.htm)
- E71. Russell và Wefald (1991) nghiên cứu *metareasoning*, trong đó giá trị của việc tính toán thêm gắn với tác động kỳ vọng lên hành động của tác nhân. Đọc tóm tắt. S62 dùng câu hỏi định tính vì dự án chưa có số liệu để ước lượng lợi ích và chi phí của từng vòng. [Principles of Metareasoning](https://doi.org/10.1016/0004-3702(91)90015-C)

## S67 — Spec-Driven Development (2026-12-03)
- E72. GitHub Spec Kit, Agentic SDD reference, https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md . Đọc command overview, clarify/checklist/tasks/analyze/implement/converge: optional gates, reviewer-owned custom checklist, implement read-only checkbox state and asks if unchecked, converge append-only tasks. Đây là mô tả contract tài liệu ở thời điểm đọc, chưa audit source, chạy tool hoặc pin version để tích hợp.
- E73. GitHub Spec Kit Quickstart, https://github.github.com/spec-kit/quickstart.html . Đọc mô tả workflow và quality gates. Không suy ra năm lần người duyệt là bắt buộc, không có bằng chứng prevalence hoặc comparative efficacy từ tài liệu này. Không copy code hoặc chọn dependency. Hình EGTech do owner cung cấp là nguồn ý tưởng, không coi là canonical Spec Kit.

## S68 — Lifecycle coverage and executable oracle (2026-12-03)
- E74: Spec Kit Idea Assessment https://github.github.com/spec-kit/guides/assessment.html and Bug Fixing https://github.github.com/spec-kit/guides/bugfix.html . Read public descriptions: assessment before investment, scoped repair with verification rather than mandatory feature SDD.
- E75: Spec Kit customization https://github.github.com/spec-kit/how-to/customization.html and workflows https://github.github.com/spec-kit/workflows/overview.html . Public descriptions of adaptable processes and workflow automation. Rechecked E72 via https://github.github.com/spec-kit/reference/agentic-sdd.html and E73 via https://github.github.com/spec-kit/quickstart ; stronger comparator than fixed diagram. No runtime audit/benchmark or selected dependency.
- E76: NASA SE Handbook, fundamentals https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/ and crosscutting technical management https://www.nasa.gov/reference/6-0-crosscutting-technical-management/ ; public HTML descriptions of trade-offs, planning, risk and verification/validation. Prior art in broader engineering; not a test of L01/L02.
- E77: NIST SSDF v1.1, publication summary https://csrc.nist.gov/pubs/sp/800/218/final ; high-level security practices integrated into SDLC. Only landing summary read; no claim of compliance or comprehensive control mapping.
- E78: Google SRE Workbook, Canarying Releases https://sre.google/workbook/canarying-releases/ ; public description of release evaluation, detection, rollback and cost. Not a universal release requirement, no reproduction.
- E79: Git update-ref https://git-scm.com/docs/git-update-ref ; documented old-oid check and transaction verify semantics; actual local Git 2.47.3 six-case probe at S68. RFC 9110 §13.1.1 https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1 independently illustrates conditional HTTP mutation, not tested. Only Git precondition behavior tested, not AI judgment or project authority.
