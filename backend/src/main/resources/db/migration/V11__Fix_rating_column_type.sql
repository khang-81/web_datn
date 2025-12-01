-- Fix rating column type to match Java Double type (REAL/DOUBLE PRECISION)
ALTER TABLE products ALTER COLUMN rating TYPE REAL;
ALTER TABLE sellers ALTER COLUMN rating TYPE REAL;













