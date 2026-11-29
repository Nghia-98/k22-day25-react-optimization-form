# Day 25 - React Optimization & Form

Repo: (https://github.com/Nghia-98/k22-day25-react-optimization-form)

Demo: (https://k22-day25-react-optimization-form.vercel.app)

2 bài tập độc lập trong cùng 1 project, điều hướng bằng React Router:

- **Bài 1 — Tối ưu bộ lọc 1.000 sản phẩm** (`/`): tìm kiếm theo tên, lọc
  theo danh mục, sắp xếp theo giá. Toàn bộ logic lọc/sắp xếp nằm trong
  `useMemo`, chỉ phụ thuộc `searchText`/`category`/`sortType` — state
  `count` (dùng để test re-render) đổi không làm tính lại danh sách.
- **Bài 2 — Đăng ký tài khoản** (`/register`): form dùng `react-hook-form`
  + Zod validate (`registerSchema.js`), xử lý trạng thái submit bất đồng
  bộ (disable nút + "Đang xử lý..." trong lúc giả lập gọi API).

## Cài đặt & chạy dự án

```bash
npm install
npm run dev      # chạy dev server
npm run build    # build production ra dist/
npm run preview  # xem thử bản build
```

## Cấu trúc chính

- `src/pages/ProductListPage.jsx`: `PRODUCTS` (1.000 sản phẩm mẫu) khai
  báo module scope trong cùng file; state `count`/`searchText`/`category`/
  `sortType`; `useMemo` lọc + sắp xếp (copy mảng trước khi `.sort()`, không
  mutate `PRODUCTS` gốc).
- `src/schemas/registerSchema.js`: Zod schema + `.refine()` check mật khẩu
  nhập lại khớp mật khẩu.
- `src/pages/RegisterPage.jsx`: form dùng `useForm` + `zodResolver`.
- `src/components/Layout.jsx`: header + nav điều hướng 2 route.
