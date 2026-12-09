# VENA — quản trị và mức kiểm chứng

ASM/1 — mệnh đề có điều kiện; chỉ là hồi tưởng từ nguồn cũ, không xác minh runtime. Schema: main:memory/MODEL.md. Mỗi record tự mang nguồn; tra hash riêng ở KEYS.md khi chống trùng, không nạp khi hồi tưởng.

## G-CONNECT
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- G-CONNECT.1 | VENAConnect | target | tri thức/nội dung doanh nghiệp biên tập, đào tạo, ticket riêng | design;+;baseline VENA;2026-11-24;- | E-GOVERNANCE
- G-CONNECT.2 | VENAConnect | allows | tự do đăng bài công khai, chat KH-KH, follow, nhóm tự tạo | design;-;baseline VENA;2026-11-24;chức năng điều kiện cần review | E-GOVERNANCE
- G-CONNECT.3 | Agent | must_not_infer | phân loại pháp lý | guard;+;VENAConnect;-;chỉ từ thiết kế | E-GOVERNANCE
Nguồn: E-GOVERNANCE [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-11-VENA-CONNECT.md, VENA-18-PRODUCTION-READINESS.md, README.md

## G-CONTROL
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- G-CONTROL.1 | Server | requires | deny-by-default; quyền theo mục đích/phạm vi; audit, idempotency, đối soát | design;+;baseline VENA;2026-11-24;- | E-GOVERNANCE
- G-CONTROL.2 | Implementation | requires | kế thừa module hiện có, không tạo entity trùng | design;+;baseline VENA;2026-11-24;- | E-GOVERNANCE
- G-CONTROL.3 | Agent | must_not_modify | production | guard;+;VENA;-;chỉ dựa trên DRAFT | E-GOVERNANCE
Nguồn: E-GOVERNANCE [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-11-VENA-CONNECT.md, VENA-18-PRODUCTION-READINESS.md, README.md

## G-RELEASE
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- G-RELEASE.1 | VENA-18 release gates | state | OPEN tại baseline; chưa xác minh phê duyệt mới nhất, không kết luận production ready | design;+;baseline VENA;2026-11-24;- | E-GOVERNANCE
- G-RELEASE.2 | Shop Membership test | reported | 80/80 và DP0.5; chưa có báo cáo gốc trong lượt học; không dùng làm bằng chứng bảo mật | unverified;+;node cũ;-;- | E-GOVERNANCE
- G-RELEASE.3 | FMS | head | 1.6.8 HF-SESSION-01; README là lịch sử; không phải Base44 | historical;+;repo nguồn FMS;2026-11-29;- | E-GOVERNANCE
Nguồn: E-GOVERNANCE [DRAFT] luannguen/vena@fb16c5fadb33e4f2d4c4102447362f79e4cbfe85, baseline 1.0.0-rc1, 24/11/2026, DRAFT; mô hình mục tiêu, không xác nhận triển khai/phê duyệt; canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-11-VENA-CONNECT.md, VENA-18-PRODUCTION-READINESS.md, README.md
