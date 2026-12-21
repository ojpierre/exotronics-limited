import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { PGlite } from "@electric-sql/pglite"
import { checkoutSchema, MPESA_MAX_KES, OverLimitError, priceOrder } from "../lib/checkout.ts"
import { hardwareProducts, smartLivingKits } from "../lib/catalog.ts"

test("checkout uses catalog amounts, approved options and KES only", () => {
  const p = { ...hardwareProducts[0], price:4, priceKes:500, installationFee:1, installationKes:50, inStock:true }
  const data = checkoutSchema.parse({
    key:crypto.randomUUID(), name:"Test customer", email:"test@example.com", phone:"0712345678", address:"Nairobi", total:1200,
    items:[{ id:p.id, sku:p.sku, selectedConfig:p.configurations[0].label, selectedFinish:p.finishes[0].name,
      quantity:2, price:500, includeInstallation:true, installationFee:50 }],
  })
  const catalog = { hardwareProducts:[p], smartLivingKits:[], shipping:100 }
  assert.equal(priceOrder(data,catalog).total,1200)
  for (const changes of [{price:1},{installationFee:0},{selectedConfig:"fake"},{selectedFinish:"fake"},{sku:"other"}]) {
    assert.throws(() => priceOrder({...data, items:[{...data.items[0],...changes}]},catalog))
  }
  assert.throws(() => priceOrder({...data,total:1},catalog))
  // 2 x 124,950 + 100 delivery is exactly the M-Pesa ceiling; adding installation goes over it.
  const big = { hardwareProducts:[{ ...p, priceKes:124_950 }], smartLivingKits:[], shipping:100 }
  const atLimit = {...data, total:MPESA_MAX_KES, items:[{...data.items[0], price:124_950, includeInstallation:false, installationFee:undefined}]}
  assert.equal(priceOrder(atLimit,big).total, MPESA_MAX_KES)
  const over = {...atLimit, total:MPESA_MAX_KES+100, items:[{...atLimit.items[0], includeInstallation:true, installationFee:50}]}
  assert.throws(() => priceOrder(over,big), OverLimitError)
  assert.throws(() => priceOrder(data,{...catalog,hardwareProducts}))
  const all = [...hardwareProducts,...smartLivingKits]
  for (const field of ["id","sku"]) assert.equal(new Set(all.map(p=>p[field])).size,all.length)
})

test("USD prices convert to the nearest KES at the stored rate and reprice when it changes", async t => {
  const db = new PGlite()
  t.after(() => db.close())
  for (const name of ["shop","payhero","fulfilment"]) await db.exec(readFileSync("scripts/"+name+".sql","utf8"))
  const row = async () => (await db.query("SELECT price_kes,installation_kes FROM products WHERE id='u'")).rows[0]
  await db.exec("INSERT INTO products(id,sku,name,image,category,description,price_usd,installation_usd) VALUES('u','u','U','/u.jpg','Laptops','U',10,3)")
  assert.deepEqual(await row(),{price_kes:null,installation_kes:0})
  await db.exec("UPDATE shop_settings SET usd_kes_rate=129.35")
  assert.deepEqual(await row(),{price_kes:1294,installation_kes:388})
  await db.exec("UPDATE shop_settings SET usd_kes_rate=130")
  assert.deepEqual(await row(),{price_kes:1300,installation_kes:390})
  await db.exec("UPDATE products SET price_usd=0.01 WHERE id='u'")
  assert.deepEqual(await row(),{price_kes:1,installation_kes:390})
  await db.exec("UPDATE shop_settings SET usd_kes_rate=1")
  assert.equal((await row()).price_kes,1)
  await db.exec("UPDATE shop_settings SET usd_kes_rate=130")
  await db.exec("UPDATE products SET price_usd=NULL, price_kes=NULL WHERE id='u'")
  assert.deepEqual(await row(),{price_kes:null,installation_kes:390})
  for (const name of ["shop","payhero","fulfilment"]) await db.exec(readFileSync("scripts/"+name+".sql","utf8"))
  assert.equal((await db.query("SELECT usd_kes_rate FROM shop_settings")).rows[0].usd_kes_rate,"130.0000")
})

test("fresh and legacy migration, stock contention, payment replay, expiry and manual review", async t => {
  const db = new PGlite()
  t.after(() => db.close())
  const run = async sql => (await db.query(sql)).rows[0]
  const migrate = async () => {
    for (const name of ["shop","payhero","fulfilment"]) await db.exec(readFileSync("scripts/"+name+".sql","utf8"))
  }
  await migrate()
  await db.exec(`
    INSERT INTO users(id,name,email,password) VALUES ('u','Owner','Owner@example.com','not-a-password');
    INSERT INTO orders(id,user_id,total_usd,shipping_address) VALUES('legacy','u','89','Test');
    INSERT INTO products(id,sku,name,image,category,description,stock,active,price_kes)
      VALUES('x','sku','Device','/x.jpg','Laptops','Test',1,true,500);
  `)
  await migrate()
  assert.equal((await run("SELECT total_usd FROM orders WHERE id='legacy'")).total_usd,"89")
  await assert.rejects(run("INSERT INTO users(id,name,email,password) VALUES('v','Copy',' owner@example.com ','unused')"))
  const reserve = id => db.transaction(async tx => {
    await tx.query("INSERT INTO orders(id,shipping_address,shipping_kes,total_kes,expires_at,checkout_key) VALUES($1::text,'Nairobi',100,600,now()+interval '20 minutes',$1)",[id])
    await tx.query("SELECT reserve_lines($1,$2::jsonb)",[id,JSON.stringify([{id:"x",sku:"sku",quantity:1,price:500,install:false,fee:0}])])
  })
  const stock = () => run("SELECT stock,reserved FROM products WHERE id='x'")
  await reserve("first")
  await assert.rejects(reserve("second"),/cart_changed/)
  assert.equal(await run("SELECT id FROM orders WHERE id='second'"),undefined)
  await run("SELECT release_order('first')")
  await reserve("second")
  assert.deepEqual(await stock(),{stock:1,reserved:1})
  const begin = id => run(`SELECT begin_payment('${id}','pay-${id}','ref-${id}','masked','phone-${id}','ip') AS amount`)
  assert.equal((await begin("second")).amount,600)
  assert.equal((await begin("second")).amount,0)
  await assert.rejects(run("SELECT release_order('second')"))
  const settle = id => run(`SELECT settle_payment('pay-${id}','receipt-${id}') AS state`)
  for(let i=0;i<2;i++) assert.equal((await settle("second")).state,"PAID")
  assert.deepEqual(await stock(),{stock:0,reserved:0})
  assert.equal((await run("SELECT count(*)::int AS n FROM receipt_queue")).n,1)
  await run("UPDATE products SET stock=1")
  await reserve("late")
  await begin("late")
  await run("UPDATE orders SET expires_at=now()-interval '1 minute' WHERE id='late'")
  await run("SELECT expire_orders()")
  assert.equal((await settle("late")).state,"REVIEW")
  assert.deepEqual(await stock(),{stock:1,reserved:0})
})
