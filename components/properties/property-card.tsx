import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export type PropertyCardProps = {
  slug: string
  title: string
  price: number
  unit?: "SQYD" | "SQM" | "BIGHAA"
  size?: number
  district: string
  taluka?: string
  city?: string
  badges?: string[]
  cover?: string
  image?:string
}

export function PropertyCard(props: PropertyCardProps) {
  const { slug, title, price, size, unit, district, taluka, city, badges = [], image } = props
  const loc = [city, taluka, district].filter(Boolean).join(", ")
  return (
    <Link href={`/property/${slug}`} className="group block overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="aspect-[16/10] w-full bg-gray-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </div>
      <div className="space-y-2 p-4">
        <h3 className="line-clamp-2 text-pretty font-medium text-gray-900">{title}</h3>
        <div className="flex flex-wrap items-center gap-2">
          {badges.slice(0, 3).map((b) => (
            <Badge key={b} className="bg-amber-100 text-amber-700 hover:bg-amber-100">
              {b}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-emerald-700">₹{price.toLocaleString("en-IN")}</span>
          {size ? (
            <span className="text-sm text-gray-600">
              {size} {unit}
            </span>
          ) : null}
        </div>
        <p className="text-sm text-gray-600">{loc}</p>
      </div>
    </Link>
  )
}
