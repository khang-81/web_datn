# TODO - Các Tính Năng và Cải Thiện Cần Thiết

## 🔴 Các Tính Năng Quan Trọng Còn Thiếu

### 1. Reviews System (Đánh giá sản phẩm)
- ❌ **Backend**: Chưa có `ReviewController` và `ReviewService`
- ❌ **Frontend**: Chưa có UI để xem/viết reviews
- ✅ Có sẵn: Model `Review`, Repository `ReviewRepository`, Migration `V9__Create_reviews_table.sql`
- **Cần làm**:
  - Tạo `ReviewController` với endpoints: GET /reviews/product/{id}, POST /reviews
  - Tạo `ReviewService` với logic create/get reviews
  - Tạo `ReviewDto` để trả về data
  - Frontend: Thêm component `ProductReviews` trong `ProductDetail.tsx`
  - Frontend: Thêm form để user viết review sau khi mua hàng

### 2. Seller Product Management (Quản lý sản phẩm cho Seller)
- ❌ **Backend**: Chưa có API để sellers tạo/sửa/xóa sản phẩm
- ❌ **Frontend**: SellerDashboard chỉ có placeholder buttons
- **Cần làm**:
  - Backend: Thêm endpoints trong `ProductController` hoặc tạo `SellerProductController`:
    - POST /seller/products (tạo sản phẩm)
    - PUT /seller/products/{id} (sửa sản phẩm)
    - DELETE /seller/products/{id} (xóa sản phẩm)
    - GET /seller/products (xem danh sách sản phẩm của seller)
  - Backend: Thêm `CreateProductRequest`, `UpdateProductRequest` DTOs
  - Frontend: Tạo trang `SellerProducts.tsx` để quản lý sản phẩm
  - Frontend: Tạo form `ProductForm.tsx` để tạo/sửa sản phẩm
  - Frontend: Kết nối SellerDashboard với các trang quản lý

### 3. Seller Order Management (Quản lý đơn hàng cho Seller)
- ❌ **Backend**: Chưa có API để sellers xem orders của họ
- ❌ **Frontend**: SellerDashboard chưa có trang quản lý orders
- **Cần làm**:
  - Backend: Thêm endpoint GET /seller/orders trong `OrderController` hoặc tạo `SellerOrderController`
  - Backend: Thêm method trong `OrderService` để lấy orders theo seller
  - Frontend: Tạo trang `SellerOrders.tsx` để xem và quản lý orders
  - Frontend: Cho phép seller update order status (PENDING -> PROCESSING -> SHIPPED -> DELIVERED)

### 4. Admin Dashboard Functionality
- ❌ Tất cả các buttons trong AdminDashboard chỉ là placeholder
- **Cần làm**:
  - **User Management**:
    - GET /admin/users - Danh sách users
    - PUT /admin/users/{id} - Update user (enable/disable, change role)
    - DELETE /admin/users/{id} - Xóa user
    - Frontend: Tạo trang `AdminUsers.tsx`
  - **Product Management**:
    - GET /admin/products - Tất cả products (bao gồm inactive)
    - PUT /admin/products/{id}/status - Enable/disable product
    - Frontend: Tạo trang `AdminProducts.tsx`
  - **Order Management**:
    - GET /admin/orders - Tất cả orders
    - Frontend: Tạo trang `AdminOrders.tsx`
  - **Category Management**:
    - POST /admin/categories - Tạo category
    - PUT /admin/categories/{id} - Sửa category
    - DELETE /admin/categories/{id} - Xóa category
    - Frontend: Tạo trang `AdminCategories.tsx`

## 🟡 Cải Thiện UI/UX

### 5. Toast Notification System
- ❌ Hiện tại đang dùng `alert()` - không chuyên nghiệp
- **Cần làm**:
  - Cài đặt `react-hot-toast` hoặc `sonner`
  - Tạo ToastProvider và wrap App
  - Thay thế tất cả `alert()` bằng toast notifications
  - Thêm success/error/info/warning toasts

### 6. Error Handling & Error Pages
- ❌ Chưa có error boundaries
- ❌ Chưa có 404 page đẹp
- ❌ Chưa có 500 error page
- **Cần làm**:
  - Tạo `ErrorBoundary` component
  - Tạo trang `NotFound.tsx` (404)
  - Tạo trang `ErrorPage.tsx` (500)
  - Wrap App với ErrorBoundary
  - Xử lý API errors tốt hơn (network errors, validation errors)

### 7. Products Page - Filters & Sorting
- ⚠️ Có search nhưng chưa có filters
- **Cần làm**:
  - Thêm filter theo price range (min - max)
  - Thêm filter theo rating (4+ stars, 3+ stars, etc.)
  - Thêm sort options: Price (low to high, high to low), Rating, Newest
  - Cải thiện UI filters sidebar

### 8. Profile Page - Update Functionality
- ❌ Profile page chỉ hiển thị thông tin, không cho phép update
- **Cần làm**:
  - Backend: Thêm endpoint PUT /users/profile
  - Backend: Thêm `UpdateProfileRequest` DTO
  - Frontend: Thêm form để update profile (fullName, phone, address)
  - Frontend: Thêm form để đổi mật khẩu (PUT /users/password)

## 🟢 Tính Năng Bổ Sung (Optional)

### 9. Wishlist (Yêu thích)
- ❌ Chưa có chức năng wishlist
- **Cần làm**:
  - Backend: Tạo table `wishlists`, Model, Repository, Service, Controller
  - Frontend: Thêm button "Add to Wishlist" ở ProductDetail
  - Frontend: Tạo trang `Wishlist.tsx`

### 10. Payment Gateway Integration
- ⚠️ Có model Payment nhưng chưa có integration thực sự
- **Cần làm**:
  - Tích hợp payment gateway (Stripe, PayPal, VNPay, etc.)
  - Tạo payment flow hoàn chỉnh

### 11. Email Notifications
- ❌ Chưa có email notifications
- **Cần làm**:
  - Tích hợp email service (SendGrid, AWS SES, etc.)
  - Gửi email khi đặt hàng, khi order status thay đổi, etc.

### 12. Image Upload
- ⚠️ Product images đang dùng URL từ bên ngoài
- **Cần làm**:
  - Backend: Thêm endpoint POST /upload để upload images
  - Backend: Lưu images vào cloud storage (AWS S3, Cloudinary, etc.) hoặc local storage
  - Frontend: Thêm image upload trong ProductForm

## 📝 Tóm Tắt Ưu Tiên

### High Priority (Quan trọng nhất)
1. ✅ Reviews System - Cần thiết cho e-commerce
2. ✅ Seller Product Management - Core functionality cho sellers
3. ✅ Toast Notifications - Cải thiện UX

### Medium Priority
4. Seller Order Management
5. Admin Dashboard Functionality
6. Profile Update Functionality
7. Error Handling & Error Pages

### Low Priority (Optional)
8. Products Filters & Sorting improvements
9. Wishlist
10. Payment Gateway Integration
11. Email Notifications
12. Image Upload





