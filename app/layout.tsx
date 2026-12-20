import { readCatalog } from "@/lib/shop-catalog"
export const dynamic = "force-dynamic"
import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"
import { StoreProvider } from "@/lib/cart-context"
import { Providers } from "./providers"
import { Toaster } from "sonner"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Exotronics | Laptops, Printers, Smart Living & ERP Setup",
  description:
    "Commercial laptops, enterprise printers, smart living kits, and certified Oracle, SAP, and Xero installation under one roof.",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen overflow-x-clip">
        <Providers>
          <StoreProvider catalog={await readCatalog()}>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
            <Toaster position="bottom-right" richColors={false} />
          </StoreProvider>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
