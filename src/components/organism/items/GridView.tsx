"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CirclePlus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useState } from "react"
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
import Image from "next/image"


type TransportType = 'Supplier' | 'Attributes' | 'Material'

export default function ItemGridViewCards() {
      const [activeType, setActiveType] = useState<TransportType>('Material')
      const buttons = [
        { type: 'Material', label: 'Material' },
        { type: 'Attributes', label: 'Attributes' },
        { type: 'Supplier', label: 'Supplier' }
      ] as const
  const columns = [
    {
      title: "Pending",
      headerColor: "itemGridPending",
      cards: [
        {
          matne: "000000000000000153340",
          laeda: "01/24/2024",
          statusType: "Pending",
          statusColor: "bg-yellow-500 hover:bg-yellow-600",
        },
        {
          matne: "000000000000000153355",
          laeda: "10/23/2024",
          statusType: "Completed",
          statusColor: "bg-green-500 hover:bg-green-600",
        },
        {
          matne: "000000000000000155669",
          laeda: "10/21/2024",
          statusType: "Not Completed",
          statusColor: "bg-red-500 hover:bg-red-600",
        },
      ],
    },
    {
      title: "Under Approval",
      headerColor: "itemGridUnderApproval",
      cards: [
        {
          matne: "000000000000000153345",
          laeda: "01/23/2024",
          statusType: "Completed",
          statusColor: "bg-green-500 hover:bg-green-600",
        },
        {
          matne: "000000000000000153511",
          laeda: "10/22/2024",
          statusType: "Not Completed",
          statusColor: "bg-red-500 hover:bg-red-600",
        },
        {
          matne: "000000000000000155300",
          laeda: "10/20/2024",
          statusType: "Completed",
          statusColor: "bg-green-500 hover:bg-green-600",
        },
      ],
    },
    {
      title: "Processed",
      headerColor: "itemGridProcessed",
      cards: [
        {
          matne: "000000000000000153456",
          laeda: "01/20/2024",
          statusType: "Not Completed",
          statusColor: "bg-red-500 hover:bg-red-600",
        },
        {
          matne: "000000000000000153356",
          laeda: "10/20/2024",
          statusType: "Completed",
          statusColor: "bg-green-500 hover:bg-green-600",
        },
        {
          matne: "000000000000000155378",
          laeda: "10/20/2024",
          statusType: "Completed",
          statusColor: "bg-green-500 hover:bg-green-600",
        },
      ],
    },
  ]

  return (
    <div className="bg-blue-50 rounded-lg p-2 md:p-6 min-h-screen">
        <div className='flex flex-col items-center justify-between px-1 mb-4 md:flex-row md:items-center'>
          <h2 className='mb-4 text-xl font-semibold text-[#0a4b7c]'>
            Item Management
          </h2>

          <div className='shipmentTabsContainer flex gap-1 border px-2 py-1 shadow-md rounded-full'>
            {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
            <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
            <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
            {buttons.map(({ type, label }) => (
              <div key={type} className={`flex gap-1 pt-1`}>
                <Button
                  key={type}
                  className={`rounded-full px-4 ${
                    activeType === type
                      ? 'shipmentTabsButton text-white'
                      : 'bg-transparent text-blue-900'
                  } ${type !== 'Supplier' ? 'border-r' : ''}`}
                  onClick={() => setActiveType(type)}
                >
                  {type == 'Material' ? (
                    <CirclePlus className='mr-2 h-4 w-4' />
                  ) : (
                    <></>
                  )}
                  {label}
                </Button>
                {type !== 'Supplier' ? (
                  <Image src={tabBorderSvg} alt='logo' />
                ) : (
                  ''
                )}
              </div>
            ))}
          </div>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex flex-col gap-3 bg-blue-100 rounded-3xl pb-4">
            <div className={`${column.headerColor} text-white font-medium py-2 px-5 rounded-t-3xl`}>
              {column.title}
            </div>
            
            {column.cards.map((card, cardIndex) => (
              <Card key={cardIndex} className={`bg-blue-50 shadow-sm overflow-hidden mx-3 border-l-8 ${column.title =='Pending'? 'border-l-[#FFC7C9]':column.title=='Under Approval'? 'border-l-[#CECBFF]':'border-l-[#F8D699]'}`}>
                <CardContent className="p-4 pt-6 relative">
                  {/* <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6 rounded-full bg-pink-100 hover:bg-pink-200"
                  >
                  </Button> */}

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                    <div>
                    <div className="font-bold text-gray-800">MATNE</div>
                    <div className="text-gray-600">{card.matne}</div>
                    </div>
                    <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none rounded-sm border-2 border-white my-1 text-[#A3AED0]'>1</button>
                    </div>
                    
                    

                    <div className="font-bold text-gray-800">LAEDA</div>
                    <div className="text-gray-600">{card.laeda}</div>

                    <div className="font-bold text-gray-800">LVORM</div>
                    <div className="text-gray-600">HAWA</div>

                    <div className="font-bold text-gray-800">MTART</div>
                    <div className="text-gray-600">1DSHO4</div>

                    <div className="font-bold text-gray-800">MATXL</div>
                    <div className="text-gray-600">2DSHO4</div>

                    <div className="font-bold text-gray-800">MEINS</div>
                    <div className="text-gray-600">PCE</div>

                    <div className="font-bold text-gray-800">BRGEW</div>
                    <div className="text-gray-600">0.01</div>

                    <div className="flex justify-between items-center">
                      <div className="font-bold text-gray-800">STATUS</div>
                      <Badge className={`rounded-md text-white ${card.statusColor}`}>{card.statusType}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
