import { SAMPLE_PROPERTIES } from "@/lib/sample-data"
import { PropertyCard } from "@/components/properties/property-card"

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ district: string }>
}) {
  const { district } = await params
  const decodedDistrict = decodeURIComponent(district)

  const items = SAMPLE_PROPERTIES.filter(
    (p) => p.district.toLowerCase() === decodedDistrict.toLowerCase()
  )

  return (
    <div className="space-y-4">
      <header className="space-y-2">
        <h1 className="text-lg font-medium">{decodedDistrict} Plots</h1>
        <p className="max-w-2xl text-gray-700">
          Discover plots across {decodedDistrict}. Browse by taluka/city and
          filter by size, price, and attributes.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.length ? (
          items.map((p) => <PropertyCard key={p.slug} {...p} />)
        ) : (
          <p>No listings yet.</p>
        )}
      </div>
    </div>
  )
}
