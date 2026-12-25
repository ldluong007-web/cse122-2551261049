# Bài tập Bootstrap 6 - Bài 28: Trình chiếu ảnh Carousel & Tabs

## Mô tả

Trang giới thiệu hành trình du lịch **Khám phá điểm đến** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** kết hợp bộ trình chiếu ảnh **Carousel** (`carousel-overlay`, `carousel-overlay-controls`, chú thích nền mờ `bg-black bg-opacity-50`) và thanh chuyển đổi **Nav Pills / Tab Content** (`data-bs-toggle="tab"`).

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện cục bộ (Bootstrap 6 được nạp qua CDN). Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt, bấm nút điều hướng trái/phải hoặc chỉ mục trên Carousel để chuyển ảnh, và bấm 3 tab **Giới thiệu / Lịch trình / Chi phí** để xem nội dung tương ứng.

## Tệp chính

- `index.html`: cấu trúc Carousel 3 ảnh danh thắng, thanh điều khiển phủ và 3 tab thông tin hành trình.
- `css/style.css`: khai báo biến `:root`, giới hạn chiều rộng `.container` (`900px`), chiều cao ảnh Carousel (`360px`, `object-fit: cover`), `:focus-visible` và responsive.
- `images/`: hình ảnh 3 địa danh (`1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg`).

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
