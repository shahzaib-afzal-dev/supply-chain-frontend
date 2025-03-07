"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

interface FilterPopoverProps {
  isOpen: boolean
  position: { top: number; right: number }
  onClose: () => void
  onFilter: (filters: FilterValues) => void
  onClear: () => void
}

export interface FilterValues {
  search: string
  documentType: string
  uploadedBy: string
  quickFilter: string
}

const documentTypes = [
  "Financial Invoice",
  "Customs Import",
  "Customs duties",
  "Gas measurement",
  "Delivery order",
  "Packing list",
  "Other",
]

const organizers = ["John Doe", "Jane Smith", "Alex Johnson", "Sarah Williams", "All Users"]

export function FilterPopover({ isOpen, position, onClose, onFilter, onClear }: FilterPopoverProps) {
  const [filters, setFilters] = useState<FilterValues>({
    search: "",
    documentType: "",
    uploadedBy: "",
    quickFilter: "Invoice",
  })

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (isOpen && !target.closest(".filter-popover") && !target.closest(".filter-button")) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen, onClose])

  const handleFilter = () => {
    onFilter(filters)
    onClose()
  }

  const handleClear = () => {
    setFilters({
      search: "",
      documentType: "",
      uploadedBy: "",
      quickFilter: "Invoice",
    })
    onClear()
  }

  if (!isOpen) return null

  return (
    <div
      className="filter-popover fixed z-50 rounded-lg shadow-lg shipmentDocumentPopover "
      style={{
        top: `${position.top}px`,
        right: `${position.right}px`,
        width: "calc(100% - 2rem)",
        maxWidth: "750px",
      }}
    >
      {/* Triangle pointer */}
      <div className="absolute w-4 h-4 bg-blue-950 transform rotate-45" style={{ top: "-8px", right: "20px" }}></div>
      {/* Clear Filter Button */}
      <div className="flex justify-end">
      <Button
            variant="ghost"
            className="text-white hover:text-white hover:bg-transparent gap-2 "
            onClick={handleClear}
          >
            Clear Filter
            <X className="h-4 w-4" />
          </Button>
          </div>
      {/* Content */}
      <div className=" text-white px-6 pb-4 rounded-lg">
        <div className="flex items-center justify-between gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <p className="text-sm mb-2 whitespace-nowrap">Search documents</p>
            <input
              placeholder="Search by SF number, reference"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="bg-white w-[200px] hover:bg-gray-100 border-blue-800 text-gray-500 placeholder:text-gray-400 p-2 rounded-lg"
            />
          </div>

          {/* Document Type Select */}
          <div className="flex-1 w-44">
            <p className="text-sm mb-2 whitespace-nowrap">Document type</p>
            <Select
              value={filters.documentType}
              onValueChange={(value) => setFilters({ ...filters, documentType: value })}
            >
              <SelectTrigger className="bg-white hover:bg-gray-100 border-blue-800 text-gray-500">
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent className="bg-white border-blue-800 text-gray-500">
                {documentTypes.map((type) => (
                  <SelectItem
                    key={type}
                    value={type}
                    className="text-blue-950 hover:bg-blue-800 focus:bg-blue-800 focus:text-white"
                  >
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Uploaded By Select */}
          <div className="flex-1">
            <p className="text-sm mb-2">Uploaded by</p>
            <Select value={filters.uploadedBy} onValueChange={(value) => setFilters({ ...filters, uploadedBy: value })}>
              <SelectTrigger className="bg-white hover:bg-gray-100 p-1  text-gray-500">
                <SelectValue placeholder="Filter by Organize" />
              </SelectTrigger>
              <SelectContent className="bg-white ">
                {organizers.map((organizer) => (
                  <SelectItem
                    key={organizer}
                    value={organizer}
                    className="text-blue-950 hover:bg-blue-800 focus:bg-blue-800 focus:text-white"
                  >
                    {organizer}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quick Filter */}
          <div className="flex-1">
            <p className="text-sm mb-2">Quick Filter</p>
            <Button className="w-full bg-white hover:bg-gray-100 text-blue-950 font-medium" onClick={handleFilter}>
              Invoice
            </Button>
          </div>

          
        </div>
      </div>
    </div>
  )
}

