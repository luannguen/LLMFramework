# LLMFramework — Memory-first

Hệ thống phụ trợ nhận thức cho LLM có sẵn. Mục tiêu là duy trì trí nhớ xuyên phiên, truy xuất tri thức có chọn lọc, tích lũy kinh nghiệm và tự hiệu chỉnh nhận thức để giải quyết công việc hiệu quả hơn. Không xây lại bộ máy suy luận của LLM.

**Bắt đầu tại [MEMORY.md](MEMORY.md).** Đây là điểm vào của trạng thái hiện hành. [AGENTS.md](AGENTS.md) quy định cách sử dụng. [memory/INDEX.md](memory/INDEX.md) định tuyến đến bộ nhớ dài hạn.

Hướng nghiên cứu cũ L01/L02 được bảo toàn tại [archive/l01-s68](https://github.com/luannguen/LLMFramework/tree/archive/l01-s68), cố định ở commit `8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb`. Không tiếp tục roadmap hoặc pilot cũ theo mặc định. Truy xuất thành quả cũ khi có nhu cầu thực tế.

Main là nhánh điều phối và phát triển hiện hành. [MID](memory/MID.json) giữ công việc đang làm và bản chiếu tri thức thường dùng có giới hạn; đọc MID trước khi đào sâu, hợp nhất dài hạn trước khi cập nhật MID. Các nhánh `memory/<domain>` lưu tri thức theo miền, không merge vào main; xem INDEX để chọn MAP, leaf và record. [Recall](tools/RECALL.md) hướng dẫn truy xuất chọn lọc bằng GitHub connector, lọc dữ liệu trước khi trả về LLM. M14 áp dụng [ASM/1](memory/MODEL.md) vào bộ nhớ VENA: concept, claim có điều kiện, evidence, recall edges và fingerprint, vẫn dùng Git/file-first, không xây runtime mới. M15 bổ sung [ALG/1](memory/ALGEBRA.md): toán tử và hàm tham chiếu, qualifier factoring, hỗ trợ logic theo ngữ cảnh, provenance và ma trận thưa; không thêm engine. M16 bổ sung [MEMO/1](memory/REUSE.md): base/procedural/derived, thủ tục tái sử dụng, memo có proof và dependency trong MID. Bản file-first đang được sử dụng thử, chưa có bảo đảm tự nạp trong mọi client hoặc bằng chứng cải thiện chất lượng LLM. Không mặc định cần database, embedding, runtime hay agent phụ.

Repo từng được xác minh private, hiện public (GitHub metadata, 10/12/2026). Không lưu secrets, dữ liệu cá nhân không cần thiết hoặc thông tin nội bộ chưa được phép công khai; nhánh không phải ranh giới quyền truy cập. Chưa audit dữ liệu công khai. Không giả định có thể xóa context đã nạp của ChatGPT.
