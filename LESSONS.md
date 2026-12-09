# K-LLM — kinh nghiệm thực tế (hợp nhất 2026-12-10)

## Khôi phục và học
- M01→M03: đọc GitHub theo chỉ dẫn, khôi phục mục tiêu, đọc sáu canonical VENA, phân biệt FMS với Base44, lưu và kiểm chứng đọc lại. Phân loại source/user report/proposed/unverified; không lấy hồi tưởng làm bằng chứng độc lập hoặc quyền thực thi.
- M04–M05: repo private, main điều phối và nhánh tri thức theo miền; nhánh không tạo ACL. Truy xuất QR/SKU: node cũ 6.163 ký tự; leaf packet 1.303; record packet 829, evidence 402; 5.475 ký tự điều phối không trả ra. URL branch mã hóa slash bị 400, dùng git/ref/heads/<branch> thành công. Nguồn: main c3e8685a95475b865944ab69555f33c0f6e5f74f.

## Bộ nhớ trung hạn
- M06 ngày 10/12: tạo bản chiếu từ 3 record dài hạn VENA đã commit, loại 1 lựa chọn địa chỉ trùng, 2 mục công việc; MID 2.712 ký tự. Các giới hạn thử nghiệm 8 entries/4 active/6.000 ký tự, review 7 ngày. Không coi review là hạn đúng của sự thật.
- Chạy đúng script từ GitHub main 537aa06831c70bdb79ff49d19b52c20d0b91086b. Live QR P-QR: MID hit, 5 lần gọi GitHub trong recall (3 file, 2 ref), không đọc INDEX/MAP/PRODUCT; packet 908 ký tự, evidence 402. Live P-LINK: miss, 8 lần gọi (6 file, 2 ref), long fallback, giữ [PROPOSED], packet 741, evidence 229. Không tính lần tải script để chạy; không so chất lượng hai câu hỏi như cùng một benchmark.
- 8/8 kiểm thử IO mô phỏng từ fixture GitHub: review_due, revision_changed, source_required, explicit_bypass, budget reject, duplicate key reject, unknown record reject, planMid dedup. Revision_changed là mô phỏng, không phải thay đổi ref live. requireSource chỉ báo cần truy xuất canonical tiếp, chưa tự đọc canonical. Nguồn script cùng revision ở trên.
- VENA MAP 6f256baf7d05ce628de18dca88f69b2382a7ef70 có 8 cạnh theo điều kiện và mức HIGH/MEDIUM; không tự duyệt đồ thị, chưa đo chất lượng xếp hạng. Semantic dedup/hiệu chỉnh do LLM thực hiện theo nguồn, code dedup theo địa chỉ.

## Giới hạn và cách cải tiến
- Không thể buộc xóa tool output/context đã nạp của ChatGPT; lọc trước khi trả dữ liệu, tạo packet nhỏ, nếu client kiểm soát input thì dùng request mới bỏ raw history. Chưa kiểm chứng phiên sạch, auto-load, token nội bộ, chất lượng tổng thể hoặc ghi đồng thời.
- Không ghi mọi log; giữ quyết định, bằng chứng, điều chưa biết, công việc chưa xong. Khi cần nâng cấp, thử theo nhiệm vụ thực tế và dừng khi đủ.

## Checkpoint ngữ cảnh theo công việc
- M08: MID.focus định tuyến work ID, checkpoint riêng giữ intent, dữ kiện chọn lọc, kết quả, bất định, refs và next action có tiêu chí. Chỉ ghi đè sau bước thực chất; khi hoàn tất đặt done, xóa focus; không ghi transcript hay tự cấp quyền. MID vẫn giữ trạng thái tổng; không sao chép toàn kho.
- Live trên main b7ce07392a23ad2630219ee8ff3c4ba22b3577b0: context.js resume chọn LLM-MID, packet 2.113 ký tự, 5 lần gọi GitHub trong resume (không tính đọc script/AGENTS), không đọc INDEX/MAP/leaf hoặc trả toàn MID. 11/11 test IO mô phỏng pass: no focus, done, blocked, missing checkpoint, main changed, unknown/invalid ID, budget, invalid state/action, plan done clears focus, plan preserves other work/entries. Chưa thử chat mới; mô phỏng không thay kiểm chứng xuyên phiên. Focus là cấp dự án, không phải session ID. Nếu nhiều phiên đồng thời thì cần chọn rõ work ID và kiểm head.

## Kiểm chứng tiếp tục theo yêu cầu thật — 2026-12-10
- Chủ dự án nói "tiếp tục", cùng chat; đọc MEMORY M09 trước, AGENTS, chạy script context.js tại main eeae61454b04ae8a7b1cae252e9838107b26d79c. Resume LLM-MID đúng, packet 2.270 ký tự, 5 lần gọi GitHub trong script; không đọc dài hạn ở bước resume.
- Theo next action, chạy recall.js tại cùng revision: P-QR từ MID hit, 954 ký tự packet/402 evidence, 5 lần gọi GitHub, không INDEX/MAP/leaf; P-LINK long miss, 755/229 ký tự, 8 lần gọi, đọc INDEX/MAP/PRODUCT. Cả hai ghim VENA commit 6f256baf7d05ce628de18dca88f69b2382a7ef70, blob cc57ce348d53cc06766fd07ef2ffc90449179393. Đủ để phân biệt QR/SKU do chủ dự án xác nhận với truy xuất Farm→lot→QR còn là thiết kế; không đủ để audit runtime. Địa chỉ do LLM chọn dựa vào checkpoint/ngữ cảnh hiện có, không chứng minh tự định tuyến từ câu hỏi mới độc lập.
- Kết luận: continuation theo yêu cầu thật cùng chat đạt ở mức khôi phục logic và hoàn thành bước đã ghi. Chưa chứng minh xuyên chat độc lập, reset context, token, tự nạp không chỉ dẫn. Lượt mới cần prompt chỉ nêu đường dẫn bootstrap và từ "tiếp tục", không cung cấp đáp án/Work ID/next action, không chủ động truy xuất lịch sử. ChatGPT vẫn có thể cấp ngữ cảnh bổ trợ. Không lặp lại hai truy vấn trên chỉ để tăng checkpoint.
