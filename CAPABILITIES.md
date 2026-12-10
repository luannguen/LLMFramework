# K-LLM — chỉ dẫn năng lực code hiện có
Chỉ là locator có nguồn, không phải code, không là inventory đầy đủ, không thay current source hoặc runtime.
## CAP-WORK-CONTEXT
- intent: tiếp tục xuyên phiên, khôi phục checkpoint đúng miền, tạo đề xuất cập nhật checkpoint.
- existing: tools/context.js — resume(io,r), plan(io,r), validate(c,w); đọc checkpoint và MID, trả packet hoặc đề xuất file; không tự thực hiện action hoặc tự ghi Git.
- contract locator: tools/CONTEXT.md; checkpoint schema v1; resume có optional domain/workId/maxChars. Không dùng focus sai miền.
- source: main@6a60db835789595e443eedc8431e4f76dfdc9db6:tools/context.js blob 7f652236332b9874fc73550298281ebe31c0ae30; tools/CONTEXT.md blob 91d3f1b8f6e4d1ad1b07b576aabc391914fe07bb. Đã kiểm file/source 10/12/2026; live resume đã có evidence M22 D-0013. Chỉ xác nhận source tại snapshot, không xác nhận deployment.
- reuse: trước khi đề xuất helper resume/checkpoint mới, kiểm capability này; đọc symbol hoặc contract đủ dùng tại revision đích; nếu không tương thích thì LLM tự quyết định extend/separate. Không cần đọc toàn codebase.
Nguồn: Git source ghim trên; D-0010, D-0013.
## CAP-KNOWLEDGE-RECALL
- intent: tìm memory record, xem chọn lọc MID, đọc section, chuẩn bị consolidation, kiểm memo.
- existing: tools/recall.js — recall, midView, section, planMid, memoRecall, recallMany, preflight, refreshMid; caller chọn address theo ngữ nghĩa. Không là semantic search engine tự động, không tự commit; không dùng cho khôi phục work checkpoint thay context.js.
- contract locator: tools/RECALL.md. Exact address + revision/freshness/guard; source mới cần CHECK; không dùng read thành quyền ghi.
- source: main@3ae5403c6cae2d7db04d289ec6d3dfc9f8475cf0:tools/recall.js blob e089df288deb0b199007702f48392d77952b760c; tools/RECALL.md blob 160e4e6bb9fe19d21c1bb9ab11af3b37256eff78. M25 D-0016; local adapter shares core, no network/write, not host-verified. Đã kiểm file/source 10/12/2026.
- reuse: kiểm modes hiện có trước khi viết tool retrieval mới; chỉ đọc source liên quan nếu task cần sửa hoặc kiểm hành vi. Không cache locator khi target ref/blob không khớp mà chưa review.
Nguồn: Git source ghim trên, D-0008, D-0012. Không xác nhận toàn bộ codebase hay runtime.
