'use client'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
  } from '@/components/ui/select'
  import { Button } from '@/components/ui/button'
  import {
    // AlertTriangle,
    AudioLines,
    Bell,
    Calendar,
    ChevronDown,
    ChevronRight,
    Edit,
    FileDown,
    FileUp,
    Filter,
    Flag,
    GripVertical,
    MapPin,
    MoreHorizontal,
    Plus,
    Search,
    Share2,
    Table2,
    Trash2,
    X,
  } from 'lucide-react'
  // import ContainerTrackingTable from './ContainerTrackingTable'
  import MapImage3 from '@/assets/shipment/MapImage3.png'
  import Image from 'next/image'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { useState } from 'react'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'

export default function SupplierDatabaseHeader() {
    const [columns, setColumns] = useState([
    { id: "vendor-id", name: "Vendor ID", visible: true },
    { id: "vendor", name: "Vendor", visible: true },
    { id: "contact-name", name: "Contact Name", visible: true },
    { id: "contact-email", name: "Contact Email", visible: true },
    { id: "contact-number", name: "Contact Number", visible: true },
    { id: "address", name: "Address", visible: true },
    { id: "category", name: "Category", visible: true },
    { id: "country", name: "Country", visible: true },
    { id: "additional-info", name: "Additional Information", visible: true },
  ])
  const [newColumnName, setNewColumnName] = useState("")
   const [showAddInput, setShowAddInput] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
    // Filter states
  const [activeFilters, setActiveFilters] = useState([
    { id: "address", name: "By Address" },
    { id: "contact", name: "By Contact" },
    { id: "id", name: "By ID" },
    { id: "country", name: "By Country" },
  ])
    const toggleColumnVisibility = (columnId: string) => {
    setColumns(columns.map((col) => (col.id === columnId ? { ...col, visible: !col.visible } : col)))
  }

  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, "-"),
        name: newColumnName,
        visible: true,
      }
      setColumns([...columns, newColumn])
      setNewColumnName("")
      setShowAddInput(false)
    }
  }
  const removeColumn = (columnId: string) => {
    setColumns(columns.filter((col) => col.id !== columnId))
  }
    const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter((filter) => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
  }
  return (
    <div>
        <Image src={MapImage3} alt='Map' className='w-full rounded-3xl'/>
      
      <div className='w-full mt-4 mb-8 rounded-xl sideBar'>
        {/* Header */}
        <header className='flex flex-col sm:flex-row gap-2 items-center justify-between p-4 overflow-scroll element'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            {/* <div className='flex items-center gap-2'>
              <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
              <ChevronRight className='h-4 w-4 text-muted-foreground' />
            </div> */}
            <div className='relative flex items-center gap-2 whitespace-nowrap rounded-lg bg-white p-2 px-3 text-sm text-muted-foreground'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='pl-5'>Supplier Database</span>
            </div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <input
                className='rounded-full p-2 pl-9'
                placeholder='Search by keyword'
                type='search'
              />
            </div>
            <Select defaultValue='us'>
                <SelectTrigger className='w-[150px] rounded-full bg-white'>
                  <SelectValue>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
          </div>
          <div className='flex flex-col items-center gap-1 sm:flex-row'>
            <div className='flex gap-1'>
            <Button size='icon' variant='outline'>
              <Bell className='h-5 w-5' />
            </Button>
            <Select defaultValue='100'>
              <SelectTrigger className='w-[130px] '>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup'>
                <SelectItem value='50'>50 Per Page</SelectItem>
                <SelectItem value='100'>100 Per Page</SelectItem>
                <SelectItem value='200'>200 Per Page</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue='1'>
              <SelectTrigger className='w-[100px]'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup'>
                <SelectItem value='1'>1 Page</SelectItem>
                <SelectItem value='2'>2 Page</SelectItem>
                <SelectItem value='3'>3 Page</SelectItem>
              </SelectContent>
            </Select>
            </div>
            <div className='flex gap-1'>
            {/* <Button variant='outline'>
              <Filter className='mr-2 h-4 w-4' />
              Filter
            </Button> */}
            <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="md:w-96 w-80 p-0 productdevelopmentpopup text-[#012F53]" align="center">
                  <div className=" p-4">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-semibold ">Advanced Filters</h3>
                      <Button variant="link" className="text-blue-600 p-0 h-auto text-sm">
                        + Add More Filters
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {/* Filter By Name */}
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Filter By Name</Label>
                        <Select>
                          <SelectTrigger className="bg-white rounded-lg">
                            <SelectValue placeholder="Select" />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="name1">Supplier Name 1</SelectItem>
                            <SelectItem value="name2">Supplier Name 2</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Filter By ID */}
                      <div>
                        <Label className="text-sm font-medium  mb-2 block">Filter By ID</Label>
                        <Select>
                          <SelectTrigger className="bg-white rounded-lg">
                            <SelectValue placeholder="Select" />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="id1">ID-001</SelectItem>
                            <SelectItem value="id2">ID-002</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Filter By Contact */}
                      <div>
                        <Label className="text-sm font-medium  mb-2 block">Filter By Contact</Label>
                        <Select>
                          <SelectTrigger className="bg-white rounded-lg">
                            <SelectValue placeholder="Select" />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contact1">Contact 1</SelectItem>
                            <SelectItem value="contact2">Contact 2</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Filter By Address */}
                      <div>
                        <Label className="text-sm font-medium  mb-2 block">Filter By Address</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                          <input className="bg-white w-full rounded-lg p-2 pl-10" placeholder="Address" />
                          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        </div>
                      </div>

                      {/* Filter By Date */}
                      <div>
                        <Label className="text-sm font-medium  mb-2 block">Filter By Date</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                          <input className="bg-white w-full p-2 rounded-lg pl-10" placeholder="23 Jan, 2025" />
                          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        </div>
                      </div>

                      {/* Filter By Country */}
                      <div>
                        <Label className="text-sm font-medium mb-2 block">Filter By Country</Label>
                        <Select defaultValue="us">
                          <SelectTrigger className="bg-white rounded-lg">
                            <SelectValue>
                              <div className="flex items-center gap-2">
                                <Flag className="h-4 w-4 fill-current" />
                                United State
                              </div>
                            </SelectValue>
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="us">
                              <div className="flex items-center gap-2">
                                <Flag className="h-4 w-4 fill-current" />
                                United State
                              </div>
                            </SelectItem>
                            <SelectItem value="uk">
                              <div className="flex items-center gap-2">
                                <Flag className="h-4 w-4 fill-current" />
                                United Kingdom
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Active Filters */}
                      {activeFilters.length > 0 && (
                        <div className="pt-1 border-t border-gray-300">
                          <Image src={HorizrontalLine} alt='' className='w-full text-gray-800 mb-4 h-1 '/>
                          <Label className="text-sm font-medium  mb-3 block">Active Filters</Label>
                          <div className="flex flex-wrap gap-2">
                            {activeFilters.map((filter) => (
                              <div
                                key={filter.id}
                                className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-4 w-4 hover:bg-blue-200 rounded-full"
                                  onClick={() => removeFilter(filter.id)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image src={HorizrontalLine} alt='' className='w-full text-gray-800 mt-4 h-1 '/>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex justify-between items-center pt-6">
                        <Button
                          variant="link"
                          className="text-red-600 p-0 h-auto text-sm flex items-center gap-1"
                          onClick={clearAllFilters}
                        >
                          <Trash2 className="h-4 w-4" />
                          Clear All Filters
                        </Button>
                        <Button className="sideBar  text-white px-6 py-2 rounded-lg">
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            <Button variant='outline'>
              <Share2 className='mr-2 h-4 w-4' />
              Share
            </Button>
            <Button size='icon' variant='outline'>
              <MoreHorizontal className='h-4 w-4' />
            </Button>
            </div>
          </div>
        </header>

        {/* Toolbar */}
        <div className='flex flex-col items-center justify-between border-b p-4 sm:flex-row overflow-scroll element'>
          <div className='flex flex-col items-center w-full gap-4 sm:flex-row'>
            {/* <Button variant='outline' className='gap-2'>
              <Table2 className='h-4 w-4' />
              Select Columns
            </Button> */}
            {/* <div className='relative'>
            <Search className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              MultiSearch
            </Button>
            </div> */}
            <Popover open={isColumnPopoverOpen} onOpenChange={setIsColumnPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Table2 className="h-4 w-4" />
                  Select Columns
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 productdevelopmentpopup text-[#012F53]" align="start">
                <div className=" p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold ">Displayed columns</h3>
                    <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={()=>setIsColumnPopoverOpen(false)}>
                      <X className="h-4 w-4 text-[#012F53]" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {columns.map((column) => (
                      <div key={column.id}>
                      <Image src={HorizrontalLine} alt='' className='w-full text-gray-800 mb-1 h-1 '/>
                      <div
                        key={column.id}
                        className={`flex items-center space-x-3 p-1 rounded cursor-pointer bg-transparent`
                        // ${column.visible ? "bg-white" : "bg-gray-300  opacity-60"}
                      }
                        onClick={() => toggleColumnVisibility(column.id)}
                      >
                        <GripVertical className="h-4 w-4 " />
                        <Label
                          className={`text-sm font-medium flex-1 cursor-pointer ${
                            column.visible ? "text-[#012F53]" : "text-gray-500"
                          }`}
                        >
                          {column.name}
                        </Label>
                        {/* <div
                          className={`w-3 h-3 rounded-full border-2 ${
                            column.visible ? "bg-blue-600 border-blue-600" : "border-gray-400"
                          }`}
                        /> */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 hover:bg-red-100"
                          onClick={(e) => {
                            e.stopPropagation()
                            removeColumn(column.id)
                          }}
                        >
                          <X className="h-3 w-3 text-[#012F53]" />
                        </Button>
                      </div>
                      </div>
                    ))}

                    <div className="pt-2">
                      {showAddInput ? (
                        <div className="flex gap-3">
                          <input
                            value={newColumnName}
                            onChange={(e) => setNewColumnName(e.target.value)}
                            placeholder="Enter column name"
                            className="text-sm bg-white rounded-md px-2"
                            // onKeyPress={(e) => e.key === "Enter" && addNewColumn()}
                          />
                          <Button size="sm" onClick={addNewColumn} disabled={!newColumnName.trim()}>
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddInput(false)
                              setNewColumnName("")
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        // <Button
                        //   variant="outline"
                        //   className="p-2 w-full h-auto bg-gray-100 text-sm"
                        //   onClick={() => setShowAddInput(true)}
                        // >
                        //   <div className='flex gap-10 items-center'> + Add column <ChevronRight/> </div>
                        // </Button>
                         <Button
                          variant="outline"
                          className="w-full h-10  bg-[#FFFFFF24] shadow-sm border-blue-200 text-[#012F53] hover:shadow-lg rounded-lg flex items-center justify-between px-4"
                          onClick={() => setShowAddInput(true)}
                        >
                          <div className="flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            <span>Add column</span>
                          </div>
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="flex justify-end gap-1 pt-6">
                      <Button
                        // variant="outline"
                        size="sm"
                        className="bg-transparent hover:shadow-none border-gray-300 text-gray-700  px-6 py-2 rounded-full"
                        onClick={()=>setIsColumnPopoverOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button size="sm" className="bg-blue-950 hover:bg-blue-950 text-white px-6 py-2 rounded-full" onClick={()=>setIsColumnPopoverOpen(false)}>
                        Apply Filter
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <div className='flex flex-col gap-1 sm:flex-row'>
              {/* <div className='relative'>
                <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <Button variant='outline' className='pl-8'>
                Category
                </Button>
              </div> */}
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Edit className="h-4 w-4" />
                    Category
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-0 element productdevelopmentpopup overflow-y-scroll  rounded-xl border-2 border-white shadow-lg " align="end">
                  <div className=" p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[#012F53]">Add Category Filter</h3>
                      <Button onClick={()=>setIsPopoverOpen(false)} variant="ghost" size="icon" className="h-6 w-6">
                        <X className="h-4 w-4 text-[#012F53]" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="vendor-id" className="text-sm font-medium text-[#012F53]">
                          Vendor ID
                        </Label>
                        <input id="vendor-id" className="w-full p-2 border rounded-md text-sm" placeholder="Enter vendor ID" />
                      </div>

                      <div>
                        <Label htmlFor="category" className="text-sm font-medium text-[#012F53]">
                          Category
                        </Label>
                        <Select>
                          <SelectTrigger className="mt-1 bg-white rounded-full">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="clothing">Clothing</SelectItem>
                            <SelectItem value="food">Food & Beverages</SelectItem>
                            <SelectItem value="automotive">Automotive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="vendor-name" className="text-sm font-medium text-[#012F53]">
                            Vendor Name
                          </Label>
                          <input id="vendor-name" className="mt-1 bg-white w-32 rounded-md px-2 py-2 "  />
                        </div>
                        <div>
                          <Label htmlFor="vendor-contact" className="text-sm font-medium text-[#012F53]">
                            Vendor Contact
                          </Label>
                          <input id="vendor-contact" className="mt-1 bg-white w-32 rounded-md px-2 py-2"  />
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox id="in-stock" className="border-[#012F53]  checked" />
                        <Label htmlFor="in-stock" className="text-sm font-medium text-[#012F53]">
                          In Stock
                        </Label>
                      </div>

                      <div className="flex justify-end gap-2 pt-2 ">
                        <Button className='bg-transparent rounded-full text-blue-950' size="sm" onClick={()=>setIsPopoverOpen(false)}>
                          Cancel
                        </Button>
                        <Button size="sm" className="sideBar rounded-full" onClick={()=>setIsPopoverOpen(false)}>
                          Apply Filter
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select>
                <SelectTrigger className='w-[150px] bg-white'>
                  <SelectValue placeholder='Filter By Priority' />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
                  <SelectItem value='cat1'><div className='flex gap-2 items-center'><Flag className='h-4 w-4 text-[#19A600] fill-current'/> Low</div> </SelectItem>
                  <SelectItem value='cat2'><div className='flex gap-2 items-center'><Flag className='h-4 w-4 text-[#D97E00] fill-current'/> Medium</div></SelectItem>
                  <SelectItem value='cat3'><div className='flex gap-2 items-center'><Flag className='h-4 w-4 text-[#BD0000] fill-current'/> High</div></SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className='flex gap-2 md:ml-auto'>
              <Button className='importExportBtn text-blue-950 '>
                <FileDown className='mr-2 h-4 w-4' />
                Import
              </Button>
              <Button className='importExportBtn text-blue-950'>
                <FileUp className='mr-2 h-4 w-4' />
                Export
              </Button>
            </div>
           
          </div>
        </div>

        
      </div>
    </div>
  )
}
