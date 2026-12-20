import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core"

// Foreign keys, partial uniqueness and the atomic initiation gate live in scripts/payhero.sql.
export const payments = pgTable("payments", {
  id: text("id").primaryKey(),
  orderId: text("order_id").notNull(),
  externalReference: text("external_reference").notNull().unique(),
  reference: text("reference").unique(),
  checkoutRequestId: text("checkout_request_id"),
  receipt: text("receipt").unique(),
  phone: text("phone").notNull(),
  phoneHash: text("phone_hash").notNull(),
  ipHash: text("ip_hash").notNull(),
  amountKes: integer("amount_kes").notNull(),
  channelId: integer("channel_id").notNull(),
  status: text("status").notNull().default("PENDING"),
  issue: text("issue"),
  checks: integer("checks").notNull().default(0),
  nextCheck: timestamp("next_check", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
})

export const paymentEvents = pgTable("payment_events", {
  id: text("id").primaryKey(),
  paymentId: text("payment_id").notNull().references(() => payments.id),
  reference: text("reference"),
  receipt: text("receipt"),
  kind: text("kind").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})
