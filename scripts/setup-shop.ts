import { config } from "dotenv"
import { readFileSync } from "node:fs"
import { Client } from "pg"
import { hardwareProducts, smartLivingKits } from "../lib/catalog"

config({ path: ".env.local" })
async function setup() {
  if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL in .env.local")
  const client = new Client({ connectionString: process.env.DATABASE_URL })
  await client.connect()
  try {
    await client.query("BEGIN")
    for (const file of ["shop", "payhero", "fulfilment"]) {
      await client.query(readFileSync("scripts/" + file + ".sql", "utf8"))
    }
    for (const p of [...hardwareProducts, ...smartLivingKits]) {
      await client.query(
        `INSERT INTO products(id,sku,name,category,image,description,price_usd,installation_usd) VALUES($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT(id) DO UPDATE SET price_usd=EXCLUDED.price_usd, installation_usd=EXCLUDED.installation_usd
         WHERE products.price_usd IS NULL AND products.price_kes IS NULL`,
        [p.id, p.sku, p.name, "coverage" in p ? "Smart Living" : p.category, p.image, p.summary, p.price, p.installationFee ?? 0]
      )
    }
    await client.query("COMMIT")
    console.log("Shop ready. Set the USD to KES rate, then review draft USD prices and inventory in /admin.")
  } catch (error) {
    await client.query("ROLLBACK")
    throw error
  } finally {
    await client.end()
  }
}
setup().catch(error => {
  console.error("Setup failed:", error.code ?? error.message, error.constraint ?? "")
  process.exitCode = 1
})
