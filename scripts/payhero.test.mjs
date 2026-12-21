import assert from "node:assert/strict"
import test from "node:test"
import { callbackSchema, mpesaPhone, preflight, push, verifyPayment } from "../lib/payhero-client.ts"

const order = { amountKes: 123, channelId: 16874, externalReference: "EX-1" }
const success = {
  amount: 123, status: "SUCCESS", success: true, reference: "REF", external_reference: "EX-1",
  provider: "m-pesa", provider_reference: "RECEIPT",
}
const callback = "https://example.com/api/payhero/callback"
Object.assign(process.env, {
  PAYHERO_API_USERNAME: "test", PAYHERO_API_PASSWORD: "stub", PAYHERO_ENABLED: "true",
  PAYHERO_ACCOUNT_NUMBER: "00042", PAYHERO_CHANNEL_ID: "16874", PAYHERO_CALLBACK_URL: callback,
})

test("normalizes both Kenyan mobile prefixes and rejects invalid numbers", () => {
  assert.equal(mpesaPhone("+254 712-345-678"), "0712345678")
  assert.equal(mpesaPhone("254112345678"), "0112345678")
  for (const input of [null, 712345678, "0201234567", "2540712345678", "0712345678+"]) {
    assert.equal(mpesaPhone(input), null)
  }
})

test("preflight checks pagination, bank identity, account and active flag", async t => {
  const bank = { id: 16874, channel_type: "bank", account_number: "00042", is_active: true }
  let row = bank
  t.mock.method(globalThis, "fetch", async url => Response.json(url.endsWith("page=1")
    ? { payment_channels: [], pagination: { next_page: 2 } } : { payment_channels: [row] }))
  assert.equal(await preflight(), callback)
  for (const changes of [{ id: 1114 }, { channel_type: "till" }, { account_number: "42" }, { is_active: false }]) {
    row = { ...bank, ...changes }
    await assert.rejects(preflight)
  }
})

test("STK uses the UBA channel only; an ambiguous timeout does not retry", async t => {
  const queued = { success: true, status: "QUEUED", reference: "REF", CheckoutRequestID: "CHECKOUT" }
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://backend.payhero.co.ke/api/v2/payments")
    assert.equal(options.method, "POST")
    assert.deepEqual(JSON.parse(options.body), {
      amount: 123, phone_number: "0712345678", channel_id: 16874, provider: "m-pesa",
      external_reference: "EX-1", callback_url: callback,
    })
    return Response.json(queued, { status: 201 })
  })
  const send = () => push(123, "0712345678", "EX-1", callback)
  assert.deepEqual(await send(), queued)
  fetch.mock.mockImplementation(async () => { throw new Error("timeout") })
  await assert.rejects(send)
  assert.equal(fetch.mock.callCount(), 2)
})

test("status verification rejects conflicting evidence, separates pending, failed and success", async t => {
  let result = success
  t.mock.method(globalThis, "fetch", async () => Response.json(result))
  const verify = () => verifyPayment(order, "REF")
  assert.deepEqual(await verify(), { status: "SUCCESS", receipt: "RECEIPT" })
  for (const changes of [{ amount: 1 }, { channel_id: 871 }, { reference: "OTHER" },
    { external_reference: "OTHER" }, { provider: "other" }, { success: false }]) {
    result = { ...success, ...changes }
    assert.equal((await verify()).status, "REVIEW")
  }
  result = { status: "QUEUED" }
  assert.equal((await verify()).status, "PENDING")
  result = { ...success, status: "FAILED", success: false }
  assert.equal((await verify()).status, "FAILED")
})

test("failed callbacks may have empty references; successful ones must include both", () => {
  const response = { User_Reference: "EX-1", Transaction_Reference: "", MPESA_Reference: "", Amount: 123, channel_id: 16874 }
  assert.equal(callbackSchema.safeParse({ status: false, response }).success, true)
  assert.equal(callbackSchema.safeParse({ status: true, response }).success, false)
  assert.equal(callbackSchema.safeParse({ status: true, response: {
    ...response, Transaction_Reference: "REF", MPESA_Reference: "RECEIPT",
  } }).success, true)
})

test("STK callbacks in the observed M-Pesa style normalize; failures and forgeries are handled", () => {
  // Field names as PayHero actually sent them on 21 Dec 2026 (values synthetic).
  const response = { MerchantRequestID: "m-1", CheckoutRequestID: "ws_CO_1", ResultCode: 0, Amount: 1,
    MpesaReceiptNumber: "ULL0TEST00", Phone: "+254700000000", ExternalReference: "EX-1", Status: "Success",
    ResultDesc: "The service request is processed successfully.", ServiceWalletBalance: 0, PaymentWalletBalance: 0, ChannelID: 16874 }
  const ok = callbackSchema.parse({ status: true, response, forward_url: "", sent_at: "2026-12-21T07:55:03Z" })
  assert.deepEqual(ok, { status: true, external: "EX-1", providerReference: null, checkoutRequestId: "ws_CO_1",
    receipt: "ULL0TEST00", amount: 1, channel: 16874 })
  // Cancelled by the customer: non-zero ResultCode, empty receipt.
  const cancelled = callbackSchema.parse({ status: false, response: { ...response, ResultCode: 1032, MpesaReceiptNumber: "" } })
  assert.equal(cancelled.status, false)
  assert.equal(cancelled.receipt, null)
  // status true with a failing ResultCode is not a success.
  assert.equal(callbackSchema.parse({ status: true, response: { ...response, ResultCode: "1" , MpesaReceiptNumber: "" } }).status, false)
  // A claimed success without a receipt or checkout id is rejected outright.
  assert.equal(callbackSchema.safeParse({ status: true, response: { ...response, MpesaReceiptNumber: "" } }).success, false)
  assert.equal(callbackSchema.safeParse({ status: true, response: { ...response, CheckoutRequestID: "" } }).success, false)
  assert.equal(callbackSchema.safeParse({ status: true, response: { ...response, Amount: -5 } }).success, false)
  // Timeout/cancel bodies without amount or channel still parse as failures; a success without them does not.
  const { Amount, ChannelID, ...bare } = response
  assert.equal(callbackSchema.parse({ status: false, response: { ...bare, ResultCode: 1037, MpesaReceiptNumber: "" } }).amount, null)
  assert.equal(callbackSchema.safeParse({ status: true, response: bare }).success, false)
  assert.ok(Amount && ChannelID)
})
