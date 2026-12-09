# MEMORY — M13

Cập nhật: 2026-12-10. Điểm vào trạng thái hiện hành trên main; không phải bằng chứng độc lập.

## Mục tiêu
Hỗ trợ LLM hiện có nhớ xuyên phiên, truy xuất đúng lúc, hiệu chỉnh và học kinh nghiệm; không xây lại suy luận. Giữ ngữ cảnh làm việc đủ nhỏ, có căn cứ.

## Quyết định hiện hành
- Main điều phối, archive chỉ tham chiếu. Xem [D-0001](memory/decisions/D-0001.md), [D-0002](memory/decisions/D-0002.md), [D-0003](memory/decisions/D-0003.md), [D-0004](memory/decisions/D-0004.md).
- Repo public đã xác minh ngày 10/12/2026; private là trạng thái lịch sử. Chưa audit phạm vi công khai; không lưu thêm dữ liệu nội bộ chưa được phép công khai. Nhánh memory/<domain> chứa MAP và leaf/record. Một nguồn hồi tưởng hiện hành; cạnh có điều kiện, không tự duyệt bắc cầu; không lưu secret, nhánh không tạo ACL.
- Đọc MEMORY trước, AGENTS; tiếp tục thì dùng MID.focus và checkpoint đúng work ID. Truy xuất dữ kiện qua MID trước, nếu thiếu/đến hạn/revision đổi hoặc cần nguồn thì đi INDEX → MAP → leaf/record → nguồn. Lọc trước khi trả packet. Không mặc định đọc cả kho.
- Nạp: hợp nhất dài hạn trước, cập nhật liên kết và bằng chứng, chọn bản chiếu MID, checkpoint công việc và MEMORY. Không ghi log vô hạn, không coi bộ nhớ là quyền thực thi.

## Trạng thái và bước tiếp theo
- VENA đã học từ sáu canonical và trao đổi; node ở memory/vena; phân biệt FMS với Base44, DRAFT với hiện trạng, không audit runtime. MID giữ 3 record VENA và việc VENA-PRODUCT còn reported_pending; giới hạn thử nghiệm 8 bản chiếu/4 việc/6.000 ký tự.
- recall.js: live precision, MID hit/long fallback; 8/8 test IO mô phỏng. context.js: resume/plan theo work ID, 11/11 test mô phỏng. M10 thử tiếp tục cùng chat; M11 khôi phục logic theo prompt bootstrap ở chat mới, P-FARM MID hit và Sales/CTV long fallback, đối chiếu canonical ký gửi DRAFT. Bằng chứng ở K-LLM, không đọc mặc định. M11 dùng connector thủ công, không benchmark script.
- LLM-MID đã done, action=null, không còn focus. Dừng phép thử, không tự mở rộng runtime. Next: chờ yêu cầu mới của chủ dự án; không tự chuyển sang VENA hoặc lặp kiểm thử. Nếu tiếp tục không có focus, áp dụng AGENTS/CONTEXT và không đoán việc.
- M12: báo cáo Antigravity độc lập được đối chiếu với GitHub; khôi phục trạng thái và 6/6 câu hồi tưởng khớp nguồn, phát hiện visibility lỗi thời. Giao thức đọc khả chuyển có điều kiện bootstrap; script Code Mode chưa chạy nguyên trạng ngoài ChatGPT. Truy xuất còn lặp, không đo token. Chi tiết tại K-LLM.
- M13: chủ dự án chưa cần xây công cụ; ưu tiên nghiên cứu khả thi và tối ưu mô hình. Đề xuất associative semantic memory: concept + qualified claim + evidence + typed routing edge; hash chỉ identity/integrity/dedup, không mang nghĩa hoặc giải nén. Thử nghiệm Python offline trên fixture giả: giữ 36/36 claim-source duy nhất, graph 6/6 tập dữ kiện khi seed/intent gán trước, giảm 51,75% byte so full-leaf nhưng ngang exact-record oracle. Dictionary có overhead ở packet nhỏ, không mặc định áp dụng. Nghiên cứu, số liệu, giới hạn và nguồn ở memory/llm → ASSOCIATIVE-MEMORY.md. Chưa thay schema/runtime.
- Open: kiểm chứng đối chứng LLM đọc/ghi biểu diễn compact, chống trùng ngữ nghĩa và liên kết có điều kiện trước khi nâng cấp kiến trúc. Chưa đo token thực, ghi xuyên client/đồng thời, auto-load hay context vật lý. Adapter chỉ khi có nhu cầu sau nghiên cứu; không tự mở tác vụ.

## Điều hướng
- [AGENTS.md](AGENTS.md): quy tắc.
- [memory/MID.json](memory/MID.json): focus, việc đang làm và bản chiếu chọn lọc.
- [tools/CONTEXT.md](tools/CONTEXT.md), [tools/context.js](tools/context.js): checkpoint/tiếp tục.
- [memory/INDEX.md](memory/INDEX.md), [tools/RECALL.md](tools/RECALL.md), [tools/recall.js](tools/recall.js): hồi tưởng.

Sau việc thực chất: lưu tri thức có giá trị và checkpoint mới, kiểm head, commit không force, đọc lại. Báo rõ nếu ghi lỗi.
