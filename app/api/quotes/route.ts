import { z } from "zod"
import { db } from "@/lib/db"
import { quotes } from "@/lib/db/schema"
import { allowAuthRequest } from "@/lib/auth-limits"
import { digest } from "@/lib/order-access"

const requestSchema = z.object({
  key: z.string().uuid(),
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255).toLowerCase(),
  briefs: z.array(z.object({
    serviceType: z.string().trim().min(1).max(100),
    title: z.string().trim().min(1).max(250),
    notes: z.string().max(2000).optional(),
    companySize: z.string().max(200).optional(),
    bottleneck: z.string().max(1000).optional(),
  })).min(1).max(20),
})

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Expected JSON." }, { status: 415 })
  }
  const parsed = requestSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: "Check your name, email and request details." }, {status:400})
  const { key, name, email, briefs } = parsed.data
  try {
    if (!await allowAuthRequest("quotes", email, req.headers, 8)) {
      return Response.json({ error: "Please wait before sending another request." }, {status:429})
    }
    const rows = briefs.map((brief,i) => ({
      id: "Q-" + digest(JSON.stringify([key,email,name,brief,i])).slice(0,16),
      name, email, brief: JSON.stringify(brief),
    }))
    await db.insert(quotes).values(rows).onConflictDoNothing()
    return Response.json({ ids: rows.map(r => r.id) })
  } catch {
    return Response.json({ error: "Quotes are temporarily unavailable. Your details have not been cleared." }, {status:503})
  }
}
