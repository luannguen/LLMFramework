# S63 — Khi thư viện hiện có đã giải đúng bài toán

2026-11-30 · R00 · tiếp nối [S62](../../../docs/checkpoints/L01-S62.md) · parent `f6648b29ad9c9d0673c4d61c5358f4257b0b8df2`

## Quyết định cần đưa ra

[PROPOSAL] Dùng một yêu cầu phần mềm có lịch sử và tiêu chí công khai để xem phần bàn giao của L01 đã đủ cho người chọn cách làm hay còn thiếu gì. S61 dùng tình huống do dự án tự đặt. Ở S63, tác giả chọn hồi cứu issue CPython #80073 (bpo-35892) và đóng vai người **sử dụng** API trên Python 3.12. Mục tiêu là chọn cách gọi đúng cho ứng dụng giả định. Phần việc sửa thư viện đã được CPython xử lý từ trước.

[OBS] Vấn đề upstream là cách trả về giá trị phổ biến nhất khi nhiều giá trị có cùng tần suất. Thảo luận từng cân nhắc cách chọn theo thứ tự xuất hiện hoặc theo giá trị nhỏ nhất. Hành vi được công bố cho Python 3.12 là trả về **một** giá trị, khi hòa lấy giá trị đồng hạng xuất hiện trước trong dữ liệu, khi rỗng phát sinh `StatisticsError`. Tài liệu ghi nhận hành vi khi hòa thay đổi từ Python 3.8. Hai cách chọn khi hòa cho kết quả khác nhau trên cùng đầu vào `BBAAC`. [Issue của CPython](https://github.com/python/cpython/issues/80073) · [Thảo luận bpo-35892](https://bugs.python.org/issue35892) · [Đặc tả của Python 3.12](https://docs.python.org/3.12/library/statistics.html#statistics.mode)

## Bàn giao và đối chiếu

- **Đầu ra L01.** Trên Python 3.12, với dãy nhãn có thứ tự, cần một giá trị theo quy tắc hòa và lỗi đầu vào rỗng đã nêu. Đặc tả của phiên bản đích giải quyết cả hai câu hỏi. Đủ căn cứ để chọn cách gọi và kiểm hành vi cục bộ.
- **Cách chọn.** Đối chứng kỹ thuật đơn giản là đọc đặc tả và gọi trực tiếp `statistics.mode(data)`. So với biểu thức tự đếm bằng `Counter` và phương án chọn nhãn nhỏ nhất trong các nhãn đồng hạng. Kiểm trường hợp thắng duy nhất, hòa khác thứ tự chữ cái và dữ liệu rỗng.
- **Điểm dừng.** Một khác biệt trên kết quả hoặc loại lỗi đã đủ để loại ứng viên với hợp đồng này. Nếu hàm công khai đã đáp ứng, dùng hàm đó. Nếu người dùng thực sự muốn tất cả giá trị đồng hạng hoặc dùng phiên bản cũ, mở lại đúng điều kiện đã đổi.

[RESULT] Chạy tại CPython 3.12.14. Mỗi cột ứng viên là giá trị hoặc kiểu ngoại lệ quan sát được. Cột yêu cầu được suy ra từ đặc tả bên ngoài trước khi chạy.

| Dữ liệu | Yêu cầu | `mode(data)` | Tự đếm, lấy phần tử đầu | Lấy nhãn nhỏ nhất trong các mode |
|---|---|---|---|---|
| `ABB` | B | B | B | B |
| `BBAAC` | B | B | B | A |
| Dãy rỗng | `StatisticsError` | `StatisticsError` | `IndexError` | `ValueError` |

Ví dụ tái lập bằng Python 3.12, chỉ dùng thư viện chuẩn. `OK` và `DIFF` so cả loại ngoại lệ cụ thể.

```python
from collections import Counter
from statistics import StatisticsError, mode, multimode
import sys

cases = [("ABB", "B"), ("BBAAC", "B"), ("", StatisticsError)]
candidates = {
    "mode": mode,
    "count_then_take_first": lambda data: Counter(data).most_common(1)[0][0],
    "smallest_mode": lambda data: min(multimode(data)),
}

print(sys.implementation.name, sys.version.split()[0])
for name, select in candidates.items():
    for data, expected in cases:
        try:
            observed = select(data)
        except (IndexError, ValueError) as error:
            observed = type(error)
        value = observed.__name__ if isinstance(observed, type) else repr(observed)
        print(name, repr(data), value, "OK" if observed == expected else "DIFF")
```

## Kết luận cho D04

[RESULT] Chọn dùng trực tiếp `statistics.mode` trong phạm vi đã nêu. Cả ba cách cùng đúng ở trường hợp thắng duy nhất. Trường hợp hòa phân biệt được quy tắc chọn nhãn. Đầu vào rỗng còn phân biệt được hai cách vẫn cùng trả đúng nhãn khi hòa. Đây là lý do kiểm hai trường hợp đó trước khi dừng. Phương án xây một helper để tái lập cùng hợp đồng không giải quyết thêm yêu cầu nào đã xác định.

[OBS] Hợp đồng do CPython công bố độc lập với dự án. Việc chọn ca, chọn ứng viên và viết phép thử thuộc tác giả S63. Tác giả đã biết lời giải trong tài liệu. Không có lần chạy agent mù, so sánh có/không có L01, đo chi phí hoặc đánh giá độc lập người nhận bàn giao. Nguồn công khai truy cập ngày 2026-11-30 trong phạm vi issue, thảo luận và tài liệu API. Không chạy lại các bản Python cũ.

[PROPOSAL] Dùng khung bàn giao hiện có cho công việc có phạm vi tương tự. Ca này không bộc lộ phần việc buộc phải giao cho một lớp L02 riêng. Đã thêm một chỉ dẫn vào [field guide](../../../docs/usage/L01-field-guide.md) về cách ưu tiên hợp đồng phiên bản đích và chọn ca phân biệt được các cách làm. Giữ bản skill v0.3.1. Dừng nhánh ví dụ ở đây. Nếu một tác vụ thực cho thấy agent nhận đúng yêu cầu nhưng chọn sai phương án, lưu lại yêu cầu, lựa chọn sai và hậu quả để định vị phần còn thiếu.
