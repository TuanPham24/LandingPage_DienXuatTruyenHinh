# Landing Page — Khóa đào tạo Diễn xuất Truyền hình

Landing page cho khóa Diễn xuất Truyền hình (VTV Nam Bộ · VTV College · VSCN · V-HUB), dựng lại từ giao diện
các landing page trước, đổi tông màu sang đen + đỏ theo poster của khóa học.

Nội dung theo script "LandingPage_02_DienXuatTruyenHinh.docx" (S01–S13). Ảnh giảng viên, khách mời và môi trường
thực hành lấy từ profile "SL2-PROFILE DIỄN XUẤT TRUYỀN HÌNH.pdf"; ảnh hero là poster của khóa. Các mục đánh dấu
`// ⚑` trong `lib/content.ts` đang chờ khách hàng cung cấp.

## Giao diện

Xem trang đang chạy: <https://dien-xuat-truyen-hinh-xi.vercel.app>

### Máy tính

![Phần đầu trang trên máy tính](<img width="3790" height="2060" alt="image" src="https://github.com/user-attachments/assets/f8a3c838-1baa-405d-be49-01d6585981a8" />
)

### Điện thoại

<img width="1100" height="1927" alt="image" src="https://github.com/user-attachments/assets/8fc28456-c0cf-48d3-b83f-580c1b7cf16e" />


### Toàn trang

<details>
<summary>Bấm để xem toàn bộ trang</summary>

<img src="docs/screenshots/toan-trang.jpg" alt="Toàn bộ landing page" width="720">

</details>

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra build production
```

## Sửa nội dung ở đâu

- `lib/content.ts`: toàn bộ chữ trên trang (tiêu đề, giảng viên, chương trình, lộ trình, hỏi đáp, hotline…).
- `lib/content.ts` → `FORM_ID`: dán ID Google Form đăng ký tư vấn. Khi còn trống, nút đăng ký chuyển thành nút gọi hotline.
- `lib/content.ts` → `thankYou`: nội dung S12, dán vào mục "Thông báo xác nhận" của Google Form.
- `public/images/`: `giang-vien/`, `khach-moi/`, `thuc-hanh/`, `course/` (poster), `brand/` (logo).
- `app/layout.tsx`: tiêu đề tab, mô tả SEO, ảnh chia sẻ.
- `app/page.tsx`: thứ tự các mục trên trang.

## Biến môi trường

`NEXT_PUBLIC_SITE_URL`: tên miền thật của trang (ví dụ `https://ten-mien.vn`), dùng cho ảnh xem trước khi chia sẻ link và SEO.
