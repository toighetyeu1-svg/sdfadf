// ===== SỬA THÔNG TIN Ở ĐÂY — không cần sửa file nào khác =====
window.CONFIG = {
  name: "NgocRuby", fullName: "Nguyễn Hồng Ngọc",
  school: "THPT Tứ Kỳ", className: "G-K62", year: "2027",
  eventTitle: "Lễ tốt nghiệp", stubText: "Tốt nghiệp",
  dateText: "ngày 10 tháng 1 năm 2027", timeText: "09:30",
  eventDate: "2027-01-10T09:30:00+07:00",   // đếm ngược + lịch tự chạy theo ngày này
  venueName: "Trường THPT Tứ Kỳ", venueAddr: "Tứ Kỳ, Hải Phòng",
  venueQuery: "Trường THPT Tứ Kỳ, Tứ Kỳ",        // từ khóa hiện trên bản đồ nhúng
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+THPT+T%E1%BB%A9+K%E1%BB%B3%2C+T%E1%BB%A9+K%E1%BB%B3",
  coverPhoto: "assets/images/photo2.jpg", stackPhoto: "assets/images/photo3.jpg", floatPhoto: "assets/images/photo1.jpg", avatar: "assets/images/photo2.jpg",
  music: "assets/music/song.mp3", musicCredit: "",
  letterTitle: "Một cuộn phim thanh xuân sắp được tua lại...",
  letter: "Vượt qua một quãng đường dài với thật nhiều nỗ lực, mình muốn cùng bạn lưu lại khoảnh khắc trưởng thành này trong buổi lễ tốt nghiệp.",
  quote: "Tương lai rực rỡ, ngày mai đây hiền hòa. Cảm ơn bạn đã là một phần trong hành trình thanh xuân của mình.",
  thanks: "Cảm ơn bạn đã luôn đồng hành và chia sẻ niềm vui này.",
  photos: [
    { src: "assets/images/photo1.jpg", alt: "Ngọc Ruby tạo dáng dưới tán cây", cap: "nắng đầu hè" },
    { src: "assets/images/photo2.jpg", alt: "Ngọc Ruby ngồi cạnh bức tường đèn ông sao", cap: "mùa Trung thu" },
    { src: "assets/images/photo3.jpg", alt: "Ngọc Ruby trước ngôi nhà gỗ ngày Giáng sinh", cap: "một mùa đông" },
    { src: "assets/images/photo4.jpg", alt: "Ngọc Ruby bên giàn hoa giấy", cap: "hoa giấy ngày ấy" }
  ],
  timeline: [["07:00","Check-in"],["07:30","Lễ tốt nghiệp bắt đầu"],["09:30","Chụp với người thân và bạn bè"],["12:00","Nghỉ ngơi"],["13:30","Chụp concept Thanh Xuân"],["17:00","Kết thúc chương trình"]],
  // Nhận phản hồi RSVP + lưu bút: điền email => mở sẵn email gửi về bạn. Hoặc dán Google Form (xem README).
  wishEmail: "",
  api: "" // dán link Apps Script (xem backend/HUONG-DAN.md) để nhận RSVP + lưu bút thật
};
