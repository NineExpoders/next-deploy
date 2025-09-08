import { SearchBar } from "@/components/search/search-bar"
import { DISTRICTS, SAMPLE_PROPERTIES } from "@/lib/sample-data"
import { PropertyCard } from "@/components/properties/property-card"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="space-y-10">
      <div>
        <section className="space-y-4">
          <h1 className="text-balance text-2xl font-semibold text-gray-900 md:text-3xl">
            Gujarat Land & Plot Marketplace
          </h1>
          <p className="max-w-2xl text-pretty text-gray-700">
            Buy, sell, or rent land and plots across Gujarat. Fast filters, verified agents, and rich details.
          </p>
          <SearchBar />
        </section>

        <section className="space-y-10">
          <h2 className="text-lg font-medium mt-5">Featured Districts</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {DISTRICTS.slice(0, 8).map((d) => (
              <Link
                key={d}
                href={`/gujarat/${d.toLowerCase()}`}
                className="rounded-lg border p-4 text-center text-gray-700 hover:border-emerald-600 hover:text-emerald-700"
              >
                {d}
              </Link>
            ))}
          </div>
        </section>
      </div>
      <section className="space-y-3">
        <h2 className="text-lg font-medium">Recent Listings</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SAMPLE_PROPERTIES.map((p) => (
            <PropertyCard key={p.slug} {...p} />
          ))}
        </div>
      </section>
    </div>
  )
}
