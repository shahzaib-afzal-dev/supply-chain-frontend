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
  AudioLines,
  Bell,
  ChevronDown,
  ChevronRight,
  Edit,
  Equal,
  Filter,
  Flag,
  GripVertical,
  LayoutDashboard,
  LayoutGrid,
  List,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
// import ContainerTrackingTable from './ContainerTrackingTable'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import ShipmentSmallTable from '@/components/organism/shipment/ShipmentSmallTable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ShipmentDashboardGridView from '@/components/organism/shipment/ShipmentDashboardGridView'
import DashboardBoardView from '@/components/organism/shipment/DashboardBoardView'
import { useState } from 'react'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import { Label } from '@/components/ui/label'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import { Checkbox } from '@/components/ui/checkbox'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import ImportButton from '@/components/organism/Import'
import ExportButton from '@/components/organism/Export'

export default function ShipmentDashboard() {
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [columns, setColumns] = useState([
    // { id: "vendor-id", name: "Vendor ID", visible: true },
    { id: 'CONTAINER', name: 'CONTAINER Nr', visible: true },
    { id: 'BL', name: 'BL NUMBER', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'STATUS', name: 'STATUS', visible: true },
    { id: 'ETD', name: 'ETD/POL', visible: true },
    { id: 'RECIPIENT', name: 'RECIPIENT', visible: true },
    { id: 'CARRIER', name: 'CARRIER', visible: true }
  ])
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'one', name: OneSvg },
    { id: 'mearsk', name: MearskSvg },
    { id: 'cma', name: CmaSvg },
    { id: 'cosco', name: CoscoSvg },
    { id: 'kim', name: kimSvg }
  ])
    const [activeFilters, setActiveFilters] = useState([
    { id: 'REFERENCE1', name: 'REFERENCE 1' },
    { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'CONTAINER', name: 'CONTAINER Nr' },
    { id: 'BL', name: 'BL NUMBER' }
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
    const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
  }

  return (
    <div>
      <Tabs defaultValue='List' className='w-full'>
        <div className='mb-8 flex w-full justify-end lg:-mt-16'>
          <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
            <TabsTrigger
              value='List'
              className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <List className='h-3 w-3' />
              List View
            </TabsTrigger>
            <TabsTrigger
              value='Grid'
              className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <LayoutGrid className='h-3 w-3 fill-current' />
              Grid View
            </TabsTrigger>
            <TabsTrigger
              value='Board'
              className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <LayoutDashboard className='h-3 w-3 fill-current' />
              Board View
            </TabsTrigger>
          </TabsList>
        </div>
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
                <span className='pl-5'>In Shipment - Dashboard</span>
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
                <Popover>
                <PopoverTrigger asChild>
                  <Button variant='outline'>
                    <Filter className='mr-2 h-4 w-4' />
                    Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Advanced Filters</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-600'
                      >
                        + Add More Filters
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Type
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='name1'>
                              Supplier Name 1
                            </SelectItem>
                            <SelectItem value='name2'>
                              Supplier Name 2
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            REFERENCE 1
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter REFERENCE 1'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            REFERENCE 2
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter REFERENCE 2'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            CONTAINER Nr
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter CONTAINER Nr'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            BL NUMBER
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter BL NUMBER'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            STATUS
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter STATUS'
                          />
                        </div>

                      {/* Active Filters */}
                      {activeFilters.length > 0 && (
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
                            {activeFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeFilter(filter.id)}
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
                          onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button className='sideBar rounded-lg px-6 py-2 text-white'>
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isSharePopoverOpen}
                onOpenChange={setIsSharePopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button variant='outline'>
                    <Share2 className='mr-2 h-4 w-4' />
                    share
                    {/* <ChevronDown className='h-4 w-4' /> */}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Share Drive Links</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Drive
                        </Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue>
                              {/* <div className='flex items-center gap-2'>
                                <Flag className='h-4 w-4 fill-current' />
                                United State
                              </div> */}
                            </SelectValue>
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                {/* <Flag className='h-4 w-4 fill-current' /> */}
                                <Image
                                  src={googlesvg}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={onesvg}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={dropboxsvg}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />

                      {/* Action Buttons */}
                      <div
                        className='flex items-center justify-end gap-2 pt-2'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isMenuPopoverOpen}
                onOpenChange={setIsMenuPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button variant='outline'>
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Customize</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsMenuPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          TITLE
                        </Label>
                        <input
                          className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                          placeholder='My Reminders'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW TAB
                        </Label>
                        {[
                          'By Events',
                          'With Dates',
                          'Assigned by Me',
                          'By Type',
                          'By Location',
                          'By Reference 1',
                          'By Reference 2',
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY REFERENCES
                        </Label>
                        {['By Material', 'By Container Nr', 'By BL Number'].map(
                          (val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY Columns
                        </Label>
                        {[
                          'By ETD/POL',
                          'By ETA/POD',
                          'By RECIPIENT',
                          'By CARRIER',
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>

                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />

                      {/* Action Buttons */}
                      <div className='flex items-center justify-end pt-0'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsMenuPopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              </div>
            </div>
          </header>

          {/* Toolbar */}
          <div className='element flex flex-col items-center justify-between overflow-scroll border-b p-4 sm:flex-row'>
            <div className='flex w-full flex-col items-center gap-4 sm:flex-row'>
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
                {/* <div className='relative'>
                <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <Button variant='outline' className='pl-8'>
                  Add Shipments
                </Button>
              </div> */}
                <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                  <PopoverTrigger asChild>
                    <Button variant='outline'>
                      <Edit className='mr-1 h-4 w-4' />
                      Add Shipments
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className='productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96'
                    align='center'
                  >
                    <div className='p-4'>
                      <div className='mb-6 flex items-center justify-between'>
                        <h3 className='font-semibold'>Add Shipments</h3>
                        <Button
                          variant='link'
                          className='h-auto p-0 text-sm text-blue-950'
                          onClick={() => setIsPopoverOpen(false)}
                        >
                          <X className='h-4 w-4' />
                        </Button>
                      </div>

                      <div className='space-y-4'>
                        {/* Filter By Name */}
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            REFERENCE 1
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter REFERENCE 1'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            REFERENCE 2
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter REFERENCE 2'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            CONTAINER Nr
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter CONTAINER Nr'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            BL NUMBER
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter BL NUMBER'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            STATUS
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter STATUS'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            ETD/POL
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter ETD/POL'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            ETA/POD
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter ETA/POD'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            RECIPIENT
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter RECIPIENT'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            CARRIER
                          </Label>
                          <input
                            className='w-full rounded-lg bg-white p-2 pl-4'
                            placeholder='Enter CARRIER'
                          />
                        </div>
                        <Image
                          src={HorizrontalLine}
                          alt=''
                          className='h-1 w-full text-gray-800'
                        />
                        {/* Action Buttons */}
                        <div className='flex items-center justify-between pt-0'>
                          <Button
                            className='sideBar w-full rounded-lg px-6 py-2 text-white'
                            onClick={() => setIsPopoverOpen(false)}
                          >
                            Save & Continue
                          </Button>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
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
                <Popover
                  open={isETAPopoverOpen}
                  onOpenChange={setIsETAPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <Button variant='outline'>
                      {/* <Filter className="mr-2 h-4 w-4" /> */}
                      Filter by ETA
                      <ChevronDown className='h-4 w-4' />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                    align='center'
                  >
                    <div className='p-4'>
                      <div className='mb-6 flex items-center justify-between'>
                        <h3 className='font-semibold'>Filter by ETA</h3>
                        <Button
                          variant='link'
                          className='h-auto p-0 text-sm text-blue-950'
                          onClick={() => setIsETAPopoverOpen(false)}
                        >
                          <X />
                        </Button>
                      </div>

                      <div className='space-y-4'>
                        <div className='flex justify-between'>
                          <div>
                            <Label className='mb-2 block text-sm font-medium'>
                              Sender
                            </Label>
                            <Select defaultValue='us'>
                              <SelectTrigger className='rounded-lg bg-white'>
                                <SelectValue></SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value='us'>
                                  <div className='flex items-center gap-2'>
                                    DE, Frankfurt
                                  </div>
                                </SelectItem>
                                <SelectItem value='uk'>
                                  <div className='flex items-center gap-2'>
                                    NL, Rotterdam
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className='mb-2 block text-sm font-medium'>
                              Recipient
                            </Label>
                            <Select defaultValue='us'>
                              <SelectTrigger className='rounded-lg bg-white'>
                                <SelectValue></SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value='us'>
                                  <div className='flex items-center gap-2'>
                                    NL, Rotterdam
                                  </div>
                                </SelectItem>
                                <SelectItem value='ch'>
                                  <div className='flex items-center gap-2'>
                                    DE, Frankfurt
                                  </div>
                                </SelectItem>
                                <SelectItem value='uk'>
                                  <div className='flex items-center gap-2'>
                                    United Kingdom
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Active Filters */}
                        {activeMaturityFilters.length > 0 && (
                          <div className='border-t border-gray-300 pt-1'>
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
                            onClick={() => setIsETAPopoverOpen(false)}
                          >
                            Apply Filters
                          </Button>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
                <Popover
                  open={isPODPopoverOpen}
                  onOpenChange={setIsPODPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <Button variant='outline'>
                      {/* <Filter className="mr-2 h-4 w-4" /> */}
                      Filter by POD
                      <ChevronDown className='h-4 w-4' />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                    align='center'
                  >
                    <div className='p-4'>
                      <div className='mb-6 flex items-center justify-between'>
                        <h3 className='font-semibold'>Filter by POD</h3>
                        <Button
                          variant='link'
                          className='h-auto p-0 text-sm text-blue-950'
                          onClick={() => setIsPODPopoverOpen(false)}
                        >
                          <X />
                        </Button>
                      </div>

                      <div className='space-y-4'>
                        <div className='flex justify-between'>
                          <div>
                            <Label className='mb-2 block text-sm font-medium'>
                              Sender
                            </Label>
                            <Select defaultValue='us'>
                              <SelectTrigger className='rounded-lg bg-white'>
                                <SelectValue></SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value='us'>
                                  <div className='flex items-center gap-2'>
                                    DE, Frankfurt
                                  </div>
                                </SelectItem>
                                <SelectItem value='uk'>
                                  <div className='flex items-center gap-2'>
                                    NL, Rotterdam
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className='mb-2 block text-sm font-medium'>
                              Recipient
                            </Label>
                            <Select defaultValue='us'>
                              <SelectTrigger className='rounded-lg bg-white'>
                                <SelectValue></SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value='us'>
                                  <div className='flex items-center gap-2'>
                                    NL, Rotterdam
                                  </div>
                                </SelectItem>
                                <SelectItem value='ch'>
                                  <div className='flex items-center gap-2'>
                                    DE, Frankfurt
                                  </div>
                                </SelectItem>
                                <SelectItem value='uk'>
                                  <div className='flex items-center gap-2'>
                                    United Kingdom
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        {/* Active Filters */}
                        {activeMaturityFilters.length > 0 && (
                          <div className='border-t border-gray-300 pt-1'>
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
                            onClick={() => setIsPODPopoverOpen(false)}
                          >
                            Apply Filters
                          </Button>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <Select defaultValue='us'>
                  <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
                    <SelectValue></SelectValue>
                  </SelectTrigger>
                  <SelectContent className='productdevelopmentpopup'>
                    <SelectItem value='us'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        United State
                      </div>
                    </SelectItem>
                    <SelectItem value='ch'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        China
                      </div>
                    </SelectItem>
                    <SelectItem value='ca'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        Canada
                      </div>
                    </SelectItem>
                    <SelectItem value='gr'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        Germany
                      </div>
                    </SelectItem>
                    <SelectItem value='uk'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        United Kingdom
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='flex gap-2 md:ml-auto'>
                <ImportButton />
                <ExportButton />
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

        <TabsContent value='List'>
          <ShipmentSmallTable activeTransport='all' />
          <ShipmentSmallTable activeTransport='ocean' />
          <ShipmentSmallTable activeTransport='rail' />
          <ShipmentSmallTable activeTransport='air' />
        </TabsContent>
        <TabsContent value='Grid'>
          <ShipmentDashboardGridView />
        </TabsContent>
        <TabsContent value='Board'>
          <DashboardBoardView />
        </TabsContent>
      </Tabs>
    </div>
  )
}
