# 📍 Địa chỉ truy cập Frontend và Backend

## 🌐 Giao diện Frontend

**URL:** http://localhost

Hoặc: http://localhost:80

Đây là giao diện web chính của ứng dụng e-commerce marketplace.

---

## 🔧 Backend API

**Base URL:** http://localhost:8080

**API Endpoints:**
- Authentication: http://localhost:8080/auth/register, http://localhost:8080/auth/login
- Products: http://localhost:8080/products
- Categories: http://localhost:8080/categories
- Cart: http://localhost:8080/cart (cần đăng nhập)
- Orders: http://localhost:8080/orders (cần đăng nhập)

---

## 📚 API Documentation (Swagger UI)

**URL:** http://localhost:8080/swagger-ui.html

Hoặc: http://localhost:8080/swagger-ui/index.html

Đây là giao diện Swagger để xem và test tất cả các API endpoints.

**OpenAPI JSON:** http://localhost:8080/v3/api-docs

---

## 🗄️ Database

**PostgreSQL:**
- Host: localhost
- Port: 5432
- Database: marketplace_db
- Username: postgres
- Password: postgres

---

## 📊 Kiểm tra trạng thái services

```bash
docker-compose ps
```

## 📝 Xem logs

```bash
# Xem tất cả logs
docker-compose logs -f

# Xem logs của từng service
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f postgres
```

---

## 🔐 Tài khoản mặc định để test

- **Admin:**
  - Username: `admin`
  - Password: `password123`

- **Buyer:**
  - Username: `buyer1`
  - Password: `password123`

- **Seller:**
  - Username: `seller1`
  - Password: `password123`













