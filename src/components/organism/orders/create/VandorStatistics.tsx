"use client"

import { Card } from "@/components/ui/card"

export default function VendorStatistics() {
  return (
    <div className="w-full max-w-6xl mx-auto bg-white p-4 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column - Subtotal and Discount */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Subtotal Excl. Tax (USD)</label>
            <input
              type="text"
              value="0.00"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Inv. Discount Amount (USD)</label>
            <input
              type="text"
              value="0.00"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Invoice Discount %</label>
            <input
              type="text"
              value="0"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>
        </div>

        {/* Middle Column - Totals */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Total Excl. Tax (USD)</label>
            <input
              type="text"
              value="0.00"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Total Tax (USD)</label>
            <input
              type="text"
              value="0.00"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>

          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-600">Total Incl. Tax (USD)</label>
            <input
              type="text"
              value="0"
              className="w-48 h-8 px-3 py-1 bg-gray-100 rounded text-right text-sm"
              readOnly
            />
          </div>
        </div>
        

        {/* Right Column - Vendor Statistics */}
        <div className="md:col-span-4 bg-blue-50 rounded-lg">
          <div className="w-full">
            <div className="flex border-b">
              <div className="flex items-center gap-1 px-4 py-2 bg-blue-50 border-b-2 border-blue-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
                <span className="text-sm">Details</span>
              </div>
              <div className="flex items-center gap-1 px-4 py-2 bg-blue-50 text-slate-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span className="text-sm">Attachment</span>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-medium text-blue-900 mb-3">Vendor Statistics</h3>

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Vendor No.</span>
                  <span className="font-medium">30000</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Balance ($)</span>
                  <span className="font-medium">6,979.57</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Outstanding Orders ($)</span>
                  <span className="font-medium">3,880.45</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Amt. Rcd. Not Invd. ($)</span>
                  <span className="font-medium">0.00</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Outstanding Invoices ($)</span>
                  <span className="font-medium">4,508.39</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Total ($)</span>
                  <span className="font-medium">15,368.41</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Overdue Amounts ($) as of 0...</span>
                  <span className="font-medium">6,979.57</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Invoiced Prepayment Amoun...</span>
                  <span className="font-medium">0.00</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Payments ($)</span>
                  <span className="font-medium">76,172.85</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Refunds ($)</span>
                  <span className="font-medium">0.00</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Last Payment Date</span>
                  <span className="font-medium">2/14/2019</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Amt. Rcd. Not Invd. ($)</span>
                  <span className="font-medium">0.00</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Outstanding Invoices ($)</span>
                  <span className="font-medium">4,508.39</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Total ($)</span>
                  <span className="font-medium">15,368.41</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Buy-from Vendor History Section */}
      <div className="md:-mt-52 md:col-span-8 ">
        <div className="">
        <h3 className="font-medium text-blue-900 mb-2 border-b-2">Buy-from Vendor History</h3>
        <div className="flex items-center text-blue-900 justify-between mb-2">
          <div className="text-sm mr-2">Vendor No.</div>
          <div className="text-sm font-medium">30000</div>
        </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {/* Orders */}
          <Card className="bg-[#003057] text-white p-4 flex flex-col justify-between h-32 rounded-md">
            <div className="text-4xl font-bold">0</div>
            <div className="text-sm mt-auto">Orders</div>
          </Card>

          {/* Blanket Orders */}
          <Card className="bg-[#003057] text-white p-4 flex flex-col justify-between h-32 rounded-md">
            <div className="text-4xl font-bold">1</div>
            <div className="text-sm mt-auto">Blanket Orders</div>
          </Card>

          {/* Invoices */}
          <Card className="bg-[#003057] text-white p-4 flex flex-col justify-between h-32 rounded-md">
            <div className="text-4xl font-bold">0</div>
            <div className="text-sm mt-auto">Invoices</div>
          </Card>

          {/* Return Orders */}
          <Card className="bg-[#003057] text-white p-4 flex flex-col justify-between h-32 rounded-md">
            <div className="text-4xl font-bold">0</div>
            <div className="text-sm mt-auto">Return Orders</div>
          </Card>

          {/* Credit Memos */}
          <Card className="bg-[#003057] text-white p-4 flex flex-col justify-between h-32 rounded-md">
            <div className="text-4xl font-bold">2</div>
            <div className="text-sm mt-auto">Credit Memos</div>
          </Card>
        </div>
      </div>
      </div>

      
    </div>
  )
}

