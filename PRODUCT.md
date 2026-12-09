# VENA — FarmMap, sản phẩm và QR

ASM/1 — mệnh đề có điều kiện; chỉ là hồi tưởng từ nguồn cũ, không xác minh runtime. Schema: main:memory/MODEL.md. Mỗi record tự mang nguồn; tra hash riêng ở KEYS.md khi chống trùng, không nạp khi hồi tưởng.

## P-FARM
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- P-FARM.1 | FarmMap | has | bản đồ + dữ liệu vùng trồng | report;+;Base44;2026-12-07;- | E-FARM
- P-FARM.2 | FarmMap | requires | cập nhật ảnh theo Farm; bấm Farm trên bản đồ để hiển thị ảnh | requirement;+;Base44;2026-12-07;- | E-FARM
- P-FARM.3 | FarmMap | implemented | hiển thị/cập nhật ảnh theo Farm | unknown;?;Base44;2026-12-07;- | E-FARM
Nguồn: E-FARM [USER_REPORTED] yêu cầu FarmMap 07/12/2026 của chủ dự án

## P-QR
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- P-QR.1 | VENA | has | tạo QR sản phẩm + hệ thống SKU liên kết sản phẩm | report;+;Base44;2026-12-08/09;- | E-QR
- P-QR.2 | Sản phẩm bánh bò | requires | ảnh + thông tin chi tiết; giá 20.000 đồng/hộp | requirement;+;VENA;2026-12-08/09;- | E-QR
- P-QR.3 | Agent | must_not_invent | thành phần, hạn sử dụng, nơi sản xuất, chứng nhận | guard;+;yêu cầu sản phẩm;2026-12-08/09;thiếu dữ liệu thật | E-QR
- P-QR.4 | VENA | published | sản phẩm bánh bò | unknown;?;Base44;2026-12-08/09;- | E-QR
- P-QR.5 | QR | traces | xuyên suốt từ vùng trồng | unknown;?;Base44;2026-12-08/09;- | E-QR
Nguồn: E-QR [USER_REPORTED] yêu cầu QR/SKU sản phẩm 08–09/12/2026 của chủ dự án; chưa audit Base44

## P-STORY
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- P-STORY.1 | ProductStory | prioritizes | storytelling | decision;+;thiết kế VENA;2026-12-08;- | E-STORY
- P-STORY.2 | QuickBuy | prioritizes | hiển thị sản phẩm để mua; vai trò khác ProductStory | decision;+;thiết kế VENA;2026-12-08;- | E-STORY
Nguồn: E-STORY [USER_DECISION] phản hồi thiết kế trang VENA 08/12/2026 của chủ dự án

## P-LINK
ASM/1: ID | chủ thể | quan hệ | đối tượng | mode;pol;scope;at;if | nguồn ID
- P-LINK.1 | Farm | same_as | Tenant | proposed;-;mô hình dữ liệu VENA;-;- | E-LINK
- P-LINK.2 | Traceability | path | Farm → LandParcel → CropCycle → FarmActivity/HarvestRecord → lot/batch → QR | proposed;+;mô hình dữ liệu VENA;-;- | E-LINK
Nguồn: E-LINK [PROPOSED] bản hồi tưởng kỹ thuật K-VENA (nguồn lịch sử ở MAP.md); chưa audit schema, không phải bằng chứng triển khai
