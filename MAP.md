# K-VENA — định tuyến ASM/1
Cập nhật 2026-12-18. Leaf/record là nguồn hồi tưởng hiện hành, không phải runtime. Chỉ đọc nhóm/claim cần thiết. Schema main:memory/MODEL.md. Canonical/evidence giữ trong nhóm record; Git blob xác thực phiên bản. KEYS.md chỉ dành cho chống trùng chính xác sau chuẩn hóa, không mở khi đọc.

## Khái niệm (ID có nghĩa; alias định tuyến, không khẳng định đồng nhất ngoài miền)
| Concept | Alias/từ gợi nhớ | Địa chỉ |
|---|---|---|
| VENA, Base44, FMS | vena.asia, workspace, nền tảng, pháp nhân | IDENTITY.md · I-PLATFORM; IDENTITY.md · I-EVIDENCE |
| FarmMap, Farm | bản đồ, vùng trồng, ảnh farm | PRODUCT.md · P-FARM |
| QR, SKU | mã QR, mã sản phẩm, bánh bò | PRODUCT.md · P-QR |
| ProductStory, QuickBuy | kể chuyện, storytelling, mua nhanh | PRODUCT.md · P-STORY |
| Traceability, ProductLot | truy xuất nguồn gốc, lô, batch, thu hoạch | PRODUCT.md · P-LINK |
| Seller, Supplier, Điểm bán | mô hình kinh doanh, kênh phân phối | BUSINESS.md · B-MODEL |
| Consignment | ký gửi, tồn, owner, custodian | BUSINESS.md · B-CONSIGN |
| Revenue | nguồn thu, doanh thu, GMV, margin, giao dịch giả | BUSINESS.md · B-REVENUE |
| FieldSales, CTV | sales thị trường, cộng tác viên, điểm thị trường | SALES.md · S-ROLE; SALES.md · S-FLOW |
| Attribution, Commission, QRScan | ghi nhận, thù lao, hoa hồng | SALES.md · S-ATTR |
| VENAConnect | nội dung, đào tạo, UGC, ticket | GOVERNANCE.md · G-CONNECT |
| Authorization, Audit, Idempotency | phân quyền, kiểm toán, đối soát | GOVERNANCE.md · G-CONTROL |
| Release | production, kiểm chứng, test, gate | GOVERNANCE.md · G-RELEASE |
| Subscription | gói, giá, quyền lợi | SUBSCRIPTION.md · U-REQUEST; SUBSCRIPTION.md · U-DESIGN |

## Recall edges (không phải knowledge claims)
HIGH/MEDIUM chỉ là ưu tiên định tính. Chỉ mở khi thiếu dữ kiện + khớp điều kiện; nếu đủ thì dừng. Các cạnh cụ thể hóa đường dẫn cũ hoặc đề xuất mới; chưa benchmark sau migration.
| Từ | Quan hệ | Đến | Mức | Điều kiện |
|---|---|---|---|---|
| PRODUCT.md · P-QR | related_to | PRODUCT.md · P-LINK | HIGH | hỏi truy xuất vùng trồng đến lô/QR |
| PRODUCT.md · P-FARM | related_to | PRODUCT.md · P-LINK | HIGH | hỏi Farm với thu hoạch/lô |
| PRODUCT.md · P-STORY | related_to | PRODUCT.md · P-QR | MEDIUM | hỏi thông tin QR trên trang chuyện |
| PRODUCT.md · P-LINK | context_from | IDENTITY.md · I-EVIDENCE | HIGH | hỏi bằng chứng triển khai thực tế |
| SALES.md · S-ROLE | constrained_by | BUSINESS.md · B-MODEL | HIGH | thiết kế bán hàng/role seller |
| BUSINESS.md · B-MODEL | role_reference | SALES.md · S-ROLE | HIGH | hỏi CTV/Field Sales |
| SALES.md · S-ATTR | constrained_by | BUSINESS.md · B-CONSIGN | HIGH | thiết kế ký gửi/tồn/owner |
| SALES.md · S-ATTR | constrained_by | GOVERNANCE.md · G-CONTROL | HIGH | hỏi kiểm soát thù lao, quyền hoặc đối soát |
| SALES.md · S-ATTR | policy_reference | BUSINESS.md · B-REVENUE | HIGH | hỏi giao dịch giả/doanh thu |
| SUBSCRIPTION.md · U-DESIGN | constrained_by | GOVERNANCE.md · G-CONNECT | HIGH | quyền lợi liên quan Connect/UGC |
| SUBSCRIPTION.md · U-DESIGN | constrained_by | BUSINESS.md · B-MODEL | HIGH | quyền chào bán/seller |
| BUSINESS.md · B-MODEL | context_from | IDENTITY.md · I-PLATFORM | MEDIUM | phân biệt VENA/Base44 và FMS |
| BUSINESS.md · B-REVENUE | context_from | GOVERNANCE.md · G-RELEASE | HIGH | hỏi số liệu production hoặc bằng chứng release |

Dừng khi đủ; không duyệt bắc cầu, chống vòng theo địa chỉ ghim revision. Mở nguồn canonical nếu yêu cầu trạng thái mới hoặc thiếu chứng cứ. Không biến ưu tiên truy xuất thành độ tin cậy.

## Đại số hồi tưởng (ALG/1)
View là hàm lấy tham chiếu, không là mệnh đề mới hoặc bản sao nội dung. Chỉ mở nếu nhu cầu khớp và MID chưa đủ; mỗi REF phải giải ra claim + qualifier + E ở revision miền đã ghim. Chọn subset đủ trả lời, không bắt buộc nạp hết view. Ký hiệu REF, UNION, FILTER và CHECK theo main:memory/ALGEBRA.md. Không suy diễn production từ design/proposed. Mọi view sau là chỉ mục dẫn xuất, không cấp quyền.
| View | Khi nào dùng | Biểu thức |
|---|---|---|
| V-QR-COMMISSION | QR scan, căn cứ hoa hồng | UNION(REF(S-ATTR.2), REF(S-ATTR.1)); nếu cần quản trị thêm REF(G-CONTROL.1); nếu hỏi runtime, CHECK nguồn |
| V-TRACE | mô hình vùng trồng tới QR, bằng chứng triển khai | UNION(REF(P-LINK.1), REF(P-LINK.2)); nếu hỏi hiện trạng thêm REF(P-QR.5), REF(I-EVIDENCE.2) |
| V-CONSIGN-RELEASE | điều kiện mở ký gửi, quản trị và tồn | UNION(REF(S-ATTR.3), REF(B-CONSIGN.3), REF(G-CONTROL.1), REF(G-RELEASE.1)); chỉ là tập điều kiện thiết kế, không đủ để duyệt release |
| V-REVENUE-ACTUAL | số liệu thực tế, phạm vi production | UNION(REF(B-REVENUE.2), REF(G-RELEASE.1)); CHECK nguồn số liệu, nếu không có -> UNKNOWN, không trả 0 |
| V-ROLE | phân biệt Field Sales và CTV | UNION(REF(S-ROLE.2), REF(S-ROLE.3), REF(S-ROLE.5)); nếu hỏi nhận thức chủ dự án thêm REF(S-ROLE.1) |
| V-FARM-PHOTO | hiện trạng, yêu cầu và ảnh FarmMap | UNION(REF(P-FARM.1), REF(P-FARM.2), REF(P-FARM.3)); nếu MID đủ dùng MID, không đọc lại |
REF(ID) định vị bằng tiền tố record và bảng Concept; KEYS chỉ dùng nếu chưa rõ địa chỉ, không đọc hash mặc định. Không lưu kết quả view như tri thức mới. Rule duy nhất được chấp nhận ở phạm vi mô hình: R-ID-SYM (main ALGEBRA.md) cho strict same_as, đảo hai toán hạng và giữ nguyên dấu/mode/scope/time/condition/E; không áp dụng cho alias/related_to. Không cho phép nối transitive mặc định.

## Tri thức thủ tục (MEMO/1)
Chỉ mở thủ tục khi intent khớp và cần một cách làm tái sử dụng hoặc memo chưa đủ. Không đọc toàn PROCEDURES.md mặc định.
| Intent | Thủ tục |
|---|---|
| Thiết kế kiểm soát ký gửi / kiểm readiness | PROCEDURES.md · PROC-CONSIGN-REVIEW |
| Số liệu ký gửi thực tế | PROCEDURES.md · PROC-REVENUE-CHECK |
| Phân biệt hoặc đảo thứ tự Sales/CTV | PROCEDURES.md · PROC-ROLE-EXPLAIN |

Các view ALG/1 là procedural expressions; leaf ASM/1 là base assertions. Kết quả dẫn xuất được khai triển khi cần; memo nếu có nằm ở main MID, không phải fact. Không copy kết quả vào miền.

## Hồ sơ kinh nghiệm (CASE/1)
| Intent | Record | Guard |
|---|---|---|
| FarmMap, bản đồ vùng trồng, học cách triển khai bản đồ | CASES.md · C-FARMMAP | observed_partial; chỉ mở khi cần lịch sử lựa chọn, bằng chứng và khả năng reuse; hiện trạng nghiệp vụ vẫn REF(P-FARM) |
| Quản lý user, nhân viên, khách hàng, chuyên gia, HTX, xã viên, identity/account/role/membership reuse | CASES.md · C-IDENTITY-REUSE | idea; capability/schema Base44 chưa xác minh; mở G-CONTROL và I-PLATFORM theo nhu cầu |
| API economy, API hóa năng lực, unified API, kết nối đối tác, API product, quyền sử dụng dữ liệu theo tổ chức | CASES.md · C-API-ECONOMY | idea; chưa audit, không cấp quyền dữ liệu hoặc thay chính sách; mở M-MAPS-FIRST/M-FREE-TRANSACTIONS khi cần |
| AgStack, OpenAgri, farmOS, EPCIS, nguồn mở nông nghiệp, license, reuse | CASES.md · C-AGTECH-REUSE | source-screened candidate; ghim revision, kiểm lại license/phạm vi VN/auth và Base44 trước tích hợp |

| Unified Maps, FarmMap cutover, contextual layers, universal search, immersive mobile, Map-first commerce | CASES.md · C-MAPS-ONE-TOUCH | observed_partial; kiểm source/runtime mới; C-FARMMAP là lịch sử |
| Voice draft, Assistant Session, AI Map Controller, typed capability, acknowledgement | CASES.md · C-ASSISTANT-ACTIONS | observed_partial; thiết bị/UI/hybrid intent còn gate |
| Global Cart, fulfillment, dine-in, GPS/QR, service zone, GUEST_L0, request/payment eligibility | CASES.md · C-COMMERCE-ELIGIBILITY | CTO chấp thuận hướng, đang gửi Base44; chưa release |
| Ghi đồng thời, nhận việc một lần, updateMany, entity automation, đếm tác động | CASES.md · C-CONCURRENT-WRITES | Mô hình giả và tài liệu Base44. Kiểm SDK, sự kiện và khả năng phục hồi trên môi trường đích. |
| Product Projection, public detail, RLS, catalog, SKU, ME/Offer/location | CASES.md · C-PRODUCT-PROJECTION | observed_partial; owner publish và security migration còn mở |
| LiveOnline, LO, presence actor, consent, block/report, place-first | CASES.md · C-LO-PRESENCE | observed_partial; pilot kín, không public discovery |

| No UI, Agent-native/Intent-driven UX, Generative UI, dynamic workflow, capability planning, A2UI/AG-UI/MCP Apps | CASES.md · C-INTENT-NOUI | idea; nghiên cứu tương lai, không triển khai/đổi roadmap; kiểm proof, policy và license trước pilot |

| QR as real-world intent trigger, physical-to-digital entry, QR arrival, map zoom, auth resume, contextual commerce | CASES.md · C-QR-ARRIVAL | CTO accepted direction and login/flight UAT; all-project login required, supersedes guest fallback; auth enforcement pending |

## Chiến lược thị trường (đề xuất, không phải runtime)
| Intent | Record | Guard |
|---|---|---|
| Xu thế thị trường, kinh tế chú ý, thị trường hàng địa phương | MARKET.md · M-THESIS | nguồn ngoài có thời điểm; hypothesis VENA |
| Kinh tế chú ý/ phản chú ý, trao đổi giá trị, giảm ma sát, giá trị nhân văn, cơ hội công nghệ | MARKET.md · M-EXCHANGE-HUMAN | nguyên lý tổng quát được chủ LF tán thành; hypothesis/phương pháp chưa kiểm chứng, không tự mở dự án hoặc đổi roadmap |
| Bản đồ năng lực kinh tế, công suất khả dụng, tài nguyên dùng chung, khu công nghiệp, nhà máy, B2B, chú ý và giá trị tài sản | MARKET.md · M-CAPABILITY-MAP | CTO idea, hypothesis có điều kiện, chưa phê duyệt hay kiểm chứng; không thay roadmap nông nghiệp |
| Năng lực thị trường, nội dung, niềm tin, Field Sales, nhu cầu và mua lại | MARKET.md · M-CAPABILITIES | đề xuất; tái sử dụng P-STORY/P-QR/P-FARM, S-FLOW/S-ATTR, B-MODEL, G-CONNECT/G-CONTROL |
| Roadmap, pilot, BA/PO, Base44, metric, vai trò | MARKET.md · M-PILOT | đề xuất; cần inventory Base44 thật, approval/baseline; không tự mở rộng |

## Định hướng CTO Maps-first (10/12/2026; chưa phê duyệt BGĐ)
| Intent | Record | Guard |
|---|---|---|
| VENA Maps, một chạm, voice action, QR, TMĐT/bán trước | MARKET.md · M-MAPS-FIRST | CTO direction/report + proposal; chưa audit |
| Miễn phí user, phí giao dịch, thị phần/thu hút vốn | MARKET.md · M-FREE-TRANSACTIONS | đối chiếu U-REQUEST/U-DESIGN và B-MODEL; chưa duyệt |
| Farm/BĐS dòng tiền, hồ sơ tài sản, hệ sinh thái đầu tư | MARKET.md · M-FARM-CASHFLOW | mục tiêu/đề xuất; không xác nhận quyền đất/dòng tiền |

## Dòng dõi
Chuyển biểu diễn từ commit 6f256baf7d05ce628de18dca88f69b2382a7ef70; 6 leaf trước migration vẫn truy cập theo commit cũ. Nguồn hồi tưởng cũ hơn: luannguen/vena@0148b7dd677ba8db9541b1e901c4f787642f1875:llmframework-memory/K-VENA.md. Đây là lịch sử, không là nguồn hồi tưởng thứ hai. Giữ địa chỉ P-FARM/P-QR/P-STORY/P-LINK; các địa chỉ leaf không đổi. Không thêm dữ kiện nghiệp vụ mới.
