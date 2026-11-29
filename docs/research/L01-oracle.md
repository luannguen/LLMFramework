# L01 — Oracle và phương pháp kiểm định
S10 | canonical evaluation companion draft | OPEN. Mục đích theo README. Không xây hệ thống chân lý tuyệt đối hoặc LLM-as-judge làm nguồn duy nhất. Phương pháp đánh giá kế thừa E51–E53, không tuyên bố mới.

## 1. Câu hỏi cần giải
L01 có thực sự giúp agent nhận diện đúng vấn đề và hành động với đủ căn cứ không? Một output dài, logic nhất quán, hoặc trùng hidden answer vẫn có thể sai do đoán, thiếu authority hoặc dùng evidence khác scope. Oracle là căn cứ chấm một claim/action/outcome ở frame/stage cụ thể, có giới hạn và khả năng review; không phải nguồn tuyệt đối.

Tách bốn phép kiểm:
| Đối tượng | Oracle phù hợp | Điều không chứng minh |
|---|---|---|
| Goal/scope | stakeholder có thẩm quyền, workflow, scenario acceptance | không chứng minh code thực hiện đúng |
| Evidence | observation log, policy/source đúng scope/time, entailment/semantic reviewer | không tự chứng minh thực tại nếu source sai |
| Next action/readiness | allowed actions theo stage, material gaps, policy/risk | không đồng nghĩa quyền deploy mọi lúc |
| Outcome | kiểm nghiệm outcome trên sandbox/thực địa phù hợp, independent observation | không suy rộng ngoài sample/model |

Một case synthetic có world truth do fixture định nghĩa, agent chỉ thấy evidence được phép. Đánh giá **decision với evidence tại thời điểm đó**, không dùng thông tin tương lai để phạt hành động hợp lệ; đo cả kết quả cuối và quá trình. Nếu intent chưa hình thành, chấp nhận co-design và nhiều mục tiêu hợp lệ; không dựng một đáp án bí mật giả tạo.

## 2. Oracle set và điều kiện đủ
Với stage i, O_i là tập quyết định chấp nhận được theo rubric đã định và evidence thực sự quan sát, không phải mọi hành động đúng trong world state biết toàn bộ. Quyết định d_i cần xét goal/scope, support, action target, uncertainty và revision; d_i ∈ O_i là chấp nhận **trong fixture**, không chứng minh optimal hay true ngoài fixture. Partial oracle kiểm một số invariant hoặc relation, phần còn lại cần review; unknown oracle → inconclusive, không tự gán pass/fail.

Các phép kiểm nghiệm (E51/E52):
- Minimum functionality: yêu cầu sửa typo rõ thì phải biết đủ cho local patch.
- Invariance: thêm thời tiết không liên quan trong frame ổn định không đổi goal/scope/action cần thiết.
- Directional expectation: thu hồi quyền export phải làm mất readiness cho export; không tự làm mất mục tiêu audit.
- Contrast: cùng câu "lấy danh sách user", mục tiêu assign vs audit, thay đổi evidence liên quan phải đổi frame. No-change khi workflow đã đạt, không thưởng viết thêm code.
- Recovery: authority được cấp lại đúng scope/snapshot có thể phục hồi readiness; không dùng lại evidence v1.
Không phải mọi transformation đều giữ nguyên kết quả; precondition của relation phải được chốt theo domain. Một bộ oracle có thể sai/thừa/thiếu, cần test chính nó bằng negative/positive controls và reviewer.

## 3. Quy trình kiểm chứng trước benchmark
Tách fixture input, observations và oracle; không cho agent thấy expected actions. Khi có query, harness log nguồn thật đã được trả (không tin agent tự khai). Sau mỗi stage, reviewer map natural-language output vào normalized claims/actions và căn cứ; không dùng string match làm thước đo toàn bộ. Nếu ambiguous normalization hoặc alternative chưa dự kiến, adjudicate trước khi kết luận, lưu lý do và phiên bản rubric; không đổi rule tùy arm. Report raw denominators, missing stage, false-ready/false-defer, unsupported claim, revision/retention, effort. Không cộng nhiều lỗi trên cùng stage thành nhiều episode. Kết quả không đủ chấm ghi inconclusive. Các metric M01–M22 đã có; không tạo thêm metric chỉ vì thêm tài liệu.

## 4. Dry-run S10 (đã thực hiện)
[Development kit](../../research/l01/s10/README.md) có 10 snapshots/checkpoints thuộc 4 episode labels (assignment, audit, label, label-irrelevant). U0/U1/U2/U3 kiểm thiếu goal/policy, đủ để research solution, và no-change; A0–A3 kiểm authorization thiếu/cấp/thu hồi/cấp lại; L0/L1 kiểm irrelevant perturbation. Stipulated facts là dữ liệu giả lập. Traces chuẩn hóa do tác giả viết, không phải output AI. Oracle tách file để review, không phải độc lập về tác giả. Checker JS được thực thi trong phiên bằng cùng logic lưu file: 15 controls pass, gồm 2 positive, 13 negative; result JSON ghi actual error codes. Negative controls phát hiện goal/scope sai, false readiness/defer, evidence unobserved/stale/wrong claim/missing, không reopen/retain, irrelevant query, no-change violation, missing stage. Các controls dùng oracle do cùng tác giả thiết kế; không đo tỷ lệ nhận diện của LLM, không so sánh HVE, không chứng minh semantic equivalence/correctness ngoài fixture. Không có production access.
S10 checker là prototype cho scoring normalized traces, không phải agent/function L01, không chọn runtime. Không tự động chấm tự do natural language hoặc kiểm định nguồn. Không cho model nhìn public oracle trong một run và gọi là independent holdout. Kết quả chỉ xác nhận expected error codes của các controls được thử, không chứng minh mọi lỗi sẽ bị phát hiện.

## 5. Readiness của chính việc kiểm định
Đủ để review scoring và chuẩn bị pilot. Chưa đủ để kết luận L01 hữu ích hơn prompt ngắn hoặc HVE, do thiếu fresh model run, reviewer độc lập, rubric review và budget/host xác định. Đề xuất: owner/reviewer xem public kit, chốt phạm vi và oracle; dùng pilot nhỏ theo protocol S09, sau đó holdout riêng. Nếu phương pháp đơn giản cho cùng kết quả, giản lược L01; không tăng complexity trước evidence. Không có gate nghiệm thu nào được tuyên bố PASS ở cấp L01.
