"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"

export default function ShippingParties() {
  const [parties] = useState([
    {
      title: "Booked By",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
      gradient: true,
    },
    {
      title: "Price Owner",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "8732 PV HOOFDDORP, THE NETHERLANDS",
      roomNumber: "ROOM 316 YINYI BUND MANSION",
      references: "None",
    },
    {
      title: "Shipper",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO ROYAL HOME",
      addressLine2: "BRAND(SHENDONGGC)., LTD",
      roomNumber: "ROOM 316 A1 CHUANGZHIGU (HUANTAI)",
      references: "None",
    },
    {
      title: "Transport Document",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
    },
    {
      title: "First Notify Party",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
    },
    {
      title: "Booked By",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
    },
    {
      title: "Lawful (B/L) Holder",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
    },
    {
      title: "Release to Party",
      company: "PASSION SHIPPING CO LTD",
      id: "307",
      country: "China",
      postalCode: "315000",
      address: "NINGBO RENMIN RD",
      addressLine2: "ROOM 316 YINYI BUND MANSION",
      roomNumber: "132",
      references: "None",
    },
  ])

  return (
    <div className="p-6 bg-white">
      <h2 className="text-xl font-medium text-[#0A3254] mb-4">Parties added to this shipment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {parties.map((party, index) => (
          <Card
            key={index}
            className={`rounded-[36px] border-gray-100 shadow-sm overflow-hidden ${
              party.gradient ? "bg-gradient-to-r from-[#E17CFD] to-[#4CD7F6] border-0" : "bg-[#F6F6FB] border-[#E9E9E9] "
            }`}
          >
            <CardHeader className="p-5 pb-0">
              <div className="flex justify-between items-center">
                <h3 className={`text-lg font-medium ${party.gradient ? "text-white" : "text-[#0A3254]"}`}>
                  {party.title}
                </h3>
                <Badge className={` ${party.gradient ? "bg-white text-[#0A3254] hover:bg-gray-100" : "bg-[#B026FF] hover:bg-[#B026FF] text-white"} rounded-full font-medium`}>Payer</Badge>
              </div>
            </CardHeader>
            <CardContent className={`p-5 py-1 border-b pt-2 text-sm ${party.gradient ? "text-white" : "text-[#0A3254]"}`}>
              <p className="font-semibold">{party.company}</p>
              <p className="mb-1 opacity-90">
                <span className="opacity-70">••••••• </span>
                {party.id}
              </p>
              <p className="mt-2 font-semibold">{party.country}</p>
              <p>{party.postalCode}</p>
              <p>{party.address}</p>
              <p>{party.addressLine2}</p>
              {party.roomNumber && <p>{party.roomNumber}</p>}
            </CardContent>
            <CardFooter className={`p-5 pt-0 text-sm ${party.gradient ? "text-white" : "text-[#0A3254]"}`}>
              <div>
                <p className="font-semibold">References:</p>
                <p className={party.gradient ? "opacity-90" : "opacity-80"}>{party.references}</p>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

