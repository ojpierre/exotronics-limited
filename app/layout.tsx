import type React from "react"
import type { Metadata } from "next"
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"
import { StoreProvider } from "@/lib/cart-context"
import { Providers } from "./providers"
import { Toaster } from "sonner"

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
})

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Exotronics Limited | Commercial Hardware, Enterprise Software & Smart Living",
  description:
    "Exotronics Limited supplies commercial-grade laptops, enterprise printers, smart living systems, and certified installations of Oracle, SAP, and Xero.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground min-h-screen overflow-x-clip">
        <Providers>
          <StoreProvider>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
            <Toaster position="bottom-right" richColors={false} />
          </StoreProvider>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
