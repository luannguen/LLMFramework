# K-VENA — định tuyến tri thức
Cập nhật 2026-12-10. Chỉ đọc leaf liên quan. Không đọc toàn nhánh. Mỗi leaf tự mang nguồn, thời điểm và mức xác nhận.

| Nhu cầu | Leaf |
|---|---|
| VENA là gì, FMS khác VENA thế nào | IDENTITY.md |
| Mô hình kinh doanh, seller, nguồn thu, ký gửi | BUSINESS.md |
| Field Sales, CTV, điểm bán | SALES.md |
| FarmMap, ảnh vùng trồng | PRODUCT.md · P-FARM |
| QR, SKU, thông tin sản phẩm | PRODUCT.md · P-QR |
| Câu chuyện sản phẩm và mua nhanh | PRODUCT.md · P-STORY |
| Liên kết dữ liệu Farm đến lô hàng | PRODUCT.md · P-LINK |
| Gói dịch vụ, quyền lợi, giá | SUBSCRIPTION.md |
| Connect, bảo mật, release, trạng thái kiểm chứng | GOVERNANCE.md |

Nguồn hồi tưởng cũ: `luannguen/vena@0148b7dd677ba8db9541b1e901c4f787642f1875:llmframework-memory/K-VENA.md`. Bản đó là lịch sử; các leaf ở nhánh này thay thế làm nguồn hồi tưởng. Canonical VENA vẫn nằm ở repo nguồn; nếu cần quyết định hiện hành, kiểm tra revision mới nhất tại nguồn.

## Liên kết tri thức theo ngữ cảnh (không tự mở tất cả)
Địa chỉ dùng leaf/record ID ổn định; cùng miền không phải tự động liên quan. Mức liên quan là thứ tự định tính cho mục đích ghi ở cột cuối, không phải điểm xác suất đo được. Mức HIGH = có thể cần để trả lời mục đích; MEDIUM = chỉ mở khi câu hỏi bao gồm điều kiện; không có cạnh = không mặc định đọc. Quan hệ này là định tuyến, không chứng minh chức năng đã triển khai.

| Từ | Quan hệ | Đến | Mức | Khi nào đi tiếp |
|---|---|---|---|---|
| PRODUCT.md · P-QR | related_to | PRODUCT.md · P-LINK | HIGH | hỏi truy xuất vùng trồng đến lô/QR; P-LINK là thiết kế đề xuất |
| PRODUCT.md · P-FARM | related_to | PRODUCT.md · P-LINK | HIGH | hỏi liên kết Farm với thu hoạch/lô |
| PRODUCT.md · P-STORY | related_to | PRODUCT.md · P-QR | MEDIUM | hỏi thông tin hiển thị từ QR trên trang câu chuyện |
| SALES.md | constrained_by | BUSINESS.md | HIGH | thiết kế bán hàng, ký gửi, vai trò seller |
| SALES.md | constrained_by | GOVERNANCE.md | HIGH | thiết kế phân quyền, thù lao, release |
| SUBSCRIPTION.md | constrained_by | GOVERNANCE.md | HIGH | quyền lợi liên quan Connect, giao dịch hoặc truy cập |
| SUBSCRIPTION.md | constrained_by | BUSINESS.md | HIGH | mô hình nguồn thu, chào bán và seller |
| BUSINESS.md | context_from | IDENTITY.md | MEDIUM | cần phân biệt VENA/Base44 với FMS |

Không suy ra tính bắc cầu hoặc đọc hàng xóm chỉ vì có cạnh. LLM chọn cạnh theo intent, ưu tiên trực tiếp, giữ tập địa chỉ đã đọc để tránh lặp/vòng. Kiểm nguồn canonical khi quyết định phụ thuộc trạng thái mới.
