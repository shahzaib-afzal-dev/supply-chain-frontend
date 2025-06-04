import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import {
  AudioLines,
  Bell,
  ChevronDown,
  ChevronRight,
  Edit,
  FileDown,
  FileUp,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
// import ContainerTrackingTable from './ContainerTrackingTable'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import { useState } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'

export default function ItemManagementHeader() {
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [columns, setColumns] = useState([
    // { id: "vendor-id", name: "Vendor ID", visible: true },
    { id: 'MATNR', name: 'MATNR', visible: true },
    { id: 'LAEDA', name: 'LAEDA', visible: true },
    { id: 'ACTIONS', name: 'ACTIONS', visible: true },
    { id: 'LVORM', name: 'LVORM', visible: true },
    { id: 'MTART', name: 'MTART', visible: true },
    { id: 'MATKL', name: 'MATKL', visible: true }
  ])
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'one', name: OneSvg },
    { id: 'mearsk', name: MearskSvg },
    { id: 'cma', name: CmaSvg },
    { id: 'cosco', name: CoscoSvg },
    { id: 'kim', name: kimSvg }
  ])
  const removeMaturotyFilter = (filterId: string) => {
    setMaturityFilters(
      activeMaturityFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(
      columns.map(col =>
        col.id === columnId ? { ...col, visible: !col.visible } : col
      )
    )
  }
  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
        name: newColumnName,
        visible: true
      }
      setColumns([...columns, newColumn])
      setNewColumnName('')
      setShowAddInput(false)
    }
  }
  const removeColumn = (columnId: string) => {
    setColumns(columns.filter(col => col.id !== columnId))
  }
  return (
    <div>
      <Image src={MapImage3} alt='Map' className='w-full rounded-3xl' />

      <div className='sideBar mb-8 mt-4 w-full rounded-xl'>
        {/* Header */}
        <header className='element flex flex-col items-center justify-between gap-2 overflow-scroll p-4 sm:flex-row'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            {/* <div className='flex items-center gap-2'>
              <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
              <ChevronRight className='h-4 w-4 text-muted-foreground' />
            </div> */}
            <div className='relative flex items-center gap-2 whitespace-nowrap rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='pl-5'>Item - Dashboard</span>
            </div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <input
                className='rounded-full p-2 pl-9'
                placeholder='Search by keyword'
                type='search'
              />
            </div>
          </div>
          <div className='flex flex-col items-center gap-1 sm:flex-row'>
            <div className='flex gap-1'>
              <Button size='icon' variant='outline'>
                <Bell className='h-5 w-5' />
              </Button>
              <Select defaultValue='100'>
                <SelectTrigger className='w-[130px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1'>
                <SelectTrigger className='w-[100px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>1 Page</SelectItem>
                  <SelectItem value='2'>2 Page</SelectItem>
                  <SelectItem value='3'>3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-1'>
              <Button variant='outline'>
                <Filter className='mr-2 h-4 w-4' />
                Filter
              </Button>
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
        <div className='element flex flex-col items-center justify-between overflow-scroll border-b p-4 sm:flex-row'>
          <div className='flex w-full flex-col items-center gap-4 sm:flex-row'>
            {/* <Button variant='outline' className='gap-2'>
              <Table2 className='h-4 w-4' />
              Select Columns
            </Button> */}
            <Popover
              open={isColumnPopoverOpen}
              onOpenChange={setIsColumnPopoverOpen}
            >
              <PopoverTrigger asChild>
                <Button variant='outline' className='gap-2'>
                  <Table2 className='h-4 w-4' />
                  Select Columns
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                align='start'
              >
                <div className='p-4'>
                  <div className='mb-4 flex items-center justify-between'>
                    <h3 className='font-semibold'>Displayed columns</h3>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='h-6 w-6 rounded-full'
                      onClick={() => setIsColumnPopoverOpen(false)}
                    >
                      <X className='h-4 w-4 text-[#012F53]' />
                    </Button>
                  </div>

                  <div className='space-y-2'>
                    {columns.map(column => (
                      <div key={column.id}>
                        <Image
                          src={HorizrontalLine}
                          alt=''
                          className='mb-1 h-1 w-full text-gray-800'
                        />
                        <div
                          key={column.id}
                          className={
                            `flex cursor-pointer items-center space-x-3 rounded bg-transparent p-1`
                            // ${column.visible ? "bg-white" : "bg-gray-300  opacity-60"}
                          }
                          onClick={() => toggleColumnVisibility(column.id)}
                        >
                          <GripVertical className='h-4 w-4' />
                          <Label
                            className={`flex-1 cursor-pointer text-sm font-medium ${
                              column.visible
                                ? 'text-[#012F53]'
                                : 'text-gray-500'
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
                            variant='ghost'
                            size='icon'
                            className='h-6 w-6 hover:bg-red-100'
                            onClick={e => {
                              e.stopPropagation()
                              removeColumn(column.id)
                            }}
                          >
                            <X className='h-3 w-3 text-[#012F53]' />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <div className='pt-2'>
                      {showAddInput ? (
                        <div className='flex gap-3'>
                          <input
                            value={newColumnName}
                            onChange={e => setNewColumnName(e.target.value)}
                            placeholder='Enter column name'
                            className='rounded-md bg-white px-2 text-sm'
                            // onKeyPress={(e) => e.key === "Enter" && addNewColumn()}
                          />
                          <Button
                            size='sm'
                            onClick={addNewColumn}
                            disabled={!newColumnName.trim()}
                          >
                            <Plus className='h-3 w-3' />
                          </Button>
                          <Button
                            size='sm'
                            variant='outline'
                            onClick={() => {
                              setShowAddInput(false)
                              setNewColumnName('')
                            }}
                          >
                            <X className='h-3 w-3' />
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
                          variant='outline'
                          className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
                          onClick={() => setShowAddInput(true)}
                        >
                          <div className='flex items-center gap-2'>
                            <Plus className='h-4 w-4' />
                            <span>Add column</span>
                          </div>
                          <ChevronRight className='h-4 w-4' />
                        </Button>
                      )}
                    </div>

                    <div className='flex justify-end gap-1 pt-6'>
                      <Button
                        // variant="outline"
                        size='sm'
                        className='rounded-full border-gray-300 bg-transparent px-6 py-2 text-gray-700 hover:shadow-none'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        size='sm'
                        className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Apply Filter
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <div className='flex flex-col gap-1 sm:flex-row'>
              <div className='relative'>
                <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <Button variant='outline' className='pl-8'>
                  Add Item
                </Button>
              </div>
              {/* <Select>
                <SelectTrigger className='w-[150px] bg-white'>
                  <SelectValue placeholder='Filter By Carrier' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Category 1</SelectItem>
                  <SelectItem value='cat2'>Category 2</SelectItem>
                </SelectContent>
              </Select> */}
              <Popover
                open={isCarrierPopoverOpen}
                onOpenChange={setIsCarrierPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button variant='outline'>
                    {/* <Filter className="mr-2 h-4 w-4" /> */}
                    Filter By Carrier
                    <ChevronDown className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter By Carrier</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsCarrierPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select CARRIER
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            {activeMaturityFilters.map((item, index) => (
                              <SelectItem key={index} value={item.id}>
                                <Image src={item.name} alt='img' />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Active Filters */}
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine}
                            alt=''
                            className='mb-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeMaturityFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>
                                  <Image src={filter.name} alt='' />
                                </span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() =>
                                    removeMaturotyFilter(filter.id)
                                  }
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={() => setIsCarrierPopoverOpen(false)}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By ETA' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='brand1'>Brand 1</SelectItem>
                  <SelectItem value='brand2'>Brand 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By POD' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Category 1</SelectItem>
                  <SelectItem value='cat2'>Category 2</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue='us'>
                <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
                  <SelectValue>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* <div className='flex gap-2 md:ml-auto'>
              <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
                <FileDown className='mr-2 h-4 w-4' />
                Import
              </Button>
              <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
                <FileUp className='mr-2 h-4 w-4' />
                Export
              </Button>
            </div> */}
            <div className='flex gap-2 md:ml-auto'>
              <Button className='importExportBtn text-blue-950'>
                <FileDown className='mr-2 h-4 w-4' />
                Import
              </Button>
              <Button className='importExportBtn text-blue-950'>
                <FileUp className='mr-2 h-4 w-4' />
                Export
              </Button>
            </div>
            {/* <div className='relative'>
            <FileSymlink className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-950 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              Add Shipments
            </Button>
          </div> */}
          </div>
        </div>

        {/* <ContainerTrackingTable /> */}
      </div>
    </div>
  )
}
