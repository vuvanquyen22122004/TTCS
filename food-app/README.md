# 🍜 Đồ Ăn Việt — MERN Stack Food Ordering App

Web bán đồ ăn Việt truyền thống, xây dựng bằng **MERN Stack** (MongoDB, Express, React, Node.js).

---

## 📁 Cấu trúc dự án

```
food-app/
├── frontend/                    ← React + Vite (đã hoàn thiện)
│   ├── public/
│   └── src/
│       ├── components/          ← Components dùng chung
│       │   ├── Navbar.jsx       ← Thanh điều hướng (sticky, responsive)
│       │   ├── Navbar.css
│       │   ├── ProductCard.jsx  ← Card hiển thị sản phẩm
│       │   ├── ProductCard.css
│       │   ├── Footer.jsx       ← Footer đầy đủ thông tin
│       │   └── Footer.css
│       │
│       ├── pages/               ← Các trang
│       │   ├── Home.jsx         ← Trang chủ (hero, categories, products)
│       │   ├── Menu.jsx         ← Thực đơn (search, filter, sort)
│       │   ├── Cart.jsx         ← Giỏ hàng (coupon, tính tổng)
│       │   ├── Login.jsx        ← Đăng nhập
│       │   ├── Register.jsx     ← Đăng ký tài khoản
│       │   ├── Profile.jsx      ← Hồ sơ cá nhân
│       │   ├── Orders.jsx       ← Lịch sử đặt hàng
│       │   ├── Admin.jsx        ← Dashboard quản lí
│       │   └── About.jsx        ← Giới thiệu
│       │
│       ├── context/
│       │   ├── AuthContext.jsx  ← Quản lí đăng nhập (JWT, localStorage)
│       │   └── CartContext.jsx  ← Quản lí giỏ hàng (persist)
│       │
│       ├── services/
│       │   └── api.js           ← Axios instance + tất cả API calls
│       │
│       ├── data/
│       │   └── foods.js         ← Dữ liệu mock (thay bằng API khi có backend)
│       │
│       ├── App.jsx              ← Router + Layout
│       ├── main.jsx
│       └── index.css            ← CSS global + biến màu sắc
│
└── backend/                     ← (Sẽ xây dựng sau)
    ├── models/
    ├── routes/
    ├── controllers/
    ├── middleware/
    └── server.js
```

---

## 🚀 Chạy Frontend

```bash
cd frontend
npm install
npm run dev
# Truy cập: http://localhost:3000
```

---

## 👤 Tài khoản Demo

| Vai trò    | Email           | Mật khẩu  |
|------------|-----------------|-----------|
| Khách hàng | user@email.com  | bất kỳ    |
| Quản lí    | admin@email.com | bất kỳ    |

> **Lưu ý**: Frontend hiện dùng mock data. Khi có backend, uncomment các dòng `authAPI.login(form)` trong Login.jsx.

---

## ✅ Chức năng đã hoàn thiện (Frontend)

### Khách hàng (Người dùng)
- [x] **Đăng ký tài khoản** — Form validation đầy đủ
- [x] **Đăng nhập / Đăng xuất** — JWT stored in localStorage
- [x] **Tìm kiếm sản phẩm** — Search theo tên, mô tả
- [x] **Lọc & sắp xếp** — Theo danh mục, giá, đánh giá
- [x] **Đặt mua hàng** — Giỏ hàng với coupon code
- [x] **Xem lịch sử đặt hàng** — Chi tiết từng đơn
- [x] **Quản lí cá nhân** — Cập nhật thông tin, địa chỉ

### Quản lí (Admin)
- [x] **Dashboard tổng quan** — Thống kê doanh thu, đơn hàng
- [x] **Quản lí sản phẩm** — CRUD sản phẩm với modal
- [x] **Quản lí đơn hàng** — Cập nhật trạng thái
- [x] **Quản lí danh mục** — Hiển thị danh sách
- [x] **Quản lí mã giảm giá** — Danh sách coupon

---

## 🎨 Design System

| Biến CSS | Giá trị |
|----------|---------|
| `--primary` | `#c0392b` (đỏ Việt) |
| `--accent` | `#f39c12` (vàng) |
| `--bg` | `#faf8f5` |
| Font chính | `Be Vietnam Pro` |
| Font tiêu đề | `Playfair Display` |

---

## 🔌 API Services (services/api.js)

```js
// Auth
authAPI.register(data)
authAPI.login(data)
authAPI.getProfile()
authAPI.updateProfile(data)

// Products  
productAPI.getAll(params)
productAPI.search(q)
productAPI.create(data)     // admin
productAPI.update(id, data) // admin
productAPI.delete(id)       // admin

// Orders
orderAPI.create(data)
orderAPI.getMyOrders()
orderAPI.getAll(params)     // admin
orderAPI.updateStatus(id, status) // admin

// Coupons
couponAPI.validate(code)
couponAPI.getAll()          // admin
```

---

## 📋 Backend cần xây dựng (MongoDB + Express)

### Models
- `User` — name, email, password (bcrypt), role, phone, address
- `Product` — name, price, category, image, description, rating
- `Category` — name, icon, slug
- `Order` — user, items[], total, status, address, couponCode
- `Coupon` — code, type (percent/fixed), value, expiresAt

### API Routes
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile     [auth]
PUT    /api/auth/profile     [auth]

GET    /api/products         [query: category, search, sort, page]
GET    /api/products/:id
POST   /api/products         [admin]
PUT    /api/products/:id     [admin]
DELETE /api/products/:id     [admin]

GET    /api/categories
POST   /api/categories       [admin]

POST   /api/orders           [auth]
GET    /api/orders/me        [auth]
GET    /api/orders           [admin]
PUT    /api/orders/:id/status [admin]

POST   /api/coupons/validate [auth]
GET    /api/coupons          [admin]
POST   /api/coupons          [admin]

GET    /api/stats/summary    [admin]
```
