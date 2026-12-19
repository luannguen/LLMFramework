# K-LLM — kinh nghiệm sử dụng trí nhớ
Đọc chọn lọc khi nghiên cứu cách làm việc của LLM hoặc tiếp tục FMS Model Foundry.
- `LESSONS.md`: bài học từ các lượt sử dụng bộ nhớ thực tế, giới hạn bằng chứng. Quy tắc hiện hành vẫn ở main/AGENTS.md.
- `ASSOCIATIVE-MEMORY.md`: nghiên cứu M13 về biểu diễn mã, nén/giải nén, liên kết ngữ nghĩa có điều kiện; thực nghiệm cấu trúc nhỏ và giả thuyết kiến trúc. Chỉ mở khi nghiên cứu tối ưu mô hình bộ nhớ.
- `ALGEBRA-RESEARCH.md`: M15, cơ sở đại số quan hệ, logic nhiều trạng thái, factorization, provenance, graph thưa và bằng chứng áp dụng; quy ước hiện hành ở main:memory/ALGEBRA.md.
- `REUSE-RESEARCH.md`: M16 về procedural knowledge, memoization, materialized view, dependency và giới hạn; chỉ đọc khi nghiên cứu hoặc nghiệm thu cơ chế tái sử dụng.

## Học phương pháp và chuyển giao
| Intent | Record | Guard |
|---|---|---|
| Nghiên cứu học phương pháp, tránh lặp lỗi, case-based reasoning, meta-learning | EXPERIENCE-RESEARCH.md · R-EXPERIENCE | external evidence; không là benchmark nội bộ |
| Checkpoint/record không tương thích consumer, lỗi schema, bài học từ M18 | CASES.md · C-CONTRACT-CONSUMER | verified trong phạm vi artifact M18–M20 |
| Blind Test, chuyển giao bộ nhớ xuyên client, chất lượng vs context, cache revision | CASES.md · C-CROSS-CLIENT-BLIND-01 | observed_partial; nguồn report + kiểm Git/consumer, không phải benchmark độc lập |
| General AI tự đặt bài toán, model factory, phân biệt thiếu đặc tả, dữ liệu và năng lực cần học | CASES.md · C-TASK-DISCOVERY | thử nghiệm tổng hợp hữu hạn, chưa kiểm chứng tự chủ |
| Học hành vi từ chuỗi ví dụ, trạng thái phiên, mất dữ kiện khi thay mô hình | CASES.md · C-LEARNED-STATE | kiểm hữu hạn trên mẫu tổng hợp, chưa đánh giá ngoài miền |
| Tái sử dụng mô hình bằng cách ghép các lần chạy, trường hợp ngoài danh mục | CASES.md · C-CONTROLLER-COMPOSITION | kiểm tra tổng hợp hữu hạn, chưa đo lợi ích triển khai |
| Xếp hạng, đối chứng khi đổi kiểu nhiễu, đánh đổi giữa gợi ý sai và từ chối | CASES.md · C-RANKING-SHIFT | thí nghiệm tổng hợp, không suy ra chi phí thực |
| Dự báo theo ca, tránh rò rỉ thời gian, đo nhắc đúng và bỏ sót theo ngưỡng | CASES.md · C-SHIFT-FORECAST | một nguồn công khai, chưa đo thiếu hàng |
| Học thay hàm chuyển trạng thái, đổi chính sách qua nhãn, kiểm phạm vi thay đổi và tác động đồng thời | CASES.md · C-LEARNED-TRANSITION | thử tổng hợp hữu hạn, chưa cho phép ghi vận hành |
| Học cách phân bổ, gộp định danh che lỗi, chuyển mô hình sang dự án khác và kiểm ý nghĩa trường dữ liệu | CASES.md · C-LEARNED-ALLOCATION | kiểm hữu hạn trên mẫu tổng hợp, chưa áp dụng vận hành |
| Tạo artifact có parser/validator, kiểm contract trước ghi | PROCEDURES.md · PROC-CONSUMER-PREFLIGHT | GEN/1 v2 candidate; principle-first; kiểm điều kiện đích; read-only |

## Mã sinh và trừu tượng hóa
| Intent | Record | Guard |
|---|---|---|
| Mã gene tri thức, indirect encoding, library learning, abstraction | GENERATIVE-RESEARCH.md · R-GENERATIVE-ABSTRACTION | nghiên cứu đối chiếu; không là benchmark |
| Cài ChatGPT, tách cấu hình theo repo, học binding | CASES.md · C-BOOTSTRAP-BINDING | verified trong phạm vi text/manifest; chưa nghiệm thu account |
| Tạo bootstrap theo repo, bind template | PROCEDURES.md · PROC-BOOTSTRAP-BIND | candidate; không cấp quyền, kiểm target |

| LLM native reasoning, skill overhead, nguyên lý thay hướng dẫn chi li | GENERATIVE-RESEARCH.md · R-NATIVE-REASONING | nghiên cứu và quyết định; không là benchmark nội bộ |
| Tò mò chức năng, giả thuyết, khái quát, consolidation và quên sau nâng cấp | GENERATIVE-RESEARCH.md · R-DISCOVERY-CONSOLIDATION | nguồn công khai và định hướng; không là benchmark nội bộ |
| Repo map, capability discovery, native knowledge delta | GENERATIVE-RESEARCH.md · R-REPO-CAPABILITY-MEMORY | nguồn đối chiếu, không benchmark |

## Locator năng lực code (chọn khi cần tìm phần đã có)
| Intent | Record | Guard |
|---|---|---|
| Resume, tiếp tục, checkpoint, cập nhật context | CAPABILITIES.md · CAP-WORK-CONTEXT | source snapshot; không tự chạy action |
| Recall, MID, record, section, memo, consolidation plan | CAPABILITIES.md · CAP-KNOWLEDGE-RECALL | source snapshot; không tự ghi |

## FMS Model Foundry (FMF)
Mã công việc `FMS-FOUNDRY`. Hồ sơ dự án nghiên cứu độc lập. Khi chỉ hỏi phương pháp, mở CASE theo mục tiêu. Khi tiếp tục dự án, đọc tầm nhìn và trạng thái trước.

| Intent | Record | Guard |
|---|---|---|
| FMS Model Foundry, FMF, AI Native, cột mốc Có thể, tầm nhìn | FOUNDRY.md · FMF-VISION | định hướng, chưa nghiệm thu sản phẩm |
| Yêu cầu đến mô hình, Model Factory, Registry, Runtime, dữ liệu ngoài | FOUNDRY.md · FMF-DESIGN | đề xuất, chưa tự động hóa đầu cuối |
| CTV theo sự kiện, thay chính sách, 1.000 cấu hình SaaS | FOUNDRY.md · FMF-STATE | E01–E03, không phải kiểm tải |
| ERP, ghép thu hộ, hiệu quả chi phí, dự báo đơn | FOUNDRY.md · FMF-ERP | E04–E05, tách mô phỏng và lịch sử công khai |
| Đặt mua, trừ kho, hộp cuối cùng, sửa nhãn | FOUNDRY.md · FMF-STOCK | E06–E07, lưới hữu hạn |
| Phân bổ nhiều CTV, tính di động, dùng lại giữa dự án | FOUNDRY.md · FMF-TRANSFER | E08–E09, phải kiểm nghĩa đầu vào |
| Danh mục bằng chứng, chạy lại bản thử | FOUNDRY.md · FMF-EVIDENCE | 9 gói, 20 tệp tái lập cùng môi trường |
| Tiếp tục FMS-FOUNDRY, giả thuyết cần kiểm chứng | FOUNDRY.md · FMF-NEXT | đề xuất nghiên cứu, không cấp quyền thực thi |

| Từ | Quan hệ | Đến | Mức | Khi cần |
|---|---|---|---|---|
| FOUNDRY.md · FMF-DESIGN | evidence | CASES.md · C-TASK-DISCOVERY | HIGH | hỏi cách phân biệt giả thuyết |
| FOUNDRY.md · FMF-STATE | evidence | CASES.md · C-LEARNED-STATE | HIGH | kiểm chuỗi và di chuyển |
| FOUNDRY.md · FMF-STATE | evidence | CASES.md · C-CONTROLLER-COMPOSITION | HIGH | ghép hoặc tái dùng |
| FOUNDRY.md · FMF-ERP | evidence | CASES.md · C-RANKING-SHIFT | HIGH | đổi kiểu nhiễu, chi phí từ chối |
| FOUNDRY.md · FMF-ERP | evidence | CASES.md · C-SHIFT-FORECAST | HIGH | dự báo theo thời điểm |
| FOUNDRY.md · FMF-STOCK | evidence | CASES.md · C-LEARNED-TRANSITION | HIGH | số tồn và biên bằng nhau |
| FOUNDRY.md · FMF-TRANSFER | evidence | CASES.md · C-LEARNED-ALLOCATION | HIGH | gộp vai trò và đổi bộ đọc |
