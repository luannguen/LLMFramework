# LLMFramework — Memory-first

Hệ thống phụ trợ nhận thức cho LLM có sẵn. Mục tiêu là duy trì trí nhớ xuyên phiên, truy xuất tri thức có chọn lọc, tích lũy kinh nghiệm và tự hiệu chỉnh nhận thức để giải quyết công việc hiệu quả hơn. Không xây lại bộ máy suy luận của LLM.

**Bắt đầu tại [MEMORY.md](MEMORY.md).** Đây là điểm vào của trạng thái hiện hành. [AGENTS.md](AGENTS.md) quy định cách sử dụng. [memory/INDEX.md](memory/INDEX.md) định tuyến đến bộ nhớ dài hạn.

Hướng nghiên cứu cũ L01/L02 được bảo toàn tại [archive/l01-s68](https://github.com/luannguen/LLMFramework/tree/archive/l01-s68), cố định ở commit `8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb`. Không tiếp tục roadmap hoặc pilot cũ theo mặc định. Truy xuất thành quả cũ khi có nhu cầu thực tế.

Chỉ main là nhánh phát triển hiện hành. Bản file-first đang được sử dụng thử, chưa có bảo đảm tự nạp trong mọi client hoặc bằng chứng cải thiện chất lượng LLM. Không mặc định cần database, embedding, runtime hay agent phụ.

Repo công khai: không lưu secrets, dữ liệu cá nhân, dữ liệu khách hàng hoặc tài liệu không được phép công bố.
