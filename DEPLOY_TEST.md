# 🚀 Hướng dẫn chạy Docker Compose và test hiển thị sản phẩm

## 📋 Yêu cầu
- Docker và Docker Compose đã được cài đặt
- Port 80, 8080, 5432 đang trống

## 🔧 Các bước thực hiện

### 1. Build và chạy các services

```bash
# Build và start tất cả services
docker-compose up -d --build

# Hoặc nếu muốn xem logs real-time
docker-compose up --build
```

### 2. Kiểm tra trạng thái services

```bash
# Xem trạng thái tất cả containers
docker-compose ps

# Kết quả mong đợi:
# - marketplace_db (postgres) - Up
# - marketplace_backend - Up  
# - marketplace_frontend - Up
```

### 3. Kiểm tra logs

```bash
# Xem logs của tất cả services
docker-compose logs -f

# Hoặc xem logs từng service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### 4. Kiểm tra database và dữ liệu

```bash
# Vào container postgres
docker exec -it marketplace_db psql -U postgres -d marketplace_db

# Kiểm tra số lượng products
SELECT COUNT(*) FROM products WHERE active = true;

# Xem một vài products
SELECT id, name, price, stock_quantity FROM products WHERE active = true LIMIT 10;

# Thoát khỏi psql
\q
```

### 5. Test API Backend trực tiếp

```bash
# Test API products (không cần auth)
curl http://localhost:8080/api/v1/products

# Test API categories
curl http://localhost:8080/api/v1/categories

# Test API health (nếu có)
curl http://localhost:8080/api/v1/actuator/health
```

### 6. Truy cập Frontend

Mở trình duyệt và truy cập:
- **Frontend**: http://localhost
- **Backend API**: http://localhost:8080/api/v1/products
- **Swagger UI**: http://localhost:8080/swagger-ui/index.html

### 7. Kiểm tra hiển thị sản phẩm

1. Mở trình duyệt tại http://localhost
2. Trang Home sẽ hiển thị:
   - Featured Products (8 sản phẩm đầu tiên)
   - Categories
3. Click vào "Products" hoặc "Browse Products" để xem tất cả sản phẩm
4. Có thể search hoặc filter theo category

## 🔍 Troubleshooting

### Backend không start được

```bash
# Kiểm tra logs backend
docker-compose logs backend

# Kiểm tra xem database đã sẵn sàng chưa
docker-compose ps postgres

# Restart backend
docker-compose restart backend
```

### Frontend không kết nối được backend

```bash
# Kiểm tra nginx config trong frontend container
docker exec -it marketplace_frontend cat /etc/nginx/conf.d/default.conf

# Test API từ trong frontend container
docker exec -it marketplace_frontend curl http://backend:8080/api/v1/products
```

### Không có dữ liệu sản phẩm

```bash
# Kiểm tra migrations đã chạy chưa
docker-compose logs backend | grep "Flyway"

# Kiểm tra data trong database
docker exec -it marketplace_db psql -U postgres -d marketplace_db -c "SELECT COUNT(*) FROM products WHERE active = true;"

# Nếu không có data, có thể cần chạy lại migrations
docker-compose restart backend
```

### CORS errors trong browser console

Kiểm tra `docker-compose.yml` có đúng CORS_ORIGINS:
```yaml
CORS_ORIGINS: http://localhost,http://localhost:80,http://localhost:5173,http://localhost:3000
```

## 📊 Dữ liệu mẫu

Sau khi chạy migrations, sẽ có:
- **Categories**: 5 categories (Electronics, Clothing, Home & Garden, Books, Sports & Outdoors)
- **Products**: ~25+ sản phẩm across các categories
- **Users**: 
  - admin / password123
  - buyer1 / password123
  - seller1 / password123

## 🎯 Test checklist

- [ ] Tất cả 3 containers đang chạy (postgres, backend, frontend)
- [ ] Có thể truy cập http://localhost
- [ ] Trang Home hiển thị sản phẩm
- [ ] Trang Products hiển thị danh sách sản phẩm
- [ ] Có thể click vào sản phẩm để xem chi tiết
- [ ] Categories được hiển thị và filter hoạt động
- [ ] API backend trả về dữ liệu khi test trực tiếp

## 🛑 Dừng services

```bash
# Dừng tất cả services (giữ lại data)
docker-compose stop

# Dừng và xóa containers (giữ lại volumes)
docker-compose down

# Dừng và xóa tất cả (bao gồm volumes - sẽ mất data)
docker-compose down -v
```









