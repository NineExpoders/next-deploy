import type { Metadata } from "next"
import { PropertyGallery } from "@/components/properties/property-gallery"
import { MapPlaceholder } from "@/components/properties/map"
import { AgentCard } from "@/components/properties/agent-card"
import { LeadForm } from "@/components/properties/lead-form"
import Link from "next/link"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  return {
    title: `Plot Details - ${slug}`,
    description: "Land/plot details, price, size, and location in Gujarat.",
    alternates: { canonical: `/property/${slug}` },
    openGraph: { images: ["/plot-cover.jpg"] },
  }
}

export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex items-center gap-2 text-gray-600">
          <li>
            <Link href="/" className="hover:text-emerald-700">
              Home
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li>
            <Link href="/buy" className="hover:text-emerald-700">
              Buy
            </Link>
          </li>
          <li aria-hidden>›</li>
          <li className="text-gray-900">Plot {slug}</li>
        </ol>
      </nav>

      <div className="grid gap-6 md:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-4">
          <PropertyGallery
            images={["/plot-image-1.jpg", "/plot-image-2.jpg", "/plot-image-3.jpg"]}
          />
          <section className="rounded-lg border p-4">
            <h1 className="text-lg font-medium">Corner Residential Plot near SP Ring Road</h1>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div>
                <dt className="text-gray-500">Price</dt>
                <dd className="font-medium text-emerald-700">₹ 35,00,000</dd>
              </div>
              <div>
                <dt className="text-gray-500">Size</dt>
                <dd className="font-medium">220 SQYD</dd>
              </div>
              <div>
                <dt className="text-gray-500">Zone</dt>
                <dd>Residential</dd>
              </div>
              <div>
                <dt className="text-gray-500">NA Status</dt>
                <dd>Yes</dd>
              </div>
              <div>
                <dt className="text-gray-500">Road Width</dt>
                <dd>9 m</dd>
              </div>
              <div>
                <dt className="text-gray-500">Facing</dt>
                <dd>East</dd>
              </div>
            </dl>
          </section>
          <section className="space-y-2">
            <h2 className="text-base font-medium">Location</h2>
            <MapPlaceholder />
          </section>
        </div>

        <div className="space-y-4">
          <AgentCard />
          <LeadForm />
        </div>
      </div>
    </div>
  )
}