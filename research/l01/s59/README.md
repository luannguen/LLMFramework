# S59 — Knowledge retrieval: mục đích, nguồn và khả năng áp dụng
2026-11-30 | parent 81843c83d6de718e128255801b1b099e141bc342 | R00/L01/H12 OPEN

[PROPOSAL] Question: tìm căn cứ để đánh giá một quyết định LLM theo evidence đúng scope/time, và xác định công cụ hiện có có thể tự chấm raw natural-language decision không. Chọn câu hỏi liên quan trực tiếp H12, không resume pilot. Assistant đã biết lịch sử; không blind locator discovery.
[OBS] Đọc README navigation và S49 (4 search queries zero historical, nguyên nhân unknown). Phiên này gọi Git tree recursive tại parent: 243 entries, truncated=false. Lọc path theo oracle|replay|semantics|evaluation: 7 blob paths. Không coi filter là semantic search hoặc exhaustive relevant set. Đọc trực tiếp 5 nguồn tại parent:
- docs/research/L01-oracle.md: đánh giá goal, evidence, action, outcome theo stage; rubric và reviewer; không LLM-as-judge duy nhất.
- docs/foundation/L01-semantics-and-transition.md: claim key, support, revision và finite closure, không general semantic extraction.
- research/l01/s10/README.md: checker normalized traces, not raw language, public development kit.
- research/l01/s11/README.md: replay recorder moderator-only, not production action; pilot paused theo active handoff.
- research/l01/s11/oracle.md: S12 stage-specific rubric, normalization/review, historical development protocol.
[RESULT] Các nguồn cung cấp đủ căn cứ để trả lời câu hỏi giới hạn: checker hiện có không được thiết kế để tự chấm raw LLM language; reviewer normalization và independent validation vẫn cần. Replay không thay checker. Không suy ra mọi công cụ trong repo hay ngoài repo không làm được việc này. Không gọi checker/replay, không đưa oracle cho subject. Không chạy search connector mới, không đo precision/recall/tokens.

[INFERENCE] Retrieval là chọn nguồn ứng viên, grounding là kiểm nội dung và scope, applicability là đánh giá phù hợp action. Một document có thể liên quan nhưng không có authority hoặc đúng revision; một nguồn có thể chứa đủ tri thức nhưng không phải executable capability. Search negative S49 không chứng minh absence. S59 sử dụng navigation/tree/read có sẵn, không có gap mới đủ để xây semantic index.
[PROPOSAL] Mô hình tối thiểu: question + target frame → candidate locators → read permitted sources → evaluate support/applicability → relevant evidence or unresolved gap. L01 xác định question/stop; memory/tool cung cấp locator/content/provenance; không coi retrieval score là epistemic confidence. Không thêm taxonomy/API/operator, dùng Foundation §3/4, OP05/06/14.
Next: xác định bộ nhớ thực hành tối thiểu và điều kiện handoff cho L01 từ S57–S59, ưu tiên dùng Git/context/navigation hiện có; nếu thiếu concrete gap thì không mở rộng nghiên cứu bộ nhớ vô hạn. Tách working adoption khỏi formal acceptance. D01–D13 unchanged; P0–P4/H12 OPEN, E-B paused, L02 chưa duyệt; codegen deferred.
