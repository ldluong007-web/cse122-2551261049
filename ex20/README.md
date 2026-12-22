# Bài tập HTML, CSS và JavaScript - Bài 20: Hiệu ứng ảnh CSS3

## Mô tả

Trang minh hoạ các hiệu ứng xử lý ảnh bằng CSS3 (`filter`, `transform`, `mask-image`) kết hợp SVG Displacement Map (`Wave`) và các nút chuyển đổi hiệu ứng bằng JavaScript.

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt và bấm các nút hiệu ứng để quan sát thay đổi trên ảnh.

## Tệp chính

- `index.html`: cấu trúc khung ảnh, SVG filter và thanh nút chọn hiệu ứng.
- `css/style.css`: định nghĩa các hiệu ứng `gray`, `xray`, `invert`, `fliph`, `flipv`, `glow`, `shadow`, `bold-shadow`, `dropshadow`, `blur`, `wave`, `mask`, `alpha` với biến CSS `:root`.
- `js/script.js`: xử lý sự kiện bấm nút để cập nhật `data-effect` và trạng thái `aria-pressed`.
- `images/hoahong.gif`: ảnh mẫu bông hoa hồng đỏ.

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
