# MEMORY — M25
Cập nhật: 2026-12-19. Trạng thái hiện hành, không phải bằng chứng độc lập.

## Mục tiêu
LF bổ trợ LLM bằng Context, Project và Learning Memory (MODEL §1); native-first, file-first. LLM tự quyết định, LF lưu delta dự án, capability, nguyên lý và bằng chứng. Retrieval có chọn lọc; evolution gồm học, sửa, hợp nhất, quên.

## Trạng thái
- Main điều phối, không merge domain/archive; ASM/1, ALG/1, MEMO/1, CASE/1, GEN/1 giữ nguyên. D-0001..D-0016 theo scope; M24 kiến trúc chức năng, M25 sửa hồi tưởng/ghi dựa Blind Test 01: preflight, recallMany, refreshMid; không runtime tự động.
- LLM-M18 done trong phạm vi trên; VENA-PRODUCT reported_pending. Focus VENA-MARKET (chuyển theo yêu cầu chủ dự án): Maps-first, QR/TMĐT/bán trước, miễn phí access, giao dịch, farm dòng tiền ở memory/vena:MARKET.md; đề xuất CTO chưa duyệt BGĐ, Base44 chưa audit. Không tự resume ngoài scope.
- MID v1: 8 entries/4 active/4 routes/2 memo/6000 ký tự. Giữ source/revision và review; không nạp lại toàn kho.
- Open: gate bắt buộc theo hợp đồng Agent, chưa cưỡng chế mọi Git write; local adapter cần nghiệm thu trên Antigravity. Chưa nghiệm thu chat ngoài Project, transfer độc lập, token/latency, auto-load/reset vật lý, enforcement/ghi đồng thời. Portable manual M19; GitHub private theo CHECK 10/12, nhánh không phải ACL. GeneX benefit do chủ dự án báo; không chạy benchmark tổng thể.

- VENA/Base44: 7 CASE mới về Maps-first, Assistant, Commerce Eligibility, Product Projection, LO, nghiên cứu Intent-driven No UI và QR-as-Intent (CTO nghiệm thu login/flight, yêu cầu toàn VENA đăng nhập; enforcement chưa thực hiện; spec QR-INTENT-01 draft PR #7 cần đồng bộ chính sách) tại memory/vena:CASES.md (15/12); source ZeroResidue/multishop, các gate còn mở. Đọc MAP theo intent; không tự resume focus khác.

- **FMS Model Foundry (FMF)** · `FMS-FOUNDRY` · mốc “Có thể” 19/12/2026. Khi tiếp tục FMF hoặc nghiên cứu mini model nghiệp vụ, dùng checkpoint theo mã này và [hồ sơ](https://github.com/luannguen/LLMFramework/blob/memory/llm/FOUNDRY.md) trên `memory/llm`. Tầm nhìn, 9 gói thử, phản ví dụ và câu hỏi mở. Giữ riêng với công việc VENA đang theo dõi.

## Điều hướng
Đọc [AGENTS](AGENTS.md), rồi khi cần [MID](memory/MID.json) → [INDEX](memory/INDEX.md) → MAP/record. [RECALL](tools/RECALL.md), [CONTEXT](tools/CONTEXT.md), [ChatGPT](tools/CHATGPT.md). [D-0016](memory/decisions/D-0016.md) là delta M25; lịch sử ở INDEX/Git.
