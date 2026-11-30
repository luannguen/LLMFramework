# S38 — Dừng vòng lặp pilot thủ công, chuyển sang bản thực hành
2026-11-30 | L01/H12 OPEN

[OBS] Chủ dự án phản ánh quá nhiều lượt kiểm tra, hỏi khi nào xong. Việc yêu cầu lặp A/B/D và chuyển tiếp moderator nhiều lượt đang tạo gánh nặng trực tiếp cho người dùng. Không có đo thời gian hoặc chi phí định lượng. Các kết quả L-A và E-A đã đủ cho nhận định giới hạn rằng những hành vi cơ bản đã xuất hiện trong baseline; không đủ kết luận L01 tốt hơn, tương đương hay vô ích.

[PROPOSAL / operational choice] Tạm dừng việc yêu cầu owner làm moderator. E-B dừng tại S37, giữ nguyên ba trace phase 0 chưa quyết định; PAUSED_NOT_COMPLETE ở cấp kế hoạch, không sửa raw records, không đánh dấu fail/pass hoặc hủy nghĩa vụ kiểm chứng. L-B, D-pair, independent review còn pending. Không thêm test tương tự chỉ để hoàn tất danh sách; không dùng assistant biết oracle làm subject độc lập. Không xem phản ánh của user là approval freeze/product architecture.

[RESULT] Deliver một bản prompt thực hành L01 v0.1 trong docs/usage/L01-field-guide.md, dẫn xuất từ canonical foundation và D S12, bỏ interface giả lập, giữ tỷ lệ thuận, ground, materiality, validation, action-relative readiness và revision. Đây là artifact dùng được trực tiếp, chưa chứng minh hiệu quả. Không tạo nguồn định nghĩa cạnh tranh, code, engine, operator, metric hay kiến trúc mới.

Next: áp dụng bản thực hành cho một yêu cầu phần mềm cụ thể có context được phép, ưu tiên kết quả thực tế; nghiên cứu song hành từ failure thực tế nếu material. Không yêu cầu user tiếp tục các chat Gemini hiện tại. Chỉ mở lại pilot khi có câu hỏi quyết định rõ, phương án giảm burden, quyền/chi phí phù hợp hoặc owner muốn tiếp tục. Mục tiêu nghiên cứu không đổi; không đặt deadline giả cho nghiệm thu. Working draft usable now, formal acceptance OPEN.
