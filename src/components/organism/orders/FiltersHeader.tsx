'use client'
import React, { useState } from 'react'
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
  ChevronDown,
  ChevronRight,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  PenSquare,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import ExportButton from '../Export'
import ImportButton from '../Import'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import { Label } from '@/components/ui/label'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import BellNotificationPopover from '../BellNotification'
import { useOrderFilter } from '@/contexts/OrderFilterContext'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types'

export default function FiltersHeader() {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const { filterState, updateFilter, clearAllFilters, filteredOrders } =
    useOrderFilter()
  // type AdvancedFilterKeys = 'createdBy' | 'reference1' | 'reference2' | 'status'

  // const [advancedFilters, setAdvancedFilters] = useState({
  //   createdBy: filterState.createdBy || '',
  //   reference1: filterState.reference1 || '',
  //   reference2: filterState.reference2 || '',
  //   status: filterState.status || '',
  //   recipient: filterState.etaRecipient || '',
  //   carrier: filterState.carrier || '',
  //   brand: filterState.brand || ''
  // })

  const [advancedFilters, setAdvancedFilters] = useState({
    createdBy: filterState.createdBy || '',
    reference1: filterState.reference1 || '',
    reference2: filterState.reference2 || '',
    status: filterState.status || '',
    etaRecipient: filterState.etaRecipient || '',
    carrier: filterState.carrier || '',
    brand: filterState.brand || ''
  })
  // Function to apply all advanced filters
  // Replace the function with this (use etaRecipient key):
  const applyAdvancedFilters = () => {
    Object.entries(advancedFilters).forEach(([key, value]) => {
      updateFilter(key as keyof typeof filterState, value) // This now works since keys match FilterState
    })
    const newActive = Object.entries(advancedFilters)
      .filter(([, value]) => value.trim() !== '')
      .map(([key]) => ({ id: key.toUpperCase(), name: key.toUpperCase() }))
    setActiveFilters(newActive)
    setIsPopoverOpen(false)
  }

  // Function to clear all filters
  // Replace the function:
  const handleClearAllFilters = () => {
    setAdvancedFilters({
      createdBy: '',
      reference1: '',
      reference2: '',
      status: '',
      etaRecipient: '',
      carrier: '',
      brand: ''
    })
    setActiveFilters([])
    clearAllFilters() // From context
  }

  const purchaseOrderHeaders: Array<{
    key: keyof PurchaseOrder
    label: string
  }> = [
    { key: '_id', label: 'ID' },
    { key: 'purchaseOrderNumber', label: 'PO Number' },
    { key: 'createdBy', label: 'Created By' },
    { key: 'reference1', label: 'Reference 1' },
    { key: 'reference2', label: 'Reference 2' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    // { key: 'recipient', label: 'Recipient' },
    { key: 'carrier', label: 'Carrier' },
    { key: 'brand', label: 'Brand' },
    { key: 'createdAt', label: 'Created At' }
    // Add other PurchaseOrder fields
  ]

  // Update individual filter fields
  const handleFilterChange = (
    field: keyof typeof advancedFilters,
    value: string
  ) => {
    setAdvancedFilters(prev => ({ ...prev, [field]: value }))
  }

  const [columns, setColumns] = useState([
    { id: 'CreatedBy', name: 'Created By', visible: true },
    { id: 'Assigned', name: 'Assigned By', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'status', name: 'Status', visible: true },
    { id: 'ETD/POL', name: 'ETD/POL', visible: true },
    { id: 'RECIPIENT', name: 'RECIPIENT', visible: true },
    { id: 'CARRIER', name: 'CARRIER', visible: true },
    { id: 'Brand', name: 'Brand', visible: true }
  ])
  const [activeFilters, setActiveFilters] = useState([
    { id: 'REFERENCE1', name: 'REFERENCE 1' },
    { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'CARRIER', name: 'CARRIER' },
    { id: 'Brand', name: 'Brand' }
  ])
  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'DHL', label: 'DHL', name: OneSvg },
    { id: 'mearsk', label: 'mearsk', name: MearskSvg },
    { id: 'cma', label: 'cma', name: CmaSvg },
    { id: 'cosco', label: 'cosco', name: CoscoSvg },
    { id: 'kim', label: 'kim', name: kimSvg }
  ])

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

  // const clearAllFilters = () => {
  //   setActiveFilters([])
  // }

  const removeMaturotyFilter = (filterId: string) => {
    setMaturityFilters(
      activeMaturityFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const applyFilters = () => {
    updateFilter('carrier', activeMaturityFilters.map(f => f.id).join(','))
    setIsCarrierPopoverOpen(false)
    setIsETAPopoverOpen(false)
    setIsPODPopoverOpen(false)
  }

  return (
    <div>
      {/* <Image
        src={MapImage3 || '/placeholder.svg'}
        alt='Map'
        className='w-full rounded-3xl'
      /> */}
      <Image
        src={MapImage3}
        alt='Map'
        width={1200}
        height={600}
        quality={75}
        priority
        placeholder='blur'
        blurDataURL='/placeholder.svg'
        className='w-full rounded-3xl'
      />
      <div className='sideBar mt-4 space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        {/* Header */}
        <header className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          {/* Left Section - Main Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            {/* First Group */}
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0 text-muted-foreground' />
                <span className='truncate'>In Order - Dashboard</span>
              </Button>
              <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <input
                  className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                  placeholder='Search by keyword'
                  type='search'
                  value={filterState.searchKeyword}
                  onChange={e => updateFilter('searchKeyword', e.target.value)}
                />
              </div>
              <Select defaultValue='us'>
                <SelectTrigger className='h-10 w-full rounded-3xl bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[130px]'>
                  <SelectValue />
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
          </div>
          {/* Right Section - Action Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:ml-auto min-[640px]:flex-row'>
            <div className='flex gap-2 overflow-x-auto'>
              <div className='h-10 w-10 flex-shrink-0'>
                <BellNotificationPopover />
              </div>
              <Select defaultValue='100'>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[120px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1'>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[100px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='1'>1 Page</SelectItem>
                  <SelectItem value='2'>2 Page</SelectItem>
                  <SelectItem value='3'>3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-2 overflow-x-auto'>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Filter className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Filter</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[500px] md:w-96'
                  // className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created By
                        </Label>
                        <Select
                          value={advancedFilters.createdBy}
                          onValueChange={value =>
                            handleFilterChange('createdBy', value)
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='All Types' />
                          </SelectTrigger>
                          <SelectContent className=''>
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
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={advancedFilters.reference1}
                          onChange={e =>
                            handleFilterChange('reference1', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                          value={advancedFilters.reference2}
                          onChange={e =>
                            handleFilterChange('reference2', e.target.value)
                          }
                        />
                      </div>

                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          RECIPIENT
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter RECIPIENT'
                          value={advancedFilters.etaRecipient}
                          onChange={e =>
                            handleFilterChange('etaRecipient', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Status
                        </Label>
                        <Select
                          value={advancedFilters.status}
                          onValueChange={value =>
                            handleFilterChange(
                              'status',
                              value === 'all' ? '' : value
                            )
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select Status' />
                          </SelectTrigger>
                          <SelectContent className='productdevelopmentpopup'>
                            <SelectItem value='all'>All</SelectItem>{' '}
                            {/* Non-empty value */}
                            <SelectItem value='Open'>Open</SelectItem>
                            <SelectItem value='In Progress'>
                              In Progress
                            </SelectItem>
                            <SelectItem value='Completed'>Completed</SelectItem>
                            <SelectItem value='Rejected'>Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          CARRIER
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CARRIER'
                          value={advancedFilters.carrier}
                          onChange={e =>
                            handleFilterChange('carrier', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Brand
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Brand'
                          value={advancedFilters.brand}
                          onChange={e =>
                            handleFilterChange('brand', e.target.value)
                          }
                        />
                      </div>
                      {activeFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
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
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={handleClearAllFilters}
                          // onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyAdvancedFilters}
                        >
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
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Share2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Share</span>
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Drive
                        </Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={googlesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={onesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={dropboxsvg || '/placeholder.svg'}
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
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-end gap-2 pt-2'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsSharePopoverOpen(false)}
                        >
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
                  <Button
                    variant='outline'
                    className='h-10 w-10 flex-shrink-0 bg-white'
                  >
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
                          'Assigned to',
                          'By Type',
                          'By Location',
                          'By Status',
                          'By Created At'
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
                        {['By Reference 1', 'By Reference 2'].map(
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
                          SHOW BY AMOUNTS
                        </Label>
                        {[
                          'By RECIPIENT',
                          'By CARRIER',
                          'By Brand',
                          'By Priority'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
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
        <div className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between'>
          {/* Left Section */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Popover
                open={isColumnPopoverOpen}
                onOpenChange={setIsColumnPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <Table2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Select Columns</span>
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
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mb-1 h-1 w-full text-gray-800'
                          />
                          <div
                            className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                            onClick={() => toggleColumnVisibility(column.id)}
                          >
                            <GripVertical className='h-4 w-4' />
                            <Label
                              className={`flex-1 cursor-pointer text-sm font-medium ${column.visible ? 'text-[#012F53]' : 'text-gray-500'}`}
                            >
                              {column.name}
                            </Label>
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
                          size='sm'
                          className='rounded-full border-gray-300 bg-white px-6 py-2 text-gray-700 hover:shadow-none'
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
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <PenSquare className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Add Order</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Add Order</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        <X className='h-4 w-4' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created By
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Created By'
                          value={advancedFilters.createdBy}
                          onChange={e =>
                            handleFilterChange('createdBy', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Assigned To
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Assigned To'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Status
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Status'
                          value={advancedFilters.status}
                          onChange={e =>
                            handleFilterChange('status', e.target.value)
                          }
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
                          Priority
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Priority'
                          // value={advancedFilters.priority}
                          // onChange={e => handleFilterChange('priority', e.target.value)}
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Brand
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Brand'
                        />
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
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
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Carrier</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select CARRIER
                        </Label>
                        <div className='space-y-2'>
                          {[
                            { id: 'DHL', label: 'DHL', name: OneSvg },
                            { id: 'mearsk', label: 'Maersk', name: MearskSvg },
                            { id: 'cma', label: 'CMA', name: CmaSvg },
                            { id: 'cosco', label: 'Cosco', name: CoscoSvg },
                            { id: 'kim', label: 'Kim', name: kimSvg }
                          ].map(carrier => (
                            <div
                              key={carrier.id}
                              className='flex items-center gap-2'
                            >
                              <Checkbox
                                checked={activeMaturityFilters.some(
                                  f => f.id === carrier.id
                                )}
                                onCheckedChange={checked => {
                                  if (checked) {
                                    setMaturityFilters([
                                      ...activeMaturityFilters,
                                      {
                                        id: carrier.id,
                                        label: carrier.label,
                                        name: carrier.name
                                      }
                                    ])
                                  } else {
                                    setMaturityFilters(
                                      activeMaturityFilters.filter(
                                        f => f.id !== carrier.id
                                      )
                                    )
                                  }
                                }}
                                className='h-4 w-4'
                              />
                              <Image
                                src={carrier.name || '/placeholder.svg'}
                                alt={carrier.label}
                                width={24}
                                height={24}
                                className='h-6 w-6'
                              />
                              <Label className='text-sm'>{carrier.label}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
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
                                <Image
                                  src={filter.name || '/placeholder.svg'}
                                  alt={filter.label}
                                  width={16}
                                  height={16}
                                  className='h-4 w-4'
                                />
                                <span>{filter.label}</span>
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
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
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
                          onClick={applyFilters}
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
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by ETA</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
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
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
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
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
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
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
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
                          onClick={applyFilters}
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
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by POD</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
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
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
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
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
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
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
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
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select
                value={filterState.priority || 'all'}
                onValueChange={value => {
                  updateFilter('priority', value === 'all' ? '' : value)
                }}
              >
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'>
                  <SelectValue placeholder='Filter By Priority' />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
                  <SelectItem value='all'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-gray-500' />{' '}
                      {/* Optional: Neutral flag for "All" */}
                      All Priorities
                    </div>
                  </SelectItem>
                  <SelectItem value='p1'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#BD0000]' />
                      High
                    </div>
                  </SelectItem>
                  <SelectItem value='p2'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#D97E00]' />
                      Medium
                    </div>
                  </SelectItem>
                  <SelectItem value='p3'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#19A600]' />
                      Low
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* Right Section */}
          <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
            <ImportButton />
            <ExportButton<PurchaseOrder>
              data={filteredOrders || []}
              headers={purchaseOrderHeaders}
              fileName={`orders_export_${new Date().toISOString().split('T')[0]}.csv`}
              disabled={!filteredOrders || filteredOrders.length === 0}
            />
            {/* <ExportButton /> */}
          </div>
        </div>
      </div>
    </div>
  )
}
