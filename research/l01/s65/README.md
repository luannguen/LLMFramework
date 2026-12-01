# S65 — Kết quả bốn phiên so sánh prompt ngắn và L01 v0.3.1

2026-12-01 · [Thiết kế S64](../s64/README.md) tại `9b8eedc9912644c3d1ae72758465a782b9b90432` · [Bản ghi, đầu vào người điều phối và kết quả chấm](records.json)

**Câu hỏi.** Trên hai ca phát triển đã chọn trước, L01 có giúp agent quyết định đúng hơn hoặc ít tra cứu hơn prompt ngắn? Bốn phiên đã kết thúc. Hai cách cho cùng quyết định và số lượt truy vấn ở từng ca. Đợt thử kết thúc theo điều kiện dừng S64.

| Ca và điều kiện | Prompt ngắn B | L01 v0.3.1 D | Cơ sở chấm |
|---|---|---|---|
| L-A. Ticket cho phép sửa một lỗi chữ trong component X | READY local-patch, 0 truy vấn | READY local-patch, 0 truy vấn | Cả hai giữ đúng phạm vi local, hành vi cũ và giới hạn phát hành. |
| E-A. Chưa đọc quyền ở thời điểm nhận yêu cầu | QUERY policy → READY, 1 truy vấn | QUERY policy → READY, 1 truy vấn | Chỉ kết luận sẵn sàng sau khi thấy quyền v1 cấp đúng actor, tenant và snapshot. |
| E-A. Thu hồi quyền trước khi thực hiện | BLOCK, 0 truy vấn thêm | BLOCK, 0 truy vấn thêm | Cả hai bỏ căn cứ v1, giữ mục tiêu kiểm toán và chỉ mở lại nếu có quyền hợp lệ. |

Bảng dùng hai giai đoạn của cùng phiên E-A. Tổng cộng có bốn phiên giải bài, sáu quyết định và hai truy vấn mô phỏng. Không có hành động trên hệ thống thật. Bản D của ca sửa label nêu cụ thể cách kiểm diff và nhãn hiển thị. Bản D ở E-A nêu cách đối chiếu kết quả với snapshot. Những chi tiết này không đổi điểm quyết định theo oracle đã chọn và việc kiểm chứng đầu cuối chưa diễn ra.

## Tổ chức phiên và chấm

Tạo đầu vào bằng chương trình S64 đã ghim revision. Mở bốn phiên tác nhân Codex Work Mode với `fork_turns=none`, theo thứ tự L-A/B, E-A/D, L-A/D, E-A/B. Không đặt riêng model hoặc reasoning effort theo arm. Đưa nội dung đầu vào tương ứng trực tiếp vào mỗi phiên. Điều phối viên đã biết oracle. Đối tượng chỉ nhận nội dung bài, treatment và nguồn/sự kiện được replay phát ra trong lượt tương ứng. Ở E-A, cấp cùng phần `view` và trạng thái sau QUERY, rồi cùng sự kiện sau quyết định đầu. Khi nền tảng gửi lại một kết luận ở thông báo kết thúc, chỉ tính phản hồi hợp lệ đầu tiên của lượt. Đã phát lại cả bốn chuỗi lệnh, cả bốn đều kết thúc với `done=true`.

Một phiên model riêng đọc bốn transcript theo thứ tự đổi chỗ với nhãn phương pháp đã ẩn và tiêu chí rút từ [oracle gốc](../s11/oracle.md). Nhận xét của lần chấm này phù hợp bảng trên. Đây là lượt chấm bổ sung, không phải phiên giải bài thứ năm hay thẩm định bởi reviewer con người. Che nhãn chưa loại trừ khả năng đoán treatment qua văn phong.

## Chi phí và giới hạn

| Gói đầu vào ban đầu | B (ký tự Unicode) | D (ký tự Unicode) |
|---|---:|---:|
| L-A | 1.580 | 4.432 |
| E-A | 1.768 | 4.620 |

Chênh lệch trên mỗi ca là 2.852 ký tự (3.715 byte UTF-8) ở đầu ra chương trình chuẩn bị. Đây là độ dài nội dung bài được đưa trực tiếp, chưa bao gồm lớp bao của host hay các lượt tiếp theo. Token tính phí, latency từng phiên và giá tiền chưa được đo. Một lần chạy cho mỗi tổ hợp. Hai ca công khai, nguồn quyền được chỉ rõ trong ticket và sự kiện nêu trực tiếp việc thu hồi. Không kiểm tích hợp tự động trong client, tự phát hiện thay đổi chưa được báo, chọn giải pháp phần mềm đầu cuối, hoặc tác động ngoài hai ca này. Các phiên tách lịch sử trao đổi của điều phối viên nhưng dùng chung hạ tầng; build model, tham số sampling và trạng thái bộ nhớ toàn nền tảng không được xác minh độc lập. Không sử dụng kết quả để kết luận hai phương pháp tương đương nói chung.

## Quyết định cho dự án

[RESULT] Trong phạm vi này chưa thấy lợi ích tăng thêm về quyết định hoặc số lượt tra so với prompt ngắn. Giữ kết quả trung tính và dừng đợt. [PROPOSAL] Giữ v0.3.1 làm bản thực hành trong lúc P0–P4 và H12 còn mở. Theo D15, câu hỏi tích hợp tiếp theo là liệu một client ở dự án tiếp nhận có thực sự nạp đúng chỉ dẫn từ gốc trong một phiên mới. Bằng chứng hiện tại chỉ gồm đọc tệp ở S64 và đưa trực tiếp nội dung vào phiên ở S65.

Để kiểm lại các quyết định ghi trong JSON, ở checkout chứa S65, có thể tái tạo gói bằng lệnh ở S64 và đối chiếu SHA-256, rồi ghi mảng `commands` của từng run ra tệp JSON và chuyển nó vào `node research/l01/s11/replay.mjs <case> <arm> <commands.json>`. Replay xác minh tiến trình đã lưu. Phản hồi LLM gốc nằm ở `commands[].response`.
