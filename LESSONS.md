# K-LLM — kinh nghiệm đã quan sát
- M01→M02: đọc GitHub theo chỉ dẫn trực tiếp, khôi phục mục tiêu và ghi lại thành công; chưa chứng minh auto-load ở phiên mới không có chỉ dẫn.
- M02→M03: dùng GitHub đọc sáu tài liệu canonical VENA, nhận diện repo FMS khác runtime Base44, lưu tri thức và xác minh đọc lại. Đã phát hiện bản hồi tưởng chứa một số nhận định chưa có bằng chứng trực tiếp; cần phân biệt source, user report, proposed, unverified.
- M03→M04: repo đã được GitHub xác nhận private. Kiến trúc tách main điều phối và nhánh tri thức giúp định tuyến và giới hạn dữ liệu đọc; không tạo ranh giới ACL theo nhánh. Không lưu secret.
- Giới hạn: ChatGPT không có API trong cuộc trò chuyện để xóa tool output hoặc reset cửa sổ ngữ cảnh. Có thể lọc trước khi trả tool result, tạo packet mới và không mang raw history sang request mới nếu client kiểm soát input. Chưa đo token nội bộ hay hiệu quả chất lượng.
- Bài học: bộ nhớ là bản hồi tưởng có nguồn, không phải quyền thực thi hay bằng chứng độc lập. Cần dừng truy xuất khi đủ, ghi lại quyết định và điều chưa biết, không lưu log vô hạn.

- M04 thử thực tế trên GitHub: câu hỏi về QR/SKU chỉ định tuyến vào VENA/PRODUCT.md; lần đầu cả leaf 888 ký tự, packet 1.303 ký tự. Sau khi tách P-QR, packet còn 829 ký tự, evidence 402, leaf 1.102, dữ liệu điều phối 5.475 không text() ra. Node nguyên khối cũ 6.163 ký tự. Đây là số ký tự JS, không phải số token hay đo chất lượng; chưa kiểm chứng phiên sạch. Lần đầu dùng URL branch mã hóa slash bị 400, đã chuyển sang git/ref/heads/<branch> và truy xuất thành công.
