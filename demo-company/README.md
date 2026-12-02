# NovaDesk Office Solutions — Knowledge Base v2.0

**Phạm vi sử dụng:** dữ liệu tổng hợp hư cấu cho kiểm thử và trình diễn; không xác nhận pháp nhân, thông tin cá nhân, chứng nhận hay giao dịch thật. Hồ sơ nghiệp vụ trình bày tự nhiên, email dùng miền không phân giải `.invalid`, số điện thoại che, không có mã số thuế, địa chỉ nhận hàng đầy đủ hoặc tài khoản ngân hàng thật. Không sử dụng để giao dịch thực tế. Giữ thông báo này ngoài corpus nghiệp vụ.

Chốt dữ liệu 02/12/2026; không phải dữ liệu live. Git quản lý phiên bản. 14 sản phẩm, 12 khách, 9 nhân viên, 35 báo giá, 30 đơn, 12 ticket, 47 tương tác CRM, 29 sự kiện ticket, 6 đề nghị phê duyệt và 12 sự kiện phê duyệt. 209 tài liệu nghiệp vụ và projection được phân loại trong access/document-index.json.

## Tích hợp chatbot
- Public: `kb/public/`; lịch sử `kb/history/` chỉ nạp khi hỏi rõ thời gian quá khứ.
- Nội bộ: lọc theo `access/document-index.json` và `access/policies.json` **trước retrieval**, kiểm lại trước trả lời/citation. Customer dùng `projections/customers/<customer_id>.md`; kho/CSKH dùng projection theo nghiệp vụ. View không phải edit/approve. `access/principals.json` là danh tính kiểm thử, không phải cơ chế xác thực.
- `data/` là nguồn chuẩn backend, chứa nhiều khách và giá vốn: không index trực tiếp, không trả nguyên bảng. `evaluation/`, README, L01-APPLICATION, access và tools chỉ dùng tích hợp/kiểm thử, không đưa vào corpus câu trả lời nghiệp vụ.
- Trạng thái draft/pending/rejected không là chính sách hiện hành. Approval khác execute. Repo chưa cung cấp runtime RBAC/ABAC hoặc công cụ thực hiện ghi; ứng dụng phải xác thực và áp dụng chính sách độc lập.

## Kiểm tra
`node demo-company/tools/validate.mjs` kiểm các giao dịch gốc; `node demo-company/tools/validate-v2.mjs` kiểm tham chiếu, ACL mẫu và đồng bộ frontmatter. [Kết quả kiểm](evaluation/validation-v2.json) · [Câu hỏi](evaluation/questions.json) · [Hồ sơ L01](L01-APPLICATION.md).
