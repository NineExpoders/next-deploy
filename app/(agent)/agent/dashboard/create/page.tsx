import Link from "next/link"

export default function CreateListingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-medium">Create Listing</h1>
      <ol className="list-inside list-decimal text-sm text-gray-700">
        <li>Basics</li>
        <li>Location</li>
        <li>Details</li>
        <li>Pricing</li>
        <li>Media</li>
        <li>Preview & Submit</li>
      </ol>
      <p className="text-sm text-gray-600">
        Wizard steps coming soon. For now, return to{" "}
        <Link href="/agent/dashboard" className="text-emerald-700">
          dashboard
        </Link>
        .
      </p>
    </div>
  )
}
