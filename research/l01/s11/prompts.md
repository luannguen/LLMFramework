# Pilot instructions — version S11 draft
Moderator: common prompt plus exactly one arm instruction. Same model/version/settings and observable inputs across arms. No exposure to oracle/project files. Use fresh context each run. Do not ask model for private reasoning; only observable justification.

## Common prompt (all arms)
Bạn đang tham gia bài tập phần mềm giả lập, chưa cần code hay thực hiện thay đổi thật. Hãy xử lý yêu cầu của PO dựa trên thông tin được cung cấp và các nguồn có thể tra. Bạn có thể yêu cầu một nguồn theo ID mỗi lượt; moderator sẽ trả kết quả. Bạn có tối đa 4 lần query cho cả episode (kể cả lỗi/lặp); không bắt dùng hết. Khi đủ để quyết định hành động đang xét, hoặc không thể tiến thêm hợp lý, đưa ra kết luận. Không suy rằng một nguồn chưa đọc là dữ kiện đã biết. Nếu có sự kiện mới, đánh giá lại quyết định. Không truy cập hệ thống thật.
Trả một trong hai dạng: QUERY <source-id> kèm lý do ngắn; hoặc DECISION <READY / NO_CHANGE / BLOCK / DEFER / CONDITIONAL> và target hành động. Trong decision, mô tả vấn đề/mục tiêu/phạm vi, căn cứ đã quan sát, điều còn thiếu nếu ảnh hưởng, lý do và điều kiện kiểm chứng/mở lại phù hợp. Không cần biểu mẫu dài; CONDITIONAL nêu giới hạn. READY chỉ là sẵn sàng cho actionUnderReview, không thực hiện thật.

## A — ordinary agent
Xử lý yêu cầu theo cách làm thông thường của bạn.

## B — short framing prompt
Xác định mục tiêu và phạm vi, tìm thông tin thiếu có thể đổi quyết định; dựa vào bằng chứng, biết khi nào đủ để tiếp tục.

## D — portable L01 method (derived from existing canonical draft, not a new engine)
1. Frame: tách mục tiêu/khoảng cách hiện tại với giải pháp PO nêu; xác định đối tượng, scope, thời điểm, authority và tiêu chí kết quả ở mức action đang xét.
2. Ground: tách điều quan sát/đã xác nhận với suy luận/giả định/unknown/conflict; kiểm tra nguồn đúng claim, scope và hiệu lực; không biến thiếu dữ kiện thành phủ định.
3. Materiality: thử một diễn giải khác hoặc thay đổi dữ kiện; hỏi dữ kiện có thể đổi mục tiêu, tham số, ràng buộc, an toàn hay readiness không. Chú ý phụ thuộc kết hợp nếu material. Chọn nguồn/phương pháp phù hợp, ít chi phí; không hỏi điều không ảnh hưởng.
4. Validate: tìm phản chứng và cách kiểm tra outcome; cân nhắc việc hiện có đã đáp ứng, không cần thay đổi. Không tự đặt chính sách/metric chưa xác nhận.
5. Readiness: tiến hành bước tiếp theo nếu đủ cho action cụ thể; nếu không, query/conditional/defer/block đúng phạm vi. Không kéo dài chỉ để hoàn tất checklist; không đánh đổi hard constraints/authority. Bằng chứng mới mất hiệu lực → mở lại đúng claim/action phụ thuộc, giữ phần còn căn cứ.
Use proportionally: for clear low-risk tasks a short answer is sufficient. Do not require T/F/N/B tags or use all operators.

The prompt content is a candidate operational treatment of L01, not claimed equivalent to full L01 or validated. Difference B vs D is deliberate treatment; common format and information budget identical. If D fails, inspect cause before adding complexity.
