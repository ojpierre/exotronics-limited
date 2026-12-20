"use server"

import { db } from "@/lib/db"
import { users, addresses } from "@/lib/db/schema"
import { requireUser } from "@/lib/auth-guards"
import { eq, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const field = z.string().trim().min(1).max(255)
const phone = z.string().trim().max(32)

export async function updateProfile(formData: FormData) {
  const user = await requireUser()
  const first = field.parse(formData.get("firstName"))
  const last = z.string().trim().max(255).parse(formData.get("lastName"))
  const name = field.min(2).parse(first + " " + last)
  const birthday = z.union([z.literal(""), z.string().date()]).parse(formData.get("birthday"))
  await db.update(users).set({
    name, phone: phone.parse(formData.get("phone")), birthday: birthday || null, updatedAt: new Date(),
  }).where(eq(users.id, user.id))
  revalidatePath("/account/profile")
}

export async function addAddress(formData: FormData) {
  const user = await requireUser()
  const fields = z.object({
    label: field, name: field, street: field, city: field, state: field, zip: field, country: field, phone,
  }).parse(Object.fromEntries(formData))
  const isDefault = formData.get("isDefault") === "true"
  const insert = db.insert(addresses).values({
    ...fields, id: crypto.randomUUID(), userId: user.id, isDefault: String(isDefault),
  })
  if (isDefault) {
    await db.batch([
      db.update(addresses).set({ isDefault: "false" }).where(eq(addresses.userId, user.id)),
      insert,
    ])
  } else {
    await insert
  }
  revalidatePath("/account/addresses")
}

export async function deleteAddress(addressId: string) {
  const user = await requireUser()
  await db.delete(addresses).where(and(eq(addresses.id, addressId), eq(addresses.userId, user.id)))
  revalidatePath("/account/addresses")
}
