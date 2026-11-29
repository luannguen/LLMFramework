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
