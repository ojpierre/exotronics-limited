import { auth } from "@/auth"
import { db } from "@/lib/db"
import { addresses } from "@/lib/db/schema"
import { desc, eq } from "drizzle-orm"
import Checkout from "./checkout"

export default async function CheckoutPage() {
  const user = process.env.DATABASE_URL ? (await auth())?.user : null
  const saved = user ? await db.select().from(addresses).where(eq(addresses.userId, user.id))
    .orderBy(desc(addresses.isDefault), desc(addresses.createdAt)) : []
  return <Checkout addresses={saved.map(a => ({
    id: a.id, label: a.label, phone: a.phone,
    address: [a.street, a.city, a.state, a.zip, a.country].filter(Boolean).join(", "),
  }))} />
}
