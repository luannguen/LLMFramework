# VENA — các gói dịch vụ

ASM/1 — mệnh đề có điều kiện; chỉ là hồi tưởng từ nguồn cũ, không xác minh runtime. Schema: main:memory/MODEL.md. Mỗi record tự mang nguồn; tra hash riêng ở KEYS.md khi chống trùng, không nạp khi hồi tưởng.

## U-REQUEST
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- U-REQUEST.1 | Chủ dự án | request | không phản đối mức giá trong bảng lãnh đạo; phân tích lại quyền lợi/cơ chế và lập bảng so sánh đề xuất | report;+;VENA;2026-12-08;- | E-PLAN-USER
- U-REQUEST.2 | Bảng giá hồi tưởng | lists | Free/Personal/Basic/Pro; 0/39.000/299.000/599.000 đồng/tháng; V5.1 | unverified;+;node cũ;2026-12-09;chưa đọc bản gốc; không dùng như số liệu xác nhận; truy xuất gốc khi cần giá/quyền lợi chính xác | E-PLAN-OLD
Nguồn: E-PLAN-USER [USER_REPORTED] lịch sử yêu cầu phân tích chiến lược VENA 08/12/2026
Nguồn: E-PLAN-OLD [UNVERIFIED] node hồi tưởng trước đó, V5.1 ngày 09/12; chưa đọc bản gốc trong lượt học trước

## U-DESIGN
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- U-DESIGN.1 | Subscription | distinct_from | entitlement, quota, permission, commission | design;+;baseline VENA;-;- | E-PLAN-DESIGN
- U-DESIGN.2 | Subscription | is | phí gia nhập để được hưởng hoa hồng | design;-;baseline VENA;-;- | E-PLAN-DESIGN
- U-DESIGN.3 | quyền chào bán/B2B/UGC | requires | đối chiếu mô hình seller và Connect đã duyệt | design;+;baseline VENA;-;- | E-PLAN-DESIGN
Nguồn: E-PLAN-DESIGN [DESIGN/DRAFT] canonical VENA-00,01,03,11; node hồi tưởng trước đó, chưa xác nhận chính sách hiện hành
