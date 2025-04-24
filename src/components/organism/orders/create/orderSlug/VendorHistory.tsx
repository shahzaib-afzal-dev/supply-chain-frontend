export default function VendorHistory() {
    return (
      <div className="p-4 purchaseorderPopoverRightside rounded-lg h-full">
        <h3 className="font-medium text-[#003366] mb-2">Buy-from Vendor History</h3>
        <div className="mb-2 flex justify-between text-sm">
          <div className="text-blue-950">Vendor No.</div>
          <div className="font-medium">30000</div>
        </div>
  
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">0</div>
            <div className="mt-1 text-xs">Quotes</div>
          </div>
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">0</div>
            <div className="mt-1 text-xs">Blanket Orders</div>
          </div>
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">1</div>
            <div className="mt-1 text-xs">Orders</div>
          </div>
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">0</div>
            <div className="mt-1 text-xs">Invoices</div>
          </div>
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">0</div>
            <div className="mt-1 text-xs">Return Orders</div>
          </div>
          <div className="flex flex-col items-center rounded-md bg-[#003366] p-3 text-white">
            <div className="text-2xl font-bold">1</div>
            <div className="mt-1 text-xs">Credit Memos</div>
          </div>
        </div>
      </div>
    )
  }
  