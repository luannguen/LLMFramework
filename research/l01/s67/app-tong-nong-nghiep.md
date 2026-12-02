# Một ứng dụng tổng để dùng các ứng dụng nông nghiệp đang có

Ca áp dụng [L01](../../../.agents/skills/l01/SKILL.md) trên Android, ngày 02/12/2026. [Phân tích các phương thức Android, mã nguồn và Base44 ở S73](https://github.com/luannguen/LLMFramework/blob/177ec2a17f7080439076e2f427ca7496bdfe6b7b/research/l01/s67/app-tong-nong-nghiep.md). Phạm vi hiện hành được ghi dưới đây.

## Điều khách muốn mua

[OBS] Theo người trực tiếp trao đổi với khách, yêu cầu chính là một ứng dụng tổng có danh mục để mở các ứng dụng khách đã có. Khách cũng muốn có thể sử dụng chính các ứng dụng con ngay bên trong ứng dụng tổng nếu điều kiện cho phép. Khách có giữ mã nguồn do đội khác phát triển. Ảnh mô tả sáu mục trên trang chính. Chưa kiểm được số ứng dụng độc lập, mã nguồn tương ứng với bản đang chạy hay màn hình nào có thể tích hợp.

| Mức | Trải nghiệm của nhân viên | Cách đối chiếu khi bàn giao |
|---|---|---|
| Mở từ danh mục chung | Chọn Camera & giám sát. Điện thoại chuyển sang ứng dụng camera đang dùng. | Thử từng mục trên máy Android đã cài ứng dụng đích, quay lại và kiểm đường dẫn CH Play khi máy chưa cài. |
| Dùng ứng dụng con bên trong, theo lựa chọn của khách | Chọn cùng mục. Giao diện camera xuất hiện trong ứng dụng tổng, người dùng thao tác rồi quay về danh mục. | Đối chiếu từng màn hình và chức năng hai bên đã thống nhất với bản đang dùng. Kiểm rằng thao tác diễn ra bên trong và các quyền truy cập vẫn có tác dụng. Chỉ chuyển sang app camera thì mới đạt mức mở từ danh mục. |

Camera là ví dụ minh họa có thể thay bằng bất kỳ app con nào. Các mục khác là Điều khiển IoT, Nhật ký canh tác, Phân tích dữ liệu, Lịch chăm sóc và Trợ lý AI. Khách chưa chỉ định ứng dụng ưu tiên.

## Từ hồ sơ hiện có đến một quyết định

- **Danh mục mở app.** Thu tên hiển thị và đường dẫn CH Play hoặc mã ứng dụng. Thử một đích trên điện thoại mục tiêu, rồi kiểm tra toàn bộ danh mục đã thống nhất. Không cần nhận sáu bộ mã nguồn cho phần này. Nếu hai mục cùng trỏ đến một app, làm rõ việc mở cùng trang chính hay có điểm vào riêng. [Căn cứ nền tảng đã tra ở S70](../../../docs/checkpoints/L01-S70.md).
- **Dùng app con bên trong.** Khách chọn app ưu tiên và cho biết những màn hình, chức năng cần giữ. Xem bản đang chạy với tài khoản thử. Ưu tiên kiểm giao diện sẵn có có thể tích hợp, hoặc khả năng dùng lại các màn hình từ mã nguồn, cùng phụ thuộc vào bản đăng nhập, dữ liệu và thiết bị. Lấy tài liệu hoặc source của đúng app cần kiểm qua kênh riêng. Việc có link CH Play hay có source chưa xác nhận tính khả thi.
- **Nếu chỉ có dịch vụ dữ liệu.** Viết lại một màn hình gọi dịch vụ có thể thực hiện một thao tác tương tự, nhưng thay đổi sản phẩm và trải nghiệm được bàn giao. Chỉ ước lượng việc xây mới khi khách chấp nhận hướng đó. Không dùng phép thử một chức năng để tuyên bố đã tích hợp toàn bộ ứng dụng.
- **Đầu ra và điểm dừng.** Khảo sát một app cho ra danh sách màn hình và chức năng có thể đưa vào, phần chưa đủ điều kiện, phụ thuộc và mức giá cùng thời gian cho phạm vi khả thi. Nếu còn một vướng mắc, ghi rõ để khách quyết định. Chỉ khảo sát app khác khi được chọn. Các app chưa tích hợp có thể tiếp tục được mở từ danh mục.

## Phạm vi thương mại

[PROPOSAL] Gói cơ bản tính giá trọn gói cho một ứng dụng Android nội bộ có tối đa sáu điểm mở. Tùy chọn dùng ứng dụng con bên trong đi từ khảo sát một app đến báo giá tích hợp cho app đó. Phí khảo sát được trừ vào chi phí tích hợp nếu khách làm tiếp. Giá, tiến độ và điều kiện bàn giao được cung cấp trong PDF và Word riêng gửi người phụ trách. Các mức từng ước lượng cho một công việc mẫu không xác lập phí đưa một app hoặc cả sáu app vào ứng dụng tổng.

[RESULT] Lỗi nhận diện ở S73 nằm ở đơn vị được báo giá. Một ví dụ tác vụ đã bị trình bày thành sản phẩm khách đặt mua. Đã sửa mô tả, đơn vị khảo sát và tiêu chí nghiệm thu ở cấp ứng dụng. [OPEN] Chưa nhận bản chạy, chưa kiểm mã nguồn và chưa có quyết định đặt gói từ khách.
