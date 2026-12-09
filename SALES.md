# VENA — Field Sales

ASM/1 — mệnh đề có điều kiện; chỉ là hồi tưởng từ nguồn cũ, không xác minh runtime. Schema: main:memory/MODEL.md. Mỗi record tự mang nguồn; tra hash riêng ở KEYS.md khi chống trùng, không nạp khi hồi tưởng.

## S-ROLE
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- S-ROLE.1 | FieldSales | purpose | phát triển thị trường, không chỉ quản lý nhân viên | report;+;nghiệp vụ VENA;2026-12-07;- | E-SALES-REPORT
- S-ROLE.2 | CTV | role | giới thiệu, hỗ trợ khách | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
- S-ROLE.3 | FieldSales | same_as | CTV | design;-;baseline VENA;2026-11-24;- | E-SALES-DESIGN
- S-ROLE.4 | Điểm thị trường | same_as | Shop | design;-;baseline VENA;2026-11-24;- | E-SALES-DESIGN
- S-ROLE.5 | FieldSales | role | phát triển thị trường | design;+;baseline VENA;2026-11-24;- | E-BUSINESS
Nguồn: E-SALES-REPORT [REPORTED] trao đổi 07/12/2026 và trước đó; yêu cầu tổng hợp nghiệp vụ Field Sales cho BA/PO và Base44
Nguồn: E-BUSINESS [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-01-BUSINESS-MODEL.md, VENA-10-DISTRIBUTION-CONSIGNMENT.md
Nguồn: E-SALES-DESIGN [DESIGN/DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-10-DISTRIBUTION-CONSIGNMENT.md; lịch sử yêu cầu Field Sales 07/12; chưa xác minh blueprint gốc/chính sách/runtime đầy đủ

## S-FLOW
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- S-FLOW.1 | FieldSales | workflow | khảo sát → đối tượng thị trường → tuyến/visit → tư vấn/mẫu → kết nối khách và giao dịch → chăm sóc/mua lại | proposed;+;blueprint hồi tưởng;2026-12-07;- | E-SALES-REPORT
- S-FLOW.2 | FieldSales | groups | Sales Organization; Market Accounts; Route & Planning; Field Visit; Sampling; Custody & Consignment; Assignment & Attribution; Campaign & Performance | proposed;+;blueprint hồi tưởng;2026-12-07;- | E-SALES-REPORT
- S-FLOW.3 | FieldSales blueprint/chính sách/runtime | verified | đầy đủ | unknown;?;VENA;-;đọc nguồn mới trước triển khai | E-SALES-DESIGN
Nguồn: E-SALES-REPORT [REPORTED] trao đổi 07/12/2026 và trước đó; yêu cầu tổng hợp nghiệp vụ Field Sales cho BA/PO và Base44
Nguồn: E-SALES-DESIGN [DESIGN/DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-10-DISTRIBUTION-CONSIGNMENT.md; lịch sử yêu cầu Field Sales 07/12; chưa xác minh blueprint gốc/chính sách/runtime đầy đủ

## S-ATTR
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- S-ATTR.1 | Attribution | separates | người giới thiệu, người tạo đơn, người chăm sóc, người hưởng thù lao | design;+;baseline VENA;2026-11-24;- | E-SALES-DESIGN
- S-ATTR.2 | QRScan | auto_grants | Commission | design;-;baseline VENA;2026-11-24;chỉ quét QR | E-SALES-DESIGN
- S-ATTR.3 | Consignment release | requires | kiểm chứng quyền, tồn, chống oversell và đối soát | design;+;baseline VENA;2026-11-24;trước mở ký gửi | E-SALES-DESIGN
Nguồn: E-SALES-DESIGN [DESIGN/DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-10-DISTRIBUTION-CONSIGNMENT.md; lịch sử yêu cầu Field Sales 07/12; chưa xác minh blueprint gốc/chính sách/runtime đầy đủ
Tham chiếu (không nhân bản mệnh đề): Không tạo giao dịch giả: BUSINESS.md · B-REVENUE, B-REVENUE.4.
