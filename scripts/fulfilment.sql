-- Lock products in a consistent order across checkout, cancellation and settlement.
CREATE OR REPLACE FUNCTION reserve_lines(order_key text, lines jsonb) RETURNS void LANGUAGE plpgsql AS $$
DECLARE line jsonb; product products%ROWTYPE; qty integer; fee integer; subtotal bigint := 0;
BEGIN
 FOR line IN SELECT value FROM jsonb_array_elements(lines) ORDER BY value->>'id' LOOP
   qty := (line->>'quantity')::integer;
   SELECT * INTO STRICT product FROM products WHERE id=line->>'id' FOR UPDATE;
   fee := CASE WHEN (line->>'install')::boolean THEN product.installation_kes ELSE 0 END;
   IF NOT product.active OR qty NOT BETWEEN 1 AND 99 OR product.stock-product.reserved < qty
      OR product.price_kes IS NULL OR product.price_kes IS DISTINCT FROM (line->>'price')::integer
      OR fee IS DISTINCT FROM (line->>'fee')::integer OR product.sku IS DISTINCT FROM line->>'sku' THEN
      RAISE EXCEPTION 'cart_changed';
   END IF;
   UPDATE products SET reserved=reserved+qty,updated_at=now() WHERE id=product.id;
   INSERT INTO order_items(id,order_id,product_id,sku,product_name,options,quantity,price_kes,installation_kes)
     VALUES(gen_random_uuid(),order_key,product.id,product.sku,product.name,line->>'options',qty::text,product.price_kes,fee);
   subtotal := subtotal + (product.price_kes::bigint + fee)*qty;
 END LOOP;
 IF subtotal <= 0 OR NOT EXISTS(SELECT FROM orders WHERE id=order_key AND total_kes=subtotal+shipping_kes) THEN
   RAISE EXCEPTION 'cart_changed';
 END IF;
END $$;

CREATE OR REPLACE FUNCTION finish_reservation(order_key text, sold boolean) RETURNS void LANGUAGE plpgsql AS $$
DECLARE line record;
BEGIN
 FOR line IN SELECT product_id, sum(quantity::integer)::integer AS qty FROM order_items
   WHERE order_id=order_key AND product_id IS NOT NULL GROUP BY product_id ORDER BY product_id LOOP
   UPDATE products SET reserved=reserved-line.qty, stock=stock-CASE WHEN sold THEN line.qty ELSE 0 END,
     updated_at=now() WHERE id=line.product_id;
 END LOOP;
END $$;

CREATE OR REPLACE FUNCTION release_order(order_key text) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
 PERFORM FROM orders WHERE id=order_key AND status='PENDING' AND payment_status='UNPAID' FOR UPDATE;
 IF NOT FOUND OR EXISTS(SELECT FROM payments WHERE order_id=order_key AND status IN ('PENDING','REVIEW','SUCCESS')) THEN
   RAISE EXCEPTION 'Cannot cancel order with unresolved or successful payment';
 END IF;
 PERFORM finish_reservation(order_key,false);
 UPDATE orders SET status='CANCELLED',updated_at=now() WHERE id=order_key;
END $$;

CREATE OR REPLACE FUNCTION expire_orders() RETURNS void LANGUAGE plpgsql AS $$
DECLARE key text;
BEGIN
 FOR key IN SELECT id FROM orders WHERE expires_at<=now() AND status='PENDING' AND payment_status='UNPAID'
   ORDER BY expires_at LIMIT 100 FOR UPDATE SKIP LOCKED LOOP
   PERFORM finish_reservation(key,false);
   UPDATE orders SET status='CANCELLED',updated_at=now() WHERE id=key;
 END LOOP;
END $$;

CREATE OR REPLACE FUNCTION settle_payment(attempt_id text, receipt_code text) RETURNS text LANGUAGE plpgsql AS $$
DECLARE sale orders%ROWTYPE; attempt payments%ROWTYPE;
BEGIN
 SELECT * INTO STRICT sale FROM orders WHERE id=(SELECT order_id FROM payments WHERE id=attempt_id) FOR UPDATE;
 SELECT * INTO STRICT attempt FROM payments WHERE id=attempt_id FOR UPDATE;
 IF attempt.status='SUCCESS' THEN RETURN sale.payment_status; END IF;
 IF attempt.amount_kes IS DISTINCT FROM sale.total_kes OR attempt.channel_id<>16874
    OR EXISTS(SELECT FROM payments WHERE receipt=receipt_code AND id<>attempt_id) THEN
   IF sale.status='PENDING' AND sale.payment_status='UNPAID' THEN
     PERFORM finish_reservation(sale.id,false);
   END IF;
   UPDATE payments SET status='REVIEW',issue='Conflicting receipt, amount or destination',updated_at=now() WHERE id=attempt_id;
   UPDATE orders SET payment_status='REVIEW' WHERE id=sale.id;
   RETURN 'REVIEW';
 END IF;
 UPDATE payments SET status='SUCCESS',receipt=receipt_code,issue=null,updated_at=now() WHERE id=attempt_id;
 IF sale.status<>'PENDING' OR sale.payment_status<>'UNPAID' OR sale.expires_at<=now() THEN
   IF sale.status='PENDING' AND sale.payment_status='UNPAID' THEN
     PERFORM finish_reservation(sale.id,false);
   END IF;
   UPDATE orders SET payment_status='REVIEW',updated_at=now() WHERE id=sale.id;
   RETURN 'REVIEW';
 END IF;
 PERFORM finish_reservation(sale.id,true);
 UPDATE orders SET payment_status='PAID',updated_at=now() WHERE id=sale.id;
 INSERT INTO receipt_queue(order_id) VALUES(sale.id) ON CONFLICT DO NOTHING;
 RETURN 'PAID';
END $$;
