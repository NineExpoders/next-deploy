import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Script from "next/script";

export const metadata: Metadata = {
  title: "marketplace for land and plots",
  description: "marketplace for land and plots",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense
          fallback={
            <div className="sr-only" aria-live="polite">
              Loading…
            </div>
          }
        >
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
