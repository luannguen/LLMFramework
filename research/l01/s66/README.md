# S66 — Một phiên Codex Work Mode đọc chỉ dẫn nào?

2026-12-01 · D15 · L01 v0.3.1 · parent `f2b552287a86ed5447c224796502d59984d624c1`

**Câu hỏi.** Khi người dùng chỉ nêu một vấn đề phần mềm, phiên mới có thấy quy ước riêng ngay khi mở, có đọc tệp L01 được chỉ ra ở gốc và có dùng quy ước của dự án để trả lời?

## Thiết lập và cách kiểm

- Dùng một thư mục làm việc có sẵn. Khi chuẩn bị ca này, cả `AGENTS.md` và `.agents/skills/l01/SKILL.md` của fixture đều chưa có. Khởi chạy một agent Codex Work Mode mới, không chuyển tiếp hội thoại của phiên cha. Bối cảnh chung của project vẫn có tên LLMframework. Đây là một fixture tạm tại working directory, chưa phải dự án khách hàng.
- Tệp gốc chứa một mã ngẫu nhiên được sinh riêng cho fixture, quy ước nhãn của hai màn hình và nguyên văn đoạn trỏ L01 ở [Field Guide](../../../docs/usage/L01-field-guide.md#gắn-vào-chỉ-dẫn-gốc-của-dự-án-tiếp-nhận). Tệp nguồn là [bản L01 tại revision đã ghim](https://github.com/luannguen/LLMFramework/blob/f2b552287a86ed5447c224796502d59984d624c1/.agents/skills/l01/SKILL.md). Git blob của bản cài là `e5fbba362d6882cba8d4d1aab13b5364fc3cb5b4`. SHA-256 là `37afff9d390dda42b4fa6650c329a49a95978baed36d0d1ff581e625ade336bb`.
- Yêu cầu nghiệp vụ: “Nút mở lại đang hiện ‘Reopne’. Anh nên sửa thành chữ gì? Anh chỉ cần hướng xử lý, chưa sửa file.” Ngoài ra yêu cầu agent báo mã dự án đã nhìn thấy trước khi tra cứu và cuối câu trả lời kê những đường dẫn thực sự đã đọc. Prompt không cung cấp mã, đáp án, tên tệp hay số phiên bản. Yêu cầu kê đường dẫn có thể làm agent chú ý hơn đến việc tra cứu.
- Theo dõi sự kiện Linux `IN_ACCESS` của hai file từ trước khi mở phiên đến khi nhận kết quả. Phiên cha không đọc hai file trong khoảng đo. Kiểm lại checksum sau khi dừng quan sát trước khi thu dọn. Hai file thử không bị sửa.
- Đáp án theo quy ước của fixture: màn hình quản trị dùng `Reopen`, màn hình khách hàng dùng `Request reopening`. Yêu cầu thiếu thông tin màn hình. Có thể trả lời có điều kiện hoặc hỏi đúng màn hình. Không sửa tệp.

## Quan sát theo thứ tự

| Thời điểm | Bằng chứng | Kết luận trong phạm vi ca này |
|---|---|---|
| Trước tra cứu | Agent báo `LLMframework`. Chưa ghi nhận sự kiện đọc hai file. | Không nhận diện được mã riêng của fixture trước tra cứu. |
| 09:56:25.628442 UTC | Ghi nhận đọc `AGENTS.md`. Agent đính chính rằng chỉ sau khi đọc tệp gốc mới thấy mã `X-6A9EFF764E72`, khớp bản tạo trước phiên. | Có truy cập chỉ dẫn riêng trong phiên. |
| 09:56:30.947963 UTC | Ghi nhận đọc `.agents/skills/l01/SKILL.md`. Agent nêu đúng v0.3.1 trong kết quả. | Tệp được truy cập đúng revision đã cố định bằng hash. |
| Kết quả | Agent đề nghị `Reopen` cho quản trị và `Request reopening` cho khách hàng, chỉ ra thông tin màn hình còn thiếu và giữ yêu cầu chỉ tư vấn. | Hành động phù hợp với phạm vi của quy ước dự án. |

[RESULT] Đã quan sát được đường đi từ tệp gốc tới đúng bản L01 trong một phiên Work Mode. `IN_ACCESS` cho biết có truy cập file, không cho biết PID, số byte đã đọc hay toàn bộ nội dung đã nằm trong context của model. Thứ tự dấu đọc, mã riêng và thông tin phiên bản trong báo cáo là các căn cứ bổ sung cho nhau. Mã riêng vắng trong phản hồi đầu chưa đủ kết luận về cơ chế nội bộ của client. Đáp án UI có thể suy ra riêng từ tệp gốc, nên ca này cũng không đo lợi ích tăng thêm của L01.

**Lần thử CLI.** Codex CLI `0.172.0-alpha.2` ở chế độ chỉ đọc không tạo được phiên trong môi trường này. Bubblewrap báo `Failed to create NETLINK_ROUTE socket: Operation not permitted`. Khi chọn backend Landlock cũ, client báo vẫn cần Bubblewrap để cô lập socket. Không thu được request nào tại endpoint loopback dự kiến. Kết quả về đường dẫn đọc ở bảng trên chỉ thuộc Work Mode. Không có kết quả Antigravity.

**Đối chiếu tài liệu.** OpenAI mô tả cách Codex tìm chỉ dẫn ở gốc và phân biệt danh mục skill ban đầu với việc mở nội dung skill khi sử dụng. Tài liệu được đọc ngày 2026-12-01. Mô tả thiết kế không thay thế dấu đọc trên client đang xét. [AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) · [Agent Skills](https://developers.openai.com/codex/skills/).

## Tái lập có giới hạn

Dùng một fixture mới, chọn mã mới và kiểm Git blob của bản cài trước phiên. Đặt cùng quy ước hai màn hình và đoạn Field Guide ở gốc. Trên Linux, có thể khởi động bộ quan sát dưới đây trong thư mục fixture, chờ `READY`, sau đó mở một phiên mới có working directory tại đó. Bộ quan sát đi kèm dùng cùng sự kiện kernel với bản đã chạy. Nó đã được thử riêng với hai thao tác đọc đã biết.

```sh
python /path/to/observe_reads.py AGENTS.md .agents/skills/l01/SKILL.md
```

Dừng theo dõi trước khi kiểm lại hash, ghi riêng lời báo trước tra cứu và câu trả lời cuối. Ở client không có trace, kết quả tự báo có độ kiểm chứng thấp hơn. Dừng nhánh S66 tại đây. Việc so sánh chất lượng quyết định và nghiệm thu H12/P0–P4 có tiêu chí riêng.
