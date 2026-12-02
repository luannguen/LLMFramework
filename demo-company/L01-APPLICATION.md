# L01 — Tác vụ demo company

2026-12-02 · branch workstream riêng · parent 234431dee89bf038c5d353437b178a9a6e5f6358 (L01-S66). Skill v0.3.1 đã đọc; chưa nghiệm thu. Không mở L02 và không thay đổi nghiên cứu main.

**Problem frame:** Người dùng cần dữ liệu doanh nghiệp đủ thực tế để demo chatbot LLM, không yêu cầu xây pháp nhân/ERP/chatbot. Đầu ra là nguồn tri thức có nội dung thực dùng, liên kết nhất quán, commit Git nhánh riêng. Phạm vi do owner ủy quyền chọn ngành/dữ liệu. Repo công khai → toàn bộ synthetic; không dùng dữ liệu người thật, thông tin giao dịch thật hoặc bí mật.

**Evidence & material unknowns:** yêu cầu tiếng Việt, Git repo/main và L01 v0.3.1 đã đọc tại parent. Chưa biết stack chatbot/ingestion hoặc RBAC thực tế; không cản việc tạo Markdown/JSON trung lập, nhưng cản kết luận đã tích hợp chatbot và đã bảo mật. Chọn ngành phụ kiện văn phòng vì dễ kiểm tra giá, tương thích, bán lẻ/B2B, tồn và CSKH; không cần mô hình luật/thuế thực. Phương án tài liệu text + JSON liên kết thay vì xây runtime mới. Không cần khảo sát người dùng thêm.

**Action readiness:** đủ căn cứ để sinh dữ liệu, kiểm và commit nhánh riêng; không đủ căn cứ deploy hay chỉnh main. Acceptance: tài liệu public/internal/history rõ ràng, ID và quan hệ nhất quán, các phép tính khớp, oracle câu hỏi tách khỏi corpus, ref được kiểm sau publish. Validation: 1013 assertion, 0 lỗi trong JavaScript trước commit (xem evaluation/validation-result.json); không phải kiểm thử LLM. 

**Learning:** phân biệt outcome demo với triển khai ứng dụng; fixture có nguồn chuẩn, lịch sử và quyền khác nhau tạo câu hỏi kiểm readiness/grounding hữu ích; QA do cùng tác giả soạn, chưa dùng làm bằng chứng L01 hơn baseline. Điều kiện mở lại: thay đổi stack ingestion, snapshot, quy tắc giá hoặc quyền, hoặc yêu cầu chạy benchmark. Không ghi đè checkpoint S66 của main; hồ sơ này là checkpoint riêng của tác vụ nghiệp vụ, không phải checkpoint nghiên cứu L01 mới.

**Next exact action:** owner lấy kb/public cho chatbot public; nếu cần demo nội bộ, tích hợp data có lọc quyền và chạy QA; không index answers. Nếu cần dùng fixture cho nghiên cứu L01, thiết kế protocol đối chứng độc lập trước.
