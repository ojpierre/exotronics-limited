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

export const callbackSchema = z.object({
  status: z.boolean(),
  response: z.object({
    User_Reference: reference,
    Transaction_Reference: z.string().max(160),
    MPESA_Reference: z.string().max(160),
    Amount: z.number().int().positive(),
    channel_id: z.number().int(),
  }),
}).refine(event => !event.status || !!(event.response.Transaction_Reference && event.response.MPESA_Reference))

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
