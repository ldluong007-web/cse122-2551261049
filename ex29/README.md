# Bài tập Bootstrap 6 - Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Mô tả

Trang **Bảng kết quả học tập** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** gồm thanh tiêu đề kèm huy hiệu học kỳ (`.badge.badge-lg.theme-primary`), bảng dữ liệu đáp ứng (`.table-responsive`, `table-striped`, `table-hover`, `align-middle`, `<thead data-bs-theme="dark">`), huy hiệu trạng thái (`theme-success` / `theme-warning`) và thanh phân trang tương tác (`.pagination`).

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện cục bộ (Bootstrap 6 được nạp qua CDN). Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt, bấm các số trang `1`, `2`, `3` hoặc `Trước`/`Sau` để kiểm tra chuyển trạng thái phân trang (thu hẹp xuống `375px` để thấy thanh cuộn ngang `.table-responsive`).

## Tệp chính

- `index.html`: cấu trúc Card, bảng 15 sinh viên (5 sinh viên/trang × 3 trang), thanh phân trang và `<script type="module">` xử lý chuyển trang + render dữ liệu động.
- `css/style.css`: khai báo biến `:root`, định nghĩa `.bg-1` cho nền trang, bo góc `.card`, `:focus-visible` và dark mode.

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
