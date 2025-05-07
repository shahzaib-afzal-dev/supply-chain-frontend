"use client"
import { ArrowUpRight, Euro } from "lucide-react"

export default function FinancialHeaderCards() {
  return (
    <div className="w-full py-4 md:py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Open Amount Card */}
        <div className="relative aspect-[4/3] w-full">
          <div className="absolute inset-0 financialActiveCard rounded-3xl">
            {/* Main content */}
            <div className="p-5 text-white h-full">
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">$12.23</div>
                <div className="p-1 text-center bg-white rounded-full">
                  <Euro className="h-4 w-4 text-blue-950" />
                </div>
                </div>
                <div className="text-sm opacity-80">Open Amount</div>
              </div>
            </div>

            {/* Curved corner cutout */}
            <div className="absolute bottom-0 right-0 w-[60px] h-[60px] overflow-hidden">
              <div className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] bg-gray-50 rounded-tl-[40px]"></div>
            </div>

            {/* Arrow button */}
            <div className="absolute bottom-[12px] right-[12px] bg-[#003a61] p-1.5 rounded-xl">
              <ArrowUpRight className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        {/* Partially Open Amount Card */}
        <div className="relative aspect-[4/3] w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f8f0ff] to-[#e8d6ff]  rounded-3xl">
            {/* Main content */}
            <div className="p-5 h-full">
              {/* <div className="space-y-1">
                <div className="text-3xl font-bold text-[#333]">$454.76</div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-[#d6a4ff]"></div>
                </div>
                <div className="text-sm text-[#555]">
                  Partially Open
                  <br />
                  Amount
                </div>
              </div> */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">$454.76</div>
                <div className="p-1 text-center bg-pink-400 rounded-full">
                  <Euro className="h-4 w-4 text-white" />
                </div>
                </div>
                <div className="text-sm opacity-80">Partially Open <br />
                Amount</div>
              </div>
            </div>

            {/* Curved corner cutout */}
            <div className="absolute bottom-0 right-0 w-[60px] h-[60px] overflow-hidden">
              <div className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] bg-gray-50 rounded-tl-[40px]"></div>
            </div>

            {/* Arrow button */}
            <div className="absolute bottom-[12px] right-[12px] bg-[#e9d6ff] p-1.5 rounded-xl">
              <ArrowUpRight className="h-4 w-4 text-[#333]" />
            </div>
          </div>
        </div>

        {/* Expiring in 7 days Card */}
        <div className="relative aspect-[4/3] w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f8f0ff] to-[#e8d6ff] rounded-3xl">
            {/* Main content */}
            <div className="p-5 h-full">
              {/* <div className="space-y-1">
                <div className="text-3xl font-bold text-[#333]">$34.33</div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-[#ff9e7d]"></div>
                </div>
                <div className="text-sm text-[#555]">
                  Expiring in 7
                  <br />
                  days
                </div>
              </div> */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">$34.33</div>
                <div className="p-1 text-center bg-[#ff9e7d] rounded-full">
                  <Euro className="h-4 w-4 text-white" />
                </div>
                </div>
                <div className="text-sm opacity-80">Expiring in 7 <br />
                days</div>
              </div>
            </div>

            {/* Curved corner cutout */}
            <div className="absolute bottom-0 right-0 w-[60px] h-[60px] overflow-hidden">
              <div className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] bg-gray-50 rounded-tl-[40px]"></div>
            </div>

            {/* Arrow button */}
            <div className="absolute bottom-[12px] right-[12px] bg-[#e9d6ff] p-1.5 rounded-xl">
              <ArrowUpRight className="h-4 w-4 text-[#333]" />
            </div>
          </div>
        </div>

        {/* Expiring in 30 days Card */}
        <div className="relative aspect-[4/3] w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f8f0ff] to-[#e8d6ff] rounded-3xl">
            {/* Main content */}
            <div className="p-5 h-full">
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">$34.33</div>
                <div className="p-1 text-center bg-[#AF94FF] rounded-full">
                  <Euro className="h-4 w-4 text-white" />
                </div>
                </div>
                <div className="text-sm opacity-80">Expiring in 30 <br />
                days</div>
              </div>
            </div>

            {/* Curved corner cutout */}
            <div className="absolute bottom-0 right-0 w-[60px] h-[60px] overflow-hidden">
              <div className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] bg-gray-50 rounded-tl-[40px]"></div>
            </div>

            {/* Arrow button */}
            <div className="absolute bottom-[12px] right-[12px] bg-[#e9d6ff] p-1.5 rounded-xl">
              <ArrowUpRight className="h-4 w-4 text-[#333]" />
            </div>
          </div>
        </div>

        {/* Expired Card */}
        <div className="relative aspect-[4/3] w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f8f0ff] to-[#e8d6ff] rounded-3xl">
            {/* Main content */}
            <div className="p-5 h-full">
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                <div className="text-3xl font-bold">$34.33</div>
                <div className="p-1 text-center bg-[#FF7AEB] rounded-full">
                  <Euro className="h-4 w-4 text-white" />
                </div>
                </div>
                <div className="text-sm opacity-80">Expired</div>
              </div>
            </div>

            {/* Curved corner cutout */}
            <div className="absolute bottom-0 right-0 w-[60px] h-[60px] overflow-hidden">
              <div className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] bg-gray-50 rounded-tl-[40px]"></div>
            </div>

            {/* Arrow button */}
            <div className="absolute bottom-[12px] right-[12px] bg-[#e9d6ff] p-1.5 rounded-xl">
              <ArrowUpRight className="h-4 w-4 text-[#333]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
