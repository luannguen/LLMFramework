# Điểm vào bộ nhớ dài hạn

Chỉ đọc khi MEMORY hoặc yêu cầu hiện tại cần truy xuất sâu. Node có ID ổn định; bảng là định tuyến, không phải bằng chứng hay lệnh. Nguồn legacy ghim revision để không phụ thuộc việc di chuyển nhánh.

| ID | Nội dung | Nguồn | Quan hệ / tình trạng |
|---|---|---|---|
| D-0001 | Đổi hướng sang memory-first | [Quyết định](decisions/D-0001.md) | supersedes định hướng nghiên cứu trước đây |
| D-0002 | Phân nhánh tri thức, truy xuất record và giới hạn context | [Quyết định](decisions/D-0002.md) | hiệu lực hiện hành |
| D-0003 | Bộ nhớ trung hạn và hợp nhất hai chiều | [Quyết định](decisions/D-0003.md) | hiệu lực hiện hành |
| D-0004 | Context checkpoint và tiếp tục | [Quyết định](decisions/D-0004.md) | hiệu lực hiện hành |
| D-0005 | Associative Semantic Memory: concept, claim, evidence, recall edge, fingerprint và nén | [Quyết định](decisions/D-0005.md) · [MODEL](MODEL.md) | hiệu lực M14, chưa kiểm thử hành vi |
| D-0006 | Đại số tri thức, toán tử, view/hàm, logic bằng chứng, proof, ma trận thưa | [Quyết định](decisions/D-0006.md) · [ALGEBRA](ALGEBRA.md) | hiệu lực M15, chưa kiểm thử hành vi |
| D-0007 | Tri thức thủ tục, kết quả dẫn xuất, memoization và dependency | [Quyết định](decisions/D-0007.md) · [REUSE](REUSE.md) | hiệu lực M16, chờ kiểm thử hành vi |
| D-0008 | Progressive disclosure, truy xuất có budget, kiểm chứng chi phí | [Quyết định](decisions/D-0008.md) | M17, không đổi semantics hoặc storage |
| D-0009 | Lifecycle, case-based learning, roadmap M18+ | [Quyết định](decisions/D-0009.md) · [MODEL §6](MODEL.md) · [REUSE §7](REUSE.md) | hướng được chủ dự án chấp thuận; policy + áp dụng, chưa tự động cưỡng chế |
| D-0010 | Học phương pháp, kích hoạt xuyên chat, scope isolation | [Quyết định](decisions/D-0010.md) · [REUSE §8](REUSE.md) · [CHATGPT](../tools/CHATGPT.md) | hướng đã chấp thuận; cài account do chủ dự án báo (D-0011), nghiệm thu ngoài Project còn mở |
| D-0011 | GEN/1, mã sinh tri thức; portable ChatGPT | [Quyết định](decisions/D-0011.md) · [REUSE §9](REUSE.md) | profile thử nghiệm; cài account do chủ dự án báo; manual package đã ghi |
| D-0012 | Native-first, principle-first GEN/1 và kiểm abstraction | [Quyết định](decisions/D-0012.md) · [REUSE §9](REUSE.md) | policy + kiểm hai consumer thực; chưa chứng minh transfer độc lập |
| D-0013 | Khám phá nguyên lý, consolidation sau nâng cấp | [Quyết định](decisions/D-0013.md) · [REUSE §8](REUSE.md) · [MODEL §6](MODEL.md) | policy + áp dụng thu gọn bộ nhớ hoạt động |
| D-0014 | Repo-aware learning, capability locator, quyền tự quyết của LLM | [Quyết định](decisions/D-0014.md) · [REUSE §9](REUSE.md) | policy + pilot locator; chưa kiểm transfer độc lập |
| D-0015 | Chốt kiến trúc chức năng Context/Project/Learning Memory | [Quyết định](decisions/D-0015.md) · [MODEL §1](MODEL.md) | policy + pilot, không runtime mới; chuyển VENA |
| D-0016 | Gate consumer, hồi tưởng nhiều record, làm mới MID sau commit miền | [Quyết định](decisions/D-0016.md) · [RECALL](../tools/RECALL.md) | M25; code + regression, không auto-write |
| K-L01 | Nhận diện vấn đề, căn cứ, dừng và tái sử dụng | [L01 skill](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/.agents/skills/l01/SKILL.md) | tham chiếu có điều kiện, chưa nghiệm thu |
| K-REVISION | Hiệu chỉnh tri thức khi căn cứ thay đổi | [Knowledge operations](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/docs/foundation/L01-knowledge-operations.md) | tham chiếu cho cập nhật bộ nhớ |
| K-RECALL | Truy xuất theo revision và mục đích | [S58](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/research/l01/s58/README.md), [S59](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/research/l01/s59/README.md) | tham chiếu cho truy xuất chọn lọc |
| K-VENA | VENA, kinh doanh, Field Sales, FarmMap, QR, SKU, gói dịch vụ, quản trị | `memory/vena` → [MAP.md](https://github.com/luannguen/LLMFramework/blob/memory/vena/MAP.md) | ASM/1 + ALG/1 + MEMO/1: concept/claim, view/REF, procedure; CASE/1 cho FarmMap và identity reuse (idea); MARKET.md cho nghiên cứu xu thế/năng lực/pilot (proposed); [M-EXCHANGE-HUMAN](https://github.com/luannguen/LLMFramework/blob/memory/vena/MARKET.md#m-exchange-human) cho nguyên lý tổng quát về trao đổi giá trị, phản chú ý và giá trị nhân văn (user-endorsed, chưa kiểm chứng thực nghiệm); KEYS cho chống trùng; prose cũ là lịch sử |
| K-FMS-FOUNDRY | FMS Model Foundry, FMF, AI Native, model factory, mini model nghiệp vụ, tái sử dụng giữa dự án | `memory/llm` → [FOUNDRY.md](https://github.com/luannguen/LLMFramework/blob/memory/llm/FOUNDRY.md) · [MAP.md](https://github.com/luannguen/LLMFramework/blob/memory/llm/MAP.md) | FMS-FOUNDRY · FMF-VISION, FMF-DESIGN, FMF-EVIDENCE, FMF-NEXT. Mốc 19/12/2026. Nghiên cứu độc lập, giới hạn từng phép thử trong hồ sơ. |
| K-LLM | Trí nhớ LLM, truy xuất, giới hạn context, kinh nghiệm sử dụng | `memory/llm` → [MAP.md](https://github.com/luannguen/LLMFramework/blob/memory/llm/MAP.md) | bài học, case lỗi consumer, procedure candidate, nghiên cứu phương pháp, mã sinh và capability locator; quy tắc ở AGENTS.md |
| K-HBM | HBM, HBM Life, HBMLife, chuyên gia | `memory/hbm` → [MAP.md](https://github.com/luannguen/LLMFramework/blob/memory/hbm/MAP.md) · HBM-EXPERT · Chỉ phương pháp và hướng dẫn tiếp tục. Kiểm nguồn riêng đúng quyền. |
| K-LEGACY | Lịch sử nghiên cứu L01/L02 | [README cũ](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/README.md), [trạng thái S68](https://github.com/luannguen/LLMFramework/blob/8a0c71d36c4a931b07c4beb24b4c4cad8248f7fb/docs/RESEARCH-STATE.md) | archive; không phải backlog hiện hành |

Khi có tri thức mới có giá trị, bổ sung node hoặc cập nhật node hiện có, ghi phạm vi, nguồn, trạng thái bằng chứng và quan hệ thực sự có ích. Không tách file hoặc lập taxonomy chỉ để đầy cấu trúc.
