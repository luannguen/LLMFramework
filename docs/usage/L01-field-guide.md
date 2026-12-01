# L01 — Hướng dẫn sử dụng thực tế (v0.3.1, working draft)
2026-12-01 | S38–S66 | Dẫn xuất vận hành từ [Problem Foundation](../foundation/L01-problem-foundation.md), không thay thế nguồn chuẩn. Chưa nghiệm thu, không phải kiến trúc sản phẩm hay kết luận L01 vượt baseline.

## Prompt áp dụng trực tiếp cho coding agent
[Nguồn hướng dẫn vận hành duy nhất — SKILL.md](../../.agents/skills/l01/SKILL.md), gói thực hành v0.3.1. Prompt S38 được chuyển vào skill ở S40; S50 bổ sung hướng dẫn discovery/composition dựa trên S45–S49. S60 tích hợp bài học A1–A4 và S57–S59 về dependency, memory và selective learning. Bản cũ giữ trong Git history; không duy trì hai bản sao, không thay treatment D S12.

## Cài vào Antigravity hoặc agent tương thích
- Copy riêng thư mục `.agents/skills/l01/` từ repo này vào thư mục dự án cần làm việc, giữ đường dẫn `.agents/skills/l01/SKILL.md`. Không cần clone toàn bộ LLMFramework vào dự án đích, không ghi đè skill cùng tên nếu chưa xem khác biệt.
- Trong Antigravity App/CLI, có thể gọi `/l01` kèm yêu cầu thực tế sau khi skill được nhận diện. Với giao diện khác, yêu cầu agent đọc và áp dụng file SKILL.md. Xem [tài liệu Antigravity](https://antigravity.google/docs/skills) về cơ chế khám phá và kích hoạt. Workspace scope được chọn để không thay đổi toàn bộ dự án khác trên máy.
- Không cần API key riêng, script cài đặt, runtime LLMFramework hoặc dữ liệu từ repo nghiên cứu. Nếu agent không hỗ trợ Skills, copy phần Markdown sau frontmatter làm hướng dẫn trong chat. Khi nâng cấp, cập nhật từ cùng một file chuẩn; kiểm tra thay đổi trước khi thay bản đã cài.
- Gói tương thích cấu trúc cơ bản theo [Agent Skills specification](https://agentskills.io/specification), tham chiếu ngày 2026-11-30. Chưa chạy trên Antigravity thực tế; việc tự kích hoạt và tuân thủ phụ thuộc client/model.

## Gắn vào chỉ dẫn gốc của dự án tiếp nhận

Đặt bản L01 đã chọn tại `.agents/skills/l01/SKILL.md`, rồi thêm đoạn sau vào tệp chỉ dẫn gốc mà công cụ của dự án thực sự nạp (ví dụ `AGENTS.md`). Giữ các chỉ dẫn hiện có của dự án tiếp nhận. Với client chỉ nhận nội dung chat, dùng cách cung cấp trực tiếp ở mục trên. Ghi revision của bản đã đưa vào khi cần tái lập quyết định.

> Khi xử lý yêu cầu phần mềm, đọc `.agents/skills/l01/SKILL.md` để xác định mục tiêu, căn cứ và hành động đã đủ điều kiện. Lấy quy tắc nghiệp vụ, nguồn dữ liệu, quyền công cụ và tiêu chí phát hành từ dự án này. Nếu còn thiếu một quyết định thuộc chủ dự án, nêu rõ quyết định đó.

Đầu vào của L01 là yêu cầu cùng bối cảnh được phép sử dụng. Đầu ra hữu ích là mục tiêu đã hiểu, căn cứ còn hiệu lực, điều còn thiếu có thể đổi quyết định và bước tiếp theo với cách kiểm chứng. Một việc đơn giản có thể chỉ cần một câu trả lời. Khi thực thi, môi trường của dự án tiếp nhận kiểm soát quyền và phê duyệt. [S64](../../research/l01/s64/README.md) đã kiểm đường dẫn, phiên bản và việc bảo toàn nội dung chỉ dẫn cũ trong hai thư mục mẫu. Trong [một phiên Codex Work Mode ở S66](../../research/l01/s66/README.md), agent mở tệp gốc, đọc đúng bản L01 v0.3.1 rồi trả lời theo quy ước giao diện của dự án. Phiên đó chỉ nhận ra mã riêng của dự án sau khi tra cứu. Khi bàn giao sang client mới, có thể kiểm tra một lần qua lịch sử đọc tệp và revision của bản cài. Nếu phiên chưa đọc tệp, yêu cầu đọc trực tiếp đường dẫn trên rồi tiếp tục công việc. Chỉ cần kiểm lại khi đổi client, cấu hình hoặc có dấu hiệu dùng sai bản.

## Cách dùng
Dùng skill đã cài hoặc phần Markdown của SKILL.md cùng yêu cầu thật và context được phép. Áp dụng tỷ lệ thuận rủi ro; không cần chạy A/B/D mỗi lần. Đây là prompt thực hành mới, không phải treatment D S12; không gộp kết quả thực hành với pilot cũ. Không đưa dữ liệu riêng tư vào repo công khai.

Ví dụ sử dụng cho một task nhiều phần: yêu cầu agent áp dụng /l01 vào yêu cầu thật; tìm và đọc contract các capability có sẵn; ghép phần phù hợp theo điều kiện đầu vào/đầu ra, quyền và tác động; bổ sung đúng gap còn thiếu, kiểm acceptance đầu cuối. Không cần in một plan nhiều tầng cho task đơn giản. S50 minh họa composition bằng việc cập nhật skill hiện có rồi dùng lại helper checkpoint của repo để xuất bản; chưa phải client activation hoặc benchmark.

## Điều kiện đánh giá trong công việc
Dùng task thật có phạm vi/acceptance rõ, kiểm chứng kết quả bằng test/review/observation phù hợp. Ghi ngắn khi L01 giúp tránh làm sai bài toán, tái sử dụng, hoặc gây trì hoãn không cần thiết; giữ cả kết quả âm. Khi có lỗi material, phân biệt model capability, evidence/context, phương pháp, tool/enforcement trước khi quyết định bổ sung. Chỉ mở thực nghiệm riêng nếu cần phân biệt nguyên nhân hoặc quyết định build/reuse/no-build. Đây không phải yêu cầu người dùng chạy thêm một loạt test thủ công.

## Khi bàn giao sang bước chọn giải pháp

Với yêu cầu “lọc đơn đã thanh toán, trang 2 đơn”, hãy làm rõ **trang của tập dữ liệu nào**. Nếu trang đang hiển thị có đơn 1 đã thanh toán và đơn 4 chưa thanh toán, lọc ngay trên trang trả [1]. Nếu người dùng muốn hai đơn đã thanh toán đầu tiên của tenant, kết quả trên cùng dữ liệu là [1, 8]. Một ví dụ đầu vào/đầu ra có thể phân giải yêu cầu. Khi tài liệu hiện hành đã xác định kết quả, lấy đó làm căn cứ.

Bàn giao kết quả mong muốn cùng ràng buộc có thể đổi lựa chọn. Người chọn giải pháp kiểm tra phiên bản đang dùng, khả năng có sẵn và cách kiểm chứng. Với mục tiêu [1, 8], phiên bản mới trong ví dụ đã có hàm phù hợp. Phiên bản cũ cần đọc qua trang tiếp hoặc cần quyền đổi truy vấn nếu có trần một lượt đọc. Nếu vướng giới hạn, trả về đúng giới hạn cần làm rõ và giữ lại phần mục tiêu đã xác định. Xem [đối chiếu hai phiên bản ở S61](../../research/l01/s61/README.md).

Khi đi từ một issue cũ tới quyết định dùng thư viện, kiểm tra hợp đồng đã phát hành cho phiên bản đích. Để chọn giữa hai cách làm cùng đúng trên dữ liệu thông thường, dùng đầu vào khiến chúng có thể trả kết quả khác nhau. Nếu hợp đồng quy định cách báo lỗi, so cả kiểu lỗi. Xem [ca chọn hàm chuẩn Python ở S63](../../research/l01/s63/README.md).

## Điểm dừng

Nếu bước kế tiếp là nghiên cứu thêm một phương pháp hoặc thử thêm một vòng, hãy hoàn thành câu “Nếu thấy X thì mình sẽ làm gì khác cho mục tiêu ban đầu?”. Với nghiên cứu mở, X có thể là bằng chứng giúp phân biệt hai cách giải thích. Nếu kết quả khả dĩ đều dẫn đến cùng bước đi và đã đáp ứng các kiểm tra bắt buộc, dừng nhánh và thực hiện bước đó. Khi có dữ kiện mới làm mất căn cứ, mở lại đúng phần bị ảnh hưởng.

Ví dụ, khi mục tiêu là có hướng dẫn L01 để dùng thử, có thể bàn giao bản nháp và ghi rõ giới hạn. Nếu mục tiêu là chứng minh hiệu quả so với đối chứng, bằng chứng độc lập còn thiếu. Quyết định dừng pilot thủ công giữ nguyên câu hỏi nghiệm thu đó. Xem [quyết định S38](../checkpoints/L01-S38.md).

Đầu ra sử dụng được là bản hướng dẫn này; không đòi hoàn thành mọi giả thuyết mới được thử trong công việc có kiểm soát. Nghiệm thu L01 chính thức vẫn cần quyết định owner và bằng chứng theo [Evaluation](../foundation/L01-evaluation.md); chưa xác nhận H12. Nếu không thấy giá trị bổ sung, giản lược hoặc dùng phương pháp hiện có. Không tự chọn runtime/stack hoặc bắt đầu L02. Không dùng prompt làm thay thế hard authorization gate.
