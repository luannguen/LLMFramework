# VENA — mô hình kinh doanh
Nguồn: `luannguen/vena` revision `fb16c5fadb33e4f2d4c4102447362f79e4cbfe85`, baseline 1.0.0-rc1, 24/11/2026, DRAFT. Đây là mô hình mục tiêu, không phải xác nhận triển khai hoặc phê duyệt.
- Một seller of record thực tế; không marketplace nhiều nhà bán độc lập. Supplier cung cấp hàng, chất lượng, chứng từ. Điểm bán giữ hàng/giao nhận theo quyền. CTV giới thiệu, hỗ trợ khách; Field Sales phát triển thị trường.
- Nguồn hàng → hợp đồng/SKU → mua đứt hoặc ký gửi → kho/điểm bán → membership → catalog/cart/checkout → thanh toán/giao hàng → đối soát → chăm sóc/mua lại.
- Nguồn thu mục tiêu: bán hàng mua đứt, thù lao đại lý/ủy thác theo hợp đồng, dịch vụ đủ điều kiện. Không suy diễn doanh số, GMV, margin, tỷ lệ hoa hồng thực tế.
- Ký gửi tách seller, owner, supplier, custodian; hàng chưa bán không mặc định doanh thu/công nợ mua đứt. Tồn theo SKU/location/owner/lot, reserve và movement, đối soát theo hợp đồng.
- Không ví/thu hộ độc lập, thưởng tuyển người/tuyến dưới, giao dịch/đánh giá giả theo baseline.
Tham chiếu: canonical/docs/VENA-00-PRODUCT-CONSTITUTION.md, VENA-01-BUSINESS-MODEL.md, VENA-10-DISTRIBUTION-CONSIGNMENT.md. Gói dịch vụ xem SUBSCRIPTION.md.
