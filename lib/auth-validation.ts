import { z } from "zod"

export const emailSchema = z.string().trim().max(255).email("Enter a valid email address.").toLowerCase()
export const passwordSchema = z.string().min(10, "Use at least 10 characters.")
  .refine(value => new TextEncoder().encode(value).length <= 72, "Use at most 72 bytes for your password.")

// Allow existing accounts to sign in with their original password.
export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1).max(255) })
export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, "Enter your full name.").max(255),
  password: passwordSchema,
})

export function safeReturnPath(path?: string | null) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return ""
  try {
    const url = new URL(path, "https://shop.invalid")
    if (url.origin !== "https://shop.invalid" || url.pathname.startsWith("//")) return ""
    return url.pathname + url.search + url.hash
  } catch {
    return ""
  }
}
