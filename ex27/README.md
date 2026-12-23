# Bài tập Bootstrap 6 - Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

## Mô tả

Trang giới thiệu **Danh lam thắng cảnh** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** kết hợp 3 thành phần tương tác: lưới thẻ sản phẩm (`row g-7`, `sm:col-6`, `lg:col-4`), hộp thoại chi tiết (`<dialog class="dialog">`) cập nhật động qua sự kiện `show.bs.dialog`, và khối Accordion dựng trên thẻ `<details>` (`name="ac"`).

## Cài đặt

Không cần cài đặt thư viện cục bộ (Bootstrap 6 được nạp qua CDN). Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt, bấm **Chi tiết** trên từng thẻ để mở hộp thoại thông tin và bấm vào các mục Accordion để đóng/mở.