# VENA — tri thức thủ tục (MEMO/1)
M16, 2026-12-10. Procedural leaf, không phải fact/runtime. Quy tắc chung main:memory/REUSE.md và ALGEBRA.md. Tái sử dụng view đã có ở MAP, không sao chép danh sách claim vào đây; định nghĩa procedure chỉ điều phối cách sử dụng. Các thủ tục dưới đây được chấp nhận để hồi tưởng/đánh giá, không cấp quyền thao tác VENA hoặc phê duyệt release.

## PROC-CONSIGN-REVIEW
Version 1; accepted/read-only; basis: D-0006 + D-0007; procedure nội bộ framework, không phải chính sách production.
- Intent: tổng hợp thiết kế kiểm soát ký gửi và tình trạng gate ở baseline VENA; hoặc tìm khoảng trống trước quyết định thực tế.
- Args: {target: baseline_design | current_release}; với baseline_design cần scope baseline VENA, asOf 2026-11-24 (baseline 1.0.0-rc1), mode design. Nếu không khớp, không dùng memo lịch sử.
- Dependencies: định nghĩa V-CONSIGN-RELEASE ở MAP.md và toàn bộ REF cần cho kết quả đầy đủ; semantics ASM/1+ALG/1+MEMO/1. Resolve dependency tại domain snapshot. Không tự bổ sung điều kiện doanh thu/hoa hồng ngoài view.
- Steps: (1) chọn target và evidence level; (2) nếu memo đủ cùng signature/revision/freshness/quyền, dùng kết quả chiếu có lineage; nếu không, EXPAND(V-CONSIGN-RELEASE,c,budget); (3) phân biệt yêu cầu release, inventory, kiểm soát server và gate; giữ Q/E; (4) trả projection ngắn kèm premise/nguồn, các điểm chưa biết. Không biến điều kiện cần thành đủ.
- Output contract: {requirements,inventory,server_controls,baseline_gate,limitations}; baseline_design chỉ tóm tắt DRAFT. Với current_release phải CHECK nguồn hiện hành/runtime được phép, không dùng memo baseline làm quyết định; nếu thiếu bằng chứng trả UNKNOWN cho readiness, không suy false hoặc true.
- Stop: đã đủ thiết kế theo yêu cầu, hoặc báo thiếu nguồn cần để đánh giá hiện trạng. Không chạy deploy hoặc tạo task sản phẩm.

## PROC-REVENUE-CHECK
Version 1; accepted/read-only; basis: D-0006 + D-0007.
- Intent: trả lời số giao dịch/doanh thu ký gửi thực tế.
- Args: {metric,period,scope}; nếu metric/kỳ/phạm vi chưa đủ, hỏi ngắn hoặc nêu rõ giới hạn. Phải phân biệt target và actual.
- Dependencies: V-REVENUE-ACTUAL ở MAP.md; nguồn đối soát/kế toán/runtime hiện hành nếu được phép.
- Steps: EXPAND view, CHECK nguồn số liệu đúng metric/kỳ/phạm vi, không sử dụng thiết kế làm số liệu; nếu nguồn không đủ trả UNKNOWN, không trả 0. Tính toán chỉ trên dữ kiện cùng đơn vị/định nghĩa/kỳ; giữ provenance.
- Output contract: {metric,period,scope,value_or_unknown,evidence,limitations}. Không memo hóa UNKNOWN vì thiếu nguồn truy cập như kết quả bền vững; không cache quyền, số liệu live hoặc phê duyệt.
- Stop: đủ nguồn trả lời hoặc xác định cụ thể nguồn thiếu. Không thay đổi hệ thống.

## PROC-ROLE-EXPLAIN
Version 1; accepted/read-only; basis: D-0006 + D-0007.
- Intent: phân biệt FieldSales và CTV hoặc đảo thứ tự câu hỏi về strict identity.
- Args: {orientation: field_sales_first | ctv_first, scope, mode}; cần scope/mode khớp nguồn. 
- Dependencies: V-ROLE ở MAP.md; R-ID-SYM/1 ở main:memory/ALGEBRA.md chỉ khi yêu cầu đảo strict same_as; không tự áp cho role/alias hoặc liên hệ.
- Steps: chọn REF cần từ V-ROLE; nếu chỉ cần phân biệt thì không mở tất cả. Khi cần đảo, dùng R-ID-SYM/1 trên đúng claim strict identity, giữ Q/E và ghi proof (rule/version, ClaimRef, context, unresolved). Không tạo thêm base claim cho cùng mệnh đề đảo. Nếu nguồn không đủ/khác scope, báo unknown hoặc kiểm nguồn.
- Output contract: câu trả lời theo bằng chứng, derivation nếu có; không suy quyền hay hoa hồng từ vai trò. Kết quả đảo đơn giản mặc định on-demand, không chiếm MID memo.
- Stop: đáp ứng intent; không ghi kết luận mới như fact, không thực thi nghiệp vụ.

Các thủ tục là tri thức về cách làm, không nâng độ tin cậy của mệnh đề gốc. Học thủ tục mới phải qua quy tắc admission ở REUSE.md; lần chạy đơn lẻ chỉ là candidate nếu chưa có căn cứ/tiêu chí.
