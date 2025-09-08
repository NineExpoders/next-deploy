import { SAMPLE_PROPERTIES } from "@/lib/sample-data"
import { PropertyCard } from "@/components/properties/property-card"

export default function TalukaPage({ params }: { params: { district: string; taluka: string } }) {
  const { district, taluka } = params
  const items = SAMPLE_PROPERTIES.filter(
    (p) =>
      p.district.toLowerCase() === district.toLowerCase() && (p.taluka || "").toLowerCase() === taluka.toLowerCase(),
  )
  return (
    <div className="space-y-4">
      <header className="space-y-2">
        <h1 className="text-lg font-medium">
          {taluka}, {district} Plots
        </h1>
        <p className="max-w-2xl text-gray-700">
          Explore verified listings in {taluka}, {district}.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.length ? items.map((p) => <PropertyCard key={p.slug} {...p} />) : <p>No listings yet.</p>}
      </div>
    </div>
  )
}
