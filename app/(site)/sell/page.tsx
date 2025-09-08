import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SellPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-lg font-medium">Sell Your Plot in Gujarat</h1>
      <p className="max-w-2xl text-gray-700">
        List your land with verified details, media, and location. Our team ensures quality and visibility.
      </p>
      <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
        <Link href="/agent/dashboard">Start Listing</Link>
      </Button>
      <section className="prose max-w-none text-sm text-gray-700">
        <h2>Why List with GujaratPlots.in?</h2>
        <ul>
          <li>Targeted buyers for land/plots only</li>
          <li>District/Taluka SEO landing pages</li>
          <li>Lead notifications and WhatsApp</li>
        </ul>
      </section>
    </div>
  )
}
