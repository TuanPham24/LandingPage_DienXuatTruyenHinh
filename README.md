# Landing Page — Khóa đào tạo Diễn xuất Truyền hình

Landing page cho khóa Diễn xuất Truyền hình (VTV Nam Bộ · VTV College · VSCN · V-HUB), dựng lại từ giao diện
các landing page trước, đổi tông màu sang đen + đỏ theo poster của khóa học.

Nội dung theo script "LandingPage_02_DienXuatTruyenHinh.docx" (S01–S13). Ảnh giảng viên, khách mời và môi trường
thực hành lấy từ profile "SL2-PROFILE DIỄN XUẤT TRUYỀN HÌNH.pdf"; ảnh hero là poster của khóa. Các mục đánh dấu
`// ⚑` trong `lib/content.ts` đang chờ khách hàng cung cấp.

## Giao diện

Xem trang đang chạy: <https://dien-xuat-truyen-hinh-xi.vercel.app>


### Toàn trang

<img width="1440" height="9854" alt="image" src="https://github.com/user-attachments/assets/2e5282ac-b4d4-4fe3-a08a-0fac7fd1aa51" />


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
