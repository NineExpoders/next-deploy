import type React from "react"
import QueryProvider from "@/providers/query-provider"
import Link from "next/link"

const links = [
  { href: "/agent/dashboard", label: "Listings" },
  { href: "/agent/dashboard/create", label: "Create Listing" },
  { href: "/agent/dashboard/leads", label: "Leads" },
  { href: "/agent/dashboard/analytics", label: "Analytics" },
]

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <div className="mx-auto grid min-h-dvh max-w-6xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-lg border bg-white p-4">
          <nav className="space-y-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block rounded px-2 py-1 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </QueryProvider>
  )
}
