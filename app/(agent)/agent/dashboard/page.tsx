export default function AgentListingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-medium">Your Listings</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Leads</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-3">Corner Plot near Ring Road</td>
              <td className="p-3">PUBLISHED</td>
              <td className="p-3">12</td>
              <td className="p-3">
                <button className="text-emerald-700">Edit</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
