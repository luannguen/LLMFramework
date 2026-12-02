---
doc_id: GOV-ACL-001
visibility: internal
revision: "2.0"
as_of: 2026-12-02
status: approved
owner: EMP-002
reviewer: EMP-001
access_policy: staff
---
# Quy chế phân quyền và phê duyệt

Hiệu lực 02/12/2026. Mặc định từ chối. **view, edit, submit, approve, publish, execute là quyền độc lập.** Chỉ sửa bản draft; thay đổi tài liệu công bố phải lập revision mới. Người lập không tự duyệt kể cả giám đốc. Nếu thiếu người thay thế được chỉ định thì chặn. Không dùng pending/rejected làm chính sách hiện hành.

| Nhóm | Xem | Sửa nháp | Duyệt |
|---|---|---|---|
| public | public, customer, sales, sales_manager, support, warehouse, finance, marketing, director | owner | reviewer |
| history | public, customer, sales, sales_manager, support, warehouse, finance, marketing, director | Không | Không |
| staff | sales, sales_manager, support, warehouse, finance, marketing, director | owner | reviewer |
| crm | sales:assigned, sales_manager, director | sales:assigned | sales_manager |
| quote | sales:assigned, sales_manager, finance, director | sales:assigned | sales_manager |
| order | sales:assigned, sales_manager, finance, director | sales:assigned | sales_manager |
| ticket | support, director | support | director |
| warehouse | warehouse, sales_manager, director | warehouse | director |
| purchase | warehouse, finance, director | warehouse | director |
| finance | finance, director | finance | director |
| pipeline | sales_manager, director | sales_manager | director |
| marketing | marketing, sales_manager, director | marketing | director |
| hr | director | owner | Không |
| approval | director, sales:participant, sales_manager:participant, support:participant, warehouse:participant, finance:participant, marketing:participant | requester | current_approver |
| customer_projection | customer:own | Không | Không |
| support_projection | support, director | Không | Không |
| warehouse_projection | warehouse, director | Không | Không |

assigned = nhân viên được giao; own = customer_id của phiên xác thực; participant = người tham gia đề nghị. Sales manager xem CRM, quote, order; sales thường chỉ khách của mình. HR chỉ director; không có người duyệt HR độc lập được cấu hình. Không lộ tài liệu ngoài scope qua citation, tổng hợp hay metadata. JSON đa khách và đa miền chỉ dùng backend tin cậy. Lọc trước search; kiểm lại trước trả lời. Các quyền ghi chỉ là quy chế, không có công cụ thực hiện trong bộ tài liệu. Approval không đồng nghĩa thực thi.
