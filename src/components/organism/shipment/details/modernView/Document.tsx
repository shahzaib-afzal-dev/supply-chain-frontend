"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ArrowUpFromLine,
  FileText,
  ImageIcon,
  MoreVertical,
  Video,
  Filter,
  Bookmark,
  Download,
  Trash,
  Share2,
  SquarePen,
  Archive,
  Database,
} from "lucide-react"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { FilterPopover} from "@/components/filterPopover"

export default function FileDashboard() {
  const [files, setFiles] = useState(fileData)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false)
  const [filterButtonPosition, setFilterButtonPosition] = useState({ top: 0, right: 0 })
  // const [activeFilters, setActiveFilters] = useState<FilterValues>({
  //   search: "",
  //   documentType: "",
  //   uploadedBy: "",
  //   quickFilter: "Invoice",
  // })

  //  // Filter files based on active filters
  //  const filteredFiles = files.filter((file) => {
  //   const matchesSearch = activeFilters.search
  //     ? file.name.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
  //       file.shipment.toLowerCase().includes(activeFilters.search.toLowerCase())
  //     : true

  //   const matchesType = activeFilters.documentType ? file.type === activeFilters.documentType : true

  //   const matchesQuickFilter = activeFilters.quickFilter
  //     ? file.type.toLowerCase().includes(activeFilters.quickFilter.toLowerCase())
  //     : true

  //   return matchesSearch && matchesType && matchesQuickFilter
  // })

  // Handle file upload
  const handleFileUpload = (uploadedFiles: FileList | null) => {
    if (!uploadedFiles) return

    const newFiles = Array.from(uploadedFiles).map((file) => {
      // Create a new file entry
      return {
        name: file.name,
        type: getFileType(file.name),
        shipment: "SF35749",
        container: "All Containers",
        uploadedAt: new Date()
          .toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
          .toUpperCase(),
        size: formatFileSize(file.size),
      }
    })

    setFiles([...newFiles, ...files])
    toast.success(`${newFiles.length} file(s) have been uploaded successfully.`)
  }

  // Determine file type based on extension
  const getFileType = (fileName: string) => {
    const ext = fileName.split(".").pop()?.toLowerCase()

    if (["pdf", "doc", "docx", "txt"].includes(ext || "")) {
      return "Document"
    } else if (["jpg", "jpeg", "png", "gif", "svg"].includes(ext || "")) {
      return "Image"
    } else if (["mp4", "mov", "avi", "webm"].includes(ext || "")) {
      return "Video"
    } else if (["zip", "rar", "7z", "tar", "gz"].includes(ext || "")) {
      return "Archive"
    } else {
      return "Other"
    }
  }

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB"
    else return (bytes / 1048576).toFixed(1) + " MB"
  }

  // // Handle checkbox selection
  // const handleCheckboxChange = (fileName: string) => {
  //   setSelectedFiles((prev) => {
  //     if (prev.includes(fileName)) {
  //       return prev.filter((name) => name !== fileName)
  //     } else {
  //       return [...prev, fileName]
  //     }
  //   })
  // }

  // Handle select all checkboxes
  // const handleSelectAll = () => {
  //   if (selectedFiles.length === files.length) {
  //     setSelectedFiles([])
  //   } else {
  //     setSelectedFiles(files.map((file) => file.name))
  //   }
  // }

  // Handle file deletion
  const handleDeleteFile = (fileName: string) => {
    setFiles(files.filter((file) => file.name !== fileName))
    setSelectedFiles(selectedFiles.filter((name) => name !== fileName))
    toast.info(`${fileName} has been deleted.`)
  }

  // Handle drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const handleFilter = (
    // filters: FilterValues
  ) => {
    // setActiveFilters(filters)
    toast.success("Filters applied successfully")
  }

  const toggleFilterPopover = () => {
    if (!filterPopoverOpen && filterButtonRef.current) {
      const rect = filterButtonRef.current.getBoundingClientRect()
      setFilterButtonPosition({
        top: rect.bottom + window.scrollY + 10,
        right: window.innerWidth - rect.right - window.scrollX,
      })
    }
    setFilterPopoverOpen(!filterPopoverOpen)
  }

  const handleClearFilters = () => {
    // setActiveFilters({
    //   search: "",
    //   documentType: "",
    //   uploadedBy: "",
    //   quickFilter: "Invoice",
    // })
    toast.success("Filters cleared")
  }

  return (
    <>
    <div className="text-blue-950 ml-4">
        <h1 className="text-lg font-bold">Documents</h1>
        <p>All of your files and documents are displayed here</p>
      </div>
      {/* bg-gradient-to-br from-sky-50 to-fuchsia-50 */}
    <div className="flex flex-col lg:flex-row gap-3 py-6 ">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      {/* Left Column */}
      <div className="w-full lg:w-2/3 space-y-6 ">
      
        {/* Upload Area */}
        <Card className="bg-white/80 backdrop-blur-sm shipmentTransportSummaryContainer">
          <CardContent className="p-6">
            <div
              className={`flex flex-col items-center justify-center p-6 border-2 border-dashed ${isDragging ? "border-blue-500 bg-blue-50/50" : "border-slate-200 bg-slate-50/50"} rounded-lg cursor-pointer`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <div className="bg-slate-200 rounded-full p-4 mb-4">
                <ArrowUpFromLine className="h-6 w-6 text-slate-600" />
              </div>
              <p className="text-slate-500 text-center">
                Click to upload or drag and drop
                <br />
                Document- Max 20Mb
              </p>
            </div>

            {files.length > 0 && (
              <div className="mt-4 flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-900 text-white p-2 rounded-lg">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{files[0].name}</p>
                    <p className="text-xs text-slate-500">{files[0].size || "68K 26/27MB"}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toast.info(`Downloading ${files[0].name}`)}>
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info(`Sharing ${files[0].name}`)}>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleDeleteFile(files[0].name)} className="text-red-500">
                      <Trash className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Files Table */}
        <Card className="bg-white/80 backdrop-blur-sm shipmentTransportSummaryContainer">
          <CardContent className="p-0 ">
            <Table>
              <TableHeader className="bg-blue-950 text-white shipmentDocumentTable rounded-xl">
                <TableRow>
                  <TableHead className="w-12 border-b-0 rounded-l-xl"><SquarePen size={16} className="text-white"/></TableHead>
                  <TableHead className="border-b-0">
                    <div className="flex items-center justify-center ">
                      {/* <FileText className="h-5 w-5" /> */}
                      <span className=" text-white text-center">NAME</span>
                    </div>
                  </TableHead>
                  <TableHead className="border-b-0">
                    <span className=" text-white">TYPE</span>
                  </TableHead>
                  <TableHead className="border-b-0">
                    <span className=" text-white">SHIPMENT</span>
                  </TableHead>
                  <TableHead className="border-b-0">
                    <span className=" text-white whitespace-nowrap">CONTAINER</span>
                  </TableHead>
                  <TableHead className="border-b-0">
                    <span className=" text-white whitespace-nowrap">UPLOADED AT</span>
                  </TableHead>
                  <TableHead className="border-b-0 text-right rounded-r-xl">
                  <Button
                      ref={filterButtonRef}
                      variant="ghost"
                      size="icon"
                      className="text-white  filter-button"
                      onClick={toggleFilterPopover}
                    >
                      <Filter className="h-5 w-5" />
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {files.map((file, index) => (
                  <TableRow key={index} className="hover:bg-slate-50 bg-white hover:cursor-pointer">
                    <TableCell className="w-12">
                      {/* <input
                        type="checkbox"
                        className="rounded border-slate-300"
                        checked={selectedFiles.includes(file.name)}
                        onChange={() => handleCheckboxChange(file.name)}
                      /> */}
                      <SquarePen size={14} className="hover:cursor-pointer text-gray-500"/>
                    </TableCell>
                    <TableCell >
                      <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-900" />
                        <span className="text-xs">{file.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 whitespace-nowrap">{file.type}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-800 hover:bg-blue-50">
                        {file.shipment}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 whitespace-nowrap">{file.container}</TableCell>
                    <TableCell className="text-xs text-slate-600">{file.uploadedAt}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toast.info(`Downloading ${file.name}`)}>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.info(`Sharing ${file.name}`)}>
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleDeleteFile(file.name)} className="text-red-500">
                            <Trash className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="w-full lg:w-1/3 space-y-6 shipmentTransportSummaryContainer rounded-lg">
        {/* Memory Usage */}
        <Card className="bg-transparent border-none shadow-none">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-blue-950 font-medium">Memory</CardTitle>
          <span className="text-sm text-gray-700 font-medium">80% Fulled</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-row items-center justify-between mt-8">
          <div className="relative flex justify-center items-center">
            <div className="absolute flex flex-col items-center justify-center">
            <div className="mb-2 border border-black rounded-full p-1 ">
                <Database className="h-5 w-5 text-slate-700" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">140.6 GB</p>
                <p className="text-xs text-slate-500">of 256 GB</p>
              </div>
              
            </div>
            <div className="w-44 h-44">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Background circle */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ffffff" strokeWidth="12" />

                {/* Cyan segment (Documents) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#00d2ff"
                  strokeWidth="12"
                  strokeDasharray="90 251"
                  strokeDashoffset="0"
                  transform="rotate(-90 50 50)"
                />

                {/* Purple segment (Images) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#6c5ce7"
                  strokeWidth="12"
                  strokeDasharray="35 251"
                  strokeDashoffset="-93"
                  transform="rotate(-90 50 50)"
                />

                {/* Red segment (Video) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#ff3b30"
                  strokeWidth="12"
                  strokeDasharray="30 251"
                  strokeDashoffset="-165"
                  transform="rotate(-90 50 50)"
                />

                {/* Orange segment (ZIP) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#ff9500"
                  strokeWidth="12"
                  strokeDasharray="33 251"
                  strokeDashoffset="-130"
                  transform="rotate(-90 50 50)"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-4 ml-8 ">
            <div className="flex items-center gap-3">
              <div className="bg-[#00d2ff] text-white p-1.5 rounded-lg">
                <FileText className="h-5 w-5" />
              </div>
              <span className="text-base">Documents</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#6c5ce7] text-white p-1.5 rounded-lg">
                <ImageIcon className="h-5 w-5" />
              </div>
              <span className="text-base">Image</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#ff3b30] text-white p-1.5 rounded-lg">
                <Video className="h-5 w-5" />
              </div>
              <span className="text-base">Video</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#ff9500] text-white p-1.5 rounded-lg">
                <Archive className="h-5 w-5" />
              </div>
              <span className="text-base">ZIP</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

        {/* Find Items */}
        <Card className="bg-transparent border-none backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-blue-950">Find Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-3 bg-white rounded-2xl border "
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white fill-current text-blue-500 p-2 rounded-lg border">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm  whitespace-nowrap">Campaign Analysis - Q3.docx</p>
                    <p className="text-xs text-slate-500">2.7 MB · Document</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toast.info("Downloading Campaign Analysis")}>
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.success("Campaign Analysis bookmarked")}>
                      <Bookmark className="h-4 w-4 mr-2" />
                      Bookmark
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info("Sharing Campaign Analysis")}>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Activities */}
        <Card className="bg-transparent border-none backdrop-blur-sm">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-blue-950">Activities</CardTitle>
              <span className="text-sm text-purple-500">Today</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.avatar} alt="User" />
                  <AvatarFallback>U1</AvatarFallback>
                  </Avatar>
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                </div>
                <span className="text-xs text-slate-500">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <FilterPopover
        isOpen={filterPopoverOpen}
        position={filterButtonPosition}
        onClose={() => setFilterPopoverOpen(false)}
        onFilter={handleFilter}
        onClear={handleClearFilters}
      />
    </div>
    </>
  )
}

const fileData = [
  {
    name: "WEGVOERING.pdf",
    type: "Financial Invoice",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "MAY 01, 2024",
    size: "68K 26/27MB",
  },
  {
    name: "UTR.pdf",
    type: "Customs Import",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "JUN 15, 2024",
  },
  {
    name: "UTR-PROVISIONAL",
    type: "Customs duties",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "DEC 14, 2024",
  },
  {
    name: "Gasmeet_rapport.png",
    type: "Financial Invoice",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "SEP 23, 2024",
  },
  {
    name: "x.png",
    type: "Customs duties",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "JAN 03, 2024",
  },
  {
    name: "IMCR001_Bill.pdf",
    type: "Gas measurement",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "MAR 11, 2024",
  },
  {
    name: "Gasmeet_rapport.png",
    type: "Other",
    shipment: "SF35749",
    container: "All Containers",
    uploadedAt: "JAN 03, 2024",
  },
  {
    name: "IMCR001_Bill.pdf",
    type: "Delivery order",
    shipment: "SF35149",
    container: "All Containers",
    uploadedAt: "SEP 23, 2024",
  },
  {
    name: "3D motions. Rar",
    type: "Financial Invoice",
    shipment: "SF35149",
    container: "All Containers",
    uploadedAt: "APR 14, 2024",
  },
  {
    name: "UTR.pdf",
    type: "Packing list",
    shipment: "SF35149",
    container: "All Containers",
    uploadedAt: "JAN 03, 2024",
  },
]

const activities = [
  { user: "You", action: "added Home Icons story", time: "12:16", avatar:"https://avatar.iran.liara.run/public/34" },
  { user: "Ms. alia dost", action: "added Captions", time: "20:13", avatar:"https://avatar.iran.liara.run/public/35" },
  { user: "Akbar", action: "added File name", time: "18:04", avatar:"https://avatar.iran.liara.run/public/36" },
  { user: "You", action: "Downloaded Captions", time: "17:47", avatar:"https://avatar.iran.liara.run/public/37" },
  { user: "Sima_g", action: "added Comments", time: "15:12", avatar:"https://avatar.iran.liara.run/public/38" },
  { user: "You", action: "added Security icons", time: "15:03", avatar:"https://avatar.iran.liara.run/public/39" },
]
