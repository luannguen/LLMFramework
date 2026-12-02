---
doc_id: SOP-SVC-001
visibility: internal
revision: "2.0"
as_of: 2026-12-02
status: approved
owner: EMP-007
reviewer: EMP-001
access_policy: staff
---
# Tiếp nhận và xử lý CSKH

Xác thực customer_id và order_id, kiểm SKU trong đơn; ghi kênh, triệu chứng, mức, người phụ trách. Normal mục tiêu 4 giờ làm việc; high 1 giờ; không đo SLA thiếu timestamp/lịch nghỉ. Phân loại tương thích, lỗi thiết bị, giao hàng, đổi trả, thanh toán. Open → in_progress → pending_customer nếu chờ thông tin → resolved khi có bằng chứng xử lý.

Sự cố điện ưu tiên ngừng sử dụng, ngắt nguồn nếu an toàn; không tự tháo sửa. Kiểm chính sách, ngày giao, ngoại quan, thông tin host. TKT-009 thiếu thông tin host, APR-002 draft; chưa duyệt đổi. TKT-007 đóng liên hệ an toàn, chưa xác nhận lỗi sản xuất. Giao chậm chuyển EMP-006; công nợ EMP-008; đổi/hoàn theo GOV-APR-001. Chỉ chia sẻ phần khách được phép.
