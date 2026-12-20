CREATE TABLE IF NOT EXISTS payments (
  id text PRIMARY KEY,
  order_id text NOT NULL REFERENCES orders(id),
  external_reference text NOT NULL UNIQUE,
  reference text UNIQUE,
  checkout_request_id text,
  receipt text UNIQUE,
  phone text NOT NULL,
  phone_hash text NOT NULL,
  ip_hash text NOT NULL,
  amount_kes integer NOT NULL CHECK (amount_kes > 0),
  channel_id integer NOT NULL CHECK (channel_id = 16874),
  status text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING','FAILED','SUCCESS','REVIEW')),
  issue text,
  checks integer NOT NULL DEFAULT 0,
  next_check timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS payments_one_pending ON payments(order_id) WHERE status = 'PENDING';
CREATE INDEX IF NOT EXISTS payments_history ON payments(order_id,created_at DESC);
CREATE INDEX IF NOT EXISTS payments_due ON payments(next_check) WHERE status = 'PENDING';
CREATE INDEX IF NOT EXISTS payments_recent ON payments(created_at);

CREATE TABLE IF NOT EXISTS payment_events (
  id text PRIMARY KEY,
  payment_id text NOT NULL REFERENCES payments(id),
  reference text,
  receipt text,
  kind text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS payment_events_attempt ON payment_events(payment_id, created_at DESC);

-- Neither the browser nor the STK response can choose the charge amount. Serialize
-- concurrent attempts across serverless instances before making any external POST.
CREATE OR REPLACE FUNCTION begin_payment(
  oid text, pid text, external_ref text, masked text, phone_key text, ip_key text
) RETURNS integer LANGUAGE plpgsql AS $$
DECLARE
  charge integer;
BEGIN
  SELECT total_kes INTO charge FROM orders WHERE id = oid AND payment_status = 'UNPAID'
    AND status = 'PENDING' AND expires_at > now() FOR UPDATE;
  IF charge IS NULL OR charge <= 0 OR EXISTS (
    SELECT 1 FROM payments WHERE order_id = oid AND status <> 'FAILED'
  ) THEN RETURN 0; END IF;
  PERFORM pg_advisory_xact_lock(11, hashtext(phone_key));
  PERFORM pg_advisory_xact_lock(12, hashtext(ip_key));
  IF EXISTS (SELECT 1 FROM payments WHERE created_at > now() - interval '1 minute'
    AND (order_id = oid OR phone_hash = phone_key))
    OR (SELECT count(*) FROM payments WHERE created_at > now() - interval '1 hour'
      AND (order_id = oid OR phone_hash = phone_key)) >= 3
    OR (SELECT count(*) FROM payments WHERE created_at > now() - interval '10 minutes'
      AND ip_hash = ip_key) >= 10
  THEN RETURN -1; END IF;
  INSERT INTO payments(id, order_id, external_reference, phone, phone_hash, ip_hash, amount_kes, channel_id, next_check)
    VALUES(pid, oid, external_ref, masked, phone_key, ip_key, charge, 16874, now() + interval '10 seconds');
  RETURN charge;
END;
$$;
