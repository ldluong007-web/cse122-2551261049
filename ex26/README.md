# Bài tập Bootstrap 6 và JavaScript - Bài 26: Form đăng ký CLB Lập trình Web

## Mô tả

Trang biểu mẫu đăng ký Câu lạc bộ Lập trình Web xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**, sử dụng Card có header màu xanh lá, lưới biểu mẫu `row g-5` với `md:col-6` / `col-12`, `.form-field`, `<select class="form-control">`, radio `.radio`, checkbox `.check` và hiển thị thông báo `.alert.theme-success` bằng JavaScript.

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện cục bộ (Bootstrap 6 được nạp qua CDN). Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt, điền thông tin và bấm **Đăng ký ngay** để xem thông báo xác nhận.

## Tệp chính

- `index.html`: cấu trúc Card, biểu mẫu lưới Bootstrap 6 (`#frmClb`) và hộp kết quả (`#ketQua`).
- `css/style.css`: khai báo biến `:root`, chiều rộng tối đa `.club-card` (`720px`), `:focus-visible` và responsive.
- `js/script.js`: kiểm tra hợp lệ (`checkValidity()`), cập nhật `aria-invalid`, hiển thị thông báo thành công và ẩn thông báo khi bấm **Nhập lại**.

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
