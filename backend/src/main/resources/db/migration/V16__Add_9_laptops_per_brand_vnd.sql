-- Migration to add 9 laptops per brand with VNĐ prices and real product information
-- Each brand: Macbooks, Dell, Asus, Lenovo, HP, Acer, MSI will have 9 products

-- Step 1: Delete all existing products and their related data
DELETE FROM product_images;
DELETE FROM product_variants;
DELETE FROM cart_items;
DELETE FROM order_items;
DELETE FROM reviews;
DELETE FROM products;

-- Step 2: Insert 9 Macbooks products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('MacBook Air M2 13.6 inch 256GB', 'Apple MacBook Air với chip M2, 8GB RAM, 256GB SSD, màn hình 13.6 inch Liquid Retina. Thiết kế mỏng nhẹ, hiệu năng mạnh mẽ, pin lâu dài.', 25990000, 25, 'MB-AIR-M2-256', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 452, TRUE),
('MacBook Air M2 13.6 inch 512GB', 'Apple MacBook Air với chip M2, 8GB RAM, 512GB SSD, màn hình 13.6 inch Liquid Retina. Bộ nhớ lớn hơn cho công việc và giải trí.', 30990000, 20, 'MB-AIR-M2-512', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 389, TRUE),
('MacBook Pro 14 inch M3 512GB', 'Apple MacBook Pro với chip M3, 18GB RAM, 512GB SSD, màn hình 14.2 inch Liquid Retina XDR. Hiệu năng chuyên nghiệp cho creator và developer.', 54990000, 15, 'MB-PRO-14-M3-512', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.95, 523, TRUE),
('MacBook Pro 14 inch M3 1TB', 'Apple MacBook Pro với chip M3, 18GB RAM, 1TB SSD, màn hình 14.2 inch Liquid Retina XDR. Bộ nhớ lớn cho dự án chuyên nghiệp.', 64990000, 12, 'MB-PRO-14-M3-1TB', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.92, 456, TRUE),
('MacBook Pro 16 inch M3 Pro 512GB', 'Apple MacBook Pro 16 inch với chip M3 Pro, 18GB RAM, 512GB SSD, màn hình Liquid Retina XDR. Màn hình lớn, hiệu năng cực mạnh.', 69990000, 10, 'MB-PRO-16-M3P-512', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.96, 412, TRUE),
('MacBook Pro 16 inch M3 Pro 1TB', 'Apple MacBook Pro 16 inch với chip M3 Pro, 18GB RAM, 1TB SSD. Máy trạm di động hoàn hảo cho công việc chuyên nghiệp.', 79990000, 8, 'MB-PRO-16-M3P-1TB', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.97, 367, TRUE),
('MacBook Air M3 13.6 inch 256GB', 'Apple MacBook Air thế hệ mới với chip M3, 8GB RAM, 256GB SSD. Hiệu năng cải thiện, thiết kế siêu mỏng.', 27990000, 22, 'MB-AIR-M3-256', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 398, TRUE),
('MacBook Air M3 13.6 inch 512GB', 'Apple MacBook Air với chip M3, 8GB RAM, 512GB SSD. Phiên bản bộ nhớ lớn với chip mới nhất.', 32990000, 18, 'MB-AIR-M3-512', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.88, 345, TRUE),
('MacBook Pro 13 inch M2 256GB', 'Apple MacBook Pro 13 inch với chip M2, 8GB RAM, 256GB SSD. Cân bằng giữa hiệu năng và giá cả.', 33990000, 16, 'MB-PRO-13-M2-256', (SELECT id FROM categories WHERE name = 'Macbooks'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 289, TRUE);

-- Step 3: Insert 9 Dell products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('Dell XPS 15 9530 i7 32GB 1TB', 'Dell XPS 15 với Intel Core i7-13700H, 32GB RAM, 1TB SSD, màn hình 15.6 inch 4K OLED touchscreen. Laptop cao cấp cho chuyên gia.', 59990000, 15, 'DELL-XPS15-9530', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 456, TRUE),
('Dell XPS 13 Plus i7 16GB 512GB', 'Dell XPS 13 Plus với Intel Core i7-1355U, 16GB RAM, 512GB SSD, màn hình 13.4 inch 4K. Thiết kế siêu mỏng, hiện đại.', 39990000, 20, 'DELL-XPS13P-001', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 423, TRUE),
('Dell Inspiron 15 3530 i5 8GB 512GB', 'Dell Inspiron 15 với Intel Core i5-1335U, 8GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop học tập và văn phòng giá tốt.', 14990000, 35, 'DELL-INS15-3530', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 567, TRUE),
('Dell Latitude 5440 i7 16GB 512GB', 'Dell Latitude 5440 với Intel Core i7-1355U, 16GB RAM, 512GB SSD, màn hình 14 inch FHD. Laptop doanh nhân bền bỉ.', 24990000, 25, 'DELL-LAT-5440', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 412, TRUE),
('Dell G15 Gaming RTX 4060 16GB', 'Dell G15 Gaming với Intel Core i7-12650H, RTX 4060, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 165Hz. Laptop gaming hiệu năng cao.', 29990000, 18, 'DELL-G15-4060', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 389, TRUE),
('Dell Alienware m16 R2 RTX 4070', 'Dell Alienware m16 với Intel Core i9-14900HX, RTX 4070, 32GB RAM, 1TB SSD, màn hình 16 inch QHD 240Hz. Laptop gaming cao cấp.', 64990000, 8, 'DELL-AW-M16', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 234, TRUE),
('Dell Precision 5680 i9 64GB 2TB', 'Dell Precision 5680 với Intel Core i9-13980HX, 64GB RAM, 2TB SSD, RTX 5000 Ada. Workstation di động chuyên nghiệp.', 129990000, 5, 'DELL-PRE-5680', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.95, 156, TRUE),
('Dell Vostro 14 5430 i5 8GB 256GB', 'Dell Vostro 14 với Intel Core i5-1335U, 8GB RAM, 256GB SSD, màn hình 14 inch FHD. Laptop văn phòng tiết kiệm.', 12990000, 40, 'DELL-VOS-14', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 445, TRUE),
('Dell Inspiron 16 Plus i7 16GB 1TB', 'Dell Inspiron 16 Plus với Intel Core i7-13700H, 16GB RAM, 1TB SSD, màn hình 16 inch 3K. Màn hình lớn, hiệu năng mạnh.', 24990000, 22, 'DELL-INS16P', (SELECT id FROM categories WHERE name = 'Dell'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 378, TRUE);

-- Step 4: Insert 9 ASUS products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('ASUS ROG Strix G16 RTX 4070 16GB', 'ASUS ROG Strix G16 với Intel Core i9-13980HX, RTX 4070, 16GB RAM, 1TB SSD, màn hình 16 inch FHD 165Hz. Laptop gaming flagship.', 44990000, 12, 'ASUS-ROG-G16', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 412, TRUE),
('ASUS ZenBook 14 OLED R7 16GB 512GB', 'ASUS ZenBook 14 với AMD Ryzen 7 7735U, 16GB RAM, 512GB SSD, màn hình 14 inch 2.8K OLED. Ultrabook cao cấp, màn hình đẹp.', 24990000, 20, 'ASUS-ZB14-OLED', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 456, TRUE),
('ASUS VivoBook 15 X1504 i5 8GB 512GB', 'ASUS VivoBook 15 với Intel Core i5-1235U, 8GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop học tập và văn phòng phổ biến.', 11990000, 45, 'ASUS-VB15-X1504', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 623, TRUE),
('ASUS TUF Gaming A15 RTX 4060 16GB', 'ASUS TUF Gaming A15 với AMD Ryzen 7 7735HS, RTX 4060, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 144Hz. Laptop gaming bền bỉ.', 24990000, 22, 'ASUS-TUF-A15', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 534, TRUE),
('ASUS ROG Zephyrus G14 RTX 4060', 'ASUS ROG Zephyrus G14 với AMD Ryzen 9 7940HS, RTX 4060, 16GB RAM, 1TB SSD, màn hình 14 inch QHD 165Hz. Laptop gaming compact mạnh mẽ.', 34990000, 15, 'ASUS-ZEP-G14', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.85, 445, TRUE),
('ASUS ExpertBook B5 B5602C i7 16GB', 'ASUS ExpertBook B5 với Intel Core i7-1355U, 16GB RAM, 512GB SSD, màn hình 16 inch FHD. Laptop doanh nghiệp chuyên nghiệp.', 27990000, 18, 'ASUS-EXP-B5', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 298, TRUE),
('ASUS ROG Flow X16 RTX 4070 2-in-1', 'ASUS ROG Flow X16 với AMD Ryzen 9 7940HS, RTX 4070, 32GB RAM, 1TB SSD, màn hình 16 inch QHD+ 165Hz 2-in-1. Laptop gaming chuyển đổi.', 59990000, 8, 'ASUS-FLOW-X16', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 189, TRUE),
('ASUS ZenBook Pro 15 OLED R9 32GB', 'ASUS ZenBook Pro 15 với AMD Ryzen 9 7940HS, 32GB RAM, 1TB SSD, RTX 4060, màn hình 15.6 inch 3.2K OLED. Creator laptop cao cấp.', 44990000, 12, 'ASUS-ZBP15', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 356, TRUE),
('ASUS Vivobook Go 15 E1504 i3 8GB', 'ASUS Vivobook Go 15 với Intel Core i3-N305, 8GB RAM, 256GB SSD, màn hình 15.6 inch FHD. Laptop giá rẻ, phù hợp học tập cơ bản.', 8990000, 50, 'ASUS-VBGO-15', (SELECT id FROM categories WHERE name = 'Asus'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.3, 678, TRUE);

-- Step 5: Insert 9 Lenovo products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('Lenovo ThinkPad X1 Carbon Gen 11 i7 32GB', 'Lenovo ThinkPad X1 Carbon với Intel Core i7-1355U, 32GB RAM, 1TB SSD, màn hình 14 inch 2.8K OLED. Laptop doanh nhân cao cấp nhất.', 59990000, 12, 'LENOVO-X1C-G11', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.85, 512, TRUE),
('Lenovo ThinkPad E14 Gen 5 i5 16GB 512GB', 'Lenovo ThinkPad E14 với Intel Core i5-1335U, 16GB RAM, 512GB SSD, màn hình 14 inch FHD. Laptop doanh nghiệp giá tốt.', 18990000, 28, 'LENOVO-TP-E14', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 478, TRUE),
('Lenovo IdeaPad Gaming 3 RTX 4060 16GB', 'Lenovo IdeaPad Gaming 3 với AMD Ryzen 7 7735HS, RTX 4060, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 165Hz. Laptop gaming giá tốt.', 22990000, 25, 'LENOVO-IPG3-4060', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 534, TRUE),
('Lenovo Legion Pro 7i RTX 4090 32GB', 'Lenovo Legion Pro 7i với Intel Core i9-13900HX, RTX 4090, 32GB RAM, 2TB SSD, màn hình 16 inch WQXGA 240Hz. Laptop gaming flagship.', 89990000, 6, 'LENOVO-LEG-P7I', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.95, 289, TRUE),
('Lenovo Yoga 9i Gen 8 i7 16GB 512GB', 'Lenovo Yoga 9i với Intel Core i7-1360P, 16GB RAM, 512GB SSD, màn hình 14 inch 4K OLED 2-in-1. Ultrabook chuyển đổi cao cấp.', 37990000, 16, 'LENOVO-Y9I-G8', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.75, 412, TRUE),
('Lenovo IdeaPad 3 15IAU7 i5 8GB 512GB', 'Lenovo IdeaPad 3 với Intel Core i5-1235U, 8GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop học tập và văn phòng phổ biến.', 11990000, 42, 'LENOVO-IP3-15', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 567, TRUE),
('Lenovo ThinkPad P16 Gen 2 i9 64GB 2TB', 'Lenovo ThinkPad P16 với Intel Core i9-13980HX, 64GB RAM, 2TB SSD, RTX 5000 Ada. Workstation di động chuyên nghiệp.', 129990000, 4, 'LENOVO-TP-P16', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 156, TRUE),
('Lenovo Legion Slim 5 RTX 4060 16GB', 'Lenovo Legion Slim 5 với AMD Ryzen 7 7840HS, RTX 4060, 16GB RAM, 512GB SSD, màn hình 16 inch WQXGA 165Hz. Laptop gaming mỏng nhẹ.', 27990000, 20, 'LENOVO-LEG-S5', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 423, TRUE),
('Lenovo ThinkBook 14 Gen 4 i7 16GB', 'Lenovo ThinkBook 14 với Intel Core i7-1355U, 16GB RAM, 512GB SSD, màn hình 14 inch FHD. Laptop doanh nghiệp vừa túi tiền.', 21990000, 24, 'LENOVO-TB-14', (SELECT id FROM categories WHERE name = 'Lenovo'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.55, 389, TRUE);

-- Step 6: Insert 9 HP products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('HP EliteBook 840 G10 i7 32GB 1TB', 'HP EliteBook 840 với Intel Core i7-1355U, 32GB RAM, 1TB SSD, màn hình 14 inch FHD. Laptop doanh nghiệp cao cấp, bảo mật tốt.', 41990000, 15, 'HP-ELITE-840-G10', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 445, TRUE),
('HP Pavilion Plus 14 i5 16GB 512GB', 'HP Pavilion Plus với Intel Core i5-1335U, 16GB RAM, 512GB SSD, màn hình 14 inch 2.8K OLED. Laptop phổ thông cao cấp.', 19990000, 28, 'HP-PAV-PLUS-14', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 512, TRUE),
('HP Omen 16 RTX 4070 16GB 1TB', 'HP Omen 16 với Intel Core i7-13700HX, RTX 4070, 16GB RAM, 1TB SSD, màn hình 16.1 inch FHD 165Hz. Laptop gaming hiệu năng cao.', 34990000, 18, 'HP-OMEN-16-4070', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.75, 398, TRUE),
('HP Victus 15 RTX 4050 16GB 512GB', 'HP Victus 15 với AMD Ryzen 7 7840HS, RTX 4050, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 144Hz. Laptop gaming giá tốt.', 19990000, 32, 'HP-VICTUS-15', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 556, TRUE),
('HP Spectre x360 14 i7 16GB 1TB', 'HP Spectre x360 với Intel Core i7-1355U, 16GB RAM, 1TB SSD, màn hình 14 inch 3K OLED 2-in-1. Ultrabook cao cấp chuyển đổi.', 44990000, 12, 'HP-SPEC-X360-14', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 412, TRUE),
('HP Pavilion 15 i5 8GB 512GB', 'HP Pavilion 15 với Intel Core i5-1235U, 8GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop học tập và văn phòng phổ biến.', 12990000, 45, 'HP-PAV-15-BASE', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 623, TRUE),
('HP ZBook Studio G10 i9 64GB 2TB', 'HP ZBook Studio với Intel Core i9-13900H, 64GB RAM, 2TB SSD, RTX 5000 Ada, màn hình 16 inch 4K. Workstation di động chuyên nghiệp.', 119990000, 5, 'HP-ZBOOK-STU', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 234, TRUE),
('HP ProBook 450 G10 i5 16GB 512GB', 'HP ProBook 450 với Intel Core i5-1335U, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop doanh nghiệp bền bỉ.', 18990000, 30, 'HP-PRO-450', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.55, 445, TRUE),
('HP Envy x360 15 R7 16GB 512GB', 'HP Envy x360 với AMD Ryzen 7 7730U, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 2-in-1. Laptop đa năng, giá hợp lý.', 22990000, 22, 'HP-ENVY-X360', (SELECT id FROM categories WHERE name = 'HP'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 478, TRUE);

-- Step 7: Insert 9 Acer products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('Acer Predator Helios 16 RTX 4070 16GB', 'Acer Predator Helios 16 với Intel Core i9-13900HX, RTX 4070, 16GB RAM, 1TB SSD, màn hình 16 inch WQXGA 240Hz. Laptop gaming flagship.', 42990000, 14, 'ACER-PRE-H16', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.75, 445, TRUE),
('Acer Aspire 5 A515-58 i5 8GB 512GB', 'Acer Aspire 5 với Intel Core i5-1335U, 8GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop học tập và văn phòng giá tốt nhất.', 10990000, 48, 'ACER-ASP5-A515', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.4, 678, TRUE),
('Acer Swift 3 SF314-72 i7 16GB 512GB', 'Acer Swift 3 với Intel Core i7-1355U, 16GB RAM, 512GB SSD, màn hình 14 inch 2.5K. Ultrabook mỏng nhẹ, hiệu năng tốt.', 17990000, 26, 'ACER-SW3-SF314', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 534, TRUE),
('Acer Nitro 5 RTX 4060 16GB 512GB', 'Acer Nitro 5 với AMD Ryzen 7 7840HS, RTX 4060, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 165Hz. Laptop gaming giá tốt.', 21990000, 30, 'ACER-NIT5-4060', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.6, 556, TRUE),
('Acer Predator Triton 16 RTX 4080 32GB', 'Acer Predator Triton 16 với Intel Core i9-13900HX, RTX 4080, 32GB RAM, 2TB SSD, màn hình 16 inch WQXGA 165Hz. Laptop gaming mỏng mạnh.', 64990000, 8, 'ACER-PRE-T16', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 267, TRUE),
('Acer TravelMate P4 TMP414-51 i5 16GB', 'Acer TravelMate P4 với Intel Core i5-1335U, 16GB RAM, 512GB SSD, màn hình 14 inch FHD. Laptop doanh nghiệp bền bỉ.', 16990000, 32, 'ACER-TM-P4', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 445, TRUE),
('Acer ConceptD 3 Ezel Pro i7 32GB 1TB', 'Acer ConceptD 3 Ezel với Intel Core i7-13700H, 32GB RAM, 1TB SSD, RTX 4060, màn hình 15.6 inch 4K 2-in-1. Creator laptop cao cấp.', 54990000, 10, 'ACER-CD3-EZ', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.8, 289, TRUE),
('Acer Aspire 3 A315-24P R3 8GB 256GB', 'Acer Aspire 3 với AMD Ryzen 3 7320U, 8GB RAM, 256GB SSD, màn hình 15.6 inch FHD. Laptop giá rẻ cho học tập cơ bản.', 7990000, 55, 'ACER-ASP3-A315', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.2, 712, TRUE),
('Acer Swift X SFX16-61G R7 RTX 4050', 'Acer Swift X với AMD Ryzen 7 7840HS, RTX 4050, 16GB RAM, 512GB SSD, màn hình 16 inch 2.5K. Laptop creator mỏng nhẹ.', 24990000, 20, 'ACER-SWX-SF16', (SELECT id FROM categories WHERE name = 'Acer'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.65, 489, TRUE);

-- Step 8: Insert 9 MSI products (prices in VNĐ)
INSERT INTO products (name, description, price, stock_quantity, sku, category_id, seller_id, rating, review_count, active) VALUES
('MSI Raider GE78 HX RTX 4090 32GB', 'MSI Raider GE78 với Intel Core i9-13980HX, RTX 4090, 32GB RAM, 2TB SSD, màn hình 17 inch QHD 240Hz. Laptop gaming cực mạnh.', 99990000, 5, 'MSI-RAI-GE78', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.95, 234, TRUE),
('MSI Katana 15 B13VGK RTX 4070 16GB', 'MSI Katana 15 với Intel Core i7-13620H, RTX 4070, 16GB RAM, 1TB SSD, màn hình 15.6 inch FHD 144Hz. Laptop gaming giá tốt.', 29990000, 22, 'MSI-KAT-15-B13', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.65, 512, TRUE),
('MSI Stealth 16 Studio RTX 4070 32GB', 'MSI Stealth 16 Studio với Intel Core i9-13900H, RTX 4070, 32GB RAM, 2TB SSD, màn hình 16 inch 4K Mini LED. Creator laptop cao cấp.', 64990000, 10, 'MSI-STE-16-STU', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.85, 367, TRUE),
('MSI Cyborg 15 A13V RTX 4050 16GB', 'MSI Cyborg 15 với Intel Core i7-12650H, RTX 4050, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD 144Hz. Laptop gaming entry-level.', 19990000, 35, 'MSI-CYB-15-A13', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.5, 589, TRUE),
('MSI Vector GP68 HX RTX 4080 32GB', 'MSI Vector GP68 với Intel Core i9-13950HX, RTX 4080, 32GB RAM, 2TB SSD, màn hình 16 inch QHD 240Hz. Laptop gaming flagship.', 79990000, 8, 'MSI-VEC-GP68', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.9, 298, TRUE),
('MSI Pulse 17 B13VGK RTX 4070 16GB', 'MSI Pulse 17 với Intel Core i7-13700H, RTX 4070, 16GB RAM, 1TB SSD, màn hình 17.3 inch FHD 144Hz. Laptop gaming màn hình lớn.', 32990000, 18, 'MSI-PUL-17-B13', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.7, 445, TRUE),
('MSI Creator Z17 HX Studio RTX 4070', 'MSI Creator Z17 với Intel Core i9-13950HX, RTX 4070, 64GB RAM, 2TB SSD, màn hình 17 inch 4K Mini LED. Creator laptop cao cấp nhất.', 94990000, 6, 'MSI-CRE-Z17', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.92, 189, TRUE),
('MSI Modern 15 B13M i5 16GB 512GB', 'MSI Modern 15 với Intel Core i5-1335U, 16GB RAM, 512GB SSD, màn hình 15.6 inch FHD. Laptop văn phòng và học tập.', 15990000, 38, 'MSI-MOD-15-B13', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.45, 534, TRUE),
('MSI Summit E16 Flip Evo i7 32GB 1TB', 'MSI Summit E16 Flip với Intel Core i7-1360P, 32GB RAM, 1TB SSD, màn hình 16 inch 2.5K 2-in-1. Laptop doanh nhân cao cấp.', 49990000, 12, 'MSI-SUM-E16-FL', (SELECT id FROM categories WHERE name = 'MSI'), (SELECT id FROM sellers WHERE store_name = 'Test Store'), 4.75, 356, TRUE);

-- Step 9: Add product images for all laptops automatically
DO $$
DECLARE
    product_record RECORD;
    image_urls TEXT[] := ARRAY[
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop'
    ];
    img_url TEXT;
    img_index INT;
BEGIN
    FOR product_record IN SELECT id, name FROM products ORDER BY id LOOP
        -- Add primary image (first one)
        img_url := image_urls[1 + ((product_record.id - 1) % array_length(image_urls, 1))];
        INSERT INTO product_images (product_id, image_url, is_primary, display_order)
        VALUES (product_record.id, img_url, TRUE, 0);
        
        -- Add secondary image for some products
        IF product_record.id % 3 = 0 THEN
            img_index := 2 + ((product_record.id - 1) % (array_length(image_urls, 1) - 1));
            IF img_index <= array_length(image_urls, 1) THEN
                INSERT INTO product_images (product_id, image_url, is_primary, display_order)
                VALUES (product_record.id, image_urls[img_index], FALSE, 1);
            END IF;
        END IF;
    END LOOP;
END $$;

