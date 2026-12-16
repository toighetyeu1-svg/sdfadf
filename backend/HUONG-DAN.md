# Nhận RSVP + lưu bút thật (miễn phí, ~5 phút)
Tài khoản quản trị chính là tài khoản Google của bạn + mật khẩu bạn tự đặt.
1. Vào sheets.google.com, tạo Google Sheet mới, đặt tên "Thiệp mời".
2. Menu **Tiện ích mở rộng → Apps Script**. Xóa code mẫu, dán toàn bộ file `Code.gs`, đổi `DOI_MAT_KHAU_NAY` thành mật khẩu của bạn, bấm lưu.
3. **Triển khai → Triển khai mới → loại Ứng dụng web**. Thực thi bằng: **Tôi**. Ai có quyền truy cập: **Bất kỳ ai**. Bấm Triển khai, cấp quyền khi được hỏi, rồi sao chép **URL ứng dụng web**.
4. Dán URL đó vào ô `api` trong `js/config.js`, đẩy lên GitHub.
5. Xem phản hồi: mở `https://tên-bạn.github.io/tên-repo/admin.html`, nhập mật khẩu. Hoặc mở thẳng Google Sheet của bạn để xem, sắp xếp, tải về.
Lưu ý: mỗi lần sửa Code.gs phải tạo lại bản triển khai mới. Đừng chia sẻ mật khẩu và link Sheet.
