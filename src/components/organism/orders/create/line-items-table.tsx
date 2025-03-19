"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { StatusTabs } from "./status-tabs"
import { DataTable } from "./data-table"
import { PlusCircle, Pencil, Trash2, Filter, Download, Info } from "lucide-react"

const lineItemsData = [
  {
    no: "1",
    type: "AWS Marketplace Transaction",
    reference1: "RHB2412NL",
    reference2: "ETD 30-05-2024 NAC B207Z XPR-0108-0063 Knee Pillow",
    amount: "$100",
    quantity: "1",
    date: "Oct 2021",
    totalValues: "",
  },
  {
    no: "2",
    type: "AWS Marketplace Transaction",
    reference1: "MLB2412NL",
    reference2: "ETD 30-05-2024 NAC B207Z XPR-0108-0063",
    amount: "$150",
    quantity: "2",
    date: "Oct 2021",
    totalValues: "",
  },
  {
    no: "3",
    type: "AWS Marketplace Transaction",
    reference1: "RHB2412NL",
    reference2: "ETD 30-05-2024 NAC B207Z XPR-0108-0063 Knee Pillow",
    amount: "$200",
    quantity: "1",
    date: "Oct 2021",
    totalValues: "",
  },
  {
    no: "4",
    type: "AWS Marketplace Transaction",
    reference1: "RHB2419NL",
    reference2: "ETD 30-05-2024 NAC B207Z XPR-0108-0063 Knee Pillow",
    amount: "$120",
    quantity: "3",
    date: "Oct 2021",
    totalValues: "",
  },
]

const columns = [
  { header: "No", accessorKey: "no" },
  {
    header: "Types",
    accessorKey: "type",
    cell: (value: string) => (
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-gray-300" />
        {value}
      </div>
    ),
  },
  { header: "Reference 1", accessorKey: "reference1" },
  { header: "Reference 2", accessorKey: "reference2" },
  { header: "Amount", accessorKey: "amount" },
  { header: "Quantity", accessorKey: "quantity" },
  { header: "Date", accessorKey: "date" },
  {
    header: "Total Values",
    accessorKey: "totalValues",
    cell: () => (
      <Button variant="ghost" size="sm" className="text-blue-900 border border-gray-400">
        Details
      </Button>
    ),
  },
]

export function LineItemsTable() {
  const [currentPage, setCurrentPage] = useState(1)

  const statusTabs = [
    { label: "In Transit", count: "200" },
    { label: "Pending", count: "233" },
    { label: "Delivered", count: "23k" },
    { label: "Ready for departure", count: "12" },
    { label: "Arriving", count: "192" },
  ]

  return (
    <div className="mt-8 bg-[#EDEDF6] bg-opacity-90 rounded-[30px]">
      <div className="md:flex items-center justify-between mb-4 px-4 py-5">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-[#003057] ">Line items (2)</h2>
          <Info className="w-4 h-4 text-purple-500" />
        </div>
        <div className="md:flex gap-2">
          <Button variant="outline" className="gap-2 rounded-xl text-blue-950">
            <PlusCircle className="w-4 h-4" />
            Add line item
          </Button>
          <Button variant="outline" className="gap-2 rounded-xl text-blue-950 ">
            <Pencil className="w-4 h-4" />
            Edit
          </Button>
          <Button variant="outline" className="gap-2 rounded-xl text-blue-950 ">
            <Trash2 className="w-4 h-4" />
            Delete
          </Button>
          <Button variant="outline" className="gap-2 rounded-xl text-blue-950 ">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2 rounded-xl text-blue-950 ">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <StatusTabs tabs={statusTabs} />

      <DataTable
        columns={columns}
        data={lineItemsData}
        currentPage={currentPage}
        totalPages={5}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

