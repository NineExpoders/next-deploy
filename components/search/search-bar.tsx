"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function SearchBar() {
  return (
    <form
      role="search"
      aria-label="Search plots"
      className="flex w-full flex-col gap-3 rounded-lg border bg-white p-3 shadow-sm md:flex-row md:items-center"
      onSubmit={(e) => {
        e.preventDefault()
        window.location.href = "/buy"
      }}
    >
      <Select>
        <SelectTrigger className="w-full md:w-40 notranslate">
          <SelectValue placeholder="Listing type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="buy">ખરીદી (Buy)</SelectItem>
          <SelectItem value="sell">વેચાણ (Sell)</SelectItem>
          <SelectItem value="rent">ભાડે (Rent)</SelectItem>
        </SelectContent>
      </Select>
      {/* <Input placeholder="District / Taluka / City" className="w-full md:flex-1" /> */}
      <Input placeholder="Min Price (₹)" type="number" inputMode="numeric" className="w-full" />
      <Input placeholder="Max Price (₹)" type="number" inputMode="numeric" className="w-full" />
      <Button className="w-full bg-emerald-600 hover:bg-emerald-700 md:w-auto">Search</Button>
    </form>
  )
}
