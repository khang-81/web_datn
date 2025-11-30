-- Migration to reorganize database for laptop-only marketplace
-- Categories will be laptop brands: Macbooks, Dell, Asus, Lenovo, HP, Acer, MSI

-- Step 1: Create new laptop brand categories (using INSERT with ON CONFLICT)
INSERT INTO categories (name, description, image_url) VALUES
('Macbooks', 'Apple MacBook laptops - MacBook Air, MacBook Pro', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'),
('Dell', 'Dell laptops - XPS, Inspiron, Latitude, G Series gaming laptops', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'),
('Asus', 'ASUS laptops - ROG gaming, ZenBook, VivoBook series', 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop'),
('Lenovo', 'Lenovo laptops - ThinkPad, IdeaPad, Legion gaming series', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'),
('HP', 'HP laptops - EliteBook, Pavilion, Omen gaming series', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'),
('Acer', 'Acer laptops - Aspire, Predator gaming, Swift series', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop'),
('MSI', 'MSI gaming laptops - Katana, Stealth, Raider series', 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop')
ON CONFLICT (name) DO UPDATE SET description = EXCLUDED.description, image_url = EXCLUDED.image_url;

-- Step 2: Update existing laptop products to match new categories BEFORE deleting
-- Macbooks
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'Macbooks')
WHERE name ILIKE '%MacBook%';

-- Dell (including G15, XPS, Inspiron, Latitude)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'Dell')
WHERE name ILIKE '%Dell%' OR name ILIKE '%DELL%' OR name ILIKE '%G15%' OR name ILIKE '%XPS%' OR name ILIKE '%Inspiron%' OR name ILIKE '%Latitude%';

-- ASUS (including ROG, ZenBook)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'Asus')
WHERE name ILIKE '%ASUS%' OR name ILIKE '%Asus%' OR name ILIKE '%ROG%' OR name ILIKE '%ZenBook%';

-- Lenovo (including ThinkPad, IdeaPad)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'Lenovo')
WHERE name ILIKE '%Lenovo%' OR name ILIKE '%LENOVO%' OR name ILIKE '%ThinkPad%' OR name ILIKE '%IdeaPad%' OR name ILIKE '%Thinkpad%' OR name ILIKE '%Ideapad%';

-- HP (including EliteBook, Pavilion)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'HP')
WHERE name ILIKE '%HP%' OR name ILIKE '%EliteBook%' OR name ILIKE '%Pavilion%' OR name ILIKE '%Elitebook%' OR name ILIKE '%pavilion%';

-- Acer (including Aspire)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'Acer')
WHERE name ILIKE '%Acer%' OR name ILIKE '%ACER%' OR name ILIKE '%Aspire%';

-- MSI (including Katana)
UPDATE products 
SET category_id = (SELECT id FROM categories WHERE name = 'MSI')
WHERE name ILIKE '%MSI%' OR name ILIKE '%msi%' OR name ILIKE '%Katana%';

-- Update generic "Laptop" product to Dell if it exists
UPDATE products 
SET name = 'Dell Latitude 5520',
    category_id = (SELECT id FROM categories WHERE name = 'Dell'),
    description = 'Business laptop with Intel i5-1145G7, 8GB RAM, 256GB SSD, 15.6" FHD display. Reliable workhorse for office use.',
    sku = COALESCE(sku, 'DELL-LAT-5520')
WHERE name = 'Laptop' AND description = 'High-performance laptop for work and gaming';

-- Step 3: Identify products that are NOT laptops
-- Delete dependent records for non-laptop products
-- First, find products that don't match any laptop brand pattern
DELETE FROM product_images WHERE product_id IN (
    SELECT id FROM products 
    WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'))
);

DELETE FROM product_variants WHERE product_id IN (
    SELECT id FROM products 
    WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'))
);

DELETE FROM cart_items WHERE product_id IN (
    SELECT id FROM products 
    WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'))
);

DELETE FROM order_items WHERE product_id IN (
    SELECT id FROM products 
    WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'))
);

DELETE FROM reviews WHERE product_id IN (
    SELECT id FROM products 
    WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'))
);

-- Delete non-laptop products (products not assigned to laptop brand categories)
DELETE FROM products 
WHERE category_id NOT IN (SELECT id FROM categories WHERE name IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI'));

-- Also delete products that are not laptops (LG, Microsoft, etc.)
DELETE FROM product_images WHERE product_id IN (
    SELECT id FROM products WHERE name ILIKE '%LG%' OR name ILIKE '%Microsoft%' OR name ILIKE '%Surface%'
);

DELETE FROM product_variants WHERE product_id IN (
    SELECT id FROM products WHERE name ILIKE '%LG%' OR name ILIKE '%Microsoft%' OR name ILIKE '%Surface%'
);

DELETE FROM products WHERE name ILIKE '%LG%' OR name ILIKE '%Microsoft%' OR name ILIKE '%Surface%';

-- Step 4: Delete old categories that are not laptop brands (only if they have no products)
DELETE FROM categories 
WHERE name NOT IN ('Macbooks', 'Dell', 'Asus', 'Lenovo', 'HP', 'Acer', 'MSI')
  AND (SELECT COUNT(*) FROM products WHERE category_id = categories.id) = 0;
