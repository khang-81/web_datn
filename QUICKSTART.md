# Quick Start Guide

## Prerequisites
- Docker and Docker Compose installed
- At least 4GB of RAM available

## Start the Application

1. **Clone and navigate to the project**
   ```bash
   cd web_datn
   ```

2. **Start all services with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Wait for services to start** (about 30-60 seconds)
   ```bash
   docker-compose logs -f
   ```
   Press Ctrl+C to exit logs view

4. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:8080/api/v1
   - Swagger API Docs: http://localhost:8080/swagger-ui.html

## Test Credentials

All test accounts use the password: **`password123`**

- **Admin**: `admin` / `password123`
- **Buyer**: `buyer1` / `password123`
- **Seller**: `seller1` / `password123`

## First Steps

1. Open http://localhost in your browser
2. Click "Register" to create a new account, or "Login" to use test credentials
3. Browse products, add items to cart, and place an order

## Troubleshooting

**Services won't start:**
```bash
docker-compose down
docker-compose up -d --build
```

**Database connection errors:**
- Wait a bit longer for PostgreSQL to fully start
- Check logs: `docker-compose logs postgres`

**Backend errors:**
- Check logs: `docker-compose logs backend`
- Ensure PostgreSQL is running: `docker-compose ps`

**Frontend not loading:**
- Check logs: `docker-compose logs frontend`
- Ensure backend is running: `curl http://localhost:8080/api/v1/categories`

## Stop the Application

```bash
docker-compose down
```

To also remove volumes (clean database):
```bash
docker-compose down -v
```













