# VENA — quản trị và mức kiểm chứng
Nguồn: `luannguen/vena` revision `fb16c5fadb33e4f2d4c4102447362f79e4cbfe85`, baseline 1.0.0-rc1, 24/11/2026, DRAFT. Đây là mô hình mục tiêu, không phải xác nhận triển khai hoặc phê duyệt.
- VENA Connect mục tiêu là tri thức/nội dung doanh nghiệp biên tập, đào tạo, ticket riêng. Không tự do đăng bài công khai, chat KH-KH, follow, nhóm tự tạo theo baseline; các chức năng điều kiện cần review. Không khẳng định phân loại pháp lý chỉ từ thiết kế.
- Server deny-by-default, quyền theo mục đích/phạm vi, audit, idempotency và đối soát. Kế thừa module hiện có, không tạo entity trùng. Không sửa production dựa trên DRAFT.
- VENA-18 release gates ở baseline OPEN, chưa xác minh trạng thái phê duyệt mới nhất. Không kết luận production ready.
- [UNVERIFIED] Node cũ ghi Shop Membership test 80/80 và DP0.5; chưa có báo cáo gốc trong lượt học, không dùng như bằng chứng bảo mật.
- FMS README là lịch sử; head nguồn 29/11/2026 là FMS 1.6.8 HF-SESSION-01, không phải Base44.
Tham chiếu: canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-11-VENA-CONNECT.md, VENA-18-PRODUCTION-READINESS.md, README.md.
