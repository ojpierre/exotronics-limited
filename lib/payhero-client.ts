import { z } from "zod"

export const UBA_CHANNEL = 16874
const api = "https://backend.payhero.co.ke/api/v2"
const reference = z.string().trim().min(1).max(160)

export function mpesaPhone(value: unknown) {
  if (typeof value !== "string" || value.length > 32) return null
  const digits = value.replace(/[ ()-]/g, "").replace(/^\+?254/, "0")
  return /^0[17]\d{8}$/.test(digits) ? digits : null
}

async function request(path: string, body?: object) {
  const { PAYHERO_API_USERNAME: user, PAYHERO_API_PASSWORD: password } = process.env
  if (!user || !password) throw new Error("PayHero credentials missing")
  const response = await fetch(api + path, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Basic " + Buffer.from(user + ":" + password).toString("base64"),
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (response.status !== (body ? 201 : 200)) throw new Error("PayHero request not confirmed")
  return response.json() as Promise<unknown>
}

const channels = z.object({
  payment_channels: z.array(z.object({
    id: z.number(), channel_type: z.string(), is_active: z.boolean(),
    account_number: z.string().nullish(),
  })),
  pagination: z.object({ next_page: z.number().int().positive().nullable() }).optional(),
})

export async function preflight() {
  const { PAYHERO_ENABLED, PAYHERO_CHANNEL_ID, PAYHERO_CALLBACK_URL, PAYHERO_ACCOUNT_NUMBER } = process.env
  if (PAYHERO_ENABLED !== "true" || PAYHERO_CHANNEL_ID !== String(UBA_CHANNEL) ||
      !PAYHERO_CALLBACK_URL || !PAYHERO_ACCOUNT_NUMBER) throw new Error("Payments unavailable")
  const callback = new URL(PAYHERO_CALLBACK_URL)
  if (callback.protocol !== "https:" || callback.pathname !== "/api/payhero/callback" ||
      callback.username || callback.password || callback.search || callback.hash) throw new Error("Invalid callback URL")
  let page = 1
  for (let i = 0; i < 10; i++) {
    const result = channels.parse(await request("/payment_channels?is_active=true&page=" + page))
    const bank = result.payment_channels.find(item => item.id === UBA_CHANNEL)
    if (bank) {
      if (bank.channel_type === "bank" && bank.is_active && bank.account_number === PAYHERO_ACCOUNT_NUMBER) {
        return callback.href
      }
      break
    }
    if (!result.pagination?.next_page || result.pagination.next_page <= page) break
    page = result.pagination.next_page
  }
  throw new Error("UBA channel unavailable")
}

const queued = z.object({
  success: z.literal(true), status: z.literal("QUEUED"), reference, CheckoutRequestID: reference,
})

export async function push(amount: number, phone: string, external: string, callback: string) {
  return queued.parse(await request("/payments", {
    amount, phone_number: phone, channel_id: UBA_CHANNEL, provider: "m-pesa",
    external_reference: external, callback_url: callback,
  }))
}

const optional = z.string().max(160).nullish().transform(value => value?.trim() || null)
const whole = z.union([z.number(), z.string().regex(/^\d+(\.0+)?$/)]).transform(Number).pipe(z.number().int().nonnegative())

// PayHero documents one callback body, but STK pushes on bank channels arrive in the
// M-Pesa (Daraja) style observed in production on 21 Dec 2026. Accept both and normalize.
const documented = z.object({
  status: z.boolean(),
  response: z.object({
    User_Reference: reference, Transaction_Reference: optional, MPESA_Reference: optional,
    Amount: whole, channel_id: whole,
  }),
}).transform(({ status, response: r }) => ({
  status, external: r.User_Reference, providerReference: r.Transaction_Reference, checkoutRequestId: null,
  receipt: r.MPESA_Reference, amount: r.Amount, channel: r.channel_id,
}))
const stk = z.object({
  status: z.boolean(),
  response: z.object({
    ExternalReference: reference, CheckoutRequestID: optional, MpesaReceiptNumber: optional,
    // Cancel and timeout bodies may omit the amount or channel; a success must carry both (refine below).
    ResultCode: whole, Amount: whole.nullish(), ChannelID: whole.nullish(),
  }),
}).transform(({ status, response: r }) => ({
  status: status && r.ResultCode === 0, external: r.ExternalReference, providerReference: null,
  checkoutRequestId: r.CheckoutRequestID, receipt: r.MpesaReceiptNumber, amount: r.Amount ?? null, channel: r.ChannelID ?? null,
}))

/** A success must name the M-Pesa receipt and a reference that ties it to our attempt. */
export const callbackSchema = z.union([stk, documented])
  .refine(event => !event.status || !!(event.receipt && (event.providerReference || event.checkoutRequestId) &&
    event.amount !== null && event.channel !== null))

const transaction = z.object({
  status: z.enum(["QUEUED", "FAILED", "SUCCESS"]),
  success: z.boolean().optional(),
  reference: reference.optional(), external_reference: reference.optional(),
  amount: z.number().optional(), channel_id: z.number().optional(),
  provider: z.string().optional(), provider_reference: z.string().max(160).nullish(),
  third_party_reference: z.string().max(160).nullish(),
})

export async function verifyPayment(
  expected: { externalReference: string; amountKes: number; channelId: number },
  ref: string,
) {
  const result = transaction.parse(await request("/transaction-status?reference=" + encodeURIComponent(ref)))
  if (result.status === "QUEUED") return { status: "PENDING" } as const
  if (result.reference !== ref || result.external_reference !== expected.externalReference ||
      result.amount !== expected.amountKes || expected.channelId !== UBA_CHANNEL ||
      (result.channel_id != null && result.channel_id !== UBA_CHANNEL) ||
      (result.provider != null && result.provider.toLowerCase() !== "m-pesa")) {
    return { status: "REVIEW" } as const
  }
  if (result.status === "FAILED") return { status: "FAILED" } as const
  if (!result.success) return { status: "REVIEW" } as const
  return { status: "SUCCESS", receipt: result.provider_reference || result.third_party_reference || null } as const
}
