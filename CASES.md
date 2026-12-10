# VENA — hồ sơ quá trình giải quyết bài toán (CASE/1)
Chỉ truy xuất theo intent học kinh nghiệm hoặc giải quyết bài toán tương tự; không là nguồn thứ hai của claim nghiệp vụ. Quy tắc CASE/1: main:memory/REUSE.md.

## C-FARMMAP
- version: 1; maturity: observed_partial; scope: VENA/Base44; recordedOn: 2026-12-10.
- problem: cung cấp trải nghiệm khám phá vùng trồng trên bản đồ và xem ảnh gắn với từng Farm. Mục tiêu/hiện trạng gốc: REF(P-FARM.1), REF(P-FARM.2), REF(P-FARM.3) tại PRODUCT.md, nguồn E-FARM.
- idea / intent: chủ dự án muốn xây dựng bản đồ vùng trồng (USER_REPORTED, 2026-12-10); yêu cầu ảnh chi tiết đã ghi ngày 07/12.
- constraints: tích hợp vào VENA hiện có trên Base44; ràng buộc kỹ thuật, quyền dữ liệu, tiêu chí nghiệm thu cụ thể chưa thu thập. Không suy ra stack bản đồ từ tên trang.
- options / rationale: UNKNOWN — chưa có nguồn ghi lại phương án đã so sánh, tiêu chí chọn, nguyên nhân loại bỏ. Không dựng lại lịch sử lựa chọn bằng suy đoán.
- decision: UNKNOWN — chưa xác minh thư viện, provider, mô hình tọa độ hoặc quyết định triển khai được chấp nhận.
- implementation: chủ dự án báo đã có bản đồ và dữ liệu vùng trồng (REF(P-FARM.1)); ảnh theo Farm vẫn UNKNOWN (REF(P-FARM.3)). Trang được chủ dự án cung cấp: https://vena.asia/FarmMap. Không dùng URL làm bằng chứng runtime.
- outcome / verification: chưa có commit triển khai Base44, log kiểm thử hoặc nghiệm thu về hành vi bản đồ/ảnh; repo luannguen/vena main được truy vấn đường dẫn FarmMap/farm-map/leaflet/mapbox/landparcel ngày 10/12, không tìm được đường dẫn khớp trong kết quả tree; điều này không chứng minh chức năng không tồn tại. Không audit runtime.
- reuse: candidate, not accepted procedure. Khi dự án khác cần bản đồ vùng trồng, dùng case để lấy câu hỏi cần giải quyết và nguồn kiểm tra; chưa được coi là recipe đã thành công.
- next evidence: thu thập source/commit Base44 thực tế, quyết định hoặc ghi chép chọn giải pháp có thời điểm, cách liên kết Farm–geometry–ảnh, kiểm thử hiển thị/chọn Farm và quyền cập nhật ảnh; phân biệt quyết định hồi tưởng với quyết định ghi nhận đúng thời điểm. Chỉ nâng maturity khi có bằng chứng phù hợp; phần nào thiếu giữ UNKNOWN.
- provenance: E-FARM tại PRODUCT.md; yêu cầu trực tiếp của chủ dự án 10/12/2026 về học từ toàn bộ quá trình ý tưởng → quyết định → code → kết quả. Không sao chép transcript hoặc dữ liệu Farm cá nhân.
