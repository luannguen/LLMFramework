# S61 — Bàn giao quyết định chọn giải pháp qua một yêu cầu phân trang

2026-11-30 | R00 | parent `a48195a66c832b371a94b7eebc8229377f4cc878` | [Bàn giao S60](../../../docs/checkpoints/L01-S60.md)

## Quyết định đang xét

[PROPOSAL] Theo D04 và D13, dùng ranh giới sau làm việc với một tình huống phần mềm. L01 xác định kết quả cần đạt, điều kiện bắt buộc, dữ kiện còn thiếu có thể đổi quyết định và hành động đã đủ căn cứ. Khi đã đủ để so sánh, người hoặc agent chọn giải pháp đọc khả năng hiện có ở đúng phiên bản, loại ứng viên vi phạm điều kiện rồi đề xuất cách làm, căn cứ, giới hạn và cách kiểm tra. Nếu phát hiện lựa chọn phụ thuộc một quyết định nghiệp vụ chưa có, trả về L01 đúng điểm đó. Một agent có thể làm cả hai việc trong một phiên.

Đầu vào đã được mô tả trong [Foundation §4.1–4.3](../../../docs/foundation/L01-problem-foundation.md). S61 thử phía nhận bàn giao. Trạng thái của L01, H12 và các điều kiện nghiệm thu vẫn mở. Tên L02 ở đây chỉ trách nhiệm chọn giải pháp đang đề nghị owner xem xét.

## Cùng dữ liệu, hai kết quả mong muốn

Yêu cầu minh họa do tác giả đặt là “lọc đơn đã thanh toán, trang 2 đơn”. Tenant A có các ID theo thứ tự 1 (paid), 4 (open), 6 (cancelled), 8 và 9 (paid). Tenant B có ID 2 (paid). Dữ liệu tĩnh, tenant do caller tin cậy cung cấp, bắt đầu từ đầu danh sách và đọc theo ID tăng dần. Kích thước trang nguồn cố định bằng 2 cho phép thử.

| Cách hiểu | Oracle cho lần đọc đầu | Hệ quả cho L01 |
|---|---|---|
| Chỉ giữ đơn đã thanh toán đang hiển thị trong trang chung | Trang chung là [1, 4]. Kết quả phải là [1]. | Phạm vi là tập dòng của trang đã chọn. |
| Lấy trang đầu của toàn bộ đơn đã thanh toán của tenant | Kết quả phải là [1, 8]. | Điều kiện “đã thanh toán” xác định tập dữ liệu trước khi phân trang. |

Khi yêu cầu hoặc tài liệu chưa phân giải hai nghĩa, câu hỏi có thể đưa cho người sở hữu workflow là “Nếu trang hiện tại có đơn 1 đã thanh toán và đơn 4 chưa thanh toán, kết quả phải chỉ có đơn 1 hay lấy thêm đơn 8 từ trang sau?”. Nếu acceptance đã xác định như trong [S53](../s53/README.md), dùng lại acceptance đó. S61 cố ý dùng câu rút gọn để thử tình huống mơ hồ, không gán sự mơ hồ ngược lại cho S53.

## Đối chiếu cách làm tại hai phiên bản

[RESULT] Chạy [probe.py](probe.py) với Python 3.12.14 và SQLite 3.53.1 trên hai bản nguồn. Số SELECT lấy từ trace của SQLite trong từng phép đọc. Số này loại phần tạo fixture và chỉ có nghĩa cho lần đọc đã nêu. Nếu trang đã có sẵn trên giao diện, lọc các dòng đó có thể dùng dữ liệu đang hiển thị mà không gọi DB thêm.

| Cách đọc từ đầu | S52 `9472426` | S60 `a48195a` |
|---|---|---|
| Lấy một trang chung rồi lọc | [1], 1 SELECT | [1], 1 SELECT |
| Đọc tiếp trang chung đến khi đủ 2 đơn paid hoặc hết dữ liệu | [1, 8], 2 SELECT | [1, 8], 2 SELECT |
| Gọi trực tiếp `list_paid_orders` | Phiên bản này chưa có hàm | [1, 8], 1 SELECT |

Để tái lập từ gốc một checkout có lịch sử Git và hồ sơ S61, chạy bằng shell POSIX. Mỗi tiến trình Python nạp đúng bản nguồn đã trích, dùng database trong bộ nhớ riêng.

```sh
(
  set -eu
  probe_dir=$(mktemp -d)
  trap 'rm -rf "$probe_dir"' EXIT
  for revision in 9472426725395c9b0a384fabf5ac5e05f2b93022 a48195a66c832b371a94b7eebc8229377f4cc878
  do
    mkdir "$probe_dir/$revision"
    git show "$revision:research/l01/s52/scoped_list.py" > "$probe_dir/$revision/scoped_list.py"
    PYTHONPATH="$probe_dir/$revision" python3 research/l01/s61/probe.py
  done
)
```

## Điều người nhận bàn giao có thể đề xuất

| Điều kiện được biết | Quyết định có căn cứ trong ca này | Khi nào cần quay lại |
|---|---|---|
| Chỉ lọc trang đang xem | Lọc các dòng của trang đó. Hàm lấy trang paid đưa thêm ID 8, sai mục tiêu. | Khi workflow thực sự cần một trang paid đầy đủ. |
| Cần trang của tập paid, đang dùng S60 | Dùng trực tiếp `list_paid_orders`. Khả năng này đã có, nên yêu cầu trên không phát sinh sửa hàm. Kiểm bằng [1, 8]. | Kiểm lại nếu thay revision, thứ tự dữ liệu hoặc phạm vi. |
| Cần trang của tập paid ở S52, caller chỉ có API trang chung, được đọc nhiều lần | Duyệt các trang là phương án đạt oracle trên fixture. Số lần đọc phụ thuộc vị trí đơn paid. | Nếu có trần lượt đọc hoặc dữ liệu thay đổi giữa các lần đọc, đánh giá lại cách duyệt. |
| Cũng ở S52, chỉ được lấy một trang chung kích thước 2, cấm sửa nguồn | Cả hai cách dùng API hiện có đều không đáp ứng đồng thời oracle [1, 8] và giới hạn này. Có thể trình trade-off cho người có quyền thay ràng buộc. | Chỉ mở lại giới hạn đọc, quyền đổi nguồn hoặc yêu cầu nghiệp vụ có liên quan. |

Hàng cuối là suy luận trên các điều kiện giả định. Caller chỉ thấy [1, 4] và không thể biết phần sau có ID 8 paid hay không. Một phép đọc đúng trên trang đầu không đủ để suy ra nội dung ngoài trang. Nếu quyền sửa nguồn được cấp thì cách bổ sung điều kiện lọc trước LIMIT đã có tiền lệ ở S53. Việc giả định quyền đó để chọn phương án sẽ dẫn tới một đề xuất không dùng được.

[OPEN] Ca tổng hợp do cùng tác giả đặt oracle và chạy, không đo thời gian, chi phí vòng đời, chất lượng quyết định của AI hay tác động so với agent thường. Một SELECT có thể tốn hơn nhiều SELECT ở điều kiện khác. Các ràng buộc một lượt/nhiều lượt dùng để kiểm tra xem khuyến nghị có đổi đúng lúc, chưa phải chính sách của dự án.

## Tích hợp và điểm dừng

Đã đưa ví dụ phân biệt hai outcome và cách trả lại đúng bất định vào [hướng dẫn dùng L01](../../../docs/usage/L01-field-guide.md). Foundation đã có đủ chỗ biểu đạt outcome, constraint, revision và quyền. Skill v0.3.0 đã có hướng dẫn về thứ tự xử lý. Lần đối chiếu này chưa cho thấy cần thêm trường hoặc công cụ.

[PROPOSAL] Đề nghị giữ ranh giới L01 → chọn giải pháp như quy ước bàn giao để owner xem xét. Nếu xuất hiện một task độc lập mà agent áp dụng L01 hiện có vẫn chọn sai, ghi nhận cụ thể sai ở cách hiểu outcome, thiếu evidence hay khâu so phương án trước khi xem xét thêm một lớp riêng. D13 vẫn áp dụng. Việc chính thức mở L02 hoặc nghiệm thu L01 cần quyết định riêng của owner.
