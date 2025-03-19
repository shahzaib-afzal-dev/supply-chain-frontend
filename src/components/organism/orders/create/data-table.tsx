"use client"
/* eslint-disable @typescript-eslint/no-explicit-any */

import type React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Column {
  header: string
  accessorKey: string
  cell?: (value: any) => React.ReactNode 
}

interface DataTableProps {
  columns: Column[]
  data: any[] 
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function DataTable({ columns, data, currentPage, totalPages, onPageChange }: DataTableProps) {
  return (
    <div className="rounded-md  px-2">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#EFEFF8] ">
            {columns.map((column, index) => (
              <TableHead key={index} className="">{column.header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((column, colIndex) => (
                <TableCell key={colIndex}>
                  {column.cell ? column.cell(row[column.accessorKey]) : row[column.accessorKey]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-center space-x-2 py-4">
        <Button variant="default" size="sm" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Button
            key={page}
            variant='outline'
            className={`${currentPage === page ? "bg-gray-300" : "" }`}
            size="sm"
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        ))}
        <Button
          variant="default"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}

