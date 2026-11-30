# S39 — Thực hành L01: khôi phục đúng trạng thái dự án
2026-11-30 | parent d05b981a6e66239427c0527bfdb020b7f0de558c | L01 working draft / H12 OPEN

## Vấn đề và căn cứ
Task do assistant chọn: giảm nguy cơ tiếp tục nhầm công việc lịch sử và chi phí đọc ngữ cảnh khi đổi phiên. Chủ dự án đã phản ánh vòng kiểm tra kéo dài tại S38. Ở parent, RESEARCH-STATE.md dài 40961 JS UTF-16 code units, chứa nhiều hướng tiếp tục theo thời điểm, trong đó E-B được yêu cầu tiếp tục ở S37 nhưng đã tạm dừng tại S38. README và AGENTS yêu cầu đọc state, chưa phân tách rõ vùng handoff với lịch sử. Đây là nguy cơ cấu trúc có thể quan sát, không chứng minh đã gây lỗi hoặc tốn bao nhiêu token. Mục tiêu: agent biết action hiện hành, trạng thái pause, giới hạn và nguồn chuẩn mà không cần rà toàn bộ journal mỗi lần. Phạm vi docs của repo công khai, không sửa sản phẩm hoặc pilot.

## Lựa chọn và thực hiện
Dùng field guide v0.1: goal, evidence, materiality, reuse, readiness. So sánh (a) thêm state JSON/indexer hoặc engine, (b) viết bản tóm tắt thứ hai dễ lệch, (c) thêm handoff ngắn vào chính state hiện hành và chỉ rõ thứ tự đọc. Chọn (c): nhu cầu hiện tại là định tuyến thông tin, không có căn cứ cần engine. Thêm vùng handoff phía trên RESEARCH-STATE, đánh dấu lịch sử, chỉnh README/AGENTS chỉ dẫn phần cần đọc. D01–D12, toàn bộ lịch sử trước S39, điều kiện formal acceptance, hồ sơ thực nghiệm và field guide được giữ. Không sửa nội dung canonical foundation, không giả định H12 đúng.

## Acceptance thực tế
Kiểm tra bằng JS trong phiên này: chuỗi quyết định gốc và toàn bộ lịch sử gốc được chứa nguyên vẹn trong state mới; phần điều kiện kết thúc gốc vẫn ở cuối; current checkpoint và baseline đúng; README/AGENTS trỏ tới handoff, không mặc định tiếp tục Gemini. Link nội bộ được xác minh ở commit khi đọc lại file. Đây là kiểm tra thay đổi tài liệu cụ thể, không phải một vòng benchmark. Không đo token tiết kiệm, latency, hành vi agent độc lập. Outcome: có đường khôi phục hiện hành ngắn gọn hơn; không hứa agent luôn tuân thủ.
Next: sử dụng field guide trên task phần mềm cụ thể có acceptance và quyền phù hợp. Không mở thêm công việc tối ưu handoff nếu không có nhu cầu. E-B paused, L01/H12 open. Không chuyển L02, không xây runtime/engine.
