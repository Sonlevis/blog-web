# Blog Web

Giao diện web cho [Blog API](https://github.com/Sonlevis/blog-api): đọc bài viết, bình luận, và trang quản trị cho admin.

**Demo:** https://blog-web-delta-sooty.vercel.app (backend chạy trên gói miễn phí, lần đầu mở có thể chờ khoảng 1 phút)

## Ảnh màn hình

![Trang chủ](docs/home.png)
![Trang đăng nhập](docs/login.png)
![Trang bài viết](docs/post.png)
![Viết bài](docs/editor.png)

## Tính năng

- Danh sách bài viết có phân trang (số trang nằm trên URL, F5 hoặc nút Back vẫn đúng trang)
- Tìm bài viết theo tiêu đề (giữ nguyên từ khóa khi chuyển trang)
- Xem chi tiết bài viết và danh sách bình luận
- Khách gửi bình luận, không cần đăng nhập
- Admin đăng nhập (JWT), thêm / sửa / xóa bài viết, xóa bình luận
- Trang quản trị được chặn ở phía giao diện, và server vẫn kiểm tra quyền thật qua token

## Công nghệ

React 19, Vite, React Router, Tailwind CSS, JavaScript, Oxlint. Gọi API bằng `fetch`.

## Chạy trên máy

Cần Node.js và backend [blog-api](https://github.com/Sonlevis/blog-api) đang chạy ở cổng 8080.

```bash
npm install
npm run dev
```

Tạo file `.env.development` ở thư mục gốc:

```
VITE_API_URL=http://localhost:8080/api/v1
```

Mở http://localhost:5173.

Tài khoản admin để thử (dữ liệu mẫu của backend): `admin` / `admin123`.

## Cấu trúc thư mục

```
src/
  api/          gọi backend (client.js dùng chung, posts.js, auth.js)
  auth/         lưu và đọc token trong localStorage
  components/   thành phần dùng lại (CommentForm)
  pages/        mỗi trang một file (HomePage, PostPage, PostFormPage, LoginPage)
  utils/        hàm nhỏ dùng chung (formatDate)
```

## Lệnh

| Lệnh            | Việc                       |
| --------------- | -------------------------- |
| `npm run dev`   | Chạy thử khi phát triển    |
| `npm run build` | Đóng gói ra thư mục `dist` |
| `npm run lint`  | Kiểm tra lỗi code          |
