# Checklist Kiểm Tra Trước Khi Deploy

## ✅ Đã Kiểm Tra và Sửa

### Backend
- ✅ `pom.xml` - Đã sửa dependency flyway-database-postgresql (removed)
- ✅ `CreateOrderRequest.java` - Đã thêm import BigDecimal
- ✅ `application.yml` - Cấu hình database và JWT đầy đủ
- ✅ Flyway migrations - Tất cả migrations đã được tạo
- ✅ Security configuration - JWT và CORS đã cấu hình
- ✅ Dockerfile - Multi-stage build đã được thiết lập

### Frontend
- ✅ `package-lock.json` - Đã được tạo
- ✅ `Dockerfile` - Đã sửa từ npm ci (cần lock file)
- ✅ `nginx.conf` - Proxy configuration đã được cập nhật
- ✅ API client - Đã cấu hình để kết nối backend
- ✅ Tất cả pages và components đã được tạo

### Docker
- ✅ `docker-compose.yml` - Đã thêm network và cấu hình đúng
- ✅ Health checks cho PostgreSQL
- ✅ Dependencies giữa các services
- ✅ Environment variables đã được cấu hình
- ✅ Volume cho database data

### Scripts
- ✅ `deploy.sh` - Script deploy cho Linux/Mac
- ✅ `deploy.bat` - Script deploy cho Windows
- ✅ `DEPLOY.md` - Hướng dẫn deploy chi tiết

## 🚀 Sẵn Sàng Deploy

Tất cả các thành phần đã được kiểm tra và sẵn sàng để deploy.

### Lệnh Deploy Nhanh

**Windows:**
```bash
docker-compose down
docker-compose up -d --build
```

**Hoặc chạy script:**
```bash
.\deploy.bat
```

### Sau khi deploy, kiểm tra:

1. **Containers đang chạy:**
   ```bash
   docker-compose ps
   ```

2. **Logs backend:**
   ```bash
   docker-compose logs backend
   ```
   Tìm dòng: "Started MarketplaceApplication"

3. **Test API:**
   ```bash
   curl http://localhost:8080/api/v1/categories
   ```

4. **Truy cập:**
   - Frontend: http://localhost
   - Swagger: http://localhost:8080/swagger-ui.html

## 📝 Lưu Ý

- Đợi khoảng 30-60 giây để tất cả services khởi động hoàn toàn
- Database migrations sẽ chạy tự động khi backend start
- Nếu có lỗi, kiểm tra logs: `docker-compose logs -f`

## 🔧 Nếu Có Vấn Đề

1. **Backend không start:**
   - Kiểm tra database đã ready: `docker-compose logs postgres`
   - Kiểm tra lỗi build: `docker-compose logs backend`

2. **Frontend không load:**
   - Kiểm tra nginx: `docker-compose logs frontend`
   - Kiểm tra backend đang chạy: `curl http://localhost:8080/api/v1/categories`

3. **Database connection error:**
   - Đảm bảo PostgreSQL container đã start
   - Kiểm tra environment variables trong docker-compose.yml













