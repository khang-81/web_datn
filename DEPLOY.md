# Hướng dẫn Deploy

## Yêu cầu hệ thống

- Docker Desktop đã được cài đặt và đang chạy
- Ít nhất 4GB RAM khả dụng
- Port 80, 8080, 5432 chưa được sử dụng

## Các bước deploy

### 1. Kiểm tra Docker đang chạy

```bash
docker --version
docker-compose --version
```

### 2. Dừng các container cũ (nếu có)

```bash
docker-compose down
```

### 3. Deploy application

**Windows:**
```bash
deploy.bat
```

**Linux/Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

**Hoặc deploy thủ công:**
```bash
docker-compose up -d --build
```

### 4. Kiểm tra trạng thái containers

```bash
docker-compose ps
```

Tất cả services phải ở trạng thái "Up"

### 5. Xem logs (nếu cần)

```bash
# Xem tất cả logs
docker-compose logs -f

# Xem logs backend
docker-compose logs -f backend

# Xem logs frontend
docker-compose logs -f frontend

# Xem logs database
docker-compose logs -f postgres
```

### 6. Truy cập application

Sau khi deploy thành công (khoảng 1-2 phút), truy cập:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8080/api/v1
- **Swagger Documentation**: http://localhost:8080/swagger-ui.html

## Tài khoản test

Tất cả tài khoản sử dụng mật khẩu: `password123`

- **Admin**: 
  - Username: `admin`
  - Email: `admin@marketplace.com`
  
- **Buyer**: 
  - Username: `buyer1`
  - Email: `buyer@example.com`
  
- **Seller**: 
  - Username: `seller1`
  - Email: `seller@example.com`

## Xử lý sự cố

### Sản phẩm không hiển thị trên Frontend

**1. Kiểm tra Backend đang chạy:**
```bash
# Kiểm tra container backend
docker-compose ps backend

# Xem logs backend
docker-compose logs backend

# Kiểm tra backend có response không
curl http://localhost:8080/api/v1/products
```

**2. Kiểm tra Database có dữ liệu:**
```bash
# Vào container database
docker-compose exec postgres psql -U postgres -d marketplace_db

# Kiểm tra số lượng products
SELECT COUNT(*) FROM products;

# Xem danh sách products
SELECT id, name, price, active FROM products LIMIT 10;

# Thoát: \q
```

**3. Kiểm tra Frontend có kết nối được Backend:**
```bash
# Vào container frontend
docker-compose exec frontend sh

# Test API call từ frontend
wget -O- http://backend:8080/api/v1/products

# Hoặc từ browser console trên http://localhost
# Mở Developer Tools > Network > Xem request đến /api/v1/products
```

**4. Kiểm tra Nginx proxy:**
```bash
# Xem logs nginx
docker-compose logs frontend | grep -i error

# Test nginx config
docker-compose exec frontend nginx -t
```

**5. Kiểm tra CORS:**
- Mở Browser Developer Tools > Console
- Xem có lỗi CORS không
- Nếu có, kiểm tra CORS_ORIGINS trong docker-compose.yml

**6. Rebuild toàn bộ:**
```bash
# Dừng và xóa tất cả
docker-compose down -v

# Rebuild lại
docker-compose up -d --build

# Đợi backend khởi động (khoảng 30-60 giây)
docker-compose logs -f backend

# Khi thấy "Started MarketplaceApplication", backend đã sẵn sàng
```

### Container không start

```bash
# Xem logs để tìm lỗi
docker-compose logs backend
docker-compose logs frontend

# Xóa containers và rebuild
docker-compose down -v
docker-compose up -d --build
```

### Backend không kết nối database

```bash
# Kiểm tra database đã sẵn sàng
docker-compose exec postgres pg_isready -U postgres

# Xem logs database
docker-compose logs postgres
```

### Port đã được sử dụng

Sửa file `docker-compose.yml` để đổi port:

```yaml
ports:
  - "8081:8080"  # Thay đổi port bên ngoài
```

### Xóa tất cả và deploy lại

```bash
# Dừng và xóa containers, volumes
docker-compose down -v

# Xóa images
docker-compose rm -f

# Build lại và chạy
docker-compose up -d --build
```

## Cấu trúc containers

- **postgres**: Database PostgreSQL
  - Port: 5432
  - Database: marketplace_db
  - User: postgres
  - Password: postgres

- **backend**: Spring Boot API
  - Port: 8080
  - Context path: /api/v1

- **frontend**: React application với Nginx
  - Port: 80
  - Proxy API requests đến backend

## Lưu ý quan trọng

1. **Mật khẩu database**: Đổi mật khẩu trong production
2. **JWT Secret**: Đổi JWT_SECRET trong docker-compose.yml cho production
3. **CORS Origins**: Cập nhật CORS_ORIGINS cho domain của bạn
4. **Backup database**: Dữ liệu được lưu trong volume `postgres_data`

## Backup và Restore database

### Backup
```bash
docker-compose exec postgres pg_dump -U postgres marketplace_db > backup.sql
```

### Restore
```bash
docker-compose exec -T postgres psql -U postgres marketplace_db < backup.sql
```

## Dừng application

```bash
docker-compose down
```

## Xóa hoàn toàn (bao gồm data)

```bash
docker-compose down -v
```

⚠️ **Cảnh báo**: Lệnh này sẽ xóa tất cả dữ liệu trong database!









