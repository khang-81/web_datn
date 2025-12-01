# Hướng dẫn Debug - Sản phẩm không hiển thị

## Các bước kiểm tra

### 1. Kiểm tra Backend API có hoạt động không

```bash
# Test API trực tiếp
curl http://localhost:8080/api/v1/products

# Nếu có kết quả JSON, backend đang hoạt động tốt
# Nếu lỗi 404, kiểm tra context-path trong application.yml
```

### 2. Kiểm tra Database có dữ liệu

```bash
# Vào container database
docker-compose exec postgres psql -U postgres -d marketplace_db

# Chạy các lệnh SQL sau:
SELECT COUNT(*) FROM products;
SELECT id, name, price, active FROM products LIMIT 10;

# Nếu COUNT = 0, cần chạy migration hoặc seed data
# Kiểm tra migration:
SELECT * FROM flyway_schema_history ORDER BY installed_rank DESC LIMIT 5;
```

### 3. Kiểm tra Frontend có kết nối được Backend

Mở Browser Developer Tools (F12):
- Tab Console: Xem có lỗi JavaScript không
- Tab Network: 
  - Tìm request đến `/api/v1/products`
  - Xem Status Code:
    - 200: OK
    - 404: Không tìm thấy endpoint
    - 500: Lỗi server
    - CORS error: Vấn đề về CORS

### 4. Kiểm tra Nginx Proxy

```bash
# Xem logs nginx
docker-compose logs frontend

# Test từ trong container frontend
docker-compose exec frontend wget -O- http://backend:8080/api/v1/products
```

### 5. Kiểm tra API Base URL

Trong browser console:
```javascript
// Kiểm tra API base URL
console.log('API Base URL:', import.meta.env.PROD ? '/api/v1' : 'http://localhost:8080/api/v1');

// Test API call
fetch('/api/v1/products').then(r => r.json()).then(console.log).catch(console.error);
```

## Các lỗi thường gặp

### Lỗi 1: 404 Not Found
**Nguyên nhân:** API endpoint không đúng hoặc context-path sai
**Giải pháp:**
- Kiểm tra `application.yml` có `context-path: /api/v1`
- Kiểm tra nginx proxy đúng đến backend:8080

### Lỗi 2: CORS Error
**Nguyên nhân:** Backend chưa cho phép origin từ frontend
**Giải pháp:**
- Kiểm tra CORS_ORIGINS trong docker-compose.yml
- Thêm `http://localhost` vào danh sách

### Lỗi 3: Empty Array []
**Nguyên nhân:** Database chưa có dữ liệu
**Giải pháp:**
- Chạy migration V13__Add_laptops.sql
- Kiểm tra Flyway migration đã chạy chưa

### Lỗi 4: 500 Internal Server Error
**Nguyên nhân:** Lỗi backend (thường là database connection hoặc query)
**Giải pháp:**
- Xem logs backend: `docker-compose logs backend`
- Kiểm tra database connection
- Kiểm tra migration có lỗi không

## Quick Fix Commands

```bash
# 1. Rebuild tất cả
docker-compose down -v
docker-compose up -d --build

# 2. Xem logs real-time
docker-compose logs -f backend

# 3. Kiểm tra database
docker-compose exec postgres psql -U postgres -d marketplace_db -c "SELECT COUNT(*) FROM products;"

# 4. Restart service cụ thể
docker-compose restart backend
docker-compose restart frontend

# 5. Kiểm tra network connectivity
docker-compose exec frontend ping backend
```

## Kiểm tra API Response Format

API trả về format Spring Data Page:
```json
{
  "content": [...],
  "totalElements": 10,
  "totalPages": 1,
  "size": 20,
  "number": 0
}
```

Frontend cần map đúng format này.





