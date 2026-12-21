# Bài tập HTML, CSS và JavaScript - Bài 22: Chế độ Tối / Sáng

## Mô tả

Trang minh hoạ tính năng chuyển đổi giao diện Sáng / Tối (Dark / Light Theme) bằng cách ghi đè biến CSS trong `:root` thông qua class `.dark` trên `<body>`, kết hợp lưu lựa chọn vào `localStorage`.

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt và bấm nút gạt ở góc trên bên phải để chuyển đổi chế độ Sáng / Tối.

## Tệp chính

- `index.html`: cấu trúc thanh tiêu đề, nút gạt chuyển chế độ và các thẻ nội dung.
- `css/style.css`: khai báo biến màu trong `:root`, `body.dark` và hiệu ứng chuyển màu mượt `transition`.
- `js/script.js`: xử lý bật/tắt class `.dark`, cập nhật `aria-checked` và lưu trạng thái vào `localStorage`.

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
