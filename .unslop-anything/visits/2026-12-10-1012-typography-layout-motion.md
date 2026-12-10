# BThander · Chữ, bố cục và chuyển động

- Be Vietnam Pro được lưu trong dự án ở định dạng WOFF2, có các bộ ký tự tiếng Việt, Latin và Latin mở rộng. Giấy phép nằm cùng các tệp font.
- Trang đầu dùng hai cột trên màn hình rộng, chuyển sang một cột trên điện thoại và gom bốn liên kết chuyên môn vào một hàng điều hướng riêng. Ảnh xưởng sáng được nén theo ba kích thước.
- Tiêu đề, ảnh và nút xuất hiện theo nhịp khi mở trang. Các mục cuộn vào vùng nhìn chuyển động một lần. Nội dung hiển thị đầy đủ với chế độ giảm chuyển động.
- Kiểm tra Chrome ở 320, 390, 768, 1024, 1440 và 1920 px. Đã xem ảnh chụp trang chủ, mục năng lực, đăng nhập và biểu mẫu quản trị. Chưa kiểm tra Safari trên thiết bị thật.

## Ảnh minh họa

Tệp nguồn `public/images/hero-engineering-studio.webp` được tạo bằng ImageGen tích hợp. Các bản WebP theo kích thước nằm trong `public/images/optimized/`.

Prompt đã dùng

> Create a photorealistic high-end editorial HERO IMAGE asset for a Vietnamese engineering and software studio's bright, clean website, no text or logos. Landscape composition 3:2, full bleed crop safe, medium-wide camera shot of a compact ice-white industrial robotic arm with restrained electric cobalt blue joints inspecting a finely machined aluminum impeller on a white-gray workbench. Thin cobalt-blue technical graph paper with faint actual blueprint construction lines on the table, and near the side a glass monitor with only a faint translucent CAD model wireframe and no readable characters. Sunlit modern industrial design studio, pale cool white and off-white palette with vivid selective ultramarine details, softly directional shadows to give physical depth, realistic materials and optical clarity. Main arm and component concentrated around the center and right, show complete object, leave some environmental breathing space. Human-free, interface-free, no HUD, no gradients or neon-glow gimmicks, no text at all. The design is intentional, tangible and precise with contemporary architecture magazine photography art direction.

## Chỉnh chuyển động sau phản hồi

- Bản đầu kích hoạt hiệu ứng cuộn khi nội dung đã nằm trong vùng nhìn. Trong lượt tái hiện ở 390 px, độ đục tiêu đề giảm xuống khoảng 0,62 khi hiệu ứng bắt đầu rồi mới trở lại 1.
- Bản sửa giữ chữ và thẻ đứng yên. Ảnh đầu trang dịch 6 px trong 340 ms. Đường nhấn dưới tiêu đề chạy theo vị trí cuộn và hiện tĩnh trên trình duyệt thiếu hỗ trợ.
- Chrome ở 390 và 1440 px xác nhận độ đục tiêu đề giữ nguyên ở 1, đường nhấn tiến đều khi cuộn, và menu mobile đóng bằng Escape. Chế độ giảm chuyển động tắt các hiệu ứng mới. Chưa đo FPS trên điện thoại thật.
