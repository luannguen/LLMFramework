# S45 — Khảo sát có điều kiện: nhận diện khả năng tái sử dụng giải pháp
2026-11-30 | parent e2eb0289ed364bbda6e2ac73c906bb422490a09c | D13 | L01/H12 OPEN
[PROPOSAL] Tiếp tục nghiên cứu chung từ S44, không diễn giải "tiếp tục" thành phê duyệt bàn giao hoặc chính thức mở L02. Khảo sát giới hạn một vấn đề thuộc mục tiêu gốc D03/D04: khi nào AI nên sử dụng năng lực/giải pháp đã tồn tại thay vì tạo mới? Không sửa production hay chọn kiến trúc.

## 1. Đối tượng cần phân biệt
Dựa trên R00-hypotheses §1–4, R00A §4–5 và H12 S14: tri thức về cách giải một bài toán, artifact hiện có và khả năng thực thi artifact trong môi trường đích là ba điều khác nhau. Biết một thư viện tồn tại không chứng minh nó có API phù hợp, tương thích phiên bản, được phép sử dụng hoặc đạt acceptance. Skill hướng dẫn agent không đồng nghĩa callable function deterministic. Generator sinh artifact không đồng nghĩa runtime abstraction. Không coi similarity là applicability.

| Phương án ứng viên | Cần biết trước khi lựa chọn |
|---|---|
| NO_CHANGE / dùng khả năng agent hiện có | Outcome đã đạt hoặc agent có thể đáp ứng bằng quyền/context hiện có; căn cứ kiểm chứng |
| REUSE trực tiếp | Contract đáp ứng mục tiêu, precondition, scope/version, quyền/license nếu áp dụng, khả năng kiểm chứng |
| ADAPT / COMPOSE | Gap cụ thể, interface/dependency, giới hạn tương thích, effort và regression risk |
| BUILD trực tiếp | Gap chưa được đáp ứng, scope rõ, kiểm chứng và bảo trì có thể thực hiện |
| GENERATE / tích lũy capability | Nhu cầu lặp có căn cứ, phần bất biến/biến thiên, chi phí tạo/verify/upgrade, so sánh runtime reuse và direct code |

Các nhóm là cách mô tả các giả thuyết đã tồn tại, không phải module, taxonomy bắt buộc hay thứ tự ưu tiên cứng.

## 2. Quyết định phải có căn cứ
[PROPOSAL] Trong tập ứng viên đã biết, tách:
- Không phù hợp: có bằng chứng vi phạm hard constraint hoặc không đạt outcome.
- Chưa xác định: thiếu bằng chứng về applicability; không đồng nhất với không phù hợp. Chọn kiểm tra nếu có khả năng đổi quyết định và được phép.
- Có căn cứ phù hợp: đáp ứng điều kiện đã xác định ở mức action đang xét. So sánh các trade-off theo tiêu chí và preference được xác nhận; không tự gán trọng số. 
Không cần duyệt mọi thư viện trên thế giới. Khi tìm thêm ứng viên khó có giá trị đối với action hiện tại, dừng ở lựa chọn có căn cứ tốt nhất trong phạm vi đã khảo sát, không tuyên bố tối ưu toàn cục. Nếu không có phương án phù hợp đã biết, có thể khảo sát thêm, làm rõ constraint đúng authority hoặc chọn bounded discovery; không bypass constraint.

## 3. Áp dụng vào lựa chọn hiện tại của chính dự án
Action: chọn cách sử dụng thử phương pháp nhận diện vấn đề khi nghiên cứu khả năng reuse. Goal/constraints từ S43/S44: có phương pháp có thể hiệu chỉnh, tránh manual pilot, không tự cấp quyền/kiến trúc. Evidence: S40 đã đóng gói .agents/skills/l01/SKILL.md v0.1.0; S14/A baseline có quan sát hành vi; HVE review tại pinned revision chỉ là review instruction, không phải benchmark. 
| Ứng viên | Bằng chứng | Quyết định có thể đưa ra |
|---|---|---|
| Agent mặc định | Pilot quan sát một số năng lực đúng; chưa chứng minh tổng quát | Giữ đối chứng, không mặc định cần thêm tool |
| Skill v0.1.0 | Artifact self-contained, có nội dung thực hành; chưa chạy client | Có thể dùng làm hướng dẫn nghiên cứu trong chat hiện tại; không cần client activation để đọc Markdown |
| HVE Core | Review trước cho thấy overlap; chưa chạy, host/license theo artifact cần xác minh nếu adopt | Giữ ứng viên reuse, chưa chọn dependency |
| Engine/generator mới | Chưa có gap material cần giải bằng engine; chưa đo benefit/cost | Không ưu tiên xây cho action hiện tại; không tuyên bố không bao giờ cần |

[RESULT] Đã đọc skill hiện hành và dùng các căn cứ/giới hạn ở trên để chọn **reuse phương pháp L01 hiện có cho cuộc khảo sát này**; không thêm tool hay prompt bắt buộc. Đây là lựa chọn vận hành có thể đảo ngược trong phạm vi nghiên cứu, không phải chứng minh phương pháp có hiệu quả hơn đối chứng hoặc owner chấp nhận S41. Nếu task sau cần callable output hay enforcement, kiểm tra gap và khả năng sử dụng công cụ hiện có trước. Không có client/model run độc lập.

## 4. Bước nghiên cứu kế tiếp và điều kiện dừng
[OPEN] Trọng tâm tiếp theo có giá trị: phân biệt phần giải pháp thực sự có thể dùng lại với phần chỉ đúng ở một bài toán cụ thể; gắn contract, scope, precondition, acceptance và bằng chứng cho từng capability ứng viên. Không mặc định cần registry/database hay codegen. Nếu chỉ có task một lần, so sánh direct solution trước khi đầu tư generator; nếu có task lặp, dùng mô hình chi phí đã có R00-hypotheses §4, không tự gán số lần/giá.
Handoff L01 §4.1–4.2 giữ nguyên. Đây là bước khảo sát nối tiếp R00, không freeze L01, không tạo layer L02 chính thức hoặc code sản phẩm. D01–D13 unchanged; H12/P0–P4 OPEN; E-B paused. Không yêu cầu user thêm test. 
