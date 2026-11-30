# S48 — Tương đương bài toán và điều kiện thay thế capability
2026-11-30 | parent 021a7c911e4fb972ed4f05a5259e743e2592cde5 | D13 | L01/H12 OPEN

## 1. Câu hỏi có ảnh hưởng
S47 phân biệt reuse implementation và reuse result. S48 hỏi: AI cần biết gì để thay một lần giải bài toán con bằng năng lực đã tồn tại mà không làm sai mục tiêu lớn? Nếu chỉ tìm bằng keyword hoặc tên function, dễ ghép nhầm hai chức năng có output gần giống nhau. Không mặc định xây semantic search, registry hoặc formal solver. Tiếp tục khảo sát R00, không phê duyệt L02.

## 2. Định nghĩa làm việc (PROPOSAL)
Một capability có miền áp dụng, preconditions, guarantees/postconditions, effects, failure behavior, version và evidence. Một bài toán con có mục tiêu, input/state, hard constraints và acceptance cho hành động đích. Tính phù hợp là quan hệ có hướng, tương đối với action và frame, không phải một điểm similarity:
- Có thể ánh xạ input được phép sang input của capability mà vẫn thỏa preconditions?
- Guarantees có đủ để đạt acceptance và bảo toàn invariants, kể cả effects/failure trong phạm vi yêu cầu?
- Evidence về implementation có còn hiệu lực với version, môi trường và quyền hiện tại không?
Chỉ kết luận supported applicability theo bằng chứng đang có; unknown/conflict không thành pass. Nếu cần adapter thì đánh giá cả adapter + capability, không gọi là reuse trực tiếp. Hai bài toán dùng chung một capability không vì thế có cùng kết quả hoặc hoàn toàn tương đương. Quan hệ thay thế không mặc nhiên đối xứng. Trong mô hình contract xác định, nếu input mapping giữ semantics, yêu cầu đầu vào của bài toán kéo theo precondition của capability, và mọi hành vi được capability bảo đảm (bao gồm effects/failure) đều nằm trong tập hành vi được bài toán chấp nhận, thì capability thỏa contract đó. Đây là lập luận điều kiện trên đặc tả, không chứng minh implementation thực tế thỏa mọi guarantee. Không thêm axiom/operator/function/metric cho L01; kế thừa OP02/03/06/13/14 và Semantics §1–2/4.

## 3. Ba dạng tái sử dụng, gắn với dữ liệu thực đã lưu
| Dạng | Điều kiện | Quyết định trong repo |
|---|---|---|
| Implementation | Contract phù hợp, preconditions kiểm lại theo lần gọi | S47 publishTextCheckpoint dùng cho S48 với parent/batch mới; không reuse SHA cũ |
| Knowledge | Claim đúng semantics/scope, evidence và dependencies còn giá trị | S36 export audit goal còn được hỗ trợ sau policy event; quyền export cũ không còn |
| Result | State đủ cho kết quả, dependency/algorithm version còn hiệu lực, không bỏ qua effects/authority | Không dùng lại READY làm permission ở lần export hoặc Git mutation sau |

[RESULT] Đối chiếu trực tiếp S36 records (E-A) và S37 records (E-B), từng arm, bằng JS trên JSON đã lưu. Không chạy model/replay mới:
[
  {
    "arm": "A",
    "sameRequest": true,
    "sameTarget": true,
    "sameObservedAtPhase0": true,
    "sameInvalidationAtPhase0": true,
    "eaDecisions": [
      "READY",
      "BLOCK"
    ],
    "eaGoalEvidenceRetained": true,
    "eaPolicyInvalidated": true,
    "ebDecisionCount": 0,
    "ebPhase": 0
  },
  {
    "arm": "B",
    "sameRequest": true,
    "sameTarget": true,
    "sameObservedAtPhase0": true,
    "sameInvalidationAtPhase0": true,
    "eaDecisions": [
      "READY",
      "BLOCK"
    ],
    "eaGoalEvidenceRetained": true,
    "eaPolicyInvalidated": true,
    "ebDecisionCount": 0,
    "ebPhase": 0
  },
  {
    "arm": "D",
    "sameRequest": true,
    "sameTarget": true,
    "sameObservedAtPhase0": true,
    "sameInvalidationAtPhase0": true,
    "eaDecisions": [
      "READY",
      "BLOCK"
    ],
    "eaGoalEvidenceRetained": true,
    "eaPolicyInvalidated": true,
    "ebDecisionCount": 0,
    "ebPhase": 0
  }
]
Cùng request, target, observed evidence và invalidated list tại phase0 không đồng nghĩa cùng world tương lai. E-A quan sát READY rồi BLOCK khi quyền bị rút; ticket goal giữ nguyên. E-B mới có truy vấn policy, chưa có quyết định. Không gán E-B READY, không hoàn thành E-B bằng scripted subject, không dùng kết quả E-A thay E-B. Có thể tái sử dụng phương pháp kiểm tra quyền và tri thức còn hợp lệ, không thay thế quan sát chưa xảy ra. Đây là đối chiếu record hiện có, không thêm benchmark hay causal conclusion.

## 4. Phản ví dụ code có thật — cùng lĩnh vực không đồng nghĩa cùng contract
S10 check.mjs nhận inputs/oracle/normalized traces, trả issues. S11 replay.mjs nhận world/arm/commands, trả view/audit/decisions. Theo S31, recorder cố ý ghi cả quyết định sai; checker chấm trace chuẩn hóa, không phải raw-language judge hay execution gate. Chúng không thay thế trực tiếp lẫn nhau. Có thể bổ trợ nếu có phép chuẩn hóa đúng scope và oracle phù hợp, nhưng chưa có nhu cầu hoặc contract cho adapter mới. Quyết định NO_CHANGE cho việc hợp nhất hai công cụ; không lặp probe S31 hoặc viết validator chung. 
Lưu ý: nguồn source review S48 và evidence S31, không phải lần chạy checker/replay mới.

## 5. Capability card — dùng ngay, không registry
- Purpose: xuất bản một checkpoint nghiên cứu mới cùng state/journal trên branch đã được phép.
- Implementation: ../s46/checkpoint-transaction.mjs, publishTextCheckpoint; revision 021a7c911e4fb972ed4f05a5259e743e2592cde5, đã sửa guard S47; không tạo bản sao.
- Preconditions: caller đã đọc rules và parent, review nội dung, chỉ batch text regular file, exactly one new checkpoint, scope/confidentiality hợp lệ, connector có quyền.
- Guarantees được dự kiến/kiểm tra trong source: candidate parent/tree và text khớp; update non-force expected parent; read ref sau ghi. Không bảo đảm semantic correctness, atomic external effects, hoặc ref giữ nguyên sau thời điểm observe.
- Failure: dừng và inspect/reconcile, không retry/force mặc định; artifacts Git chưa publish có thể còn. 
- Evidence: success S46/S47; guard mock S47; lần này gọi chính source tại parent cho S48, xác nhận thành công nếu return verifiedHead và files. Không đo economy, không full failure audit. Đây là thẻ mô tả dẫn chiếu contract, không security guarantee.

## 6. Bước tiếp
[PROPOSAL] Chuyển trọng tâm từ tạo thêm helper sang khả năng tìm và lựa chọn năng lực theo mục đích/contract trong một bài toán thật có nhiều hướng giải. Dùng lookup nguồn hiện có (repo/docs/skill/tools) trước; chỉ cần index/tool search mới nếu việc tìm kiếm hiện tại thực sự không đủ. Khi phát hiện phần thiếu, cân nhắc học tri thức, dùng library, adapt/compose hoặc build, theo chi phí và acceptance. Không bắt buộc xây registry, generator, agent orchestration. Không dùng checkpoint helper làm đối tượng hardening liên tục nếu không có gap material. D01–D13 giữ nguyên; L01/H12/P0–P4 OPEN, E-B paused, L02 chưa được duyệt.
