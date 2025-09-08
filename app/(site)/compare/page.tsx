import { SAMPLE_PROPERTIES } from "@/lib/sample-data"

export default function ComparePage({ searchParams }: { searchParams: { ids?: string } }) {
  const ids = (searchParams.ids || "").split(",").filter(Boolean)
  const list = ids.length ? SAMPLE_PROPERTIES.filter((p) => ids.includes(p.slug)) : SAMPLE_PROPERTIES.slice(0, 3)

  const headers = ["Title", "Price", "Size", "District", "Taluka", "City"]

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-medium">Compare Plots</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-3 text-left">Attribute</th>
              {list.map((p) => (
                <th key={p.slug} className="p-3 text-left">
                  {p.slug}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {headers.map((h) => (
              <tr key={h} className="border-t">
                <td className="p-3 font-medium">{h}</td>
                {list.map((p) => (
                  <td key={p.slug + h} className="p-3">
                    {h === "Title" && p.title}
                    {h === "Price" && `₹${p.price.toLocaleString("en-IN")}`}
                    {h === "Size" && `${p.size} ${p.unit}`}
                    {h === "District" && p.district}
                    {h === "Taluka" && (p.taluka || "-")}
                    {h === "City" && (p.city || "-")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
