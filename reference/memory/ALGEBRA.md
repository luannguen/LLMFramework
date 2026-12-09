# ALG/1 — Đại số tri thức trên ASM/1
Hiệu lực M15 (10/12/2026). Định nghĩa phép toán để Agent đọc, ghi và suy luận có điều kiện bằng công cụ hiện có. Không là ngôn ngữ lập trình mới, engine chứng minh, DB hoặc lớp lưu trữ mới. ASM/1 và MODEL.md vẫn là schema canonical; ALG/1 thao tác trên mệnh đề/địa chỉ của schema đó. Chỉ đọc phần cần cho thao tác hiện tại. Không nạp toàn tài liệu đại số nếu chỉ hồi tưởng một claim đủ nghĩa.

## 1. Toán hạng có kiểu và ngữ cảnh
- Concept: định danh trong miền; alias chỉ là ứng viên chuẩn hóa, không là equality.
- Claim: K=(ID,S,R,O,Q,E); Q=(mode,pol,scope,at,if). E là tập tham chiếu nguồn phân biệt được; giữ locator/revision, nhãn, bằng chứng gốc. at là thời điểm báo cáo/baseline, không mặc định hiệu lực. Claim là assertion được ghi, không nhất thiết đúng ngoài nguồn.
- Context c=(domain,identity,scope,validity/asOf,intent,mode yêu cầu,mức bằng chứng,revision,quyền đọc). Unknown scope/time không wildcard. Chỉ có thể xác nhận tương thích khi có căn cứ; không ghép khác tenant, hệ thống, baseline hoặc mode thành hiện trạng.
- ClaimRef: repo@commit:path#record/claim; REF(id) rút gọn trong đúng miền/revision đã ghim, resolve sang địa chỉ đầy đủ. Packet giữ nguồn và qualifier sau giải tham chiếu. ID, hash, cạnh hồi tưởng và embedding không là mệnh đề.
- View: biểu thức lấy tập ClaimRef; Rule: điều kiện + phép suy ra kết luận mới có căn cứ; Proof: kết luận, rule ID/version, tiền đề ghim, context và lineage. Tách retrieval, derivation và execution. View/Rule không cấp quyền làm việc ngoài.

## 2. Đại số tập hợp và quan hệ
K là tập claim có ID; E là tập evidence định danh theo nguồn/vị trí/revision; tập hợp không đếm nhắc lặp như nhiều nguồn.
| Toán tử | Định nghĩa/kiểu trả về | Ràng buộc |
|---|---|---|
| REF(id) | tập một claim được giải tham chiếu, hoặc lỗi/UNKNOWN | ghim revision, không tự bịa đối tượng |
| UNION(A,B), A ∪ B | hợp tập theo ClaimRef | cùng claim giữ một bản; evidence union khi chứng minh cùng claim; không hòa tan xung đột |
| INTERSECT(A,B), A ∩ B | các phần tử cùng định danh/điều kiện so sánh | khác ID không mặc định khác nghĩa; không nhập dựa alias |
| DIFF(A,B), A − B | phần tử có trong A nhưng không trong B | phần chưa ghi trong tập được xét, không phải phủ định chân lý |
| FILTER(K,p), σ_p(K) | claim thỏa điều kiện p rõ ràng | p unknown thì trả riêng UNKNOWN hoặc bỏ với lý do, không coi false |
| PROJECT(K,F), π_F(K) | packet trường cần | không loại ID, qualifier cần, nguồn, bất định hoặc điều kiện để tiết kiệm |
| JOIN(A,B,on,c), A ⋈ B | cặp thỏa khóa join đã định nghĩa và scope tương thích | join dữ liệu khác với suy luận logic; không cross product hoặc same-name join mù |
| CHECK(source,c) | VERIFIED / REFUTED / UNKNOWN / CONFLICT trong phạm vi kiểm tra | đọc đúng nguồn nếu được phép; không có nguồn -> UNKNOWN; không biến DRAFT thành runtime |
| EXPAND(expr,c,budget) | tập ClaimRef/evidence cần cho biểu thức | chống vòng, giới hạn, resolve tất cả dependency cần; nếu không đủ ghi partial |
UNION/INTERSECT trên tập cùng kiểu giao hoán, kết hợp, idempotent. Không áp các tính chất này lên mọi predicate nghiệp vụ hoặc phép nối. Không gộp tuple khác scope chỉ vì subject/object giống. Số học chỉ dùng với đại lượng có đơn vị, kỳ, định nghĩa và nguồn tương thích; thiếu dữ liệu không phải 0; không cộng doanh số dự kiến với thực tế.

## 3. Chuẩn hóa, tương đương và chống trùng
- exact(K)=SHA256(UTF8(JSON compact([S,R,O,Q_expanded] sau NFC+trim))) như MODEL. ID/E tách khỏi fingerprint; phải mở rộng @Q binding trước hash. Hash trùng -> kiểm tuple thực; không chứng minh truth. KEYS chỉ dẫn xuất, không đọc mặc định.
- core(K)=(S,R,O) đã chuẩn hóa theo identity/predicate có căn cứ, chỉ để tìm ứng viên. Dùng MAP, record và KEYS hiện có; không tạo hash thứ hai bắt buộc. core giống không đủ để merge, vì Q khác có thể đổi nghĩa. Đối chiếu condition, modality, polarity, scope và validity, nguồn. Đừng dùng thời điểm quan sát làm hiệu lực.
- same_meaning(A,B,c) chỉ khi hai chiều entailment A⇒B và B⇒A có căn cứ, cùng phạm vi/mode/điều kiện; có UNKNOWN thì không gộp. Định danh thực thể và tương đương mệnh đề là hai phép khác nhau. A⇒B một chiều chỉ là ứng viên subsumption, không phải equality.
- D0–D5/retire của MODEL tiếp tục hiệu lực. Δ = Incoming − Known là ứng viên mới sau chuẩn hóa và so sánh đã chứng minh, không phải lấy hash khác làm tri thức mới. Duplicate hợp nhất tập E; revision giữ ID khi cùng identity; mâu thuẫn cùng ngữ cảnh giữ cả hai; thay nguồn/điều kiện phải re-evaluate các biểu thức phụ thuộc.
- Tối ưu phân tích nhân tử: nếu cùng Q chính xác, có thể bind Q một lần trong record và tham chiếu @Qn; nếu cùng phần chung về nghĩa nhưng không chứng minh tương đương thì giữ riêng. Không rút một điều kiện chung nếu điều đó tạo tổ hợp chưa có (spurious tuple). Chỉ thay biểu diễn nếu EXPAND khôi phục các tuple/nguồn đầy đủ; so byte/token cả binding/legend. DCT/1 dùng tuple mở rộng; binding không đổi hash, ID hay ngữ nghĩa.

## 4. Trạng thái bằng chứng bốn giá trị (không là độ chắc chắn xác suất)
Với mệnh đề φ và context c đã xác định, lưu/đọc riêng tập hỗ trợ dương E+(φ,c) và âm E−(φ,c) có căn cứ, cùng các claim unknown, chưa xác minh, xung đột. Chỉ chọn evidence đủ theo mode, scope, thời gian và yêu cầu. Nhãn report/design/requirement/proposed không tự thành thực tế. Mode unknown hoặc pol=? không tạo hỗ trợ âm; chưa audit không phải refuted.
B(φ,c) = (E+≠∅, E−≠∅):
| Cặp | Nhãn | Cách dùng |
|---|---|---|
| (0,0) | UNKNOWN | thiếu hỗ trợ phù hợp, không kết luận false |
| (1,0) | SUPPORTED | có hỗ trợ theo nguồn/phạm vi, không bảo đảm đúng tuyệt đối |
| (0,1) | REFUTED | có căn cứ phủ định trong phạm vi |
| (1,1) | CONFLICT | nguồn trái nhau cùng ngữ cảnh; không tùy tiện chọn bên hoặc suy ra mệnh đề bất kỳ |
Chỉ đánh CONFLICT khi sự không thể cùng đúng và overlap phạm vi/hiệu lực đã được xác lập. Nếu khác thời gian/mode/môi trường, tách context; nếu chưa rõ overlap, giữ conflict candidate. B là projection theo truy vấn, không ghi đè các claim gốc. Khi hợp nhất evidence cùng context, tập dương/âm dùng union, không cộng điểm tin cậy.

## 5. Predicate contract và suy luận có chứng minh
Một predicate có kiểu toán hạng, nghĩa, scope, polarity, tính chất được cho phép (symmetric/inverse/transitive nếu có căn cứ). Mặc định không có tính chất suy diễn. `related_to`, `constrained_by`, `context_from` trên MAP là RecallEdge, không tham gia proof nghiệp vụ. `requires` là yêu cầu/điều kiện, không có nghĩa đã thực hiện hoặc đủ điều kiện; `auto_grants` không đồng nghĩa `eligible`; `path` thiết kế không khẳng định liên kết instance; `has` report không audit. Các predicate còn lại là domain-local, đọc đúng nghĩa trong claim, không tự gán luật.
Rule tối thiểu gồm ID/version, premise có type + biến, head có biến đã ràng buộc, context constraints, source/authorization, mode kết luận, provenance, trạng thái (candidate/accepted/retired). Quy tắc nghiệp vụ phải có nguồn/được duyệt trước khi suy ra; candidate chỉ là đề xuất. Không dùng recursive negation, closed-world inference, bắc cầu tùy ý, đảo điều kiện, khẳng định hậu quả hoặc biến tương quan thành nhân quả.
R-ID-SYM/1 (accepted, query-only, nguồn D-0006): strict identity same_as(A,B) trong cùng context, có bằng chứng tường minh, pol=+ hoặc - ⇒ same_as(B,A) với đúng pol/mode/Q/E, chỉ đổi hai toán hạng. Nếu alias, tương tự, chưa rõ loại đối tượng hoặc pol=?, không áp dụng. Không suy từ A≠B ra quan hệ khác; không tự đồng nhất entity. Đây là rule đảo thứ tự của quan hệ đồng nhất/khác biệt, không xác nhận nghiệp vụ runtime. Ví dụ từ S-ROLE.3: thiết kế FieldSales≠CTV cho phép diễn đạt CTV≠FieldSales trong chính baseline; không tạo claim mới. Mọi rule khác chưa accepted nếu không có hồ sơ.
Proof = {conclusion,rule,inputs:[ClaimRef@revision],context,qualifiers,evidence,unresolved}. Tính chất chỉ áp dụng khi các premise hợp lệ, kết luận giữ mode/yếu tố bất định phù hợp, không mạnh hơn tiền đề. Không suy diễn từ recall path; nếu premise thiếu hoặc CONFLICT, mặc định dừng và báo điều còn thiếu. Không materialize closure. Có thể trình bày kết luận dẫn xuất theo yêu cầu, ghi rõ rule; chỉ lưu công thức/refs nếu giá trị tái sử dụng, không lưu mọi kết quả.

## 6. Hàm, biểu thức và trừu tượng hóa tri thức
F(c,args)=EXPAND(expression,c,budget) là hàm hồi tưởng thuần trên snapshot và context, không side effect. MAP có thể đăng ký view tên ổn định, intent, args/điều kiện, biểu thức REF/UNION/FILTER/JOIN/CHECK, dependency. Đọc khi câu hỏi cần, MID đủ thì không gọi. Không persist kết quả view như fact; giữ bản chiếu chỉ trong MID/working packet. Cache key nếu dùng = (view/rule version, normalized args, context, revisions của inputs); phải re-evaluate khi bất kỳ dependency đổi. M16 áp dụng memo có điều kiện theo [REUSE.md](REUSE.md), không có cache runtime mới. Công thức tham chiếu đến chính nó hoặc chu trình không resolve thì dừng, không tự recursive expansion.
Ví dụ tập giả định: q chung cho A,B,C; q×{A,B,C} chỉ là biểu diễn 3 tuple ban đầu khi q thực sự giống hệt. Trong logic, P(x)∧Q(x) không được nhân với các x khác nếu không có căn cứ. Khái quát G(x) từ ví dụ A,B là candidate; kiểm điều kiện/ngoại lệ, phản ví dụ, nguồn quy tắc hoặc chứng minh trước khi accepted. Không dùng quy nạp từ một mẫu hữu hạn làm chân lý toàn miền.
Formal Concept Analysis-inspired: I⊆Objects×Attributes trên dữ liệu đã ghi; A' là thuộc tính chung của các đối tượng A; B' là đối tượng có mọi thuộc tính B; closure B'' là thuộc tính chung trong mẫu. Chỉ tính trên context phù hợp, thiếu thuộc tính không là false. Closure là gợi ý phần chung/hàm, không xác lập quy luật ngoài mẫu. Chưa dựng concept lattice runtime; dùng khi một khối lặp đủ lớn.

## 7. Đại số provenance và hiệu chỉnh
Biểu diễn lineage bằng biểu thức support có kiểu: Alt(E1,E2) (nguồn thay thế cho cùng kết luận), All(E1,E2) (cùng cần cho một derivation); toán tử OR/AND của hỗ trợ, không là cộng/nhân xác suất. Idempotent theo cùng địa chỉ nguồn; nguồn có thể phụ thuộc nhau, không tăng confidence vì số đường. Giữ các provenance khác biệt, không rút gọn làm mất điều kiện/nguồn. Ví dụ All(Ref(A),Ref(B)) mất hỗ trợ nếu một premise bị rút; Alt có thể còn hỗ trợ khác hợp lệ. Biểu thức không tự chứng minh nguồn là đúng. Không tuyên bố triển khai đầy đủ provenance semiring.
Dependency D(X) = tập rule/view/claim/projection dùng X. Khi X đổi/retire, cần invalidation theo dependency và revision, không ghi đè bằng kết luận ngược. Kiểm lại evidence còn hợp lệ; rút conclusion dẫn xuất không còn support, giữ lịch sử và nguồn. Nếu cùng claim được nguồn khác hỗ trợ, không retire chỉ vì mất một nguồn. Giữ proof pointer nếu lưu lâu dài; không copy toàn raw. MID revision cũ và route hint bị vô hiệu, làm mới đúng địa chỉ. Agent áp dụng lúc đọc/ghi, chưa có truth-maintenance engine.

## 8. Mạng thưa, ma trận và truy xuất theo mục đích
MAP là sparse coordinate list của RecallEdge (from, type, to, intent guard, relevance); không lưu dense adjacency matrix thứ hai. Với câu hỏi q và context c, A_q[i,j]=1 khi có cạnh hồi tưởng hướng i→j, guard q/c thỏa, thiếu dữ kiện và được quyền truy xuất. Không có cạnh = không mở mặc định, không phải tri thức phủ định. Vector hàng f biểu diễn frontier hiện tại. Boolean semiring: (f⊗A_q)[j]=∨_i(f_i∧A_q[i,j]); next=(f⊗A_q)∧¬visited. Dùng set/list tương đương thay ma trận vật lý; một bước mặc định, bước kế tiếp phải có lý do, kiểm budget và độ đủ. Có thể xếp ưu tiên theo HIGH/MEDIUM, chi phí, evidence gap; không biến thành probability hay độ tin cậy. Không nhân ma trận để suy ra truth, không duyệt closure hay path ngoài phạm vi. Kiểu cạnh khác nhau không mặc định compose. Với knowledge relation, JOIN chỉ tạo cặp; kết luận cần Rule/Proof.
Ví dụ M15: V-TRACE chọn REF(P-LINK.1/P-LINK.2); nếu hỏi hiện trạng mới thêm P-QR.5 và I-EVIDENCE.2/nguồn. Không suy rằng có chuỗi traceability thật chỉ vì tồn tại đường hồi tưởng. V-REVENUE-ACTUAL đọc guard và release, thiếu nguồn số liệu -> UNKNOWN. Các view thật ở memory/vena:MAP.md.

## 9. Thứ tự áp dụng
Read: MEMORY→AGENTS→MID đủ thì dừng; nếu thiếu INDEX/MAP, chọn view/claim hoặc cạnh cần, resolve với scope/revision, expand @Q, kiểm evidence, chỉ suy ra bằng rule được phép, trả packet + nguồn/unknown. Write: normalize→candidate match→D0–D5→factor exact nếu có lợi→commit leaf/MAP/KEYS→invalidate dependencies→rebuild MID/checkpoint. Không cần mọi phép toán cho câu hỏi đơn. Không thêm dữ liệu nội bộ chưa được phép vào repo public.
M15 áp dụng biểu diễn/factoring thực tế và view/contract; quy tắc, toán tử, bốn trạng thái và ma trận là semantics vận hành Agent, chưa có tự động cưỡng chế. Không chạy benchmark LLM hoặc dựng engine. Xem D-0006 và K-LLM:ALGEBRA-RESEARCH.md để biết nguồn nghiên cứu và đo kích thước thật.
M16: phân biệt projection/inference/observation, procedural contract và derived memo theo REUSE.md. Các view vẫn chỉ REF, không lưu kết quả như base. Đánh giá dependency khi memo hit; compute on demand mặc định.
