-- Increase price column precision to support VNĐ prices (larger values)
-- Change from NUMERIC(10,2) to NUMERIC(15,2) to support up to 999,999,999,999,999.99

-- Products table
ALTER TABLE products ALTER COLUMN price TYPE NUMERIC(15,2);

-- Product variants table
ALTER TABLE product_variants ALTER COLUMN price TYPE NUMERIC(15,2);

-- Cart items table
ALTER TABLE cart_items ALTER COLUMN price TYPE NUMERIC(15,2);

-- Order items table
ALTER TABLE order_items ALTER COLUMN price TYPE NUMERIC(15,2);

-- Orders table (total_amount and shipping_fee)
ALTER TABLE orders ALTER COLUMN total_amount TYPE NUMERIC(15,2);
ALTER TABLE orders ALTER COLUMN shipping_fee TYPE NUMERIC(15,2);

-- Payments table (amount)
ALTER TABLE payments ALTER COLUMN amount TYPE NUMERIC(15,2);

