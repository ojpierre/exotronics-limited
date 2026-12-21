import { pgTable, text, timestamp, varchar, pgEnum, integer, boolean, numeric } from "drizzle-orm/pg-core"
export * from "../payhero-schema"

export const roleEnum = pgEnum("role", ["USER", "ADMIN"])

export const users = pgTable("users", {
  id: varchar("id", { length: 255 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: text("password").notNull(),
  sessionVersion: integer("session_version").notNull().default(0),
  resetHash: text("reset_hash").unique(),
  resetExpires: timestamp("reset_expires", { withTimezone: true }),
  phone: varchar("phone", { length: 255 }),
  birthday: varchar("birthday", { length: 255 }),
  role: roleEnum("role").default("USER").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const addresses = pgTable("addresses", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull().references(() => users.id),
  label: varchar("label", { length: 255 }).notNull(), // e.g., "Home", "Office"
  isDefault: text("is_default").default("false").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  street: text("street").notNull(),
  city: varchar("city", { length: 255 }).notNull(),
  state: varchar("state", { length: 255 }).notNull(),
  zip: varchar("zip", { length: 255 }).notNull(),
  country: varchar("country", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const orderStatusEnum = pgEnum("order_status", ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"])

export const orders = pgTable("orders", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: varchar("user_id", { length: 255 }).references(() => users.id),
  totalUsd: text("total_usd"),
  customerName: text("customer_name"),
  email: text("email"),
  phone: text("phone"),
  tracking: text("tracking"),
  totalKes: integer("total_kes"),
  shippingKes: integer("shipping_kes"),
  paymentStatus: text("payment_status").notNull().default("UNPAID"),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  guestHash: text("guest_hash"),
  checkoutKey: text("checkout_key").unique(),
  paystackReference: varchar("paystack_reference", { length: 255 }),
  status: orderStatusEnum("status").default("PENDING").notNull(),
  shippingAddress: text("shipping_address").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const orderItems = pgTable("order_items", {
  id: varchar("id", { length: 255 }).primaryKey(),
  orderId: varchar("order_id", { length: 255 }).notNull().references(() => orders.id),
  productName: varchar("product_name", { length: 255 }).notNull(),
  quantity: text("quantity").notNull(),
  priceUsd: text("price_usd"),
  productId: text("product_id"),
  sku: text("sku"),
  options: text("options"),
  priceKes: integer("price_kes"),
  installationKes: integer("installation_kes").notNull().default(0),
})

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  sku: text("sku").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  image: text("image").notNull(),
  description: text("description").notNull(),
  priceKes: integer("price_kes"),
  installationKes: integer("installation_kes").notNull().default(0),
  priceUsd: numeric("price_usd", { precision: 12, scale: 2 }),
  installationUsd: integer("installation_usd").notNull().default(0),
  stock: integer("stock").notNull().default(0),
  reserved: integer("reserved").notNull().default(0),
  active: boolean("active").notNull().default(false),
  updatedAt: timestamp("updated_at", { precision: 3, withTimezone: true }).notNull().defaultNow(),
})

export const quotes = pgTable("quotes", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  brief: text("brief").notNull(),
  status: text("status").notNull().default("NEW"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const auditLog = pgTable("audit_log", {
  id: text("id").primaryKey(),
  actorId: text("actor_id").notNull(),
  action: text("action").notNull(),
  details: text("details").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export const shopSettings = pgTable("shop_settings", {
  id: boolean("id").primaryKey().default(true),
  usdKesRate: numeric("usd_kes_rate", { precision: 10, scale: 4 }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
})
