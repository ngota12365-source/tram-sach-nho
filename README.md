# Trạm Sách Nhỏ

[Truy cập bản demo trên GitHub Pages](https://ngota12365-source.github.io/tram-sach-nho/)

Dùng tài khoản mẫu có sẵn để thử đặt hàng và đọc ebook. Vui lòng dùng thông tin mẫu và không chuyển tiền thật.

## Đồng bộ đơn hàng

Firebase Authentication cấp một mã khách ẩn danh cho từng trình duyệt. Firestore lưu đơn mới, tên người mua, sản phẩm, số tiền và trạng thái. Hồ sơ khách, địa chỉ, giỏ hàng, tiến độ đọc và các đơn cũ vẫn ở máy khách. Giữ nguyên trình duyệt, dữ liệu trang và hồ sơ khách trên điện thoại để nhận cập nhật. Tài khoản mẫu trên hai máy có mã khách khác nhau.

Mở `#admin` trên máy tính bằng tài khoản quản trị Firebase riêng. Đối chiếu giao dịch trước khi duyệt. Đơn chỉ có ebook chuyển sang Hoàn thành. Đơn có sách giấy chuyển sang Đang chờ vận chuyển. Mọi ebook trong đơn đã duyệt đều mở trong thư viện. Đây là bản demo với nội dung đọc mẫu và giá do trình duyệt gửi lên.

### Chạy thử cục bộ

1. Chạy `firebase emulators:start --project demo-tram --only "auth,firestore"` với Firebase CLI và Java.
2. Ở cửa sổ khác, chạy `node scripts/emulator-admin.mjs` và `node tests/order-rules.cjs`.
3. Đặt `VITE_EMULATORS=1` trong `.env.development.local` rồi chạy `npm run dev`. Xóa dòng này khi muốn dùng Firebase thật trên máy. Mở hai phiên trình duyệt riêng biệt để tạo đơn và duyệt. Admin cục bộ dùng `admin@example.com` và `local-testing-only`. Dữ liệu giả lập mất khi tắt emulator.

### Kết nối dự án thật

Đăng ký ứng dụng Web, thay `src/firebase-config.json` bằng cấu hình công khai của ứng dụng. Bật đăng nhập Anonymous và Email/Password. Tạo Firestore, triển khai `firebase deploy --only firestore:rules --project PROJECT_ID`. Tạo người dùng quản trị trong Authentication và thêm tài liệu `admins/UID` trong Firestore bằng Console với UID của người đó. Xóa tài liệu để thu hồi quyền. Không đưa mật khẩu hoặc khóa dịch vụ vào website. Chỉ xuất bản bản dựng đã kết nối đúng dự án thật.

Nhánh `main` chứa mã nguồn. GitHub Pages xuất bản từ thư mục gốc của nhánh `gh-pages`. Để cập nhật bản demo, chạy `npm run build` rồi đẩy nội dung thư mục `dist` lên `gh-pages`.

Cửa hàng demo bằng React và Vite cho sách giấy và ebook, lấy cảm hứng từ bố cục trang chủ [Fahasa](https://www.fahasa.com/).

Chạy `npm ci` khi cài mới. Dùng `npm run dev -- --host 127.0.0.1 --port 4173` rồi mở [Trạm Sách Nhỏ](http://127.0.0.1:4173/). Dùng `npm run build` để tạo thư mục dist.

| Khu vực | Đường dẫn hoặc thao tác | Mã nguồn |
| --- | --- | --- |
| Trang chủ và giới thiệu | Trang chính và #about | src/Store.jsx, src/ShopInfo.jsx |
| Danh mục, tìm kiếm | /#name=Ebook hoặc /#name=Văn+học&q= | src/Store.jsx |
| Dữ liệu chi tiết | #book=1001&format=print | src/Product.jsx |
| Giỏ hàng và thanh toán | /#cart và /#checkout | src/OrderPage.jsx |
| Hồ sơ, sổ địa chỉ, đơn hàng, thư viện và ví mã | /#account | src/Account.jsx |
| Lời mời, lật thẻ và đổi điểm | /#invite, /#game, /#rewards | src/Game.jsx |
| Đọc thử và xác nhận đơn | Hộp thoại trong trang hiện tại | src/ShopDialog.jsx |
| Thư viện và trang đọc | #library và #read=2 | src/Reader.jsx, src/access.js, src/catalog.json |
| Mã QR cho bản chạy cục bộ | /#payment-settings | src/PaymentQR.jsx |
| Trạng thái trên trình duyệt | localStorage với khóa tram.* | src/main.jsx |
| Sách, mức giá và nội dung đọc thử | 30 đầu sách | src/catalog.json, src/data.js |

Chân trang nhúng Google Maps theo địa chỉ 1000 Trần Hưng Đạo, Quy Nhơn, Gia Lai. Bản đồ cần kết nối mạng.

Giá, khuyến mãi, danh sách xếp hạng và phí vận chuyển là dữ liệu minh họa. Tài khoản là hồ sơ khách cục bộ. Không có máy chủ xử lý đơn, xác thực, thanh toán thật hay bản toàn văn của sách thương mại. Dữ liệu liên hệ trong biểu mẫu không được lưu vào lịch sử đơn.

Danh mục hiện tại sử dụng 30 đầu sách thuộc 5 nhóm trong tài liệu “Thông tin trang web.docx”. Mỗi sách có giá bản giấy và ebook riêng cùng hai chương đọc thử. Các ảnh gốc của tài liệu được lưu trong `public/catalog`. Bản đang dùng trên web được chỉ định tại `src/catalog.json`. Xem [nguồn ảnh bìa và độ phân giải](docs/catalog-sources.json) để đối chiếu với ảnh gốc. Logo Trạm Sách Nhỏ ghép biểu tượng nền trong suốt với chữ Lora. [Logo ngang PNG](docs/tram-sach-nho.png) dùng được ngoài trang web. Dữ liệu cũ trong `src/previousBooks.js` giúp hiển thị lịch sử đơn hàng của phiên bản trước.

Đơn chỉ chọn ebook yêu cầu họ tên và email. Đơn có sách giấy cần số điện thoại và địa chỉ. Phí giao hàng mẫu 25.000 đ, miễn từ 200.000 đ trước khi áp mã NOEL10. Mã giảm 10.000 đ cho đơn từ 100.000 đ. Tồn kho sách giấy lấy số mẫu trừ lượng đã đặt trên trình duyệt. Chọn sách trong giỏ chưa làm giảm tồn kho.

Trình duyệt mới mở sẵn hồ sơ mẫu Nguyễn Minh Anh. Đăng xuất để tạo tài khoản khác hoặc chọn Dùng tài khoản mẫu để quay lại. Tài khoản đăng ký riêng có thể đổi mật khẩu. Dữ liệu demo nằm trong localStorage trên cùng trình duyệt và địa chỉ web, không có máy chủ xác thực hay đồng bộ thiết bị. Hồ sơ khách tách riêng với tài khoản mẫu.

Lời mời chơi lật thẻ tự hiện sau 3 giây trên trang chủ, một lần trong mỗi phiên của tab. Mở #invite để xem lại ngay. Mỗi ván ghép đủ sáu cặp được 50 điểm. Phiếu 10.000 đ, 25.000 đ và 40.000 đ lần lượt cần 50, 100, 150 điểm. Mã dùng một lần trên đơn đủ mệnh giá và không cộng dồn với NOEL10.

## Mã QR và đơn chờ xử lý

Mở [Admin demo](https://ngota12365-source.github.io/tram-sach-nho/#admin) ở tab khác trong cùng trình duyệt, chọn đăng nhập mẫu và duyệt đơn. Đây là vai trò mô phỏng, không có xác thực máy chủ hay đồng bộ giữa các thiết bị. Đơn chỉ có ebook chuyển sang Hoàn thành. Đơn có sách giấy chuyển sang Đang chờ vận chuyển và dự kiến giao sau 3 ngày kể từ ngày đặt. Ebook trong cả hai loại đơn đều được mở khi duyệt.

Để dùng VietQR theo từng đơn, đặt hai chuỗi VietQR tĩnh giải mã từ ảnh nhận tiền vào `src/payment-qr/recipients.json` với hai khóa `atm` và `momo` trước khi dựng web. Tệp cấu hình cục bộ được loại khỏi Git. Thông tin nhận tiền sẽ có trong bản dựng công khai. Trang thanh toán ưu tiên cấu hình này và tạo mã trên trình duyệt theo tổng tiền cuối cùng cùng nội dung TS kèm mã đơn. Website không tự đối soát giao dịch.

Trên bản chạy bằng Vite tại localhost hoặc 127.0.0.1, mở [Cài đặt mã QR](http://127.0.0.1:4173/#payment-settings) để chọn ảnh nhận tiền MoMo và ATM. Dùng mã tĩnh không có số tiền cố định. Mỗi ảnh PNG, JPEG hoặc WebP tối đa 1,5 MB, lưu riêng cho trình duyệt và địa chỉ web hiện tại. Bản dựng phát hành không có trang cài đặt này. Nếu muốn đóng gói ảnh công khai cùng ứng dụng, đặt một ảnh cho mỗi phương thức trong `src/payment-qr/` với tên `momo.png` và `atm.png` trước khi chạy `npm run build`. Có thể dùng đuôi jpg, jpeg hoặc webp. Ảnh trong mã nguồn được ưu tiên.

Mã tĩnh giữ nguyên khi đổi số lượng hoặc áp mã giảm giá. Trang thanh toán hiển thị riêng số tiền và nội dung chuyển khoản. Bản demo không yêu cầu chuyển tiền và không xác minh giao dịch. Mọi đơn mới đều ở mục Đang chờ xử lý. Đơn có ebook hiển thị thời gian dự kiến 5 phút. Không có bộ đếm tự mở khóa hay máy chủ xét duyệt. Hủy đơn chờ sẽ trả lại tồn kho và mã thưởng.

Thư viện chỉ dùng bản đọc mẫu trong danh mục 30 đầu sách. Tài khoản demo có sẵn Nhà giả kim, Tâm lý học về tiền, Đắc nhân tâm và đơn mẫu đã hoàn thành cho Dế Mèn phiêu lưu ký. Trang đọc lưu trang gần nhất, cỡ chữ, chế độ tối và dấu trang theo hồ sơ.

## Danh mục địa chỉ

Nguồn [Địa Chỉ Việt](https://diachiviet.com/du-lieu-mo/), [dữ liệu mở đơn vị hành chính](https://github.com/HuyChuong/vietnam-administrative-units/blob/main/data/xa.json), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Bản cập nhật đến 20/09/2026. Website chỉ lấy tên, lược tiền tố tỉnh, thành phố, nhóm theo tỉnh và sắp xếp theo tên tiếng Việt.
