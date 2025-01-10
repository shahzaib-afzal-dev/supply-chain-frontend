"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { MoreVertical, Copy, MessageCircle } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface OrderData {
  id: string
  date: string
  customer: string
  payment: "Success" | "Pending"
  total: string
  delivery: string
  items: {
    count: number
    text: string
  }
  fulfillment: "Fulfilled" | "Unfulfilled"
}

const orders: OrderData[] = [
  {
    id: "#0872",
    date: "11 FEB, 2024",
    customer: "John Wick",
    payment: "Pending",
    total: "$20.00",
    delivery: "N/A",
    items: {
      count: 2,
      text: "Items"
    },
    fulfillment: "Unfulfilled"
  },
  {
    id: "#1265",
    date: "5 JAN, 2024",
    customer: "Dean Jones",
    payment: "Success",
    total: "$22.00",
    delivery: "N/A",
    items: {
      count: 9,
      text: "Items"
    },
    fulfillment: "Fulfilled"
  },
  {
    id: "#0873",
    date: "11 FEB, 2024",
    customer: "John Wick",
    payment: "Pending",
    total: "$20.00",
    delivery: "N/A",
    items: {
      count: 2,
      text: "Items"
    },
    fulfillment: "Unfulfilled"
  },
  {
    id: "#1264",
    date: "5 JAN, 2024",
    customer: "Dean Jones",
    payment: "Success",
    total: "$22.00",
    delivery: "N/A",
    items: {
      count: 9,
      text: "Items"
    },
    fulfillment: "Fulfilled"
  },
  {
    id: "#0876",
    date: "11 FEB, 2024",
    customer: "John Wick",
    payment: "Pending",
    total: "$20.00",
    delivery: "N/A",
    items: {
      count: 2,
      text: "Items"
    },
    fulfillment: "Fulfilled"
  },
  {
    id: "#1268",
    date: "5 JAN, 2024",
    customer: "Dean Jones",
    payment: "Success",
    total: "$22.00",
    delivery: "N/A",
    items: {
      count: 9,
      text: "Items"
    },
    fulfillment: "Unfulfilled"
  },
  // Add more orders as needed
]

export default function OrderTable() {
  return (
    <div className="w-full border rounded-lg overflow-hidden">
      <Table>
        <TableHeader className="bg-[#002B49]">
          <TableRow>
            <TableHead className="w-[40px]">
              <Checkbox className="rounded-sm mt-2" />
            </TableHead>
            <TableHead className="text-white font-medium">ORDER</TableHead>
            <TableHead className="text-white font-medium">DATE</TableHead>
            <TableHead className="text-white font-medium">CUSTOMER</TableHead>
            <TableHead className="text-white font-medium">PAYMENT</TableHead>
            <TableHead className="text-white font-medium">TOTAL</TableHead>
            <TableHead className="text-white font-medium">DELIVERY</TableHead>
            <TableHead className="text-white font-medium">ITEM</TableHead>
            <TableHead className="text-white font-medium">FULFILLMENT</TableHead>
            <TableHead className="text-white font-medium w-[120px]">ACTION</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow
              key={order.id}
              className={index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"}
            >
              <TableCell>
                <Checkbox className="rounded-sm" />
              </TableCell>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    order.payment === "Success"
                      ? "bg-[#E6FFF2] text-green-700"
                      : "bg-[#FFF4E5] text-orange-700"
                  }`}
                >
                  • {order.payment}
                </span>
              </TableCell>
              <TableCell>{order.total}</TableCell>
              <TableCell>{order.delivery}</TableCell>
              <TableCell>
                {order.items.count} {order.items.text}
              </TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    order.fulfillment === "Fulfilled"
                      ? "bg-[#E6FFF2] text-green-700"
                      : "bg-[#FFE9E9] text-red-700"
                  }`}
                >
                  • {order.fulfillment}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

