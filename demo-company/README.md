# NovaDesk — Công ty thương mại thiết bị văn phòng giả lập

**DEMO ONLY · Snapshot 2026-12-02 · v1.0**. NovaDesk là tên dùng trong tình huống giả lập, không xác nhận pháp nhân, thương hiệu, địa chỉ hay thông số của sản phẩm thật. Không giao dịch, không thu tiền, không có dữ liệu cá nhân thật. Mọi số tiền VND là giá thanh toán mô phỏng, không dùng làm hóa đơn thuế.

## Nạp chatbot
- Nạp toàn bộ **kb/public/** cho chatbot tư vấn khách hàng: hồ sơ, sản phẩm, giá, giao hàng, đổi trả, bảo hành, FAQ, chiến dịch.
- Với demo nhân viên đã được cấp quyền: thêm **kb/internal/** và **data/** (JSON nguồn chuẩn). Chỉ lọc dữ liệu theo role và customer_id được ứng dụng xác thực; không dựa vào prompt để bảo mật. Không index toàn repo hoặc đưa evaluation vào retrieval. Không đưa giá vốn, công nợ, ticket hay khách hàng khác vào chatbot công khai.
- **kb/history/** chứa chính sách cũ, chỉ nạp khi cần demo thời gian; khi hỏi hiện tại ưu tiên v2 hiệu lực. Mỗi tài liệu có ID/visibility/revision; trích dẫn mã và nguồn file. Không biết thì nêu thiếu dữ liệu; không tự bịa giá, tồn, ETA hay quyền duyệt.
- **evaluation/** gồm câu hỏi và đáp án kiểm thử, giữ riêng. **tools/validate.mjs** dùng Node.js, không cần npm: `node demo-company/tools/validate.mjs` từ repo root.

## Mô hình công ty
Kinh doanh bán lẻ và B2B: bàn phím, chuột, hub/dock, webcam, tai nghe, phụ kiện bàn làm việc. 1 kho demo tại TP.HCM; khách toàn quốc; mua hàng từ 3 nhà cung cấp giả lập. Vận hành theo chuỗi lead → báo giá → đơn → giữ hàng → xuất kho → chứng từ → thanh toán → hỗ trợ. Đơn confirmed đã giữ hàng; shipped/delivered đã xuất; cancelled không giữ hàng. Các báo giá open chưa giữ hàng.

## Nguồn dữ liệu
| Tệp | Nội dung | Số bản ghi |
|---|---|---:|
| [products](data/products.json) | JSON canonical | 14 |
| [customers](data/customers.json) | JSON canonical | 12 |
| [employees](data/employees.json) | JSON canonical | 9 |
| [suppliers](data/suppliers.json) | JSON canonical | 3 |
| [purchase_orders](data/purchase_orders.json) | JSON canonical | 3 |
| [quotes](data/quotes.json) | JSON canonical | 35 |
| [orders](data/orders.json) | JSON canonical | 30 |
| [payments](data/payments.json) | JSON canonical | 26 |
| [invoices](data/invoices.json) | JSON canonical | 26 |
| [shipments](data/shipments.json) | JSON canonical | 26 |
| [inventory](data/inventory.json) | JSON canonical | 14 |
| [tickets](data/tickets.json) | JSON canonical | 12 |
| [leads](data/leads.json) | JSON canonical | 4 |
| [receivables](data/receivables.json) | JSON canonical | 4 |
| [report](data/report.json) | JSON canonical | 1 |

Tài liệu Markdown là biểu diễn đọc cho RAG của cùng snapshot, không phải cơ sở giao dịch live. Nếu thay đổi JSON cần tái tạo tài liệu liên quan, chạy validator và cập nhật oracle. Công ty không có hệ thống ERP hay chatbot chạy sẵn. [Hướng dẫn nghiệp vụ và truy cập](kb/internal/operations.md) · [Bộ câu hỏi](evaluation/questions.json) · [Hồ sơ L01](L01-APPLICATION.md).
