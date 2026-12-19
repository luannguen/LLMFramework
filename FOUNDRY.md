# FMS Model Foundry (FMF)

**Dự án nghiên cứu cách huấn luyện và tái sử dụng mô hình nghiệp vụ.** Mã công việc `FMS-FOUNDRY` · Mốc khởi đầu 19/12/2026 · Phiên bản hồ sơ 1.0.

| Tìm theo câu hỏi | Bản ghi |
|---|---|
| Dự án theo đuổi điều gì? | [Tầm nhìn](#fmf-vision) |
| Cần học gì, giữ gì ở ngoài mô hình? | [Quyết định thiết kế](#fmf-design) |
| Mô hình học từ sự kiện và đổi chính sách ra sao? | [CTV và SaaS](#fmf-state) |
| Trường hợp nào mô hình có thể thua cách làm cũ? | [ERP, đối soát, dự báo](#fmf-erp) |
| Có thể học cả quyết định và số tồn mới không? | [Mua hàng và tồn kho](#fmf-stock) |
| Dùng lại mô hình ở ứng dụng khác cần điều kiện gì? | [Phân bổ và chuyển giao](#fmf-transfer) |
| Các kết quả có thể kiểm tra lại đến đâu? | [Hồ sơ bằng chứng](#fmf-evidence) |
| Nghiên cứu tiếp điều gì? | [Câu hỏi mở](#fmf-next) |

## FMF-VISION

**19/12/2026 · “Có thể”.** Cột mốc của FMS là có bản chạy cho thấy một phần logic nghiệp vụ có thể học từ ví dụ. Người thiết kế đã chỉ ra trạng thái, dữ kiện, nhãn và họ mô hình. Khả năng tự tìm bài toán từ văn bản vẫn cần được chứng minh.

**Tầm nhìn.** Từ yêu cầu của một đơn vị, AI tổng quát phân tích mục tiêu, nhận ra chỗ mơ hồ, đề xuất dữ kiện và hình thức giải quyết phù hợp. Khi có lý do để học, AI chuẩn bị ví dụ, tổ chức huấn luyện và đối chiếu với bộ nghiệm thu được kiểm soát riêng. Mỗi kết quả dùng được trở thành một năng lực có phiên bản, có thể mang sang dự án khác nếu mục tiêu và nghĩa dữ liệu tương thích.

VENA là bối cảnh ứng dụng đầu tiên trong nghiên cứu. Mục tiêu dài hạn là giảm công triển khai, thay đổi và vận hành phần mềm cho nhiều doanh nghiệp. Bắt đầu với vấn đề nhỏ, đo được. Hướng mở rộng gồm đơn hàng, kho, CTV, hợp tác xã, vùng trồng, lịch mùa vụ, nhân lực, máy móc, vật tư, logistics, đối soát và báo cáo. Các miền chưa thử vẫn là ý tưởng. Chưa có kết luận về lợi thế chi phí, khả năng tự chủ, khả năng thu hút vốn hay sẵn sàng triển khai thực tế.

Nguồn: FMF-D01 [USER_DIRECTION, 2026-12-19] Định hướng AI Native, mô hình chuyên biệt và tái sử dụng liên dự án do chủ dự án nêu. Tên làm việc do trợ lý đặt theo yêu cầu. E01 đến E09 là bằng chứng thử nghiệm dưới đây.

## FMF-DESIGN

**Quy trình đề xuất** gồm yêu cầu, mô tả nghiệp vụ, hồ sơ huấn luyện, hồ sơ nghiệm thu và hướng dẫn ứng dụng. Ví dụ đã duyệt có thể quyết định hành vi của phần mềm. Mỗi thay đổi phải nêu cả phần cần đổi lẫn phần phải giữ nguyên.

| Thành phần | Trách nhiệm dự kiến |
|---|---|
| Model Factory | AI tổng quát tận dụng khả năng hiểu ngôn ngữ, giọng nói và hình ảnh sẵn có. Xác định bài toán, hỏi lại khi thiếu căn cứ, thử dùng lại, cấu hình hoặc huấn luyện, rồi đánh giá. Có thể kết luận chưa cần học. |
| Model Registry | Lưu phiên bản mô hình, nguồn nhãn, đặc tả vào và ra, giới hạn áp dụng, bộ kiểm, kết quả, người duyệt, phụ thuộc và bản có thể quay lại. |
| Model Runtime | Bộ thực thi tương thích đọc mô hình. Ứng dụng ánh xạ trường, nạp tham số theo phiên bản và kiểm tra đầu ra. Thử máy chủ trước hoặc chạy cục bộ nếu phù hợp. |

Đây là kiến trúc nghiên cứu. Các bản thử chỉ thực hiện từng phần.

- **Học** cách phản ứng theo sự kiện, chuyển trạng thái, chọn phép tính hay xác định phần của từng vai trò trong phạm vi có nhãn.
- **Cấu hình** các giá trị thường đổi như phí, tỷ lệ, ngưỡng, ngày hiệu lực và kỳ đối soát. Đổi tham số trong miền đã hỗ trợ cần kiểm lại. Đổi nghĩa chính sách đòi hỏi xem lại ví dụ và khả năng biểu diễn.
- **Lưu bên ngoài** mã người và đơn, số dư, chứng cứ, thời điểm, phiên bản và lịch sử cần để tái dựng. Chọn lưu trữ theo mục đích. Giữ bằng chứng gốc cho số liệu phải đối soát.
- **Kiểm soát bằng hệ thống** quyền, phạm vi doanh nghiệp, ghi đồng thời, chống lặp, nhật ký và hoàn tác. Với RBAC, thanh toán và kế toán, chưa có bằng chứng cho phép giao quyết định có hiệu lực cho mô hình.

Khi hai đáp án cùng phù hợp với lịch sử, cần thêm tình huống phân biệt. Khi hai lịch sử khác nhau bị rút gọn thành cùng đầu vào nhưng cần hai kết quả khác nhau, cần tìm dữ kiện còn thiếu. Phép thử 9 giả thuyết định trước có 3 trường hợp cần một câu hỏi phân biệt, 6 cần hai. Một đáp án ngoài họ loại cả 9. Kiểm này chỉ đánh giá cách chọn câu hỏi.

Nguồn: FMF-D02 [PROPOSED, 2026-12-19] Tổng hợp định hướng và giới hạn đã quan sát. [C-TASK-DISCOVERY](CASES.md#c-task-discovery) ghi phép thử tổng hợp không có gói chạy riêng. Liên hệ FMF-STATE, FMF-STOCK và FMF-TRANSFER.

## FMF-STATE

**E01 · Học từ chuỗi CTV.** Q là quét QR, C là đóng góp đã xác nhận, P là đã thu tiền, D là đã giao, X là hủy hoặc hoàn toàn bộ và kết thúc. A cần C và P. B cần thêm D. Q riêng lẻ không tạo quyền hưởng. Hai bộ 900 trọng số học từ 60 chuỗi, 490 bước. Bộ chạy lưu tiền riêng và đảo khoản gốc khi cần.

Bản A ban đầu đúng cả 490 nhãn nhưng sai 4/200 chuyển tiếp, có phản ví dụ PPX. B ban đầu sai 3 nhãn và 6/180 chuyển tiếp, có phản ví dụ PPC. Sau hiệu chỉnh, hai bản khớp lần lượt 180/180 và 160/160 chuyển tiếp của cặp máy có thể đạt tới. Kiểm riêng 108 ca giá trị mỗi bản. Đây là kiểm hữu hạn sau khi đã xem lỗi. Khi bỏ trạng thái, A và B lần lượt thất bại với CP và CPD. CQ và CD cho cùng trạng thái A nhưng cần phản ứng khác ở B. Trên 12 tổ hợp mở, cờ D là thông tin bổ sung tối thiểu trong họ đã xét.

**E02 · Phiên bản chính sách.** Bản đầu dùng mức lúc đủ điều kiện. Bản sau chốt phiên bản khi tạo đơn. Đây là hai giả định riêng. Một bộ trọng số B dùng điểm đầu khác nhau cho CP và CPD. Trong 15 tập điều kiện không rỗng của C, P, D, Q có 7 tập không cần Q khớp, 8 tập cần Q không khớp. Ba đơn giả lập cùng giá trị cho mức 5%, 6%, 4% với lịch đối soát 7, 15, 7 ngày. Đơn đầu hoàn toàn bộ đảo đúng mức gốc 5% một lần. Trạng thái đầu không chứng minh đã giao hàng.

**E03 · Tái sử dụng trên 1.000 cấu hình.** Có 450 CP, 450 CPD và 100 CPDQ. Dùng CP để nhận dạng khiến 100 cấu hình bị gán sai. Dùng CPD phát hiện cả 100 chưa khớp. Khi có xác nhận rằng Q là điều kiện bổ sung, 10/10 cách ghép hai lượt chạy chung trọng số trong họ đã thử khớp. Bản chọn khớp 160 cạnh của 32 cặp trạng thái. Phát lại 120.000 chuỗi, 600.000 bước không thấy sai. Nếu yêu cầu Q phải đến trước lần thu đầu tiên, CPDQ là phản ví dụ. Đây là kiểm hành vi trên cấu hình mô phỏng, chưa đo tải hay cách ly 1.000 doanh nghiệp.

Nguồn: E01–E03 [LOCAL_SYNTHETIC, 2026-12-19] [C-LEARNED-STATE](CASES.md#c-learned-state) và [C-CONTROLLER-COMPOSITION](CASES.md#c-controller-composition). Các tệp đối chiếu được định danh ở FMF-EVIDENCE.

## FMF-ERP

**E04 · Luồng đơn và thu hộ.** Trong mô phỏng xuất 100 kg, khách nhận 90 kg, 10 kg quay về chờ kiểm. Hàng nhận 9 triệu đồng, phí có chứng từ 100.000 đồng, tiền về 8,9 triệu đồng ở kỳ sau. Thưởng giả định 5% trên giá trị thực nhận trước phí là 450.000 đồng. Lấy lượng xuất thay lượng nhận gây lệch 50.000 đồng dù lệnh phát đúng thời điểm. Bộ chạy giữ nguyên kết quả khi lặp sự kiện và từ chối 9 ca vi phạm. Đây là báo cáo quản trị mô phỏng qua hai quý.

Ghép vận đơn với khoản thu hộ dùng 12.000 ca học, 4.000 ca chọn ngưỡng, 4.000 ca kiểm. Quy tắc sai 18, Naive Bayes sai 16. Khoảng phân vị chênh lệch từ −8 đến +4 qua 3.000 lần lấy mẫu lại theo nhóm chưa cho thấy ưu thế. Khi thay một số mã bằng mã sai nhưng hợp lệ, sai tăng lên 242 và 350. Trên nhóm mới, thêm kiểm tra tuyến giảm sai từ 386 xuống 28, đồng thời tăng số ca chưa ghép từ 739 lên 2.004. Tăng dữ liệu học cùng kiểu lên 120.000 ca vẫn sai 16 và 350 ở hai bộ kiểm cũ.

**Kinh tế giả định.** Với đúng tham số mô phỏng chi phí phát triển và 12 tháng vận hành, phương án có AI bắt đầu thấp hơn từ 471 đơn vị. Ở 1.000 đơn vị cần tiết kiệm hơn 7,68 giờ mỗi đơn vị để thấp hơn. Nếu chỉ tiết kiệm 6 giờ thì chi phí cao hơn. Đây là phân tích độ nhạy, chưa phải mức tiết kiệm đo được.

**E05 · Dự báo ca trưa.** Dữ liệu công khai một tiệm bánh gồm 9.465 giao dịch trên 159 ngày. Dự báo lúc 11 giờ cho khoảng từ 11 giờ đến trước 15 giờ. Dùng 28 ngày tạo lịch sử, 61 ngày khớp, 28 ngày chọn hệ số, khớp lại trên 89 ngày và thử 42 ngày cuối. Ridge có 16 đầu vào, 3 đầu ra và 51 tham số. So với trung bình 4 ngày cùng thứ, sai số tuyệt đối trung bình tổng đơn từ 6,08 còn 5,57, sát hơn 22/42 ngày. Đơn có cà phê từ 3,42 còn 3,20. Đơn có bánh mì từ 3,57 còn 3,08. Ngưỡng minh họa trên 10 đơn bánh mì cho 11 nhắc đúng, 3 bỏ sót, 7 báo dư so với 9, 5, 8. Đã đối chiếu 126 dự báo. Số giao dịch có món không xác định số lượng bán hoặc thiếu kho.

Nguồn: E04 [LOCAL_SYNTHETIC, SCENARIO] [C-RANKING-SHIFT](CASES.md#c-ranking-shift). E05 [PUBLIC_DATA_LOCAL_TEST] [C-SHIFT-FORECAST](CASES.md#c-shift-forecast) và [nguồn BreadBasket](https://github.com/prasertcbs/basic-dataset/blob/8415fd4eedd124d739d75430853796e13ded1009/BreadBasket_DMS.csv). Thử ngày 19/12/2026.

## FMF-STOCK

**E06 · Đặt mua, xác nhận, trừ kho.** Cây quyết định có nhánh so sánh tuyến tính và lá dự đoán số. Một mã hàng, ba trạng thái, hai lệnh, tồn nguyên 0–200, đặt 1–50. Đặt chưa trừ. Xác nhận thành công trừ một lần. Đơn thiếu vẫn chờ. Với tồn 100 và đơn 7, số tồn lần lượt là 100 sau đặt, 93 sau xác nhận và 93 sau khi xác nhận lại.

| Chỉ tiêu | 30 mẫu | 31 mẫu |
|---|---:|---:|
| Sai trên tập đã học | 0 | 0 |
| Sai trên 60.300 tổ hợp | 50 | 0 |
| Sai ngoài cả 31 mẫu, cùng 60.269 tổ hợp | 49 | 0 |

Bổ sung ví dụ mua 6 khi còn 6 làm ngưỡng thiếu thay đổi. Bản cuối khớp 14.224 chuỗi từ 1 đến 7 bước, có chồng lấp với lưới. Cố ý sửa hệ số lá làm đơn báo thành công nhưng số tồn vẫn 100. Hai lệnh cùng đọc tồn cũ 10 có thể cùng cho phép bán 7 và 6. Giao dịch SQLite mở trước khi đọc giữ nhất quán 20/20 cặp và hoàn tác khi ghi lỗi. Trung vị 11 vòng đo cục bộ trên 60.300 đầu vào, mã viết tay 4,16 ms, cây 34,84 ms, chưa tính lưu trữ. Cách làm trực tiếp đơn giản và nhanh hơn ở phép thử này.

**E07 · Có bán hộp cuối cùng?** Hai bản dùng cùng mã và cùng 31 đầu vào, chỉ đổi đáp án của ca 6/6. A cho bán hết. B yêu cầu dư ít nhất một hộp. Cả hai khớp chuẩn tương ứng trên 60.300 tổ hợp. Đổi đúng 50 quyết định, 49 ngoài mẫu, giữ nguyên 60.250. Với 12 mua 12, A còn 0 và B giữ đơn chờ. Với 13 mua 12, cả hai còn 1. Cây 30 mẫu vốn trùng hành vi B do cách chọn điểm chia. Khớp mẫu chưa phân biệt được chính sách chủ đích. Một mức dự trữ cũng có thể dùng tham số.

Nguồn: E06–E07 [LOCAL_SYNTHETIC, 2026-12-19] [C-LEARNED-TRANSITION](CASES.md#c-learned-transition). Đo thời gian là số liệu của lượt gốc.

## FMF-TRANSFER

**E08 · Phân bổ lợi ích CTV.** Một người có thể hỗ trợ kích hoạt, kết nối đầu vào và chốt đầu ra. Phân biệt nguồn giới thiệu đã khóa với người trực tiếp thực hiện. Chỉ quét mã không tự sinh thưởng. Ví dụ mô phỏng có 5.000 đồng cho kích hoạt, 1% cho đầu vào và 5% cho đầu ra. Khi có cả hai vai trò trên đơn bán, A ưu tiên người giới thiệu, B dùng tỷ lệ chia cấu hình. Ở 10 triệu đồng và 60/40, B chia 300.000 và 200.000 đồng. Đổi mức từ 5% sang 6% cho đơn mới được 360.000 và 240.000 đồng với cùng cây. Đơn cũ giữ phiên bản cũ.

Hai cây dùng 66 tình huống, mỗi tình huống có hai bộ số, chỉ hai tình huống khác đáp án. Tỷ lệ đầu ra học là 3% và 7%. Họ phép tính do người thiết kế giới hạn. Bản B thiếu cả hai tình huống phân biệt vẫn đúng mọi tổng tiền nhưng sai 256 phân bổ theo vai trò. Một nửa bị che khi gộp cùng định danh, còn 128 ca sai theo người. Bổ sung một tình huống với hai bộ số đủ cho phép kiểm này. Hai bản đủ khớp 15.360 tổ hợp mỗi bản, gồm 12.640 ca có trạng thái ngoài 66 dòng. Khi đổi A sang B, đúng 128 ca đổi tiền theo người, 15.232 giữ nguyên. Thử đổi tỷ lệ trên 3.840 cặp, đúng 128 cặp đổi. Mỗi bản khớp 360 chuỗi, 1.800 bước, 240 lần ghi. Đã thử khóa trùng, 10 cặp đồng thời và hoàn tác khi dòng thứ hai lỗi trên SQLite.

**E09 · Dùng lại ở một cửa hàng nội thất mô phỏng.** Giữ nguyên hai tệp cây A 452 byte và B 491 byte. Kích thước này chưa tính bộ đọc. Python, JavaScript và SQLite khớp lệnh, cờ sau, tiền từng vai trò trên cùng 15.360 tổ hợp mỗi bản. Gộp theo người được đối chiếu giữa Python và JavaScript. Bản Node.js chạy độc lập không cần công cụ học. Ví dụ 12 triệu đồng với 2,5% và 70/30 cho 210.000 và 90.000 đồng sau khi ký nhận.

Chủ động biến “đã xuất kho” thành “đã ký nhận” trên 2.560 đầu vào bán hàng của B làm 512 ca ghi sớm. Cần kiểm cả giao diện dữ liệu và ý nghĩa chứng cứ tại dự án đích. Khả năng chuyển giao đòi hỏi bộ đọc tương thích. Các phương án thư viện, dịch vụ dùng chung và bảng quy tắc cũng cần được so sánh trên cùng yêu cầu.

Nguồn: E08–E09 [LOCAL_SYNTHETIC, 2026-12-19] [C-LEARNED-ALLOCATION](CASES.md#c-learned-allocation). Các chữ A và B chỉ có nghĩa trong từng thí nghiệm. Không dùng những giả định minh họa làm chính sách vận hành.

## FMF-EVIDENCE

**Sổ kiểm chứng ngày 19/12/2026.** Bản công khai lưu kết luận kỹ thuật và các phản ví dụ. Gói riêng `FMS_Model_Foundry_2026-12-19.zip` lưu hiện vật theo mã dưới đây. Các gói gốc có hướng dẫn, nguồn, giới hạn và dữ liệu thử tương ứng.

| Mã | Phép thử | Bằng chứng kiểm lại | Số tệp |
|---|---|---|---:|
| E01 | Điều khiển theo sự kiện | kết quả và kiểm chuyển phiên bản | 2 |
| E02 | Đổi chính sách, đảo khoản cũ | nhật ký mô phỏng và đối chiếu SQLite | 1 |
| E03 | Ghép mô hình trên nhiều cấu hình | kết quả thử, gồm phản ví dụ về thứ tự | 1 |
| E04 | ERP và thu hộ | kết quả luồng đơn, đối soát và kịch bản chi phí | 1 |
| E05 | Dự báo ca trưa | chỉ số, trọng số và dự báo | 3 |
| E06 | Đặt mua và tồn kho | hai cây và kết quả | 3 |
| E07 | Hộp cuối cùng | hai cây, kết quả và danh sách thay đổi | 4 |
| E08 | Phân bổ theo vai trò | hai cây, kết quả và danh sách thay đổi | 4 |
| E09 | Dùng lại khác môi trường | kết quả tương thích và đối chứng sai ngữ nghĩa | 1 |

Giải nén từng gói vào thư mục tạm riêng, giữ bản gốc để đối chiếu, bỏ đầu ra đã chọn ở bản tạm rồi chạy lại các lệnh tương ứng. Cả 20 tệp được tạo lại trùng từng byte với bản gốc. Một số phép kiểm dùng trọng số đã có. Không phải mọi mô hình đều được huấn luyện lại. Không tính lần đo tốc độ, phép thử chín giả thuyết, đối chứng tăng mười lần dữ liệu hay đánh giá trực quan giao diện vào 20 tệp này.

Các lưới có thể chồng lấp. Không cộng số tổ hợp thành số giao dịch, người dùng hoặc khách hàng. Tách kết quả tái lập tại chỗ, kiểm định độc lập, thử trên dữ liệu được phép và vận hành thực tế.

Nguồn: FMF-E10 [LOCAL_REPLAY, 2026-12-19] Nhật ký replay.json trong gói riêng. Bảy CASE/1 gốc tại [mốc nghiên cứu](https://github.com/luannguen/LLMFramework/blob/1c4a9dea292bac18a51ea0e52e00a691c61bc0b9/CASES.md). Phiên bản này chưa có kiểm định độc lập.

## FMF-NEXT

**Đang ở giai đoạn nguyên mẫu.** Câu hỏi tiếp theo là AI tổng quát có tự xác định được phần cần học, dữ liệu còn thiếu và phương án đủ tốt khi chỉ nhận mô tả nghiệp vụ hay không.

Đề xuất cho lần tiếp tục nếu chủ dự án chọn hướng này.

1. Chọn một nghiệp vụ nhỏ chưa dùng khi thiết kế. Khóa trước bộ nghiệm thu độc lập và những tình huống không được làm thay đổi.
2. Chỉ cung cấp mục tiêu, dữ kiện có quyền dùng và ràng buộc. Ghi câu hỏi AI cần làm rõ, cách xác định phần phải lưu và lý do chọn cấu hình, dùng lại hoặc huấn luyện.
3. Trên cùng đầu bài, so với phương án cấu hình đơn giản. Đo thời gian chuyên gia, tạo nhãn, duyệt, sửa, triển khai, thay đổi lần hai và chuyển dự án. Ghi cả lỗi, bỏ sót, tỷ lệ phải hỏi lại và chi phí phục vụ.
4. Nếu thử với dữ liệu thật được phép, trước hết chỉ đối chiếu song song. Tách rõ quyền duyệt và quyền ghi. Kiểm chứng lại nguồn, số tiền, người hưởng, thời điểm, lệnh lặp và hành vi ngoài miền.

Chưa chứng minh có một nhà máy tự động đầu cuối, khả năng tự thay toàn bộ ERP, giảm chi phí ở quy mô lớn hay an toàn ghi giao dịch thật. Chưa có yêu cầu triển khai sản phẩm từ hồ sơ này.

Nguồn: FMF-N01 [PROPOSED, 2026-12-19] Kế hoạch kiểm chứng rút ra từ FMF-DESIGN, FMF-STATE, FMF-ERP, FMF-STOCK và FMF-TRANSFER. Chưa thực hiện.
