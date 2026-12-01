# App tổng cho các ứng dụng nông nghiệp

Phân tích yêu cầu bằng [L01 v0.3.1](../../../.agents/skills/l01/SKILL.md) · 01/12/2026 · nhánh khảo sát khách hàng

## Bài toán của khách

Theo người phụ trách trao đổi, khách đã có các app con và muốn người dùng mở được chúng từ một app tổng. Khách mong có thể thực hiện công việc ngay trong app tổng nếu khả thi. Ảnh cho thấy sáu nhóm nghiệp vụ. Chưa xác minh số app, mức hoàn thiện của từng nhóm, nền tảng chạy, quyền sử dụng mã nguồn hoặc giao diện tích hợp. Một app có thể phục vụ nhiều ô.

Cách hiểu làm việc là người vận hành có một nơi để **chọn đúng công việc và đi tới kết quả**, đồng thời tận dụng sản phẩm đã có. “Bật app con” tạm hiểu là mở ứng dụng. Việc quản trị viên bật/tắt dịch vụ cho từng khách hàng, đăng nhập một lần hay gom dữ liệu nhiều vườn chỉ đưa vào phạm vi nếu khách xác nhận nhu cầu tương ứng.

## App tổng trông như thế nào?

Đề xuất ban đầu là một màn hình chính mang sáu mục trong ảnh. Hành vi khi chạm từng mục phụ thuộc vào việc khách muốn hoàn tất. Ví dụ, **Nhật ký canh tác → Mở nhật ký** có thể đưa người dùng sang app đang dùng. Nếu nhập nhật ký ngay tại chỗ mới đáp ứng nhu cầu, cũng tại mục đó app tổng có thể cung cấp **Ghi công việc**. Người dùng nhập một lần và xem được bản ghi trong app hiện tại. Đây là hai kết quả bàn giao và có thể có hai mức công sức khác nhau.

| Ô trong ảnh | Ví dụ một việc để khách đánh dấu ưu tiên |
|---|---|
| Điều khiển IoT | Xem trạng thái bơm. Nếu cần bật bơm, tách thành tác vụ điều khiển thiết bị. |
| Nhật ký canh tác | Ghi một công việc cho khu trồng rồi tra lại trong nhật ký hiện có. |
| Camera & giám sát | Mở đúng camera hoặc xem một sự kiện đã ghi. |
| Phân tích dữ liệu | Xem lượng nước của một khu trong một khoảng thời gian. |
| Lịch chăm sóc | Xem việc đến hạn của một vụ hoặc khu trồng. |
| Trợ lý AI | Đặt một câu hỏi về vườn trong trợ lý hiện có, nếu nhóm này đã có ứng dụng phục vụ. |

Các việc trong bảng là ví dụ để trao đổi. Khách chưa xác nhận ưu tiên hoặc yêu cầu triển khai cả sáu.

## Những cách dùng lại đáng xét cho từng app

| Kết quả khách chọn | Kiểm tra đầu tiên | Phương án có căn cứ khi kiểm tra đạt |
|---|---|---|
| Chuyển sang app con | Thiết bị thực tế, cách mở app hiện nay, đích là trang chủ hay một màn hình cụ thể. Nếu đã có cổng hoặc menu chung, xem có thể thêm mục vào đó. | Dùng URL hoặc cách mở app chính thức trên nền tảng đó. Nếu app đã hỗ trợ liên kết vào đúng màn hình, tận dụng liên kết đó. Nếu chỉ mở được trang chủ, xác nhận khách có chấp nhận. |
| Giữ giao diện con trong app tổng | Nhà cung cấp có trang web cho phép nhúng hoặc component/SDK có giao diện phù hợp? Phiên đăng nhập, nút quay lại và quyền người dùng có hoạt động trong cách hiển thị đó? | Dùng lại màn hình được hỗ trợ. Thử đúng tác vụ trên thiết bị khách dùng. Với web nhúng vào trang web, kiểm chính sách cho phép trang cha của dịch vụ. |
| Làm một việc cụ thể ngay trong giao diện chung | App có API/SDK chính thức cho đúng thao tác? Ai cấp quyền? Bản ghi thuộc người/vườn nào? Nguồn nào xác nhận kết quả? | Xây màn hình nhỏ cho đúng tác vụ và dùng dịch vụ hiện có. Nếu chỉ có bản cài và chưa biết điểm tích hợp, ghi phần thiếu và làm việc với bên duy trì trước khi ước lượng. Nếu được phép sửa nguồn, cân nhắc bổ sung đúng điểm mở/giao diện còn thiếu. |

Android App Links và iOS Universal Links là hai cơ chế mở nội dung được app đích hỗ trợ. Với trang web nhúng trong một trang web khác, dịch vụ có thể giới hạn trang cha qua CSP `frame-ancestors`. Đây là tài liệu nền tảng để xét phương án, chưa xác minh app nào của khách dùng các cơ chế đó. Truy cập 01/12/2026. [Android Developers](https://developer.android.com/training/app-links) · [Apple Developer](https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content) · [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

## Bắt đầu từ một luồng và biết lúc nào dừng

1. **Với khách.** Nhờ người trực tiếp sử dụng thao tác một việc thường làm trên thiết bị họ dùng. Ghi điểm bắt đầu, kết quả họ nhìn để biết đã xong và việc chuyển ứng dụng có chấp nhận được không. Có thể gửi đoạn tin nhắn ở dưới.
2. **Với người giữ app.** Chỉ với app ưu tiên, lấy tên, nền tảng và phiên bản hoặc link đang dùng, rồi xin đầu mối kỹ thuật và tài liệu cần cho luồng khách vừa chọn. Nếu chỉ cần mở app thì kiểm đường mở trước. Nếu phải đọc/ghi trong app tổng thì mới kiểm giao diện nhúng hay API, cách xác định người/vườn và tài khoản demo có quyền tương ứng. Không cần mã nguồn của cả bộ để bắt đầu cuộc khảo sát.
3. **Đối chiếu kết quả trên một app.** Gợi ý chọn Nhật ký canh tác nếu khách chưa có ưu tiên. Việc đối chiếu một bản ghi trong app hiện tại có kết quả rõ và có thể thử bằng dữ liệu mẫu. Nếu công việc quan trọng nhất là điều khiển IoT, khảo sát đúng công việc đó. Với phép thử lệnh thiết bị, dùng môi trường mô phỏng hoặc thiết bị thử đã được giao quyền, phân biệt xác nhận nhận lệnh với trạng thái thiết bị thực hiện.

| Phạm vi khách chọn | Cách khách có thể nghiệm thu bản thử |
|---|---|
| Mở app con | Từ trang chính chạm Nhật ký, vào đúng app hoặc màn hình đã thống nhất trên thiết bị mục tiêu, quay lại được app tổng. Với app chưa cài hoặc không mở được, hiển thị cách xử lý đã thống nhất. |
| Ghi ngay bên trong | Từ app tổng, dùng tài khoản thử được phép ghi một công việc cho khu A. Không chuyển app trong lúc nhập. Sau thao tác, mở app con kiểm đúng một bản ghi, đúng khu A và nội dung. Với tài khoản chỉ xem, thao tác ghi phải bị từ chối ở dịch vụ và không thêm bản ghi. |

**Quyết định L01.** Đủ căn cứ để cùng khách xem một luồng, hỏi đầu mối và thiết kế phép thử tương ứng. Chưa đủ căn cứ để chọn stack, báo giá cố định cho tích hợp cả sáu nhóm hoặc cam kết thao tác mọi app bên trong. Nếu khách chấp nhận chuyển app và phép thử mở đạt, dừng khảo sát nhúng/API cho app đó. Nếu bắt buộc ở lại, chỉ khảo sát đến khi chứng minh được luồng cụ thể hoặc chỉ ra chính xác năng lực và bên cần bổ sung. Ca này chưa có bản chạy, dữ liệu thử hay xác nhận nghiệm thu của khách.

## Tin nhắn anh có thể gửi khách

> Anh/chị cho em xem trên điện thoại hoặc máy tính đang dùng một việc mình làm thường xuyên nhất nhé. Khi bấm từ app tổng, mình chấp nhận chuyển sang app hiện tại để làm tiếp, hay việc nào bắt buộc phải làm xong ngay trong app tổng? Với app đó, anh/chị cho em xin tên hoặc link bản đang dùng và đầu mối phụ trách. Bên em sẽ dựa vào đúng luồng này để xác định phần nào dùng lại được và phần nào cần làm thêm.
