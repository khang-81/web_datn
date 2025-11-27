-- Insert categories
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic devices and accessories'),
('Clothing', 'Apparel and fashion items'),
('Home & Garden', 'Home improvement and garden supplies'),
('Books', 'Books and reading materials'),
('Sports & Outdoors', 'Sports equipment and outdoor gear');

-- Create admin user (password: password123)
INSERT INTO users (username, email, password, full_name, role, enabled, email_verified) VALUES
('admin', 'admin@marketplace.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwZ4LfK.', 'Admin User', 'ADMIN', TRUE, TRUE);

-- Create sample buyer user (password: password123)
INSERT INTO users (username, email, password, full_name, role, enabled, email_verified) VALUES
('buyer1', 'buyer@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwZ4LfK.', 'Test Buyer', 'BUYER', TRUE, TRUE);

-- Create sample seller user (password: password123)
INSERT INTO users (username, email, password, full_name, role, enabled, email_verified) VALUES
('seller1', 'seller@example.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwZ4LfK.', 'Test Seller', 'SELLER', TRUE, TRUE);

-- Create seller profile
INSERT INTO sellers (user_id, store_name, description, verified, rating) VALUES
((SELECT id FROM users WHERE username = 'seller1'), 'Test Store', 'A sample store for testing', TRUE, 4.5);

-- Create sample products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('Laptop', 'High-performance laptop for work and gaming', 999.99, 50, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 10, TRUE),
('T-Shirt', 'Comfortable cotton t-shirt', 19.99, 100, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.0, 5, TRUE),
('Garden Tools Set', 'Complete set of gardening tools', 49.99, 30, (SELECT id FROM categories WHERE name = 'Home & Garden'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.2, 8, TRUE);

-- Insert product images
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
((SELECT id FROM products WHERE name = 'Laptop'), 'https://via.placeholder.com/400', TRUE, 0),
((SELECT id FROM products WHERE name = 'T-Shirt'), 'https://via.placeholder.com/400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Garden Tools Set'), 'https://via.placeholder.com/400', TRUE, 0);

