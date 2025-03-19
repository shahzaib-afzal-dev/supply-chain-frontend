"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { StatusTabs } from "./status-tabs"
import { DataTable } from "./data-table"
import { Filter, Download, Info } from "lucide-react"

const invoiceData = [
  {
    no: "1",
    type: "Invoice",
    dateIssued: "Oct 2021",
    id: "DHD87345",
    amount: "$5.00",
    lineNumber: "2",
    dueDate: "Oct 2021",
  },
  {
    no: "2",
    type: "Invoice",
    dateIssued: "Oct 2021",
    id: "DHD87345",
    amount: "$5.00",
    lineNumber: "2",
    dueDate: "Oct 2021",
  },
]

const columns = [
  { header: "No", accessorKey: "no" },
  {
    header: "Type",
    accessorKey: "type",
    cell: (value: string) => (
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-gray-300" />
        {value}
      </div>
    ),
  },
  { header: "Date Issued", accessorKey: "dateIssued" },
  { header: "ID", accessorKey: "id" },
  { header: "Amount", accessorKey: "amount" },
  { header: "Line Number", accessorKey: "lineNumber" },
  { header: "Due Date", accessorKey: "dueDate" },
]

export function InvoiceTable() {
  const [currentPage, setCurrentPage] = useState(1)

  const statusTabs = [
    { label: "In Transit", count: "200" },
    { label: "Pending", count: "233" },
    { label: "Delivered", count: "23k" },
    { label: "Ready for departure", count: "12" },
    { label: "Arriving", count: "192" },
  ]

  return (
    <div className="mt-8 bg-[#EDEDF6]  px-4 py-6 rounded-[30px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-[#003057]">Invoice (2)</h2>
          <Info className="w-4 h-4 text-purple-500" />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <StatusTabs tabs={statusTabs} />

      <DataTable
        columns={columns}
        data={invoiceData}
        currentPage={currentPage}
        totalPages={5}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

