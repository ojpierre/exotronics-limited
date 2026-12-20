import test from "node:test"
import assert from "node:assert/strict"
import { safeReturnPath, registerSchema, loginSchema, passwordSchema } from "../lib/auth-validation.ts"

test("only accepts internal destinations after login", () => {
  for (const path of ["//elsewhere.example", "https://elsewhere.example", "/\\evil", "/..//evil", "/\t/evil", undefined, ["//evil"]]) {
    assert.equal(safeReturnPath(path), "")
  }
  assert.equal(safeReturnPath("/checkout?step=2#delivery"), "/checkout?step=2#delivery")
})

test("registration and login normalize the same identity and ignore a supplied role", () => {
  const input = { email: "  Example@SHOP.co.ke ", name: " Test User ", role: "ADMIN", password: "long password" }
  const account = registerSchema.parse(input)
  assert.equal(account.email, "example@shop.co.ke")
  assert.equal(account.name, "Test User")
  assert.equal(loginSchema.parse(input).email, account.email)
  assert.equal("role" in account, false)
})

test("new passwords respect bcrypt's byte limit without locking out legacy users", () => {
  assert.equal(passwordSchema.safeParse("short").success, false)
  assert.equal(passwordSchema.safeParse("é".repeat(36)).success, true)
  assert.equal(passwordSchema.safeParse("é".repeat(37)).success, false)
  assert.equal(loginSchema.safeParse({ email: "test@example.org", password: "legacy" }).success, true)
})
