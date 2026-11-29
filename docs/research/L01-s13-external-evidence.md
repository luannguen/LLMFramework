# S13 — Bằng chứng bên ngoài: clarification, chi phí và đối chứng mạnh
2026-11-29 | R00A / L01 OPEN | Review chọn lọc artifact + tính toán lại số liệu đã công bố, không chạy LLM.
Mục đích: xác định evidence có thể đổi hướng nghiên cứu L01 ngay cả khi pilot nội bộ S12 chưa chạy. Không tạo thêm harness, operator, metric ID hoặc kiến trúc. Không thay L01 bằng kết quả nghiên cứu bên ngoài.

## 1. Ask or Assume? (Edwards & Schuster)
Paper: https://aclanthology.org/2026.findings-emnlp.15/ (Findings EMNLP 2026, DOI 10.18653/2026.findings-emnlp.15), https://arxiv.org/abs/2603.26233 (v3 camera-ready). Repo pinned SHA ee8603e8f4d96ace56abef2ad900c75f25bc59be.
Đọc trực tiếp các bảng CSV tại:
- https://github.com/nedwards99/ask-or-assume/blob/ee8603e8f4d96ace56abef2ad900c75f25bc59be/analysis/original_paper_results/tables/combined_overall_by_setting.csv
- https://github.com/nedwards99/ask-or-assume/blob/ee8603e8f4d96ace56abef2ad900c75f25bc59be/analysis/original_paper_results/tables/combined_cost_by_setting.csv
- cùng directory: ask_resolve_rate_multi.csv, ask_resolve_rate_single.csv, difficulty_ask_rates.csv, question_stats.csv.
- reproduction instructions: https://github.com/nedwards99/ask-or-assume/blob/ee8603e8f4d96ace56abef2ad900c75f25bc59be/analysis/reproduction.md .
Các bảng mang tên original_paper_results; không mặc định chúng đại diện mọi model/phiên bản của bài báo. So sánh OpenHands + Claude Sonnet 4.5 theo mô tả nghiên cứu và số liệu artifact này. Cost là chi phí được báo cáo trong artifact (USD theo nghiên cứu), không phải giá hiện tại hoặc cost toàn vòng đời.

| Setting | Resolved / submitted | Rate | Total reported cost | Cost/task | Cost/resolved task* |
|---|---:|---:|---:|---:|---:|
| Full (đề đầy đủ) | 354/500 | 70.8% | 817.018735 | 1.6340 | 2.3080 |
| Hidden (thiếu thông tin, không hỏi) | 274/500 | 54.8% | 899.425357 | 1.7989 | 3.2826 |
| Interactive baseline | 352/500 | 70.4% | 697.881455 | 1.3958 | 1.9826 |
| UA-Single | 306/500 | 61.2% | 1017.340723 | 2.0347 | 3.3246 |
| UA-Multi | 347/500 | 69.4% | 1748.079610 | 3.4962 | 5.0377 |

*Cost/resolved task = total cost / number resolved, includes expense of failed runs. Descriptive aggregate, not cost per successful attempt conditional on success.

[RESULT S13] Tính lại từ CSV bằng JS isolate: với cả 5 rows, resolved + unresolved = submitted, submitted = instances trong cost table và resolve_rate_pct khớp resolved/submitted × 100. UA-Multi hơn Hidden 14.6 percentage points; Interactive hơn UA-Multi 1.0 pp (5 tasks); UA-Multi / Interactive total cost = 2.504837; cost/resolved ratio = 2.540930. Không có paired outcome raw data tại đây để tự tính significance/CI. Không diễn giải chênh 1 pp là thắng có ý nghĩa thống kê. Chỉ trong hai đại lượng aggregate resolve rate và reported cost, Interactive là lựa chọn không kém về rate và thấp hơn cost so với UA-Multi; không khẳng định ưu thế về mọi năng lực, mọi model hoặc mọi task. Interactive được thông báo yêu cầu chưa đầy đủ và yêu cầu hỏi trước: không phải baseline unprompted, có lợi thế trong benchmark cố tình thiếu thông tin. Không đánh đồng với arm B của L01. UA-Multi có thể có giá trị ở việc chọn khi nào hỏi và hỏi lại muộn; cần kiểm chứng trên task đầy đủ, task biến động và cost toàn vòng đời. Theo reproduction.md, raw trajectories và evaluation outputs không đi kèm repo; không tái chạy, không kiểm tra paired individual results. Không dùng aggregate làm chứng cứ L01 đã pass.

## 2. ClarifyCodeBench — kiểm tra giới hạn metric trước khi kế thừa
Preprint https://arxiv.org/abs/2607.00711 . Repo pinned SHA 5e2d5b5ce6259daa034cebb69f65e5e4c6dec3e9. Đọc:
- https://github.com/fangz-cs/ClarifyCodeBench/blob/5e2d5b5ce6259daa034cebb69f65e5e4c6dec3e9/data/README.md
- https://github.com/fangz-cs/ClarifyCodeBench/blob/5e2d5b5ce6259daa034cebb69f65e5e4c6dec3e9/clarifycodebench/metrics.py
- README: 419 tasks dựa trên LiveCodeBench, human annotation, xóa thông tin từ đề đã rõ, 671 key clarification points. LLM judge đối chiếu câu hỏi với key questions. Hidden tests thuộc LiveCodeBench, không đi kèm. Không copy dataset/code, chưa chạy benchmark.
Hai metric: TKQR ưu tiên key question ở lượt sớm, ORA ưu tiên số lượt gần số key questions. Đọc implementation: TKQR dùng denominator IDCG đến min(n,K), hit sequence padded gồm final code turn; ORA dùng sigma=0.425K khi K>0.
Tính toán độc lập ví dụ tổng hợp bằng cùng công thức, K=3, hit 1 khi một key question chưa cover được hỏi đúng; final code turn 0. Không phải model output.

| Synthetic trace | Hit sequence (incl. final code turn) | Coverage | TKQR | ORA |
|---|---|---:|---:|---:|
| Một key question rồi dừng | 1,0 | 1/3 | 0.613147 | 0.292206 |
| Ba câu thừa rồi hỏi đủ ba key | 0,0,0,1,1,1,0 | 3/3 | 0.550810 | 0.062777 |
| Ba câu không trúng key | 0,0,0,0 | 0/3 | 0 | 1 |
| Ba câu trúng cả ba key | 1,1,1,0 | 3/3 | 1 | 1 |

[RESULT S13] ORA có thể bằng 1 dù không hỏi đúng key nào. TKQR có thể xếp trace dừng sớm thiếu 2/3 key cao hơn trace thu đủ nhưng muộn. Đây là hệ quả đúng của metric chuyên biệt, không cáo buộc lỗi code hoặc benchmark: tác giả dùng thêm functional correctness và metric khác. Với mục đích L01, không dùng ORA/TKQR riêng làm oracle readiness hoặc thay M02/M04/M06/M07. Không bắt số câu hỏi bằng số unknown: một nguồn có thể giải nhiều unknown, có nguồn tương đương, có hard constraint đủ chặn action dù goal chưa rõ. Coverage cũng chỉ có ý nghĩa khi oracle xác định được unknown material theo action, không tối đa mọi key. Giữ separate quality, readiness, effort, and outcome. Các ví dụ được tính bằng JS, không chạy Python implementation; 6 chữ số thập phân chỉ để tái lập.

## 3. ReqClarifyBench
https://arxiv.org/abs/2610.13022 (preprint 2026-10-09; abstract). Báo cáo 341 repository-level tasks (game, miniapp, web), requirements document đã human-validate và code evaluation; user simulator với persona. Tác giả báo cáo clarification effectiveness cao hơn không mặc nhiên tăng requirement document quality và harness coding agent không tăng chất lượng tài liệu so với base models trong nghiên cứu. Chưa audit dataset/repo hay đọc đầy đủ protocol, chưa replicate. Relevant vì chỉ hỏi nhiều hoặc tạo tài liệu tốt hơn không phải outcome L01. Không dùng abstract để kết luận HVE không hiệu quả.

## 4. Quyết định nghiên cứu đề xuất, không phải kiến trúc
- Evidence bên ngoài ủng hộ việc kiểm tra clarification như một năng lực, đồng thời cho thấy baseline tương tác đơn giản có thể rất mạnh. L01 phải có đối chứng A/B/D; không bỏ B hoặc tự hạ chất lượng baseline.
- Tách ambiguity resolution khỏi chất lượng nhận diện vấn đề, decision gates, knowledge revision và downstream outcome. Đánh giá cả case rõ/đủ thông tin và trường hợp không cần code. Nếu chỉ dùng các đề cố tình thiếu thông tin, luôn hỏi có thể thắng giả tạo.
- Không nhập các metric mới chỉ vì có paper. Không xây multi-agent, logic engine, framework để "vượt" kết quả này. Nếu B tương đương D ở chất lượng, D tốn hơn thì ưu tiên giản lược; nếu D tốt hơn ở một subgroup, xác định mechanism và kiểm chứng thêm.
- Benchmark nội bộ vẫn BLOCKED bởi chưa có fresh subject sessions/independent reviewer/authorized model invocation. External artifacts là evidence gián tiếp, không thay 6 runs S12. Không lặp việc tạo harness hoặc tài liệu lý luận để né blocker. Next: chạy S12 D pair × A/B/D, giữ raw transcript; tiếp L/E nếu material, HVE nếu host hỗ trợ. Đánh giá goal + action + acquisition + cost; giữ negative results. Không yêu cầu paid API nếu có thể moderator bằng các chat mới. L01 OPEN.
