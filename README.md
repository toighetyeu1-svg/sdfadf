# Thiệp mời tốt nghiệp — Ngọc Ruby
Chạy local: `python3 -m http.server` rồi mở http://localhost:8000
Đổi thông tin/ảnh/nhạc/ngày đếm ngược: chỉ sửa `js/config.js` (ảnh bỏ trong `assets/images`, nhạc trong `assets/music`).
Lưu lời chúc thật: tạo Google Form, dán link `/formResponse` và mã `entry.xxx` vào config. Nếu để trống, lời chúc chỉ được sao chép, không gửi lên server.
GitHub Pages: đẩy cả thư mục lên repo → Settings → Pages → Deploy from branch `main` / root. Mọi đường dẫn đều tương đối nên chạy được ở `user.github.io/repo/`.
Lưu ý: file nhạc tải từ TikTok có thể dính bản quyền; hãy dùng nhạc bạn có quyền sử dụng.

Lời chúc: điền `wishEmail` trong config để lời chúc được gửi về email của bạn (mở sẵn email, người gửi bấm Gửi). Cách này miễn phí, không cần server.
Nhạc: điền `musicCredit` để hiện tên bài ở cuối trang.

## Cập nhật v2
Bản bản đồ nhúng lấy từ `venueQuery` trong config. RSVP và lưu bút dùng chung `wishEmail` hoặc `formAction` (Google Form).
