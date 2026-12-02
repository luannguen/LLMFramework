---
doc_id: SOP-001
visibility: internal
revision: "1.0"
as_of: 2026-12-02
synthetic: true
---
# Quy trình và phân quyền nghiệp vụ

## Tổ chức
- EMP-001: Giám đốc — Ban điều hành; Duyệt ngoại lệ, chiến lược.
- EMP-002: Trưởng kinh doanh — Kinh doanh; Duyệt báo giá ngoại lệ, dự báo.
- EMP-003: Chuyên viên B2B A — Kinh doanh; Doanh nghiệp miền Nam.
- EMP-004: Chuyên viên B2B B — Kinh doanh; Doanh nghiệp miền Bắc và Trung.
- EMP-005: Chuyên viên bán lẻ — Kinh doanh; Bán lẻ online.
- EMP-006: Điều phối kho — Vận hành; Nhập, giữ, xuất kho.
- EMP-007: Chuyên viên CSKH — Dịch vụ; Ticket, bảo hành.
- EMP-008: Kế toán — Tài chính; Đối soát, công nợ.
- EMP-009: Marketing — Marketing; Chiến dịch và nội dung.

## Bán hàng
Kinh doanh phân loại B2C/B2B theo hồ sơ khách; hỏi nhu cầu, đối chiếu SKU và khả năng tương thích; lập QT theo POL-PRICE-v2; kiểm kho available trước xác nhận ORD; báo giá hết hạn lập mới. Đơn confirmed giữ kho; kho xuất tạo SHP, kế toán tạo INV; khách B2C trả đủ trước xuất, B2B 15 ngày; đơn cancelled giải phóng giữ hàng. Không có hợp đồng pháp lý thật; QT accepted là căn cứ thương mại mô phỏng. Không tự thực hiện lệnh thay đổi đơn từ chatbot.

## Kho và mua hàng
WH-001: tồn đầu 01/11 + PO đã nhận − số lượng ORD đã xuất = on_hand; available = on_hand − reserved; reserved chỉ ORD confirmed. Đề xuất nhập khi available ≤ reorder_point 15, kiểm lead time và phê duyệt trước mua. Báo giá open không giữ tồn. Không ghi nhập hoàn hoặc đổi bảo hành nếu chưa có phê duyệt và biên bản.

## CSKH
Xác thực khách và ownership của order; nhận ticket; normal phản hồi mục tiêu trong 4 giờ làm việc, high 1 giờ làm việc, không phải SLA đã đo. Ưu tiên an toàn, kiểm tra hạn đổi và bảo hành từ delivered_on; ticket resolved chỉ nghĩa là xử lý yêu cầu ghi trong notes; không đồng nghĩa đã sửa hoặc đổi. Đơn chưa giao chưa có ngày bắt đầu bảo hành.

## Phân quyền demo (ứng dụng phải thực thi)
public: catalog/policy; customer: đơn, vận đơn, thanh toán, ticket của chính mình, không giá vốn; sales: khách được phân công và quote/order tương ứng, không giá vốn/công nợ tổng; support: ticket và đơn liên quan, không giá vốn; warehouse: SKU, tồn, đơn cần xuất, PO, không công nợ; finance: chứng từ, thanh toán, công nợ, chi phí; manager: báo cáo nội bộ. Mặc định từ chối nếu role/customer không được xác thực. Các file raw nội bộ gồm nhiều khách và giá vốn, không cung cấp thẳng cho public/customer. Không có auth/RLS hay runtime trong repo. Không có action write; mọi yêu cầu sửa đơn, thanh toán, duyệt đổi chuyển nhân viên.
