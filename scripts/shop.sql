DO $$ BEGIN CREATE TYPE role AS ENUM ('USER','ADMIN');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE order_status AS ENUM ('PENDING','PROCESSING','SHIPPED','DELIVERED','CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
CREATE TABLE IF NOT EXISTS users (
 id varchar(255) PRIMARY KEY, name varchar(255) NOT NULL, email varchar(255) NOT NULL UNIQUE,
 password text NOT NULL, role role NOT NULL DEFAULT 'USER',
 created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
);
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone varchar(255), ADD COLUMN IF NOT EXISTS birthday varchar(255),
 ADD COLUMN IF NOT EXISTS session_version integer NOT NULL DEFAULT 0,
 ADD COLUMN IF NOT EXISTS reset_hash text UNIQUE, ADD COLUMN IF NOT EXISTS reset_expires timestamptz;
CREATE UNIQUE INDEX IF NOT EXISTS users_email_normalized ON users(lower(trim(email)));
CREATE TABLE IF NOT EXISTS auth_limits (key text PRIMARY KEY, attempts integer NOT NULL, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS addresses (
 id varchar(255) PRIMARY KEY, user_id varchar(255) NOT NULL REFERENCES users(id),
 label varchar(255) NOT NULL, is_default text NOT NULL DEFAULT 'false', name varchar(255) NOT NULL,
 street text NOT NULL, city varchar(255) NOT NULL, state varchar(255) NOT NULL, zip varchar(255) NOT NULL,
 country varchar(255) NOT NULL, phone varchar(255) NOT NULL,
 created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS products (
 id text PRIMARY KEY, sku text UNIQUE NOT NULL, name text NOT NULL, image text NOT NULL,
 category text NOT NULL, description text NOT NULL, price_kes integer CHECK(price_kes > 0),
 installation_kes integer NOT NULL DEFAULT 0 CHECK(installation_kes >= 0),
 stock integer NOT NULL DEFAULT 0, reserved integer NOT NULL DEFAULT 0 CHECK(reserved BETWEEN 0 AND stock),
 active boolean NOT NULL DEFAULT false, updated_at timestamptz(3) NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS orders (
 id varchar(255) PRIMARY KEY, user_id varchar(255) REFERENCES users(id), total_usd text,
 paystack_reference varchar(255), status order_status NOT NULL DEFAULT 'PENDING', shipping_address text NOT NULL,
 created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
);
ALTER TABLE orders ALTER COLUMN user_id DROP NOT NULL, ALTER COLUMN total_usd DROP NOT NULL,
 ADD COLUMN IF NOT EXISTS customer_name text, ADD COLUMN IF NOT EXISTS email text,
 ADD COLUMN IF NOT EXISTS phone text, ADD COLUMN IF NOT EXISTS tracking text,
 ADD COLUMN IF NOT EXISTS total_kes integer CHECK(total_kes > 0),
 ADD COLUMN IF NOT EXISTS shipping_kes integer CHECK(shipping_kes >= 0),
 ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'UNPAID',
 ADD COLUMN IF NOT EXISTS expires_at timestamptz, ADD COLUMN IF NOT EXISTS guest_hash text,
 ADD COLUMN IF NOT EXISTS checkout_key text UNIQUE;
CREATE INDEX IF NOT EXISTS orders_customer ON orders(user_id, created_at);
CREATE TABLE IF NOT EXISTS order_items (
 id varchar(255) PRIMARY KEY, order_id varchar(255) NOT NULL REFERENCES orders(id),
 product_name varchar(255) NOT NULL, quantity text NOT NULL, price_usd text
);
ALTER TABLE order_items ALTER COLUMN price_usd DROP NOT NULL,
 ADD COLUMN IF NOT EXISTS product_id text REFERENCES products(id), ADD COLUMN IF NOT EXISTS sku text,
 ADD COLUMN IF NOT EXISTS options text, ADD COLUMN IF NOT EXISTS price_kes integer,
 ADD COLUMN IF NOT EXISTS installation_kes integer NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS order_lines ON order_items(order_id);
CREATE TABLE IF NOT EXISTS quotes (
 id text PRIMARY KEY, name text NOT NULL, email text NOT NULL, brief text NOT NULL,
 status text NOT NULL DEFAULT 'NEW', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS audit_log (
 id text PRIMARY KEY, actor_id text NOT NULL, action text NOT NULL, details text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS receipt_queue (
 order_id text PRIMARY KEY REFERENCES orders(id), created_at timestamptz NOT NULL DEFAULT now(), sent_at timestamptz
);

ALTER TABLE receipt_queue ADD COLUMN IF NOT EXISTS attempts integer NOT NULL DEFAULT 0,
 ADD COLUMN IF NOT EXISTS next_attempt timestamptz NOT NULL DEFAULT now();

-- Shop prices are set in whole USD; customers are charged in KES at the owner's rate.
-- Rows with a USD price get their KES amounts derived here, so checkout and stock functions stay KES-only.
ALTER TABLE products ADD COLUMN IF NOT EXISTS price_usd integer CHECK(price_usd > 0),
 ADD COLUMN IF NOT EXISTS installation_usd integer NOT NULL DEFAULT 0 CHECK(installation_usd >= 0);
-- Cents allow low-value items (e.g. a USD 0.01 = KES 1 launch test product).
ALTER TABLE products ALTER COLUMN price_usd TYPE numeric(12,2);
CREATE TABLE IF NOT EXISTS shop_settings (
 id boolean PRIMARY KEY DEFAULT true CHECK(id), usd_kes_rate numeric(10,4) CHECK(usd_kes_rate > 0),
 updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO shop_settings(id) VALUES(true) ON CONFLICT DO NOTHING;
CREATE OR REPLACE FUNCTION products_kes() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE rate numeric;
BEGIN
 IF NEW.price_usd IS NOT NULL THEN
   SELECT usd_kes_rate INTO rate FROM shop_settings WHERE id;
   -- Nearest shilling (halves round up), never below KES 1 so a tiny price stays chargeable.
   -- GREATEST ignores NULL, so keep "no rate" unpriced explicitly.
   NEW.price_kes := CASE WHEN rate IS NULL THEN NULL ELSE greatest(1, round(NEW.price_usd * rate))::integer END;
   NEW.installation_kes := coalesce(round(NEW.installation_usd * rate)::integer, 0);
 END IF;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS products_kes ON products;
CREATE TRIGGER products_kes BEFORE INSERT OR UPDATE ON products FOR EACH ROW EXECUTE FUNCTION products_kes();
CREATE OR REPLACE FUNCTION rate_changed() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 UPDATE products SET price_usd = price_usd WHERE price_usd IS NOT NULL;
 RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS rate_changed ON shop_settings;
CREATE TRIGGER rate_changed AFTER UPDATE OF usd_kes_rate ON shop_settings FOR EACH ROW EXECUTE FUNCTION rate_changed();
DO $$ BEGIN
 IF EXISTS(SELECT FROM pg_roles WHERE rolname='exotronics_shop') THEN
   GRANT SELECT, UPDATE (usd_kes_rate, updated_at) ON shop_settings TO exotronics_shop;
 END IF;
END $$;
