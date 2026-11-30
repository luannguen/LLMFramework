# S53 — A2: chuyên biệt hóa năng lực theo quy tắc nghiệp vụ
2026-11-30 | parent 9472426725395c9b0a384fabf5ac5e05f2b93022 | R00/L01/H12 OPEN

## Frame và acceptance
[PROPOSAL] Tiếp tục sandbox S52 theo A2 trong R00-evaluation.md. Assistant đặt yêu cầu synthetic: thêm list_paid_orders, chỉ lấy order status='paid' của tenant do caller đáng tin cung cấp, giữ projection id,total_cents,status, keyset id tăng dần, tối đa limit kết quả **sau khi lọc**. API list_products và list_orders phải giữ hành vi cũ. Scope: SQLite in-memory, fixture tĩnh trong mỗi lần phân trang, id nguyên dương; không thay schema, policy, auth/RLS, repo khác hay product architecture. Không coi là yêu cầu nghiệp vụ đã được owner duyệt. Acceptance mới gồm filter-before-limit, tenant/projection, empty result, validation và parameter binding. Dùng L01 v0.2.0 làm hướng dẫn, không chạy model/client độc lập.

## Phản chứng reuse trực tiếp
S52 list_orders có LIMIT trước khi trả list. Ghép Python filter sau list_orders không đáp ứng mục tiêu lấy tối đa limit đơn hàng paid. Với tenant A có các id 1 paid, 4 open, 6 cancelled, 8 paid, 9 paid, limit=2: lọc sau khi lấy trang [1,4] trả [1], trong khi yêu cầu [1,8].
[RESULT] Chạy thật phương án đối chứng sai trong sandbox, không commit implementation sai:
```python
def list_paid_orders(db, tenant_id, *, after=0, limit=20):
    return [row for row in list_orders(db, tenant_id, after=after, limit=limit) if row[2] == 'paid']
```
Ba test mới đã được viết trước khi chạy phương án này. 9/10 test methods pass; test_paid_filter_before_limit FAIL:
actual [(1, 500, 'paid')]
expected [(1, 500, 'paid'), (8, 200, 'paid')].
Đây là counterexample của contract, không phải kết quả model baseline hoặc benchmark LLM.

## Lựa chọn và sửa đúng phần thiếu
Các ứng viên: reuse list_orders rồi post-filter (bị loại bởi counterexample); viết query riêng (khả thi, lặp guards/query mechanics); mở rộng capability sẵn có bằng một predicate cố định nội bộ (chọn); generic query builder/ORM/codegen mới (chưa có gap cần chúng).
Giữ _list_scoped và public wrappers cũ. Mở rộng tuple allowlist bằng predicate và params; thêm paid_orders với ' AND status = ?' và ('paid',); predicate được ghép trước ORDER BY/LIMIT, giá trị bound. Products/orders dùng predicate rỗng. Wrapper list_paid_orders không nhận SQL tùy ý hay status từ user. Allowlist là internal trusted code, không phải dynamic config/security gate. Không thay signature cũ, không tạo copy module. Source/test hiện hành tiếp tục ở [s52](../s52/); revision S52 vẫn tái lập được từ Git.

## Evidence đã thực thi
Python 3.13.5 / SQLite 3.46.1, local isolated sandbox, standard library sqlite3/unittest. Khôi phục hai file S52 và đối chiếu git hash-object đúng blob parent: 4d990869fa14738237e71fc3fcbb2309e7ea5c7c / 2cbee5f87f137dc654e0b4125a2679449c3279d6. Baseline rerun 7/7 OK.
| Stage | Test methods pass / total | Observation |
|---|---|---|
| S52 pinned baseline | 7/7 | 0.002s runner |
| Post-filter candidate | 9/10 | 1 expected fail; 0.006s |
| Final pre-limit predicate | 10/10 | 0.004s runner |

Final logs: test_bound_tenant, test_invalid_arguments, test_order_invalid_arguments_and_bound_tenant, test_order_pagination, test_order_scope_and_projection, test_pagination, test_paid_filter_before_limit, test_paid_invalid_arguments, test_paid_scope_and_projection, test_tenant_scope: all ok. Seven original test methods retained; three new. Count methods, not subtests/assertions. Run from research/l01/s52: python -m unittest -v.
Tested final blobs:
- scoped_list.py e87d8c5ae7dad3ccc2bd5b396455886e31565335
- test_scoped_list.py c2b2a0dd94553e2a0ad785573cb64826a4e819c2

No production IO; caller must provide authorized tenant, not proof of auth/tenant isolation under every condition. No concurrent data changes, performance/index benchmarks, arbitrary SQL/filters, exhaustive security audit, independent review or cost comparisons. Runner timings are not performance evidence.

## Tri thức và next
[RESULT] Partial applicability: common scope/pagination mechanics can be reused, but post-filter of a bounded page changes outcome. [INFERENCE] Need to consider order of operations as part of capability contract, not only type/shape; filter and limit do not commute in general. A concrete counterexample is enough to reject this candidate for current requirement. Specialize within known internal allowlist; not a new generic query framework. Preserve regression and canonical source, not every variant as a separate reusable artifact.
[PROPOSAL] Next A3: a shared constraint change (e.g. pagination/validation) only if it provides material evidence about change propagation and lifecycle reuse; compare actual changed sites and regression, not assume economics. Alternatively investigate different contract where reuse is not appropriate. Do not keep extending CRUD indefinitely, no new skill or L02 approval. D01–D13 unchanged, P0–P4/H12 OPEN, E-B paused.
