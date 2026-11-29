# L01 — Review đối chiếu Microsoft HVE Core
Ngày: 2026-11-29 | Status: chọn lọc source/instruction review, không phải full audit hay runtime benchmark.
Repo: https://github.com/microsoft/hve-core
Pinned revision: b4c08a58c480417709d73c47fcbb16a03a6d5e76 (GitHub main ref đã đọc). Nội dung được xác minh qua file tại revision; tài liệu website có thể khác revision. Không import/copy code hoặc skill vào LLMFramework.

## Câu hỏi
HVE có thực hiện tốt ba mục tiêu L01 không? Tách khả năng được mô tả trong artifact, độ mạnh của phương pháp và efficacy quan sát thực tế. Chỉ trả lời được hai phần đầu ở mức chọn lọc. Mục đích quyết định: có đáng tự xây, reuse, adapt hay chỉ dùng HVE? Chưa đủ evidence cho quyết định cuối.

## Evidence pin
- H1 [rpi-research/SKILL.md](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/.github/skills/rpi/rpi-research/SKILL.md), lines 38, 51, 61, 115–121: câu hỏi cần ảnh hưởng quyết định; wider/deeper/contrarian; dừng investigation khi đủ, bão hòa, limit, redundancy; mở lại khi gap material có thể đổi decision/readiness. Cần hoàn thành cycle đã chạy trước dừng.
- H2 [rpi-challenger/SKILL.md](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/.github/skills/rpi/rpi-challenger/SKILL.md), lines 23–25, 58–67: câu hỏi skeptical thích ứng theo câu trả lời, dừng khi không còn khả năng đáng kể lộ material uncertainty; advisory, không tự coi là validation.
- H3 [DT Coach](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/.github/agents/design-thinking/dt-coach.agent.md), lines 48–85: problem/solution/implementation spaces, scope, design research, synthesis, prototype, user testing; tải reference theo method và industry. Coaching workflow chứ không tự quan sát mọi môi trường.
- H4 [product-discovery.md](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/.github/skills/project-planning/requirements-author/references/prd/product-discovery.md), lines 73–104: provenance, user research vs analytics vs stakeholder vs assumption, điều gì xảy ra nếu không build, không tự xác nhận assumptions, AI-only analysis cần human validation. Hierarchy confidence theo source category là heuristic, không áp như truth tuyệt đối. File ghi CC BY 4.0, khác root MIT; nếu reuse cần kiểm tra license theo file, attribution.
- H5 [Transparency Note](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/TRANSPARENCY-NOTE.md), lines 220–250: maintainer mô tả file/script checks, Vally behavior evaluations, planner checks, human review, baseline comparison advisory và giới hạn RPI Agent. Không bảo đảm giống nhau giữa host/model/use case; tool permission phụ thuộc client. Chưa kiểm tra individual eval runs/results.
- H6 [RPI workflow](https://microsoft.github.io/hve-core/docs/rpi/), [BRD/PRD](https://microsoft.github.io/hve-core/docs/agents/project-planning/brd-prd-builders/), [DT methods](https://microsoft.github.io/hve-core/docs/design-thinking/): tài liệu công khai mô tả reuse evidence khi đủ, planning readiness và lifecycle có session state. Website không pin. Root [LICENSE](https://github.com/microsoft/hve-core/blob/b4c08a58c480417709d73c47fcbb16a03a6d5e76/LICENSE) là MIT; license cụ thể cần kiểm tra từng artifact.

## Ma trận đánh giá thiết kế (không phải điểm hiệu năng)
| L01 concern | HVE evidence | Đánh giá sơ bộ / điều chưa biết |
|---|---|---|
| Phân biệt solution request và problem | H3/H4 | Có phương pháp rõ; chưa đo đúng goal/scope |
| Hệ quy chiếu/miền tri thức | H3/H6 | Có scope, stakeholder, industry references; chưa chứng minh xuyên mọi miền |
| Materiality và adaptive questioning | H1/H2 | Overlap trực tiếp, không phải gap mặc định; chưa đo false material, joint effects, impact magnitude/cost |
| Stop/readiness | H1/H2/H6 | Có stop, re-entry, bounded handoff; chưa đo false ready/false block và overhead của cycle với task nhỏ |
| Evidence vs inference | H4/H5 | Có provenance, human validation và safeguards; chưa đo claim-level authority/freshness/grounding |
| Thực tiễn | H3/H4 | Có design research, observation và user testing; cần evidence thật từ môi trường/owner; không tự biết reality |
| No-change/reuse | H4/H6 | Có question about not building, evidence reuse; chưa đánh giá tỷ lệ nhận diện giải pháp có sẵn/đã đạt outcome |
| Đo hiệu quả | H5 | Có eval infrastructure theo maintainer; chưa có số liệu đã kiểm tra cho L01 metrics, cross-domain, cost |
| Host-agnostic | H5/H6 | Hướng Copilot VS Code/CLI, phụ thuộc host/tools; chưa thử Antigravity/ChatGPT hoặc model khác |

## Kết luận và phản biện
HVE Core là ứng viên mạnh xét theo thiết kế. Đặc biệt materiality, readiness, contrarian research đã được quy định ngay trong skill; không thể tuyên bố L01 mới chỉ vì đặt tên chúng. Khoảng trống thực nghiệm chưa xác định. Các câu hỏi về L01 phổ quát, joint materiality, mức thay đổi và economics, action-specific risk gate, oracle độc lập là hướng kiểm tra, không phải tuyên bố HVE không có. HVE không phải model mới hoặc chứng minh truth engine; instruction compliance phụ thuộc model và công cụ. Three-wave requirement có thể chống premature closure nhưng có thể tốn effort; cần đo chứ không kết luận. Thiếu bằng chứng comparative efficacy, không cho điểm 8/10 hoặc claim production-ready.

## Next action (đề xuất)
Đủ cho review/thiết kế pilot, chưa đủ freeze/adopt/build. Pin HVE và dùng host supported với quyền tối thiểu. Đối chứng agent mặc định, prompt ngắn, HVE theo surface phù hợp, L01 và bổ sung HVE nếu có gap. Dùng held-out cases, oracle độc lập, M01–M14, cost và safety. Ghi đúng host/model/tool version, budget và logs. Nếu HVE đáp ứng với cost hợp lý, reuse hoặc giữ workflow và không xây lại. Nếu gap đo được, bổ sung nhỏ nhất; xem license trước khi copy. Không thực hiện cài đặt/chạy trong phiên này, không tự tuyên bố benchmark pass.
