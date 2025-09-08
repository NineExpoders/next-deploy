export default function AgentLeadsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-medium">Leads</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Property</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">Message</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-3">Corner Plot near Ring Road</td>
              <td className="p-3">Rahul</td>
              <td className="p-3">+91 98xxxxxxx</td>
              <td className="p-3">Interested in visit</td>
              <td className="p-3">NEW</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
