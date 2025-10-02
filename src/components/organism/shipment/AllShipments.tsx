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
  ChartNoAxesGantt,
  ChevronDown,
  ChevronRight,
  CirclePlus,
  Edit,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  Plane,
  Plus,
  RefreshCcw,
  Search,
  Share2,
  Ship,
  Table2,
  Train,
  Trash2,
  X
} from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import ContainerTrackingTable from './ContainerTrackingTable'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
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
import { useShipmentFilter } from '@/contexts/ShipmentFilterContext'

type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentDashboard() {
  const { filterState, updateFilter, clearAdvancedFilters } = useShipmentFilter()
  const [localFilters, setLocalFilters] = useState<{
    status: '' | 'pending' | 'in_transit' | 'delivered' | 'cancelled'
    carrier: string
    reference1: string
    reference2: string
    containerNr: string
    blNumber: string
    etaSender: string
    etaRecipient: string
    podSender: string
    podRecipient: string
  }>({
    status: filterState.status || '',
    carrier: filterState.carrier || '',
    reference1: filterState.reference1 || '',
    reference2: filterState.reference2 || '',
    containerNr: filterState.containerNr || '',
    blNumber: filterState.blNumber || '',
    etaSender: filterState.etaSender || '',
    etaRecipient: filterState.etaRecipient || '',
    podSender: filterState.podSender || '',
    podRecipient: filterState.podRecipient || ''
  })

  const advancedKeys = [
    'status',
    'carrier',
    'reference1',
    'reference2',
    'containerNr',
    'blNumber',
    'etaSender',
    'etaRecipient',
    'podSender',
    'podRecipient'
  ]
  const activeAdvancedFilters = advancedKeys
    .filter(k => filterState[k as keyof typeof filterState])
    .map(k => ({
      id: k.toUpperCase(),
      name: `${k.toUpperCase()}: ${filterState[k as keyof typeof filterState]}`
    }))

  const [columns, setColumns] = useState([
    { id: 'CONTAINER', name: 'CONTAINER Nr', visible: true },
    { id: 'BL', name: 'BL NUMBER', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'STATUS', name: 'STATUS', visible: true },
    { id: 'ETD', name: 'ETD/POL', visible: true },
    { id: 'RECIPIENT', name: 'RECIPIENT', visible: true },
    { id: 'CARRIER', name: 'CARRIER', visible: true }
  ])

  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'one', name: OneSvg },
    { id: 'mearsk', name: MearskSvg },
    { id: 'cma', name: CmaSvg },
    { id: 'cosco', name: CoscoSvg },
    { id: 'kim', name: kimSvg }
  ])

  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)

  const removeMaturityFilter = (filterId: string) => {
    setMaturityFilters(activeMaturityFilters.filter(filter => filter.id !== filterId))
    setLocalFilters(prev => ({ ...prev, carrier: '' }))
    updateFilter('carrier', '')
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
    setLocalFilters(prev => ({ ...prev, carrier: '' }))
    updateFilter('carrier', '')
  }

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(columns.map(col => col.id === columnId ? { ...col, visible: !col.visible } : col))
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

  const applyFilters = () => {
    Object.entries(localFilters).forEach(([key, value]) => {
      updateFilter(key as keyof typeof filterState, value)
    })
    setIsCarrierPopoverOpen(false)
    setIsETAPopoverOpen(false)
    setIsPODPopoverOpen(false)
    setIsPopoverOpen(false)
  }

  const [activeType, setActiveType] = useState<TransportType>('all')

  const buttons = [
    { type: 'all', label: 'All Types', icon: CirclePlus },
    { type: 'ocean', label: 'Ocean', icon: Ship },
    { type: 'rail', label: 'Rail', icon: Train },
    { type: 'air', label: 'Air', icon: Plane },
    { type: 'lcl', label: 'LCL', icon: RefreshCcw },
    { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
  ] as const

  return (
    <div>
      <Image
        src={MapImage3 || '/placeholder.svg'}
        alt='Map'
        width={1200}
        height={600}
        quality={75}
        priority
        placeholder="blur"
        blurDataURL="/placeholder.svg"
        className='w-full rounded-3xl'
      />
      <div className='mb-4 mt-4 items-center justify-end md:flex'>
        <div className='flex flex-col gap-1 border bg-white px-2 shadow-md md:flex-row md:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <Button
              key={type}
              className={`rounded-full px-6 ${
                activeType === type ? 'bg-[#002B49] text-white' : 'bg-white text-blue-900'
              } ${type !== 'road' ? 'border-r' : ''}`}
              onClick={() => {
                setActiveType(type)
                updateFilter('transportType', type)
              }}
            >
              <Icon className='mr-2 h-4 w-4' />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className='w-full rounded-xl bg-blue-50'>
        <header className='flex flex-col items-center justify-between gap-1 border-b p-4 md:flex-row'>
          <div className='flex flex-col items-center gap-4 md:flex-row'>
            <div className='flex items-center gap-2'>
              <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
              <ChevronRight className='h-4 w-4 text-muted-foreground' />
            </div>
            <div className='relative flex items-center gap-2 rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='pl-5'>In Shipment - Dashboard</span>
            </div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <input
                className='rounded-full p-2 pl-9'
                placeholder='Search by keyword'
                type='search'
                value={filterState.searchKeyword || ''}
                onChange={(e) => updateFilter('searchKeyword', e.target.value)}
              />
            </div>
          </div>
          <div className='flex flex-col items-center gap-1 md:flex-row'>
            <div className='flex gap-1'>
              <Button size='icon' variant='outline'>
                <Bell className='h-5 w-5' />
              </Button>
              <Select defaultValue='100' onValueChange={(value) => updateFilter('perPage', value)}>
                <SelectTrigger className='w-[130px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1' onValueChange={(value) => updateFilter('page', value)}>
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
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Select Status</Label>
                        <Select
                          value={localFilters.status}
                          onValueChange={(value) =>
                            setLocalFilters(prev => ({ ...prev, status: value as '' | 'pending' | 'in_transit' | 'delivered' | 'cancelled' }))
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='pending'>Pending</SelectItem>
                            <SelectItem value='in_transit'>In Transit</SelectItem>
                            <SelectItem value='delivered'>Delivered</SelectItem>
                            <SelectItem value='cancelled'>Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>REFERENCE 1</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter REFERENCE 1'
                          value={localFilters.reference1}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, reference1: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>REFERENCE 2</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter REFERENCE 2'
                          value={localFilters.reference2}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, reference2: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>CONTAINER Nr</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CONTAINER Nr'
                          value={localFilters.containerNr}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, containerNr: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>BL NUMBER</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BL NUMBER'
                          value={localFilters.blNumber}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, blNumber: e.target.value }))
                          }
                        />
                      </div>
                      {activeAdvancedFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            width={384}
                            height={1}
                            className='mb-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>Active Filters</Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeAdvancedFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() =>
                                    updateFilter(filter.id.toLowerCase() as keyof typeof filterState, '')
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
                            width={384}
                            height={1}
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={() => {
                            setLocalFilters({
                              status: '',
                              carrier: '',
                              reference1: '',
                              reference2: '',
                              containerNr: '',
                              blNumber: '',
                              etaSender: '',
                              etaRecipient: '',
                              podSender: '',
                              podRecipient: ''
                            })
                            clearAdvancedFilters()
                          }}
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
              <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant='outline'>
                    <Share2 className='mr-2 h-4 w-4' />
                    share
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
                        <Label className='mb-2 block text-sm font-medium'>Select Drive</Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                <Image src={googlesvg || '/placeholder.svg'} alt='' width={16} height={16} className='h-4 w-4' />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image src={onesvg || '/placeholder.svg'} alt='' width={16} height={16} className='h-4 w-4' />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image src={dropboxsvg || '/placeholder.svg'} alt='' width={16} height={16} className='h-4 w-4' />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        width={384}
                        height={1}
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
              <Popover open={isMenuPopoverOpen} onOpenChange={setIsMenuPopoverOpen}>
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>TITLE</Label>
                        <input
                          className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                          placeholder='My Reminders'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>SHOW TAB</Label>
                        {['By Events', 'With Dates', 'Assigned by Me', 'By Type', 'By Location', 'By Reference 1', 'By Reference 2'].map(
                          (val, index) => (
                            <div key={index} className='flex items-center gap-2'>
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>SHOW BY REFERENCES</Label>
                        {['By Material', 'By Container Nr', 'By BL Number'].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>SHOW BY Columns</Label>
                        {['By ETD/POL', 'By ETA/POD', 'By RECIPIENT', 'By CARRIER'].map((val, index) => (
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
                        width={384}
                        height={1}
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

        <div className='flex flex-col items-center justify-between border-b p-4 sm:flex-row'>
          <div className='flex flex-col w-full items-center gap-4 sm:flex-row'>
            <Popover open={isColumnPopoverOpen} onOpenChange={setIsColumnPopoverOpen}>
              <PopoverTrigger asChild>
                <Button className='gap-2'>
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
                          src={HorizrontalLine || '/placeholder.svg'}
                          alt=''
                          width={384}
                          height={1}
                          className='mb-1 h-1 w-full text-gray-800'
                        />
                        <div
                          className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                          onClick={() => toggleColumnVisibility(column.id)}
                        >
                          <GripVertical className='h-4 w-4' />
                          <Label
                            className={`flex-1 cursor-pointer text-sm font-medium ${
                              column.visible ? 'text-[#012F53]' : 'text-gray-500'
                            }`}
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
            <div className='flex flex-col gap-1 sm:flex-row'>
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>REFERENCE 1</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter REFERENCE 1'
                          value={localFilters.reference1}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, reference1: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>REFERENCE 2</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter REFERENCE 2'
                          value={localFilters.reference2}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, reference2: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>CONTAINER Nr</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CONTAINER Nr'
                          value={localFilters.containerNr}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, containerNr: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>BL NUMBER</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BL NUMBER'
                          value={localFilters.blNumber}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, blNumber: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>STATUS</Label>
                        <Select
                          value={localFilters.status}
                          onValueChange={(value) =>
                            setLocalFilters(prev => ({ ...prev, status: value as '' | 'pending' | 'in_transit' | 'delivered' | 'cancelled' }))
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='pending'>Pending</SelectItem>
                            <SelectItem value='in_transit'>In Transit</SelectItem>
                            <SelectItem value='delivered'>Delivered</SelectItem>
                            <SelectItem value='cancelled'>Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>ETD/POL</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter ETD/POL'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>ETA/POD</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter ETA/POD'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>RECIPIENT</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter RECIPIENT'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>CARRIER</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CARRIER'
                          value={localFilters.carrier}
                          onChange={(e) =>
                            setLocalFilters(prev => ({ ...prev, carrier: e.target.value }))
                          }
                        />
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        width={384}
                        height={1}
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-between pt-0'>
                        <Button
                          className='sideBar w-full rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isCarrierPopoverOpen} onOpenChange={setIsCarrierPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant='outline'>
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
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Select CARRIER</Label>
                        <Select
                          value={localFilters.carrier}
                          onValueChange={(value) => {
                            setLocalFilters(prev => ({ ...prev, carrier: value }))
                            if (!activeMaturityFilters.some(filter => filter.id === value)) {
                              const carrierSvg = activeMaturityFilters.find(f => f.id === value)?.name || OneSvg
                              setMaturityFilters([...activeMaturityFilters, { id: value, name: carrierSvg }])
                            }
                          }}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            {[
                              { id: 'one', name: 'ONE', svg: OneSvg },
                              { id: 'mearsk', name: 'Maersk', svg: MearskSvg },
                              { id: 'cma', name: 'CMA', svg: CmaSvg },
                              { id: 'cosco', name: 'Cosco', svg: CoscoSvg },
                              { id: 'kim', name: 'Kim', svg: kimSvg }
                            ].map((item) => (
                              <SelectItem key={item.id} value={item.id}>
                                <div className='flex items-center gap-2'>
                                  <Image src={item.svg || '/placeholder.svg'} alt='' width={16} height={16} className='h-4 w-4' />
                                  {item.name}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            width={384}
                            height={1}
                            className='mb-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>Active Filters</Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeMaturityFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <Image src={filter.name || '/placeholder.svg'} alt='' width={16} height={16} className='h-4 w-4' />
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeMaturityFilter(filter.id)}
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            width={384}
                            height={1}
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
              <Popover open={isETAPopoverOpen} onOpenChange={setIsETAPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant='outline'>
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
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>Sender</Label>
                          <Select
                            value={localFilters.etaSender}
                            onValueChange={(value) => setLocalFilters(prev => ({ ...prev, etaSender: value }))}
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='DE, Frankfurt'>DE, Frankfurt</SelectItem>
                              <SelectItem value='NL, Rotterdam'>NL, Rotterdam</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>Recipient</Label>
                          <Select
                            value={localFilters.etaRecipient}
                            onValueChange={(value) => setLocalFilters(prev => ({ ...prev, etaRecipient: value }))}
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='NL, Rotterdam'>NL, Rotterdam</SelectItem>
                              <SelectItem value='DE, Frankfurt'>DE, Frankfurt</SelectItem>
                              <SelectItem value='United Kingdom'>United Kingdom</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeAdvancedFilters.filter(f => f.id === 'ETASENDER' || f.id === 'ETARECIPIENT').length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            width={384}
                            height={1}
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>Active Filters</Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeAdvancedFilters
                              .filter(f => f.id === 'ETASENDER' || f.id === 'ETARECIPIENT')
                              .map(filter => (
                                <div
                                  key={filter.id}
                                  className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                                >
                                  <span>{filter.name}</span>
                                  <Button
                                    variant='ghost'
                                    size='icon'
                                    className='h-4 w-4 rounded-full hover:bg-blue-200'
                                    onClick={() =>
                                      updateFilter(filter.id.toLowerCase() as keyof typeof filterState, '')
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
                            width={384}
                            height={1}
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={() => {
                            setLocalFilters(prev => ({ ...prev, etaSender: '', etaRecipient: '' }))
                            updateFilter('etaSender', '')
                            updateFilter('etaRecipient', '')
                          }}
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
              <Popover open={isPODPopoverOpen} onOpenChange={setIsPODPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant='outline'>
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
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>Sender</Label>
                          <Select
                            value={localFilters.podSender}
                            onValueChange={(value) => setLocalFilters(prev => ({ ...prev, podSender: value }))}
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='DE, Frankfurt'>DE, Frankfurt</SelectItem>
                              <SelectItem value='NL, Rotterdam'>NL, Rotterdam</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>Recipient</Label>
                          <Select
                            value={localFilters.podRecipient}
                            onValueChange={(value) => setLocalFilters(prev => ({ ...prev, podRecipient: value }))}
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='NL, Rotterdam'>NL, Rotterdam</SelectItem>
                              <SelectItem value='DE, Frankfurt'>DE, Frankfurt</SelectItem>
                              <SelectItem value='United Kingdom'>United Kingdom</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeAdvancedFilters.filter(f => f.id === 'PODSENDER' || f.id === 'PODRECIPIENT').length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            width={384}
                            height={1}
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>Active Filters</Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeAdvancedFilters
                              .filter(f => f.id === 'PODSENDER' || f.id === 'PODRECIPIENT')
                              .map(filter => (
                                <div
                                  key={filter.id}
                                  className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                                >
                                  <span>{filter.name}</span>
                                  <Button
                                    variant='ghost'
                                    size='icon'
                                    className='h-4 w-4 rounded-full hover:bg-blue-200'
                                    onClick={() =>
                                      updateFilter(filter.id.toLowerCase() as keyof typeof filterState, '')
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
                            width={384}
                            height={1}
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={() => {
                            setLocalFilters(prev => ({ ...prev, podSender: '', podRecipient: '' }))
                            updateFilter('podSender', '')
                            updateFilter('podRecipient', '')
                          }}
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
                defaultValue='us'
                onValueChange={(value) => updateFilter('country', value)}
              >
                <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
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
            <div className='flex gap-2 md:ml-auto'>
              <ImportButton />
            </div>
          </div>
        </div>
        <ContainerTrackingTable type={activeType} columns={columns} />
      </div>
    </div>
  )
}