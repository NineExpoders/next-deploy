"use client"

import type React from "react"
import Script from "next/script"
import QueryProvider from "@/providers/query-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <div className="min-h-dvh bg-white text-gray-900">
        <div id="google_translate_element" style={{ display: "none" }} />

        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />

        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              new google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,gu',
                autoDisplay: false
              }, 'google_translate_element');
            }
          `}
        </Script>

        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <SiteFooter />
      </div>
    </QueryProvider>
  )
}