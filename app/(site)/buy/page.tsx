import { FilterPanel } from "@/components/properties/filter-panel"
import { SAMPLE_PROPERTIES } from "@/lib/sample-data"
import { PropertyCard } from "@/components/properties/property-card"
import { MobileFilters } from "@/components/properties/mobile-filters"

export default function BuyPage() {
  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-medium">Plots for Buy</h1>
        <p className="text-sm text-gray-600">Showing {SAMPLE_PROPERTIES.length} results</p>
      </header>

      {/* mobile filters trigger */}
      <MobileFilters />

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        {/* desktop sticky sidebar */}
        <div className="hidden md:block">
          <FilterPanel />
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_PROPERTIES.map((p) => (
              <PropertyCard key={p.slug} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
