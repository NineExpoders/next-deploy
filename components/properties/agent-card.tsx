import { Button } from "@/components/ui/button"

export function AgentCard() {
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div>
        <p className="font-medium text-gray-900">Agent: Patel Realty</p>
        <p className="text-sm text-gray-600">RERA: GJ-12345 • Verified</p>
      </div>
      <div className="flex gap-2">
        <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">Call</Button>
        <Button asChild variant="outline" className="flex-1 bg-transparent">
          <a href="https://wa.me/919999999999?text=I%20am%20interested%20in%20this%20plot">WhatsApp</a>
        </Button>
      </div>
    </div>
  )
}
