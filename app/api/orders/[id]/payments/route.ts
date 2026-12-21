import { authorizedOrder } from "@/lib/order-access"
import { initiatePayment, lastPayment, reconcilePayment } from "@/lib/payhero"
import { mpesaPhone } from "@/lib/payhero-client"

type Context = { params: Promise<{ id: string }> }
const error = (message: string, status: number) => Response.json({ error: message }, { status })

export async function POST(request: Request, { params }: Context) {
  if (!request.headers.get("content-type")?.startsWith("application/json") ||
      (request.headers.has("origin") && request.headers.get("origin") !== new URL(request.url).origin)) {
    return error("Invalid request.", 403)
  }
  const { id } = await params
  const order = await authorizedOrder(id)
  if (!order) return error("Order not found.", 404)
  const phone = mpesaPhone((await request.json().catch(() => null))?.phone)
  if (!phone) return error("Enter a valid Kenyan M-Pesa mobile number.", 400)
  if (order.paymentStatus !== "UNPAID") return Response.json({ status: order.paymentStatus })
  const previous = await lastPayment(id)
  if (previous && previous.status !== "FAILED") return Response.json({
    status: previous.status === "SUCCESS" ? "REVIEW" : previous.status,
  })
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") || "local"
  try {
    const result = await initiatePayment(id, phone, ip)
    if (result === "LIMITED") return error("Too many prompts. Wait before trying again.", 429)
    if (result === "BLOCKED") return error("Check the order status or reservation before paying.", 409)
    return Response.json({ status: result }, { status: 202 })
  } catch {
    return error("M-Pesa is unavailable. Check your order status before trying again.", 503)
  }
}

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params
  const order = await authorizedOrder(id)
  if (!order) return error("Order not found.", 404)
  let payment = await lastPayment(id)
  let current = order
  if (payment?.status === "PENDING" && payment.nextCheck.getTime() <= Date.now()) {
    await reconcilePayment(payment.id)
    payment = await lastPayment(id)
    const refreshed = await authorizedOrder(id)
    if (!refreshed) return error("Order not found.", 404)
    current = refreshed
  }
  const summary = {
    totalKes: current.totalKes, expiresAt: current.expiresAt,
    cancelled: current.status === "CANCELLED",
    fulfilment: current.status, tracking: current.tracking,
  }
  if (current.paymentStatus === "PAID") return Response.json({ ...summary, status: "PAID", receipt: payment?.receipt })
  if (current.paymentStatus === "REVIEW" || payment?.status === "SUCCESS") return Response.json({ ...summary, status: "REVIEW" })
  return Response.json({ ...summary, status: payment?.status ?? "UNPAID" })
}
