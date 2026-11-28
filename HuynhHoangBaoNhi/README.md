# totinhcrush

Trang web tỏ tình (HTML/CSS/JS thuần), đã chỉnh để hiển thị tốt trên điện thoại.

## Đưa lên GitHub Pages
1. Tạo repo mới trên GitHub, upload **toàn bộ nội dung bên trong thư mục này** (index.html phải nằm ở gốc repo).
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch**, chọn nhánh `main`, thư mục `/ (root)`, bấm Save.
3. Đợi 1–2 phút, link sẽ là `https://<tên-github>.github.io/<tên-repo>/`

## Nhạc nền
- File nhạc: `audio/nhac-nen.mp3` (đã nén 128kbps cho nhẹ), điều khiển bởi `music.js`.
- Muốn đổi bài: thay file `audio/nhac-nen.mp3` bằng bài khác, giữ nguyên tên.
- Trình duyệt (nhất là iPhone) có thể chặn tự phát nhạc; khi đó nhạc sẽ phát ở lần chạm đầu tiên.

## Sửa nội dung lá thư
Mở `love/love.html`, tìm `LETTER_PARAGRAPHS` và sửa chữ trong đó (mỗi dòng là 1 đoạn). Thư tự chia trang cho vừa khung màn hình, không cần chia tay.
