import { readFileSync, writeFileSync } from "node:fs"
import { randomBytes } from "node:crypto"

const template = readFileSync(".env.example", "utf8")
const settings = template.replace(/^(AUTH_SECRET|CRON_SECRET)=(?=\r?$)/gm,
  (_, key) => key + "=" + randomBytes(32).toString("hex"))
try {
  writeFileSync(".env.local", settings, { flag: "wx", mode: 0o600 })
  console.log("Created .env.local with fresh session and scheduler secrets. See SHOP-SETUP.md.")
} catch (error) {
  if (error.code !== "EEXIST") throw error
  console.log(".env.local already exists. No changes made.")
}
