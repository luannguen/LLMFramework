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
Nguồn: E-FARM tại PRODUCT.md; yêu cầu trực tiếp của chủ dự án 10/12/2026 về học từ toàn bộ quá trình ý tưởng → quyết định → code → kết quả. Không sao chép transcript hoặc dữ liệu Farm cá nhân.

## C-IDENTITY-REUSE
- version: 1; maturity: idea; scope: VENA/Base44; recordedOn: 2026-12-10.
- problem: khi bổ sung quản lý nhân viên, khách hàng, chuyên gia, HTX, xã viên, LLM cần nhận diện khả năng chung đã có (user/identity, quyền, vai trò) để tránh tái tạo hệ thống và entity không cần thiết.
- intent: chủ dự án mô tả các nhóm trên và đặt giả thuyết dùng chung identity/role thay vì phát triển trùng. Đây là yêu cầu/giả thuyết kiến trúc, chưa phải schema thực tế hoặc quyết định migration. Liên hệ G-CONTROL.2 (DRAFT: kế thừa module hiện có, không tạo entity trùng), G-CONTROL.1 (DRAFT: quyền theo scope), S-ROLE.3 (DRAFT: FieldSales không đồng nhất CTV). Đọc I-PLATFORM trước khi kiểm nguồn: repo FMS không mặc nhiên là codebase Base44.
- invariant candidate: tìm và tái sử dụng identity/account/authorization capability nếu semantics, scope và contract tương thích; không đồng nhất mọi domain entity. Người có thể có nhiều vai trò; HTX là tổ chức, có thể cần membership; nhân viên có lifecycle nghiệp vụ riêng; khách hàng có thể không có account. Không gán role để thay thế mọi quan hệ nghiệp vụ.
- environment/implementation: UNKNOWN — chưa đọc source/schema Base44 thật, chưa xác minh module user, role, permission, tenant/membership, endpoints hoặc test. Không tự tạo path, DB table, capability active, hoặc kết luận cần một bảng User duy nhất.
- next evidence khi có task VENA liên quan: truy xuất các nguồn trên, lấy locator từ source thật cho identity/account và role/membership/permission, kiểm identity semantics, tenant/scope, vòng đời và tác động dữ liệu; LLM chọn reuse/extend/separate khi đủ căn cứ, không mặc định refactor hay merge entity. Ghi lại locator và lý do thực tế nếu có giá trị. Không thực hiện migration/code trong case này.
Nguồn: chủ dự án 10/12/2026 (USER_REPORTED về nhóm đối tượng, PROPOSAL về cấu trúc chung); REF(G-CONTROL.1/.2), REF(S-ROLE.3), REF(I-PLATFORM.1/.2) tại revision 93417d20d00f62c277d9163aada3b3c5e6d349de. Chưa verified runtime.
