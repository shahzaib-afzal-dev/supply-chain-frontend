"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Ship, Train, Plane, Truck, Package2, ChevronRight, Eye, Pencil, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import KimSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type ShipmentType = "ALL" | "OCEAN" | "RAIL" | "AIR" | "LCL" | "ROAD"

const avaterData= [`https://avatar.iran.liara.run/public/20`,`https://avatar.iran.liara.run/public/13`,`https://avatar.iran.liara.run/public/22`]

const shipments = [
  {
    id:1,
    type: "ALL",
    icon: Package2,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "In Transit",
    containerNr: "CT-CMAU4270001",
    blNumber: "DNB704430",
    recipient: {
      from: "NL",
      to: "GR",
      fromIcon: NL,
      toIcon: GR,
    },
    carrier: OneSvg,
    date: "14 AUG 2024",
  },
  {
    id:2,
    type: "OCEAN",
    icon: Ship,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "Delivered",
    containerNr: "CT-CMAU4270001",
    blNumber: "DNB704430",
    recipient: {
      from: "CH",
      to: "NL",
      fromIcon: CH,
      toIcon: NL,
    },
    carrier: ScSvg,
    date: "26 APR 2025",
  },
  {
    id:3,
    type: "RAIL",
    icon: Train,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "Delivered",
    containerNr: "CT-CMAU4270001",
    blNumber: "DNB704430",
    recipient: {
      from: "GR",
      to: "NL",
      fromIcon: GR,
      toIcon: NL,
    },
    carrier: KimSvg,
    date: "31 MAY 2023",
  },
  {
    id:4,
    type: "AIR",
    icon: Plane,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "Delivered",
    containerNr: "CMAU4270001",
    pieces: "235",
    recipient: {
      from: "NL",
      to: "PK",
      fromIcon: NL,
      toIcon: PK,
    },
    carrier: QatarSvg,
    date: "14 AUG 2024",
  },
  {
    id:5,
    type: "LCL",
    icon: Package2,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "In Transit",
    containerNr: "CT-CMAU4270001",
    blNumber: "DNB704430",
    recipient: {
      from: "PK",
      to: "GR",
      fromIcon: PK,
      toIcon: GR,
    },
    carrier: ScSvg,
    date: "26 APR 2025",
  },
  {
    id:6,
    type: "ROAD",
    icon: Truck,
    reference1: "RHB24I2NL",
    reference2: "ETD 30-05-2024 NAC",
    reference3: "D2072 XPR-0108-0063",
    status: "Delivered",
    containerNr: "CT-CMAU4270001",
    blNumber: "DNB704430",
    recipient: {
      from: "CH",
      to: "GR",
      fromIcon: CH,
      toIcon: GR,
    },
    carrier: OneSvg,
    date: "31 MAY 2023",
  },
]

export default function DashboardBoardView() {
  const [activeType, setActiveType] = useState<ShipmentType>("ALL")

  const filteredShipments =
    activeType === "ALL" ? shipments : shipments.filter((shipment) => shipment.type === activeType)

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "ALL":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "OCEAN":
        return "bg-[#FFF8E6] text-[#B99B4B]"
      case "RAIL":
        return "bg-[#FFE6F7] text-[#B94B99]"
      case "AIR":
        return "bg-[#E6FFF8] text-[#4BB99B]"
      case "LCL":
        return "bg-[#F1FFE6] text-[#4BB94B]"
      case "ROAD":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      default:
        return "bg-[#EEF1FF] text-[#4B57B9]"
    }
  }

  const handleEdit = (id: number) => {
    console.log(`Edit item ${id}`)
    // Add your edit logic here
  }

  const handleDelete = (id: number) => {
    console.log(`Delete item ${id}`)
    // Add your delete logic here
  }

  const handleView = (id: number) => {
    console.log(`View item ${id}`)
    // Add your view logic here
  }

  return (
    <div className="container p-4 max-w-7xl mx-auto bg-blue-50 rounded-xl">
      <div className="mb-6 lg:flex justify-between rounded-full">
            <h2 className="text-lg font-semibold text-[#1B2559] mb-4">Shipment Status</h2>
        <div className="flex flex-wrap gap-2 bg-white shadow-lg rounded-lg md:rounded-full p-1">
          <Button
            variant={activeType === "ALL" ? "default" : "outline"}
            onClick={() => setActiveType("ALL")}
            className="flex items-center gap-2 border-r border-none rounded-full"
          >
            <Package2 className="h-4 w-4" />
            ALL TYPES
          </Button>
          <Button
            variant={activeType === "OCEAN" ? "default" : "outline"}
            onClick={() => setActiveType("OCEAN")}
            className="flex items-center gap-2 border-none rounded-full"
          >
            <Ship className="h-4 w-4" />
            OCEAN
          </Button>
          <Button
            variant={activeType === "RAIL" ? "default" : "outline"}
            onClick={() => setActiveType("RAIL")}
            className="flex items-center gap-2 border-none rounded-full"
          >
            <Train className="h-4 w-4" />
            RAIL
          </Button>
          <Button
            variant={activeType === "AIR" ? "default" : "outline"}
            onClick={() => setActiveType("AIR")}
            className="flex items-center gap-2 border-none rounded-full"
          >
            <Plane className="h-4 w-4" />
            AIR
          </Button>
          <Button
            variant={activeType === "LCL" ? "default" : "outline"}
            onClick={() => setActiveType("LCL")}
            className="flex items-center gap-2 border-none rounded-full"
          >
            <Package2 className="h-4 w-4" />
            LCL
          </Button>
          <Button
            variant={activeType === "ROAD" ? "default" : "outline"}
            onClick={() => setActiveType("ROAD")}
            className="flex items-center gap-2 border-none rounded-full"
          >
            <Truck className="h-4 w-4" />
            ROAD
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredShipments.map((shipment, index) => (
          <Card key={index} className="relative bg-white boardViewCard">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-medium flex gap-2 ${getTypeStyles(shipment.type)}`}>
                  <shipment.icon className="w-4 h-4"/>
                  {shipment.type === "ALL" ? "ALL Types" : shipment.type}
                </div>
                {/* <button className="text-gray-500 hover:text-gray-700">
                  <MoreVertical className="h-5 w-5" />
                </button> */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon' className='h-8 w-8'>
                        <MoreHorizontal className='h-4 w-4' />
                        <span className='sr-only'>Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleView(+shipment.id)}
                      >
                        <Eye className='mr-2 h-4 w-4' />
                        <span>View</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleEdit(+shipment.id)}
                      >
                        <Pencil className='mr-2 h-4 w-4' />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleDelete(+shipment.id)}
                      >
                        <Trash2 className='mr-2 h-4 w-4' />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">REFERENCE 1</div>
                  <div className="text-sm font-medium">{shipment.reference1}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">REFERENCE 2</div>
                  <div className="text-sm font-medium">{shipment.reference2}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">STATUS</div>
                  <div className="text-sm">
                    <span
                      className={`px-2 py-1 rounded-full whitespace-nowrap text-xs ${
                        shipment.status === "In Transit" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                      }`}
                    >
                      {shipment.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {/* <div className="col-span-2">
                  <div className="text-xs text-gray-500 mb-1">REFERENCE 3</div>
                  <div className="text-sm font-medium">{shipment.reference3}</div>
                </div> */}
                <div>
                  <div className="text-xs text-gray-500 mb-1">
                    {shipment.type === "AIR" ? "AIR WAYBILL" : "CONTAINER Nr"}
                  </div>
                  <div className="text-sm font-medium">{shipment.containerNr}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-gray-500 mb-1">RECIPIENT</div>
                  <div className="flex items-center gap-1">
                      <div className="flex gap-1 items-center">
                      <Image src={shipment.recipient.fromIcon} className="h-3" alt="icon"/>
                      {shipment.recipient.from}
                      </div>
                    <span className="text-gray-400"><ChevronRight size={16}/></span>
                    <div className="flex gap-1 items-center">
                      <Image src={shipment.recipient.toIcon} className="h-3" alt="icon"/>
                      {shipment.recipient.to}
                      </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">
                    {shipment.type === "AIR" ? "NO. OF PIECES" : "BL NUMBER"}
                  </div>
                  <div className="text-sm font-medium">{shipment.blNumber || shipment.pieces}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">CARRIER</div>
                  <div className="text-sm font-medium"><Image src={shipment.carrier} className="w-12" alt="carrier"/></div>
                </div>
              </div>
              </div>

              

              <div className="flex justify-between items-center pt-4 border-t">
                <div className="flex -space-x-2">
                  {avaterData.map((data,index) => (
                    <Avatar key={index} className="border-2  border-white">
                      <AvatarImage src={data} />
                      {/* <Image src={data} alt="s"/> */}
                    </Avatar>
                  ))}
                </div>
                <div className="flex items-center text-[#4B57B9] text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {shipment.date}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredShipments.map((shipment, index) => (
          <Card key={index} className="relative bg-white boardViewCard">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-6">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeStyles(shipment.type)}`}>
                  {shipment.type === "ALL" ? "ALL Types" : shipment.type}
                </div>
                <button className="text-gray-500 hover:text-gray-700">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-1 text-xs text-gray-500">REFERENCE 1</div>
                  <div className="col-span-1 text-xs text-gray-500">REFERENCE 2</div>
                  <div className="col-span-1 text-xs text-gray-500">STATUS</div>
                  <div className="col-span-1 text-sm">{shipment.reference1}</div>
                  <div className="col-span-2 text-sm">{shipment.reference2}</div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 text-sm">{shipment.reference3}</div>
                  <div className="col-span-1">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        shipment.status === "In Transit" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                      }`}
                    >
                      {shipment.status}
                    </span>
                  </div>
                </div>

                {shipment.type === "AIR" ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">NO. OF PIECES</div>
                      <div className="text-sm">{shipment.pieces}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">CARRIER</div>
                      <div className="text-sm">{shipment.carrier}</div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">
                          {shipment.containerNr ? "CONTAINER Nr" : "BL NUMBER"}
                        </div>
                        <div className="text-sm">{shipment.containerNr || shipment.blNumber}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">RECIPIENT</div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-xs">
                            {shipment.recipient.from}
                          </span>
                          <span className="text-gray-400">→</span>
                          <span className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-xs">
                            {shipment.recipient.to}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">BL NUMBER</div>
                        <div className="text-sm">{shipment.blNumber}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">CARRIER</div>
                        <div className="text-sm">{shipment.carrier}</div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-between items-center pt-6 border-t">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <Avatar key={i} className="border-2 bg-gray-200 border-white">
                      <AvatarImage src={`/placeholder.svg?height=32&width=32`} />
                    </Avatar>
                  ))}
                </div>
                <div className="flex items-center text-[#4B57B9] text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {shipment.date}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div> */}
    </div>
  )
}

