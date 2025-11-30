-- Add various laptop products with detailed specifications and images

-- Gaming and High-Performance Laptops
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('ASUS ROG Strix G15', 'Gaming laptop with AMD Ryzen 9, RTX 4070, 16GB RAM, 1TB SSD, 15.6" FHD 165Hz display. Perfect for gaming and content creation.', 1499.99, 15, 'ASUS-ROG-G15-001', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 245, TRUE),

('MSI Katana GF66', 'Budget gaming laptop with Intel i7-12650H, RTX 4060, 16GB RAM, 512GB SSD, 15.6" FHD 144Hz. Great value for gaming enthusiasts.', 1199.99, 20, 'MSI-KATANA-001', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 189, TRUE),

('Dell G15 Gaming Laptop', 'Gaming laptop with AMD Ryzen 7, RTX 4050, 16GB RAM, 512GB SSD, 15.6" FHD display. Reliable performance for modern games.', 999.99, 25, 'DELL-G15-001', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 167, TRUE);

-- Business and Professional Laptops
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('Dell XPS 15', 'Premium business laptop with Intel i7-13700H, 16GB RAM, 1TB SSD, 15.6" 4K OLED touchscreen. Ideal for professionals and creatives.', 1899.99, 12, 'DELL-XPS15-001', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 312, TRUE),

('HP EliteBook 840', 'Enterprise laptop with Intel i7-1355U, 16GB RAM, 512GB SSD, 14" FHD display. Built for business with premium build quality.', 1299.99, 18, 'HP-ELITE-840', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 201, TRUE),

('Lenovo ThinkPad X1 Carbon', 'Ultra-light business laptop with Intel i7-1355U, 16GB RAM, 1TB SSD, 14" 2.8K display. Perfect for executives and travelers.', 1699.99, 10, 'LENOVO-X1-001', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 278, TRUE),

('MacBook Air M2', 'Apple MacBook Air with M2 chip, 8GB RAM, 256GB SSD, 13.6" Liquid Retina display. Sleek design and powerful performance.', 1299.99, 30, 'APPLE-MBA-M2', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 456, TRUE),

('MacBook Pro 14" M3', 'Professional MacBook Pro with M3 Pro chip, 18GB RAM, 512GB SSD, 14.2" Liquid Retina XDR display. Powerhouse for creators.', 2199.99, 8, 'APPLE-MBP14-M3', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.95, 389, TRUE);

-- Student and Budget Laptops
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('Acer Aspire 5', 'Budget-friendly laptop with AMD Ryzen 5, 8GB RAM, 256GB SSD, 15.6" FHD display. Great for students and everyday tasks.', 499.99, 40, 'ACER-ASPIRE5', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 523, TRUE),

('HP Pavilion 15', 'Versatile laptop with Intel i5-1235U, 8GB RAM, 512GB SSD, 15.6" FHD display. Perfect balance of performance and price.', 699.99, 35, 'HP-PAV-15', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 412, TRUE),

('Lenovo IdeaPad 3', 'Student laptop with AMD Ryzen 5, 8GB RAM, 256GB SSD, 15.6" FHD display. Reliable performance for school and work.', 549.99, 45, 'LENOVO-IDP3', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.3, 389, TRUE),

('Dell Inspiron 15', 'Everyday laptop with Intel i5-1335U, 8GB RAM, 512GB SSD, 15.6" FHD display. Durable and dependable for daily use.', 649.99, 38, 'DELL-INS-15', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 298, TRUE);

-- Ultrabooks and Portable Laptops
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('ASUS ZenBook 14', 'Ultra-slim laptop with AMD Ryzen 7, 16GB RAM, 512GB SSD, 14" 2.8K OLED display. Stylish and portable.', 1199.99, 22, 'ASUS-ZB14', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 234, TRUE),

('LG Gram 17', 'Ultra-light 17" laptop with Intel i7-1360P, 16GB RAM, 1TB SSD, 17" WQXGA display. Largest screen in a lightweight package.', 1499.99, 14, 'LG-GRAM17', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 189, TRUE),

('Microsoft Surface Laptop 5', 'Premium laptop with Intel i7, 16GB RAM, 512GB SSD, 13.5" PixelSense touchscreen. Sleek Microsoft design.', 1399.99, 16, 'MS-SURF-L5', (SELECT id FROM categories WHERE name = 'Electronics'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 267, TRUE);

-- Add product images for all laptops (using Unsplash laptop images)
INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES
-- Gaming Laptops
((SELECT id FROM products WHERE name = 'ASUS ROG Strix G15'), 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'ASUS ROG Strix G15'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'MSI Katana GF66'), 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'MSI Katana GF66'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'Dell G15 Gaming Laptop'), 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Dell G15 Gaming Laptop'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),

-- Business Laptops
((SELECT id FROM products WHERE name = 'Dell XPS 15'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Dell XPS 15'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),
((SELECT id FROM products WHERE name = 'Dell XPS 15'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 2),

((SELECT id FROM products WHERE name = 'HP EliteBook 840'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'HP EliteBook 840'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'Lenovo ThinkPad X1 Carbon'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Lenovo ThinkPad X1 Carbon'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'MacBook Air M2'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'MacBook Air M2'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),
((SELECT id FROM products WHERE name = 'MacBook Air M2'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 2),

((SELECT id FROM products WHERE name = 'MacBook Pro 14" M3'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'MacBook Pro 14" M3'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),
((SELECT id FROM products WHERE name = 'MacBook Pro 14" M3'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 2),

-- Student/Budget Laptops
((SELECT id FROM products WHERE name = 'Acer Aspire 5'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Acer Aspire 5'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'HP Pavilion 15'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'HP Pavilion 15'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'Lenovo IdeaPad 3'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Lenovo IdeaPad 3'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'Dell Inspiron 15'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Dell Inspiron 15'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 1),

-- Ultrabooks
((SELECT id FROM products WHERE name = 'ASUS ZenBook 14'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'ASUS ZenBook 14'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),
((SELECT id FROM products WHERE name = 'ASUS ZenBook 14'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 2),

((SELECT id FROM products WHERE name = 'LG Gram 17'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'LG Gram 17'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),

((SELECT id FROM products WHERE name = 'Microsoft Surface Laptop 5'), 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop', TRUE, 0),
((SELECT id FROM products WHERE name = 'Microsoft Surface Laptop 5'), 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop', FALSE, 1),
((SELECT id FROM products WHERE name = 'Microsoft Surface Laptop 5'), 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop', FALSE, 2);

-- Update the existing "Laptop" product from V10 to have better information (if it exists)
DO $$
DECLARE
    laptop_id BIGINT;
BEGIN
    SELECT id INTO laptop_id FROM products WHERE name = 'Laptop' AND description = 'High-performance laptop for work and gaming' LIMIT 1;
    
    IF laptop_id IS NOT NULL THEN
        UPDATE products 
        SET name = 'Dell Latitude 5520',
            description = 'Business laptop with Intel i5-1145G7, 8GB RAM, 256GB SSD, 15.6" FHD display. Reliable workhorse for office use.',
            price = 799.99,
            rating = 4.5,
            review_count = 156,
            sku = 'DELL-LAT-5520'
        WHERE id = laptop_id;
        
        -- Update the existing laptop image
        UPDATE product_images 
        SET image_url = 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop'
        WHERE product_id = laptop_id;
    END IF;
END $$;

