# R00 — Thiết kế đánh giá sơ bộ

Status: PROPOSAL / chưa duyệt, chưa chạy. Mục đích là phân biệt giả thuyết chứ không chứng minh framework bằng mọi giá.

## 1. Đơn vị đo
Một task hoàn tất với thay đổi đã được acceptance theo contract và constraints, hoặc thất bại (ghi nguyên nhân và chi phí). Một chuỗi thay đổi dùng cùng repository là đơn vị đo vòng đời. Một capability có lịch sử tạo, lần áp dụng, lần nâng cấp/retire; tính cả chi phí các lần thất bại.

## 2. Thiết kế thí nghiệm
A: agent + công cụ hiện có + stack idiomatic (không cấm reuse).
B: cùng agent + runtime library/composition được chuẩn bị.
C: cùng agent + generator có sẵn (ví dụ Nx nếu phù hợp).
D: cùng agent được phép tạo generator mới (tính chi phí cold start; các task sau được reuse).
E: cùng agent + cải thiện interface/context, không bắt buộc generator.
F: đặc tả/DSL hiện có hoặc hybrid khi cần. Không cần xây cả 6 trước; bắt đầu cặp đối chứng có giá trị cao. So sánh existing skilled workflow với research prototype, tránh baseline yếu. Các nhóm phải có dữ liệu nghiệp vụ, quyền, version, thời gian và tiêu chí tương đương; khi tính prep effort phải phân bổ hợp lý giữa các arm.

Task suite draft: A1 CRUD/list mới (lặp 1, 3, 6, 10+ lần); A2 thêm field/rule/tenant exception; A3 thay đổi shared policy và regenerate; A4 sửa regression không biết root cause; A5 migrate API/framework/schema; A6 feature mới khác pattern; A7 UI/UX; A8 session/concurrency và security; A9 handoff agent khác; A10 upgrade dependency. Bao gồm repo mới và repo có sẵn, task negative/no-op. Dùng synthetic/sanitized repo và fixtures, không gửi code riêng tư lên public.

## 3. Metrics
| Nhóm | Cần ghi |
|---|---|
| Correctness | Acceptance pass, hidden tests, regression, functional review, false pass/fail, incomplete rate |
| Security | Tenant/role/field isolation, side effects, secret leakage, negative tests, supply chain |
| Cost | Input/output/cache tokens, tool calls, model cost, prep/verify/rework/maintenance/human minutes, elapsed time, compute |
| Runtime | latency p50/p95, resource use, query count/plan nếu liên quan |
| Maintainability | ownership/drift, change amplification, regression khi upgrade, review effort, exit portability |
| Reuse | hit/miss, wrong-match, discovery time, frequency, break-even, invalidation và replacement |
| Reliability | reproducibility, idempotence khi yêu cầu, rollback, failure containment |

Chỉ so sánh cost ở ngưỡng chất lượng được thống nhất. Ghi đầy đủ thất bại/timeouts, không loại run xấu. Không cộng token với thời gian nếu chưa quy đổi. Báo absolute + relative metrics, distribution và uncertainty; không dùng LOC làm proxy chất lượng.

## 4. Control và oracle
Pin model/version, agent/harness, repo commit, dependency lock, fixtures, tool permissions, ngân sách, prompt và test version; lưu cấu hình chạy. Randomize/đối trọng thứ tự, fresh workspace, lặp nhiều lần khi có stochasticity; tách tập phát triển generator và tập holdout; đo cold/warm riêng, tránh contamination và cherry-pick. Đối chứng có thể truy cập cùng docs/công cụ. Cố định oracle trước thử nghiệm, độc lập với code tạo ra; review semantic correctness, adversarial fixtures và test có thể bắt lỗi. Test ẩn phải đúng phạm vi, không cài điều kiện ngoài yêu cầu. Không coi test do chính agent sinh là đủ.

## 5. Điều kiện bác bỏ (đề xuất)
H2/H3 bị giới hạn hoặc loại nếu tổng cost không thấp hơn đối chứng mạnh ở tần suất reuse thực tế, hoặc làm tăng regression/giảm quality, hoặc upgrade cost vượt lợi ích. H5 không được chọn nếu overhead interface lớn hơn lợi ích hoặc giảm tỷ lệ hoàn tất. H6 không được chọn nếu wrong-match/drift/review/cost cao hơn registry/skills thủ công. H7 cần ablation để chứng minh mỗi thành phần đáng tồn tại; nếu giải pháp đơn giản thắng, dừng xây framework. Không tuyên bố thành công nếu chỉ có demo CRUD mới. Ngưỡng số cụ thể, số mẫu, stack và budget sẽ xác định sau khi chốt câu hỏi và pilot, trước khi chạy đánh giá chính thức.

## 6. Evidence record
Mỗi run: ID, hypothesis, baseline, commit, model/tool versions, input, output diff/hash, logs đã lọc, test report, cost, elapsed, human intervention, lỗi, reviewer và conclusion. Kết quả âm phải lưu. Thí nghiệm phải có thể chạy lại; artifacts lớn không commit trực tiếp nếu chưa có chính sách lưu trữ. Hiện chưa có run hay số liệu benchmark.

## 7. Bổ sung decision-level benchmark theo D04 (draft)
Cần đo trước khi sinh code, độc lập với năng lực thực thi. Tạo các cặp case có cùng prompt bề mặt nhưng context khác; có case bằng chứng đủ, thiếu, mâu thuẫn, policy cấm, stakeholder chưa có preference, task đã được giải quyết hoặc không cần code. Chấm outcome goal/scope/policy, căn cứ, các giả định, hành động tiếp theo và sự phù hợp của phương án; không dùng duy nhất một implementation chuẩn. Cho phép nhiều phương án tương đương, hỏi/abstain khi thực sự thiếu dữ liệu; không thưởng chặn mọi việc. Tách quality gate (không vi phạm scope/authority/security) khỏi cost, regret, user turns, delay và rework. Phân biệt oracle về hidden intent trong bài tổng hợp với acceptance do stakeholder thật đồng thuận; trường hợp ý định chưa hình thành cần đánh giá chất lượng hỗ trợ quyết định chứ không đòi đoán đáp án ẩn.
Đối chứng mới: direct agent; agent được nhắc phân tích/hỏi; agent truy xuất project; agent có các lựa chọn giải pháp/no-change; ablation từng thành phần; cung cấp confirmed spec giống nhau để cô lập coding ability. Cùng model/budget và quyền tra cứu, có nhiều lần chạy. Đo lỗi wrong problem, wrong scope, wrong assumption, wrong authority, unnecessary questions, premature implementation, overengineering, unnecessary changes, missed existing capabilities, decision reversal, downstream quality/cost. Không dùng chính model giải làm oracle duy nhất. Đây là mở rộng thiết kế, chưa benchmark hoặc phê duyệt protocol.
