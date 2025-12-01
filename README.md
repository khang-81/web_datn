# E-Commerce Marketplace

A full-stack e-commerce marketplace web application similar to Shopee, built with React + TypeScript (frontend), Java Spring Boot (backend), and PostgreSQL (database).

## Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Buyer, Seller, Admin)
  - User registration and login

- **Product Management**
  - Browse products by category
  - Search products
  - Product details with images and variants
  - Product ratings and reviews

- **Shopping Cart & Checkout**
  - Add/remove items from cart
  - Update quantities
  - Checkout process with shipping information
  - Multiple payment methods

- **Order Management**
  - Order history
  - Order status tracking
  - Payment status tracking

- **Seller Dashboard**
  - Manage products (placeholder for future implementation)
  - View orders
  - Analytics (placeholder)

- **Admin Dashboard**
  - User management (placeholder)
  - Product management (placeholder)
  - Order management (placeholder)
  - Category management (placeholder)

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- React Router
- React Query (TanStack Query)
- Axios
- Zod (form validation)
- React Hook Form

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security + JWT
- Spring Data JPA
- PostgreSQL
- Flyway (database migrations)
- Swagger/OpenAPI

### Infrastructure
- Docker & Docker Compose
- PostgreSQL 15

## Project Structure

```
.
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── api/      # API client functions
│   │   ├── components/  # Reusable components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   └── types/       # TypeScript types
│   └── package.json
├── backend/           # Spring Boot backend
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/ecommerce/marketplace/
│   │       │       ├── controller/  # REST controllers
│   │       │       ├── service/     # Business logic
│   │       │       ├── repository/  # Data access
│   │       │       ├── model/       # Entity models
│   │       │       ├── dto/         # Data transfer objects
│   │       │       ├── security/    # Security configuration
│   │       │       └── exception/   # Exception handling
│   │       └── resources/
│   │           ├── db/migration/    # Flyway migrations
│   │           └── application.yml
│   └── pom.xml
└── docker-compose.yml
```

## Prerequisites

- Docker and Docker Compose
- Java 17+ (for local backend development)
- Node.js 18+ (for local frontend development)
- Maven 3.8+ (for local backend development)

## Getting Started

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd web_datn
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - PostgreSQL database on port 5432
   - Spring Boot backend on port 8080
   - React frontend on port 80

3. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:8080/api/v1
   - Swagger UI: http://localhost:8080/swagger-ui.html

4. **View logs**
   ```bash
   docker-compose logs -f
   ```

5. **Stop services**
   ```bash
   docker-compose down
   ```

### Local Development

#### Backend Setup

1. **Start PostgreSQL**
   ```bash
   docker-compose up -d postgres
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Configure database** (if needed)
   - Update `src/main/resources/application.yml` with your database credentials

4. **Build and run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   Backend will run on http://localhost:8080

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend will run on http://localhost:5173

## Default Credentials

The seed data includes the following test accounts:

- **Admin**
  - Username: `admin`
  - Email: `admin@marketplace.com`
  - Password: `password123`
  - Role: ADMIN

- **Buyer**
  - Username: `buyer1`
  - Email: `buyer@example.com`
  - Password: `password123`
  - Role: BUYER

- **Seller**
  - Username: `seller1`
  - Email: `seller@example.com`
  - Password: `password123`
  - Role: SELLER

**Note:** Please change these passwords in production!

## API Documentation

Once the backend is running, you can access the API documentation at:
- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

### Main API Endpoints

#### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

#### Products
- `GET /api/v1/products` - Get all products (paginated)
- `GET /api/v1/products/{id}` - Get product by ID
- `GET /api/v1/products/search?keyword={keyword}` - Search products
- `GET /api/v1/products/category/{categoryId}` - Get products by category

#### Cart (Requires Authentication)
- `GET /api/v1/cart` - Get user's cart
- `POST /api/v1/cart/items?productId={id}&quantity={qty}` - Add item to cart
- `PUT /api/v1/cart/items/{cartItemId}?quantity={qty}` - Update cart item
- `DELETE /api/v1/cart/items/{cartItemId}` - Remove cart item

#### Orders (Requires Authentication)
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders` - Get user's orders
- `GET /api/v1/orders/{id}` - Get order by ID

#### Categories
- `GET /api/v1/categories` - Get all categories
- `GET /api/v1/categories/{id}` - Get category by ID

## Database Schema

The application uses the following main tables:
- `users` - User accounts
- `sellers` - Seller profiles
- `categories` - Product categories
- `products` - Product listings
- `product_images` - Product images
- `product_variants` - Product variants (size, color, etc.)
- `carts` - Shopping carts
- `cart_items` - Cart items
- `orders` - Orders
- `order_items` - Order items
- `payments` - Payment records
- `reviews` - Product reviews

Database migrations are managed by Flyway and located in `backend/src/main/resources/db/migration/`.

## Environment Variables

### Backend
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_NAME` - Database name (default: marketplace_db)
- `DB_USER` - Database user (default: postgres)
- `DB_PASSWORD` - Database password (default: postgres)
- `JWT_SECRET` - JWT secret key (change in production!)
- `SERVER_PORT` - Server port (default: 8080)
- `CORS_ORIGINS` - Allowed CORS origins

### Frontend
- `VITE_API_URL` - Backend API URL (default: http://localhost:8080/api/v1)

## Development Notes

- The backend uses Flyway for database migrations. Migrations run automatically on startup.
- JWT tokens expire after 24 hours by default.
- Password hashing uses BCrypt.
- CORS is configured to allow requests from the frontend.

## Future Enhancements

- Product management for sellers
- Order management for sellers
- Admin user management
- Admin product management
- Admin order management
- Category management
- Product reviews and ratings
- Email notifications
- File upload for product images
- Payment gateway integration
- Order tracking
- Wishlist functionality
- Product recommendations

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on the repository.













