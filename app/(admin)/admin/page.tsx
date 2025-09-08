export default function AdminApprovalsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-medium">Approvals Queue</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Property</th>
              <th className="p-3 text-left">Agent</th>
              <th className="p-3 text-left">Submitted</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-3">Industrial Land near GIDC</td>
              <td className="p-3">Patel Realty</td>
              <td className="p-3">2 days ago</td>
              <td className="p-3">
                <div className="flex gap-2">
                  <button className="text-emerald-700">Approve</button>
                  <button className="text-amber-700">Request Changes</button>
                  <button className="text-red-700">Reject</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
