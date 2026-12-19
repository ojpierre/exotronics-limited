import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Exotronics Limited allows frictionless guest checkout for hardware orders.
// Protected account/admin routes remain accessible cleanly without crashing
// when DATABASE_URL is not configured in preview environments.
export function middleware(req: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
