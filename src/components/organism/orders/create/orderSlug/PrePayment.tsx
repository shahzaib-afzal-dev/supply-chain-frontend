"use client"

import { useState } from "react"
import { Calendar } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PaymentForm() {
  const [compressPrePay, setCompressPrePay] = useState(true)

  return (
    <div className="h-[400px] overflow-y-auto pr-4 border-r">
      {/* Shipping And Payment Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0a3356] pb-2 border-b mb-4">Shipping And Payment</h1>

        <div className="space-y-2 gap-x-2 grid grid-cols-1 md:grid-cols-2  items-center">
          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Ship to</label>
            <div className="flex-1">
              <Select defaultValue="default">
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="Default(Company Address)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default(Company Address)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center ">
            <label className="w-36 text-sm text-gray-600">Remit to Code</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="code1">Code 1</SelectItem>
                  <SelectItem value="code2">Code 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Pay to</label>
            <div className="flex-1">
              <Select defaultValue="default">
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="Default(Vendor)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default(Vendor)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          
        </div>
      </div>

      {/* Foreign Trade Section */}
      <div className="mb-6 ">
        <h1 className="text-2xl font-bold text-[#0a3356] pb-2 border-b mb-4">Foreign Trade</h1>

        <div className="space-y-2 grid grid-cols-1 md:grid-cols-2  items-center gap-x-2">
          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Transaction Special</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="special1">Special 1</SelectItem>
                  <SelectItem value="special2">Special 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Transaction Type</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="type1">Type 1</SelectItem>
                  <SelectItem value="type2">Type 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Transport Method</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="method1">Method 1</SelectItem>
                  <SelectItem value="method2">Method 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Entry Point</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="point1">Point 1</SelectItem>
                  <SelectItem value="point2">Point 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Area</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="area1">Area 1</SelectItem>
                  <SelectItem value="area2">Area 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Prepayment Section */}
      <div>
        <h1 className="text-2xl font-bold text-[#0a3356] pb-2 border-b mb-4">Prepayment</h1>

        <div className="space-y-2 grid grid-cols-1 md:grid-cols-2  items-center gap-x-2">
          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
              Prepayment %
            </label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10%</SelectItem>
                  <SelectItem value="25">25%</SelectItem>
                  <SelectItem value="50">50%</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
              Compress Prepay...
            </label>
            <div className="flex-1">
              <Switch
                checked={compressPrePay}
                onCheckedChange={setCompressPrePay}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
              Prepmt. Payment...
            </label>
            <div className="flex-1">
              <Select defaultValue="30 DAGEN">
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="30 DAGEN" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30 DAGEN">30 DAGEN</SelectItem>
                  <SelectItem value="60 DAGEN">60 DAGEN</SelectItem>
                  <SelectItem value="90 DAGEN">90 DAGEN</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
              Prepayment Due...
            </label>
            <div className="relative flex-1">
              <input type="text" defaultValue="4/8/701" className="w-full rounded-md border-0 bg-[#f2f2f2] p-2 pr-10" />
              <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-500" />
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Entry Point</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="point1">Point 1</SelectItem>
                  <SelectItem value="point2">Point 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center">
            <label className="w-36 text-sm text-gray-600">Area</label>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="rounded-md border-0 bg-[#f2f2f2]">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="area1">Area 1</SelectItem>
                  <SelectItem value="area2">Area 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
