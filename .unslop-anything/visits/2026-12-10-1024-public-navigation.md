# BThander · Điều hướng và liên hệ

- Màn hình đầu dùng một khung gồm tiêu đề dịch vụ và ảnh xưởng. Các liên kết chuyên môn nằm ngay bên dưới.
- Nút Liên hệ luôn hiện trong thanh điều hướng mobile. Menu mở trên nội dung và giữ nguyên chiều cao thanh điều hướng, nên vị trí tiêu đề không đổi khi mở. Nhân viên và quản trị viên có lối vào bảng quản lý trong menu tài khoản.
- Liên kết cùng trang cuộn tới đúng phần bằng điều hướng React Router và đặt tiêu điểm tại đích. Chế độ giảm chuyển động tới đích ngay.
- Liên kết từ chuyên môn hoặc dịch vụ chọn sẵn lĩnh vực. Số điện thoại và tên công ty nằm trong nhóm tùy chọn. Lần gửi lỗi giữ dữ liệu đã nhập.

Đã kiểm tra bố cục từ 320 đến 1920 px trên Chrome. Ở 390 px, mục Liên hệ giữ vị trí khi API dự án bị trì hoãn rồi trả dữ liệu. Đã thử chọn CAD, mở trường tùy chọn, gửi lỗi và gửi lại qua API mô phỏng. Đã kiểm tra quay lại mục Dự án và menu bàn phím. Chưa đo tốc độ khung hình trên điện thoại thật.

## Nền chuyển động của website công khai

Nền trắng xanh dùng lưới kỹ thuật, quầng sáng trôi và các xung chạy dọc đường mạch xuyên suốt bố cục công khai. Thẻ và biểu mẫu dùng bề mặt sáng. Nút trên ảnh và nút dưới chân trang dùng chung trạng thái bật tắt. Ảnh đầu trang tạm dừng khi ra khỏi vùng nhìn, còn nền tiếp tục chạy ở các phần bên dưới. Chế độ giảm chuyển động chờ người dùng bật thủ công.

Đã kiểm tra bố cục ở 320, 390, 768 và 1440 px trên Chrome. Đã xem ảnh chụp mục Liên hệ và trang chi tiết dự án, thử dừng và bật lại hiệu ứng từ chân trang, và kiểm tra chế độ giảm chuyển động.
