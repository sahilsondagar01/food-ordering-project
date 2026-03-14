# 🍔 Online Food Ordering System

Full-Stack Web Application built with **Angular + Node.js + Express.js + MongoDB**

---

## 📁 Project Structure

```
food-ordering-project/
├── frontend/          ← Angular Application
│   └── src/app/
│       ├── components/
│       │   ├── login/
│       │   ├── register/
│       │   ├── food-list/
│       │   ├── cart/
│       │   ├── order/
│       │   ├── order-history/
│       │   ├── admin/
│       │   └── navbar/
│       ├── services/
│       │   ├── auth.service.ts
│       │   ├── food.service.ts
│       │   ├── cart.service.ts
│       │   ├── order.service.ts
│       │   ├── admin.service.ts
│       │   └── auth.interceptor.ts
│       └── guards/
│           ├── auth.guard.ts
│           └── admin.guard.ts
└── backend/           ← Node.js + Express API
    ├── models/
    │   ├── User.model.js
    │   ├── Food.model.js
    │   └── Order.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── food.routes.js
    │   ├── order.routes.js
    │   └── admin.routes.js
    ├── middleware/
    │   └── auth.middleware.js
    └── server.js
```

---

## 🚀 How to Run

### Backend Setup
```bash
cd backend
npm install
# Edit .env file and set your MongoDB URI
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
ng serve
# App runs on http://localhost:4200
```

---

## 🔐 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login user | Public |
| GET | /api/foods | Get all foods | Public |
| POST | /api/foods | Add food | Admin |
| PUT | /api/foods/:id | Update food | Admin |
| DELETE | /api/foods/:id | Delete food | Admin |
| POST | /api/orders | Place order | User |
| GET | /api/orders/my-orders | Get my orders | User |
| GET | /api/admin/orders | Get all orders | Admin |
| GET | /api/admin/dashboard | Dashboard stats | Admin |

---

## ✅ Features

- **User Auth** — JWT login & register with bcrypt password hashing
- **Food Menu** — Browse, search & filter by category
- **Cart** — Add/remove items, auto-calculate total
- **Orders** — Place orders, view order history
- **Admin Panel** — CRUD food items, manage orders & status
- **Route Guards** — Protected routes for users & admin
- **HTTP Interceptor** — Auto-attach JWT token to requests
