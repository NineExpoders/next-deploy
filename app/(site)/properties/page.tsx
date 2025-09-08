"use client"

import { useState } from "react"
import { SAMPLE_PROPERTIES, DISTRICTS } from "@/lib/sample-data"
import { PropertyCard } from "@/components/properties/property-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PropertiesPage() {
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState("newest")
  const [district, setDistrict] = useState("all")

  const filtered = SAMPLE_PROPERTIES
    .filter((p) => {
      if (district !== "all" && p.district !== district) return false

      const q = query.toLowerCase()
      return (
        p.title.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q) ||
        p.taluka.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.badges.some((b) => b.toLowerCase().includes(q)) ||
        p.price.toString().includes(q) ||
        p.size.toString().includes(q)
      )
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price
      if (sort === "price-desc") return b.price - a.price
      return 0
    })

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse Properties</h1>
          <p className="text-gray-600">Find land & plots across Gujarat</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Input
            placeholder="Search by keyword, city, taluka..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-56"
          />
          <Select value={district} onValueChange={setDistrict}>
            <SelectTrigger className="w-40 notranslate">
              <SelectValue placeholder="Filter by District" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {DISTRICTS.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-40 notranslate">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>
      <section>
        {filtered.length === 0 ? (
          <p className="text-gray-500">No properties found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PropertyCard key={p.slug} {...p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
