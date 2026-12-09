# VENA — mô hình kinh doanh

ASM/1 — mệnh đề có điều kiện; chỉ là hồi tưởng từ nguồn cũ, không xác minh runtime. Schema: main:memory/MODEL.md. Mỗi record tự mang nguồn; tra hash riêng ở KEYS.md khi chống trùng, không nạp khi hồi tưởng.

## B-MODEL
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- B-MODEL.1 | VENA | seller_model | một seller of record thực tế; không marketplace nhiều nhà bán độc lập | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- B-MODEL.2 | Supplier | provides | hàng, chất lượng, chứng từ | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- B-MODEL.3 | Điểm bán | handles | giữ hàng/giao nhận theo quyền | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- B-MODEL.4 | VENA | business_flow | nguồn hàng → hợp đồng/SKU → mua đứt hoặc ký gửi → kho/điểm bán → membership → catalog/cart/checkout → thanh toán/giao hàng → đối soát → chăm sóc/mua lại | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
Nguồn: E-BUSINESS [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-01-BUSINESS-MODEL.md, VENA-10-DISTRIBUTION-CONSIGNMENT.md
Tham chiếu (không nhân bản mệnh đề): Vai trò CTV/Field Sales: SALES.md · S-ROLE (E-BUSINESS cũng là bằng chứng thiết kế).

## B-CONSIGN
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- B-CONSIGN.1 | Consignment | separates | seller, owner, supplier, custodian | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- B-CONSIGN.2 | hàng chưa bán | implies | doanh thu/công nợ mua đứt | design;-;ký gửi;2026-11-24;không mặc định | E-BUSINESS
- B-CONSIGN.3 | Consignment | inventory | SKU/location/owner/lot; reserve + movement; đối soát theo hợp đồng | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
Nguồn: E-BUSINESS [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-01-BUSINESS-MODEL.md, VENA-10-DISTRIBUTION-CONSIGNMENT.md

## B-REVENUE
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- B-REVENUE.1 | VENA | target_revenue | bán hàng mua đứt; thù lao đại lý/ủy thác theo hợp đồng; dịch vụ đủ điều kiện | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- B-REVENUE.2 | Agent | must_not_infer | doanh số, GMV, margin, tỷ lệ hoa hồng thực tế | guard;+;số liệu vận hành;-;chỉ có mô hình mục tiêu | E-BUSINESS
- B-REVENUE.3 | VENA | allows | ví/thu hộ độc lập; thưởng tuyển người/tuyến dưới | design;-;baseline VENA;2026-11-24;- | E-BUSINESS
- B-REVENUE.4 | VENA | allows | giao dịch giả | design;-;baseline VENA;2026-11-24;- | E-BUSINESS,E-SALES-DESIGN
- B-REVENUE.5 | VENA | allows | đánh giá giả | design;-;baseline VENA;2026-11-24;- | E-BUSINESS
Nguồn: E-BUSINESS [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-01-BUSINESS-MODEL.md, VENA-10-DISTRIBUTION-CONSIGNMENT.md
Nguồn: E-SALES-DESIGN [DESIGN/DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-10-DISTRIBUTION-CONSIGNMENT.md; lịch sử yêu cầu Field Sales 07/12; chưa xác minh blueprint gốc/chính sách/runtime đầy đủ
Tham chiếu (không nhân bản mệnh đề): Gói dịch vụ: SUBSCRIPTION.md · U-DESIGN.
