---
doc_id: SOP-001
visibility: internal
revision: "2.0"
as_of: 2026-12-02
status: approved
owner: EMP-002
reviewer: EMP-001
access_policy: staff
---
# Quy trình vận hành và phân quyền

Kinh doanh nhận nhu cầu → phân loại khách → kiểm tương thích, giá, tồn → lập QT → khách chấp nhận → xác nhận ORD và giữ hàng. Kho kiểm điều kiện xuất (B2C đã trả đủ), xuất và tạo SHP; kế toán lập INV; CSKH theo dõi giao và hỗ trợ. Báo giá hết hạn lập mới, không sửa bản accepted; open không giữ hàng. Hủy đơn chưa xuất cần phê duyệt và giải phóng giữ; không tự hoàn tiền.

Tồn vật lý = đầu + nhập − xuất; khả dụng = vật lý − giữ. Đề xuất nhập khi khả dụng ≤15. Ticket resolved chỉ nghĩa yêu cầu đã xử lý, không chứng minh đã đổi/sửa. Mục tiêu phản hồi normal 4 giờ làm việc, high 1 giờ.

Nguồn quyền chính GOV-ACL-001 và access/policies.json. Public chỉ đọc tài liệu công bố; khách dùng projection của mình; sales chỉ khách được giao; kho và CSKH dùng projection đúng nghiệp vụ; giá vốn hàng bán và công nợ tổng chỉ finance/director, giá mua NCC thêm warehouse. Không tin role do người dùng tự khai. Không tự thực hiện action write. Danh bạ HR-001 dành cho giám đốc.
