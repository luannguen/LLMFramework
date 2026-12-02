# Tích hợp các ứng dụng nông nghiệp vào một app tổng

Ca khách hàng · [L01 v0.3.1](../../../.agents/skills/l01/SKILL.md) · cập nhật S73 ngày 02/12/2026 · [bản phân tích ban đầu S67](https://github.com/luannguen/LLMFramework/blob/9fa6f0fcc2a9f61c7268f98434ddb547f8467784/research/l01/s67/app-tong-nong-nghiep.md)

## Người dùng sẽ thấy gì?

Theo người phụ trách trao đổi, khách đang giữ mã nguồn ứng dụng do đội khác phát triển. Khách muốn mở được các app con và mong có thể làm việc ngay trong app tổng. Anh Luân muốn khảo sát sâu phương án thứ hai. Đây là hướng ưu tiên để thiết kế bản thử. Mức bắt buộc cho từng chức năng vẫn cần khách xác nhận.

Ví dụ, người dùng đang ở **Vườn A**, chạm **Nhật ký canh tác**, xem lịch sử, nhập một lần tưới, nhấn **Lưu** rồi quay về trang chính của Vườn A. Suốt công việc chỉ mở một ứng dụng. Khi đối chiếu ở hệ thống nhật ký cũ, người có quyền thấy đúng bản ghi vừa tạo. Nếu hiện tại nhật ký chỉ lưu trên điện thoại, việc người dùng app cũ và app tổng cùng thấy dữ liệu là một bài toán đồng bộ hoặc chuyển dữ liệu riêng. Phải biết nguồn dữ liệu thực trước khi hứa kết quả này.

Ảnh cung cấp sáu nhóm nghiệp vụ. Số app thực tế, nền tảng, phiên bản source khớp bản chạy, phạm vi bàn giao, nguồn dữ liệu và khả năng tái sử dụng chưa được kiểm.

| Ô trong ảnh | Ví dụ một việc để khách đánh dấu ưu tiên |
|---|---|
| Điều khiển IoT | Xem trạng thái bơm. Nếu cần bật bơm, tách thành tác vụ điều khiển thiết bị. |
| Nhật ký canh tác | Ghi một công việc cho khu trồng rồi tra lại trong nhật ký hiện có. |
| Camera & giám sát | Mở đúng camera hoặc xem một sự kiện đã ghi. |
| Phân tích dữ liệu | Xem lượng nước của một khu trong một khoảng thời gian. |
| Lịch chăm sóc | Xem việc đến hạn của một vụ hoặc khu trồng. |
| Trợ lý AI | Đặt một câu hỏi về vườn trong trợ lý hiện có, nếu nhóm này đã có ứng dụng phục vụ. |

Các việc trong bảng là ví dụ để trao đổi. Khách chưa xác nhận ưu tiên hoặc yêu cầu triển khai cả sáu.

## Phạm vi dùng để báo giá

Bản chào cho khách dùng Android làm nền tảng đích. Với phương án mở app, đơn vị bàn giao là một màn hình tối đa sáu điểm mở, bản cài và kết quả kiểm tra từng đích. Với phương án thao tác bên trong, đơn vị bàn giao là một công việc xác định từ đầu vào đến kết quả ở hệ thống gốc. Phí khảo sát một ứng dụng có sản phẩm bàn giao riêng. Sau khảo sát, khách có thể dừng hoặc phê duyệt từng luồng. Dự toán toàn bộ sáu nhóm trong bản chào chỉ bao phủ một công việc đã mô tả ở mỗi nhóm. Khi mở rộng một bản đã làm, đối chiếu phần giao diện và cấu hình có thể dùng lại trước khi tính công bổ sung.

Đây là đề xuất thương mại để chủ dự án duyệt và gửi. Chưa có xác nhận của khách hoặc kết quả kiểm tra mã nguồn. Báo giá chi tiết được bàn giao riêng cho chủ dự án.

### Điều chỉnh khi dùng Base44

Đội triển khai có thể dùng Base44 cho giao diện và biểu mẫu. Khi ước lượng lại, gói cơ bản chỉ gồm một trang có thương hiệu và tối đa sáu nút cố định. Phải kiểm một đích Android thật trong bản cài, với thao tác mở và quay lại, trước khi nhân rộng. Tài liệu Base44 mô tả bản mobile hiển thị app web đã publish trong một WebView. Tài liệu này chưa xác nhận khả năng mở các gói Android cụ thể của khách. Nếu cần, có thể dùng một lớp Android nhỏ cho thao tác mở ứng dụng. [Base44, tài liệu mobile đọc ngày 02/12/2026](https://docs.base44.com/documentation/building-your-app/uploading-to-app-stores).

Dự toán luồng Nhật ký giả định dịch vụ ghi của hệ thống cũ còn dùng được và có tài khoản thử. Phí khảo sát tính một lần vào tổng của luồng. Giữ công kiểm thiết bị và SDK cho IoT/camera. Phân biệt công cụ phát triển với phí dịch vụ vận hành cần khách đồng ý. Tài liệu chào giá đã cập nhật riêng ở hai định dạng.

### Trình bày để khách tự chọn

Dùng cùng tình huống sau một lần tưới để khách thấy sự khác nhau giữa mở công cụ hiện có và lưu nhật ký trực tiếp trong ứng dụng tổng. Đặt giá, sản phẩm bàn giao, lợi ích và thời gian của từng gói cạnh nhau. Nêu phí khảo sát bên trong gói liên quan và giải thích khoản khách trả nếu dừng. Các chức năng mở rộng ghi theo việc người dùng làm được. Mức ước tính của cả danh mục chỉ áp dụng khi khách chọn toàn bộ. Lịch sử điều chỉnh giá thuộc hồ sơ làm việc nội bộ.

## Nếu giai đoạn đầu chỉ cần mở các app Android

**Đánh giá độ khó.** Nếu mỗi đích là một ứng dụng Android có thể mở bình thường từ biểu tượng, phần lập trình cho một màn hình mở các app tương đối đơn giản. Sáu nút có thể dùng cùng một hàm mở ứng dụng, mỗi nút cấu hình tên hiển thị, package và trang cài tương ứng. Chỉ cần link CH Play hoặc tên package của từng app để bắt đầu. Nếu hai ô thuộc cùng một app, chúng có thể cùng mở trang chính. Để vào hai màn hình khác nhau cần hai điểm vào tương ứng.

**Phép thử nhỏ nhất.** Lấy link của một app. Trên điện thoại mục tiêu thử chạm nút khi đã cài, dùng nút Quay lại, rồi thử đường dẫn cài trên thiết bị hoặc hồ sơ chưa cài app đó. Trường hợp app đã cài nhưng Android không trả được đích mở, kiểm tên package, khả năng truy vấn và điểm mở trước khi báo người dùng cài lại. Với phương thức tra cứu theo package, Android cho khai báo danh sách ứng dụng đã biết qua `<queries>`. Khi một nút đạt, dùng lại cách làm và đối chiếu từng đích thực tế. [PackageManager](https://developer.android.com/reference/android/content/pm/PackageManager#getLaunchIntentForPackage(java.lang.String)) · [Khai báo gói cần truy vấn](https://developer.android.com/training/package-visibility/declaring) · [Link CH Play](https://developer.android.com/distribute/marketing-tools/linking-to-google-play).

**Phạm vi có thể giới thiệu với khách.** Bản đầu gom các điểm mở vào một nơi. Người dùng tiếp tục đăng nhập và làm việc trong từng ứng dụng như hiện nay. Chỉ liên hệ đội dev của đúng app có vướng mắc nếu khách cần vào sâu một màn hình, truyền vườn đang chọn hoặc thao tác ngay trong app tổng mà giao diện được hỗ trợ chưa rõ. Khách chưa xác nhận chọn bản này, và chưa có link app thực để chạy thử.

## Bấm “Nhật ký” thì cái gì chạy trên Android?

Một app có thể vừa được phát hành trên CH Play vừa có source do khách giữ. CH Play phân phối bản cài. Cách viết nút **Nhật ký** trong app tổng quyết định ứng dụng nào hiển thị màn hình tiếp theo.

| Sau khi người dùng chạm nút | Android chạy gì? | Điều kiện |
|---|---|---|
| **Mở app Nhật ký đã cài** | App tổng gửi yêu cầu mở ứng dụng qua Android (`Intent`). Android mở màn hình của app Nhật ký. Người dùng nhập và lưu ở app Nhật ký. | Máy cần cài app con để chạy nó. Nếu chưa cài, app tổng có thể dẫn tới trang CH Play để người dùng cài. Nếu muốn mở đúng màn hình “Ghi lần tưới”, cần điểm vào mà app con hỗ trợ, chẳng hạn deep link. |
| **Mở tính năng Nhật ký đã được tích hợp** | Khi phát triển, đội kỹ thuật tách màn hình và phần xử lý cần dùng thành module, rồi tích hợp vào bản build của app tổng. Khi sử dụng, nút Nhật ký chỉ điều hướng đến màn hình bên trong app tổng. | Trường hợp minh họa là hai dự án Android tương thích. Người dùng chỉ cần cài app tổng. Bản Nhật ký độc lập có thể tiếp tục phát hành trên CH Play. |
| **Nhập trong app tổng, lưu bằng dịch vụ cũ** | App tổng tự vẽ form và gửi dữ liệu tới API Nhật ký. Máy chủ xử lý việc lưu. | Cần API được phép dùng cho thao tác ghi và tài khoản có quyền. Cách này có thể dùng cả khi chưa có source UI của app con. |

**Ví dụ cho người viết code.** Trong cách đầu, với package minh họa `com.example.nhatky`, app tổng có thể lấy launch intent bằng `packageManager.getLaunchIntentForPackage("com.example.nhatky")` và gọi `startActivity(intent)` khi nhận được intent hợp lệ. Link `https://play.google.com/store/apps/details?id=com.example.nhatky` dẫn tới **trang cửa hàng**. Với cách thứ hai, giả sử module Android là `:feature-nhatky`, app tổng khai báo `implementation(project(":feature-nhatky"))` lúc build và đăng ký màn hình của module trong phần điều hướng. Nút Nhật ký gọi route nội bộ. Tên package và tên module trong ví dụ là giả định. [Mở ứng dụng theo package](https://developer.android.com/reference/android/content/pm/PackageManager#getLaunchIntentForPackage(java.lang.String)) · [Deep links](https://developer.android.com/training/app-links) · [Trang ứng dụng trên Google Play](https://developer.android.com/distribute/marketing-tools/linking-to-google-play) · [Android library](https://developer.android.com/studio/projects/android-library).

**Hai hệ quả khi app cũ đã có người dùng.** Nếu module nằm trong bản build, cập nhật app Nhật ký độc lập trên CH Play chỉ cập nhật bản độc lập. Muốn thay bản module trong app tổng thì đội phát triển cập nhật dependency và phát hành app tổng. Nếu hai bản đều dùng một backend, người dùng có thể thấy cùng bản ghi khi đăng nhập đúng tài khoản/vườn và có quyền. Nếu dữ liệu nằm trong bộ nhớ nội bộ riêng của app cũ, việc đưa code vào app tổng không mang dữ liệu cũ sang theo. Khi đó mới cần xác minh cách đồng bộ hoặc chuyển dữ liệu. [Bộ nhớ riêng của ứng dụng Android](https://developer.android.com/training/data-storage/app-specific).

## Cấu trúc đề xuất cho một app trên điện thoại

**App chủ** giữ trang chính, điều hướng vào/ra từng mục và vườn đang chọn nếu sản phẩm có nhiều vườn. Có hai ứng viên làm app chủ. Nếu một app hiện có đã chạy trên thiết bị mục tiêu, có luồng đăng nhập và quản lý vườn phù hợp, thử thêm trang chính vào app đó trước. Nếu app này gắn quá chặt với một nghiệp vụ hoặc thiếu nền tảng khách cần, thử một app chủ mỏng mới. Chọn dựa trên bản build và phụ thuộc quan sát được.

**Tính năng con** cung cấp một điểm mở, chẳng hạn “mở nhật ký cho vườn đang chọn”. Nó có thể tái sử dụng nhiều màn hình, kiểm tra dữ liệu và cách lưu hiện có. App chủ cần biết cách vào, quay lại và nhận kết quả. Ví dụ khi lưu thành công, tính năng trả mã bản ghi để app chủ biết cần làm mới mục nào. Dịch vụ nhật ký vẫn quyết định tài khoản nào được ghi ở vườn đó. Nếu hai hệ thống định danh vườn hoặc người dùng theo cách khác nhau, xác minh phép ánh xạ và cơ chế cấp phiên được hỗ trợ. Việc đăng nhập một lần cho tất cả là một quyết định riêng.

Sơ đồ minh họa **trường hợp** có thể tách phần Nhật ký thành module và dịch vụ cũ là nguồn dữ liệu. App cũ có thể tiếp tục dùng cùng module nếu khách cần vận hành cả hai. Với module đóng gói trong bản cài, lên kế hoạch phát hành lại app chủ khi nâng phiên bản module.

```mermaid
flowchart TD
  Host["App tổng"] --> Diary["Module Nhật ký"]
  Legacy["App Nhật ký cũ"] --> Diary
  Host --> Camera["Mục Camera"]
  Diary --> Service["Dịch vụ Nhật ký hiện có"]
```

## Chọn cách tích hợp theo thứ thực sự có trong source

| Khi kiểm source thấy gì | Cách nên thử | Điều có thể đổi quyết định |
|---|---|---|
| Các app có runtime tương thích và tính năng có thể mở riêng | Tách màn hình, nghiệp vụ và phần truy cập dữ liệu của một luồng thành module dùng lại. Cho app cũ và app chủ cùng gọi một điểm mở. | Màn hình có tự khởi động cả app, thay phiên đăng nhập, phụ thuộc dữ liệu toàn cục hay SDK buộc dùng mã định danh app cũ không? |
| App con khác công nghệ nhưng framework hoặc nhà cung cấp có cách gắn màn hình vào app chủ | Thử một màn hình sống trong app chủ, kiểm vòng đời, quay lại, quyền thiết bị và khả năng chạy trên từng nền tảng yêu cầu. Với màn hình web đã có, chỉ xét cách hiển thị web nếu tương tác và đăng nhập thực sự hoạt động trên thiết bị đích. | Có giữ được tính năng chính khi đóng/mở lại, chuyển nền hay mất kết nối? Nếu camera/IoT phụ thuộc SDK, kiểm phiên bản và điều kiện dùng SDK trong app chủ. |
| UI cũ phụ thuộc sâu vào app, nhưng có API hoặc SDK nghiệp vụ dùng được | Viết lại đúng màn hình cần dùng chung, giữ dịch vụ và dữ liệu gốc. Ví dụ form ghi công việc của app tổng gọi cùng nghiệp vụ lưu nhật ký. | API có cho phép đúng thao tác và trả lỗi, danh tính, phạm vi vườn phù hợp? Có SDK cho cả hai hệ điều hành được yêu cầu không? |
| Mã nguồn thiếu backend, phụ thuộc riêng hoặc khóa chức năng theo app ID mà khách chưa được bàn giao | Khoanh đúng thành phần thiếu, người duy trì và phần ảnh hưởng. Các mục độc lập vẫn đánh giá được. | Nếu không thể tích hợp nội bộ cho mục này, mở app riêng là phương án dự phòng cần khách chấp nhận. |

**Căn cứ nền tảng.** Android cho phép rút code, giao diện và tài nguyên dùng chung thành Android library. Apple hỗ trợ đóng gói code và tài nguyên dùng lại bằng Swift Package. Đây là hai đường triển khai theo hệ điều hành. Source chỉ có Android vẫn cần đánh giá riêng phần dành cho iOS nếu iOS thuộc phạm vi. [Android Developers](https://developer.android.com/studio/projects/android-library) · [Apple Developer](https://developer.apple.com/documentation/xcode/creating-a-standalone-swift-package-with-xcode).

React Native có tài liệu gắn một màn hình hoặc một luồng vào app native. Flutter có Add-to-App cho Android/iOS, kèm giới hạn trên mobile về đóng nhiều Flutter library độc lập trong một ứng dụng. Vì vậy nếu nhận được vài app Flutter, nên đánh giá khả năng gom tính năng vào một ứng dụng hoặc module Flutter tương thích trước khi ước lượng. Tài liệu đọc ngày 01/12/2026. Chưa xác định công nghệ của app khách. [React Native](https://reactnative.dev/docs/integration-with-existing-apps) · [Flutter, gồm phần Limitations](https://docs.flutter.dev/add-to-app#limitations).

## Nhận bàn giao và làm bản thử khi cần thao tác ngay trong app tổng

1. **Lấy bằng chứng cho một app.** Nhờ khách chọn công việc ưu tiên và thiết bị sẽ dùng. Với đội dev cũ, xin quyền đọc repo riêng hoặc bản source tương ứng với bản đang chạy, tag/commit nếu có, hướng dẫn build, môi trường và tài khoản demo, tài liệu API/SDK cho đúng luồng. Nếu có nhiều repo, một danh sách ngắn tên app – nền tảng – người phụ trách đủ để sàng lọc ứng viên app chủ. Source và thông tin truy cập của khách được trao đổi qua kênh riêng.
2. **Dựng bản gốc trước khi tách.** Nhận diện project qua tệp build, chẳng hạn Gradle/AndroidManifest, Xcode project, `pubspec.yaml` hoặc phụ thuộc `react-native` trong `package.json`. Build đúng bản, làm một thao tác mẫu và lưu kết quả đối chiếu. Lần theo luồng từ điểm mở màn hình đến nơi lấy phiên, xác định vườn và lưu dữ liệu. Ghi phụ thuộc nào có thể truyền từ app chủ, phụ thuộc nào bắt buộc còn ở app cũ. Nếu build bị kẹt vì package riêng hoặc cấu hình demo, trả đúng thiếu sót đó cho đầu mối bàn giao.
3. **Thử một luồng chạy bên trong.** Với Nhật ký, app chủ mở đúng vườn A, thêm một lần tưới và quay lại đúng chỗ. Trên thiết bị thử chỉ cài app tổng để phân biệt tích hợp nội bộ với chuyển sang app con. Với hệ thống dùng chung backend, đối chiếu đúng một bản ghi ở vườn A bằng giao diện gốc trên thiết bị khác. Tài khoản chỉ xem không ghi được, và khi máy chủ từ chối hoặc chưa xác nhận, UI thể hiện đúng trạng thái. Nếu ứng dụng gốc hỗ trợ ghi ngoại tuyến, so cả trạng thái chờ đồng bộ với bản gốc. Đây là tiêu chí đề xuất, chưa có kết quả chạy.
4. **Chọn ca đại diện cho rủi ro làm thay đổi kiến trúc.** Nếu khách coi camera/IoT là điều kiện mua hoặc ứng viên app chủ phụ thuộc SDK thiết bị, ưu tiên kiểm SDK đó ngay. Một phép thử đọc trạng thái hoặc xem camera trên thiết bị demo có thể phân biệt SDK chạy được dưới app ID mới hay còn cần nhà cung cấp cấp quyền. Nếu khách yêu cầu xác nhận điều khiển, phép thử tiếp theo mới cần thiết bị thử được giao quyền và trạng thái thiết bị để đối chiếu.

**Điểm dừng.** Với một nền tảng và một luồng, kết quả bàn giao là bản thử chạy trong app tổng hoặc một trở ngại tái lập được, kèm ranh giới code dùng lại, phần phải tách/viết và phụ thuộc bên thứ ba. Nếu bản thử đạt thì đủ để ước lượng luồng đó. Chỉ kiểm thêm module khác khi nó có phụ thuộc có thể đổi lựa chọn app chủ hay phạm vi cam kết.

**Trạng thái L01.** Đủ để phác thảo trải nghiệm, ứng viên app chủ, đường tích hợp và phép thử. Chưa được cung cấp repo app khách, chưa build thử hoặc chọn stack. Điểm cần khách quyết là công việc ưu tiên và thiết bị mục tiêu. Việc nhận diện framework, cấu trúc và khả năng dùng lại thuộc đội kỹ thuật.

### Tin nhắn xin bàn giao khi đã chọn tích hợp bên trong

> Anh/chị cho em biết chức năng muốn dùng ngay trong app tổng trước và điện thoại sẽ dùng để chạy thử. Nhờ anh/chị kết nối em với đội dev cũ hoặc cấp quyền đọc source của app đó qua kênh riêng. Em cần bản tương ứng với app đang chạy, cách build và môi trường demo. Em sẽ kiểm phần nào giữ được nguyên và phần nào cần tách để thao tác ngay trong app tổng.
