"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronDown, Edit, MoveRight, ThumbsDown, ThumbsUp } from "lucide-react"

export default function ProcurementApproval() {

  return (
    <>
    {/* Header */}
    <div className="grid grid-cols-5 sideBar py-6 rounded-3xl text-white p-4 text-sm font-medium w-full -mb-4 overflow-x-scroll element">
        <div >CREATED BY</div>
        <div >ASSIGNED TO</div>
        <div >RELATED TO</div>
        <div >TYPE</div>
        <div className="text-right">UPDATED TO</div>
      </div>
    <Card className="w-full max-w-6xl border rounded-lg shadow-md tasksViewCard overflow-scroll element">
      {/* Sub-header with user info */}
      <div className="grid grid-cols-5 p-4 items-center  pt-8">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://avatar.iran.liara.run/public/38" alt="Ruther Ford" />
            <AvatarFallback>RF</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Ruther Ford</span>
            <span className="text-xs text-gray-500">Sell hardware</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://avatar.iran.liara.run/public/56" alt="Lisa Carolos" />
            <AvatarFallback>LC</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">Lisa Carolos</span>
            <Edit className="h-4 w-4 text-gray-500 hover:cursor-pointer" />
          </div>
        </div>

        <div>
          <a href="#" className="text-sm font-medium text-blue-600">
            PO93475397 - 20
          </a>
        </div>

        <div className="text-sm -ml-2">
          <span>Changed proposed: </span>
          <span className="font-medium">We only look 8 in stock</span>
        </div>

        <div className="flex items-center justify-end gap-1">
          <span className="text-sm">21:06</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-2 gap-4 p-4">
        {/* Left column - Supplier Proposal */}
        <div>
          <h3 className="text-sm font-bold text-[#002b4d] mb-4 pb-2 border-b">SUPPLIER PROPOSAL</h3>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-[#fff9db] rounded-md p-2 flex items-center">
              <span className="text-sm font-medium mr-2">Quantity</span>
              {/* <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-12 h-6 text-sm p-1 border-0 focus-visible:ring-0"
              /> */}
              <span className="text-sm ml-1 mr-2">10 PCE</span>
              <MoveRight size={14}/>
              <Button className="ml-2 h-6 text-xs bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-400 hover:to-amber-600 text-black rounded-sm">
                UPDATE
              </Button>
            </div>
          </div>
        </div>

        {/* Right column - Order Line Detail */}
        <div className="ml-24">
          <h3 className="text-sm font-bold text-[#002b4d] mb-4 pb-2 border-b">ORDER LINE DETAIL</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm text-gray-600">Item</div>
              <div className="text-sm">
                <div className="font-medium">6C987ETPI</div>
                <div>Matika HDR765 SDS Plus Rotary</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm text-gray-600">Supplier Item</div>
              <div className="text-sm font-medium">6C987ETPI</div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm text-gray-600">Pricing</div>
              <div className="text-sm">
                <div className="flex justify-between">
                  <span>Gros Net</span>
                  <span className="text-right">
                    <span className="text-gray-600">$223.00 / PCE</span>
                  </span>
                </div>
                <div className="flex justify-end">
                  <span className="text-gray-600">$223.00 / PCE</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm text-gray-600">Total Amount</div>
              <div className="text-sm font-medium text-right w-full flex justify-end"><p className=" bg-[#FF7B002E] w-fit"> $1239.00 (-20%)</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with action buttons */}
      <div className="p-4 flex gap-4 border-t">
        <Button className="bg-white text-green-500 hover:bg-gray-50 border border-gray-200 flex items-center gap-2">
          <ThumbsUp className="h-5 w-5 fill-green-500" />
          <span className="font-medium">Approve</span>
        </Button>

        <Button
        //   variant="outline"
          className="bg-white text-red-500 hover:bg-gray-50 border border-gray-200 flex items-center gap-2"
        >
          <ThumbsDown className="h-5 w-5 fill-red-500" />
          <span className="font-medium">Reject</span>
        </Button>
      </div>
    </Card>
    </>
  )
}

