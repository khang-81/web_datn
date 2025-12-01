-- Add more products with better images for display

-- Electronics products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('iPhone 15 Pro', 'Latest iPhone with A17 Pro chip and advanced camera system', 1199.99, 25, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 150, TRUE),
('Samsung Galaxy S24', 'Flagship Android phone with AI features', 899.99, 30, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 120, TRUE),
('MacBook Pro 16"', 'Powerful laptop for professionals', 2499.99, 15, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 200, TRUE),
('Sony WH-1000XM5 Headphones', 'Premium noise-cancelling wireless headphones', 399.99, 40, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 300, TRUE),
('iPad Air', 'Lightweight tablet perfect for work and play', 599.99, 35, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 180, TRUE),
('Nintendo Switch', 'Gaming console for home and on-the-go', 299.99, 50, (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 250, TRUE);

-- Clothing products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('Denim Jacket', 'Classic blue denim jacket for all seasons', 79.99, 60, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 85, TRUE),
('Running Shoes', 'Comfortable athletic shoes for daily running', 129.99, 80, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 200, TRUE),
('Winter Coat', 'Warm winter coat with water-resistant material', 199.99, 45, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 120, TRUE),
('Casual Jeans', 'Comfortable fit jeans for everyday wear', 59.99, 100, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.3, 150, TRUE),
('Leather Handbag', 'Elegant leather handbag for special occasions', 149.99, 30, (SELECT id FROM categories WHERE name = 'Clothing'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 90, TRUE);

-- Home & Garden products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('Smart Thermostat', 'Wi-Fi enabled thermostat to control your home temperature', 249.99, 40, (SELECT id FROM categories WHERE name = 'Home & Garden'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 180, TRUE),
('Coffee Maker', 'Programmable coffee maker with built-in grinder', 179.99, 55, (SELECT id FROM categories WHERE name = 'Home & Garden'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 220, TRUE),
('Air Purifier', 'HEPA air purifier for cleaner indoor air', 299.99, 35, (SELECT id FROM categories WHERE name = 'Home & Garden'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 140, TRUE),
('Stand Mixer', 'Professional stand mixer for baking', 349.99, 25, (SELECT id FROM categories WHERE name = 'Home & Garden'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 95, TRUE);

-- Books products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('The Complete Guide to React', 'Comprehensive guide to modern React development', 49.99, 100, (SELECT id FROM categories WHERE name = 'Books'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 320, TRUE),
('JavaScript: The Definitive Guide', 'Master JavaScript programming from basics to advanced', 59.99, 90, (SELECT id FROM categories WHERE name = 'Books'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 280, TRUE),
('Design Patterns in Java', 'Learn object-oriented design patterns', 54.99, 75, (SELECT id FROM categories WHERE name = 'Books'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 150, TRUE),
('Spring Boot in Action', 'Build modern web applications with Spring Boot', 52.99, 85, (SELECT id FROM categories WHERE name = 'Books'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 200, TRUE);

-- Sports & Outdoors products
INSERT INTO products (name, description, price, stock_quantity, category_id, seller_id, rating, review_count, active) VALUES
('Yoga Mat', 'Premium non-slip yoga mat for exercise', 39.99, 120, (SELECT id FROM categories WHERE name = 'Sports & Outdoors'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 250, TRUE),
('Camping Tent', '4-person camping tent with waterproof material', 199.99, 40, (SELECT id FROM categories WHERE name = 'Sports & Outdoors'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 180, TRUE),
('Dumbbell Set', 'Adjustable dumbbell set for home workouts', 149.99, 60, (SELECT id FROM categories WHERE name = 'Sports & Outdoors'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 210, TRUE),
('Bicycle', 'Mountain bike for outdoor adventures', 449.99, 30, (SELECT id FROM categories WHERE name = 'Sports & Outdoors'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 95, TRUE),
('Tennis Racket', 'Professional tennis racket with carbon fiber', 129.99, 50, (SELECT id FROM categories WHERE name = 'Sports & Outdoors'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 130, TRUE);

-- Add product images for all new products
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
-- Electronics
((SELECT id FROM products WHERE name = 'iPhone 15 Pro'), 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Samsung Galaxy S24'), 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'MacBook Pro 16"'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Sony WH-1000XM5 Headphones'), 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'iPad Air'), 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Nintendo Switch'), 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400', TRUE, 0),
-- Clothing
((SELECT id FROM products WHERE name = 'Denim Jacket'), 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Running Shoes'), 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Winter Coat'), 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Casual Jeans'), 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Leather Handbag'), 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', TRUE, 0),
-- Home & Garden
((SELECT id FROM products WHERE name = 'Smart Thermostat'), 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Coffee Maker'), 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Air Purifier'), 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Stand Mixer'), 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400', TRUE, 0),
-- Books
((SELECT id FROM products WHERE name = 'The Complete Guide to React'), 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'JavaScript: The Definitive Guide'), 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Design Patterns in Java'), 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Spring Boot in Action'), 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', TRUE, 0),
-- Sports & Outdoors
((SELECT id FROM products WHERE name = 'Yoga Mat'), 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Camping Tent'), 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Dumbbell Set'), 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Bicycle'), 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', TRUE, 0),
((SELECT id FROM products WHERE name = 'Tennis Racket'), 'https://images.unsplash.com/photo-1622163642999-9586e0f9e9a8?w=400', TRUE, 0);













