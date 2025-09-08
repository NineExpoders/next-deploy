"use client"

import { useState } from "react"

export function PropertyGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="space-y-2">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-gray-100">
        <img
          src={images[active] || `/placeholder.svg?height=400&width=700&query=plot%20gallery`}
          alt="Property image"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="grid grid-cols-5 gap-2">
        {images.slice(0, 5).map((src, i) => (
          <button
            key={i}
            className={`overflow-hidden rounded border ${i === active ? "border-emerald-600" : "border-transparent"}`}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
          >
            <img src={src || "/placeholder.svg"} alt={`Thumbnail ${i + 1}`} className="h-16 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
