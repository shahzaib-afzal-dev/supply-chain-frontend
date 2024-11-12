import * as React from "react"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"  // Assuming the table is imported from shadcn

const TasksTable = () => {
  return (
    <div className="w-full mx-auto ">
    <div className="p-6  tasktable rounded-3xl">
      {/* Header */}
      <div className="text-xl px-1 font-semibold text-blue-800 mb-4">Tasks</div>

      {/* Table */}
      <Table className="rounded-t-3xl shadow-md overflow-hidden">
        <TableHeader className=" bg-gradient-to-b from-blue-200 to-pink-200 rounded-lg text-center text-blue-900">
          <TableRow className="rounded-3xl">
            <TableHead className="py-6 px-12">Created by</TableHead>
            <TableHead>Assigned to</TableHead>
            <TableHead>Related to</TableHead>
            <TableHead>Task type</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Empty Row for illustration */}
          <TableRow>
            <TableCell colSpan={4} className="text-center py-10 text-gray-500">
              No tasks available
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      {/* Footer with Status and Pagination */}
      <div className="flex justify-between items-center pt-6 mt-8  border-t-2">
        {/* Status Section */}
        <div className="flex items-center justify-between w-full space-x-4">
          <span className="text-gray-600 font-semibold">Status</span>
          <div className="flex gap-8">
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg focus:outline-none">
            Close
          </button>
          <button className="px-4 py-2 bg-blue-900 text-white rounded-lg focus:outline-none">
            Opened
          </button>
          </div>
        </div>
      </div>
    </div>
    {/* Pagination Section */}
    <div className="flex items-center text-gray-400 space-x-2 justify-end mt-4 px-4">
    <span>Items Per Page:</span>
    <select className="bg-transparent border-none focus:ring-0">
      <option>10</option>
      <option>20</option>
      <option>30</option>
    </select>
    <span>0 of 0</span>
    <button className="px-2 text-gray-400 focus:outline-none">&lt;</button>
    <button className="px-2 text-gray-400 focus:outline-none">&gt;</button>
  </div>
  </div>
  )
}

export default TasksTable
