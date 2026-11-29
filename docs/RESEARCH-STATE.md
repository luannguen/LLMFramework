# Trạng thái nghiên cứu

Ngày: 2026-11-29 | R00 — OPEN | Baseline nghiên cứu v0.2 (draft)

## Quyết định đã xác nhận từ chủ dự án
- D01: GitHub luannguen/LLMFramework là nơi lưu thảo luận kỹ thuật, đánh giá, kết luận, tài liệu và code.
- D02: Thảo luận đầu tiên không phải phương án thực thi. Đặt bài toán đầy đủ, mổ xẻ điểm mạnh/yếu và khó khăn trước khi tìm giải pháp.
- D03: Phải nghiên cứu hiệu quả thực của việc AI tạo generator và khả năng thiết kế framework phù hợp cho AI.

- D04: Chủ dự án xác nhận trọng tâm là nghiên cứu khả năng AI lựa chọn cách giải quyết bài toán phần mềm tối ưu; nhận diện vấn đề, môi trường, ngữ cảnh, mục đích và phản biện yêu cầu là ưu tiên trước lựa chọn cách code. Codegen là phương án cấp thực thi, không phải mục tiêu trung tâm.

## Chưa quyết định
Tên sản phẩm ngoài tên repo; phạm vi sản phẩm; kiến trúc, runtime, ngôn ngữ, DSL, registry, MCP, lưu trữ, stack đích, benchmark chính thức, giấy phép, mục tiêu hiệu năng. Không có code sản phẩm hoặc kết quả thực nghiệm.

## Giả thuyết đang mở
H0–H7 trong R00-hypotheses; P01–P16 trong R00-problem-framing. Nguồn ban đầu ở R00-evidence; kế hoạch đo sơ bộ ở R00-evaluation.

## Điểm mới của phiên
Nx đã có hướng dùng agent để trích xuất local generator từ cấu trúc workspace, không thể lấy riêng ý tưởng đó làm tuyên bố tính mới. SWE-agent cho thấy thiết kế giao diện công cụ cũng là một biến nghiên cứu; LATM/LILO cho thấy hướng tạo công cụ/học thư viện đã có tiền lệ. Không suy rộng kết quả sang production.

## Tiến độ R00A
Đã mở [phân tích từ yêu cầu đến quyết định](research/R00A-problem-discovery-and-decision.md): phân biệt yêu cầu, ý định, vấn đề, mục tiêu, chính sách, trạng thái môi trường, phương án, đặc tả, thực thi. H8–H11 là giả thuyết mới, không phải kiến trúc. Case list user và benchmark decision-level là minh họa chưa chạy. Bước tiếp: phân loại bất định, quyền quyết định, nguồn evidence, cơ chế xác định khi nào đủ thông tin và khi nào cần dừng/hỏi. R00A vẫn OPEN.

## Bước thảo luận đề xuất (không phải roadmap thực thi)
R00A: Mổ xẻ một tác vụ phần mềm từ yêu cầu đến thay đổi đã được chấp nhận, dựng taxonomy chi phí/lỗi. R00B: phân biệt việc tạo mới, tìm hiểu, chỉnh sửa, sửa lỗi, di trú, vận hành; phân loại khả năng tự động hóa. R00C: review prior art và đối chứng mạnh, định nghĩa khoảng trống. R00D: thống nhất tiêu chí/giới hạn/thực nghiệm nhỏ. R00E: review quyết định có cần xây gì không. Các mã này chỉ là cách tổ chức thảo luận do assistant đề xuất.

Điều kiện rời R00 (đề xuất): chủ dự án xác nhận phạm vi và câu hỏi; có định nghĩa chất lượng, đối chứng, thước đo, điều kiện bác bỏ; xác định đủ rủi ro và gaps. Thí nghiệm được duyệt riêng trước khi lựa chọn kiến trúc. Không coi việc có nhiều tài liệu là bằng chứng giả thuyết đúng.
