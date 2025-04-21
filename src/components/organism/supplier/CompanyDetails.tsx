import { Button } from "@/components/ui/button"

export default function CompanyDetailsForm() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Primary Contact Name</label>
          <input
            type="text"
            placeholder="Enter Contact Name"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Job Title</label>
          <input
            type="text"
            placeholder="Enter job"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Email</label>
          <input
            type="email"
            placeholder="Enter email"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Secondary Contact Email</label>
          <input
            type="email"
            placeholder="Enter secondary email"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter Numbers"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-[#0a2e52]">Secondary Contact Name</label>
          <input
            type="text"
            placeholder="Enter Numbers"
            className="w-full rounded-full supplierInput border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="mt-6 flex py-2 px-3 gap-2 rounded-full bg-white w-fit">
        <Button  className="bg-white text-black rounded-full">
          Cancel
        </Button>
        <Button className="bg-[#0a2e52] rounded-full ">Save Changes</Button>
      </div>
    </div>
  )
}
