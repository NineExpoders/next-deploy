import type React from "react"
import Link from "next/link"

const tabs = [
  { href: "/admin", label: "Approvals" },
  { href: "/admin/agents", label: "Agents" },
  { href: "/admin/taxonomy", label: "Taxonomy" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/audit-log", label: "Audit Log" },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <nav className="mb-4 flex gap-2">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="rounded border px-3 py-1 text-sm text-gray-700 hover:border-emerald-600 hover:text-emerald-700"
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  )
}
