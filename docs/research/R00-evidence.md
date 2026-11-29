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
