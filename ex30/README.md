# Bài tập Bootstrap 6 - Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Mô tả

Trang tổng hợp cuối khóa **Bảng điều khiển quản trị — CSE.TLU Admin** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)** gồm bố cục toàn màn hình (`.container-fluid.px-0 > .row.g-0.min-vh-100`), thanh bên trái cố định `230px` (`aside.sidebar.bg-inverse`), khu vực nội dung chính (`main.col.p-7`) với 4 thẻ chỉ số KPI kèm thanh tiến độ `6px` và danh sách **Tiến độ theo chương** (`list-group-flush`).

## Minh họa

![Ảnh minh họa kết quả](images/preview.png)

## Cài đặt

Không cần cài đặt thư viện cục bộ (Bootstrap 6 được nạp qua CDN). Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (*Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem giao diện Admin Dashboard ở màn hình rộng và chế độ responsive mobile.

## Tệp chính

- `index.html`: bố cục Sidebar (`CSE.TLU Admin`), 4 chế độ xem (`Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`) và hộp thoại `<dialog id="addAssignmentDialog">`.
- `css/style.css`: khai báo biến `:root`, định nghĩa `.bg-1`, chiều rộng `.sidebar` (`230px`), chiều cao thanh `.progress` (`6px`), `:focus-visible`, responsive và dark mode (đảm bảo độ tương phản cho `.sidebar.bg-inverse` và `.card-header.bg-white`).
- `js/script.js`: xử lý chuyển đổi các mục Sidebar (`Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`), tích hợp Mock API (`async/await` + `Promise` + `localStorage`) qua `mockFetchStudents()`, `mockFetchAssignments()`, `mockCreateAssignment()` và kiểm tra dữ liệu từ hộp thoại `+ Thêm bài tập`.

## Tác giả và liên hệ

- **Mã sinh viên:** 2551261049
- **Repository:** [ldluong007-web/cse122-2551261049](https://github.com/ldluong007-web/cse122-2551261049)
