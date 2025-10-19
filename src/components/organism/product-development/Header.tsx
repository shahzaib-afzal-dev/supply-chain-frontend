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
  // ChevronDown,
  ChevronRight,
  Edit,
  Equal,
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
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { useState, useEffect } from 'react'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
// import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
// import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
// import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
// import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import { Checkbox } from '@/components/ui/checkbox'
import ImportButton from '../Import'
import ExportButton from '../Export'
import BellNotificationPopover from '../BellNotification'
import { useProductFilter } from '@/contexts/ProductFilterContext'
import { FilterState } from '@/contexts/ProductFilterContext'
import { getCountries } from '@/utils/locationData';
import AddProductDevelopmentModal from './modal/AddProductDevelopmentModal';
import { getProductDevelopmentsAsync } from '@/store/modules/product/thunks';
// import { toast } from 'react-toastify';
import { ProductDevelopment } from '@/store/modules/product/types'
import { useAppDispatch } from '@/store/hooks'

export default function ProductDevelopmentHeader() {
  // const [activeFilters, setActiveFilters] = useState([
  //   { id: 'name', name: 'Name' },
  //   { id: 'reference1', name: 'Reference 1' },
  //   { id: 'reference2', name: 'Reference 2' },
  //   { id: 'accountable', name: 'Accountable' }
  // ])

  const dispatch = useAppDispatch();
  const [columns, setColumns] = useState([
    { id: 'name', name: 'Name', visible: true },
    { id: 'Accountable', name: 'Accountable', visible: true },
    { id: 'Vervaldatum', name: 'Vervaldatum', visible: true },
    { id: 'Type', name: 'Type', visible: true },
    { id: 'reference-1', name: 'Reference 1', visible: true },
    { id: 'reference-2', name: 'Reference 2', visible: true }
  ])

  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  // const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  // const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  // const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  // const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [availableCountries, setAvailableCountries] = useState<{ id: string; name: string }[]>([]);

  const { filterState, updateFilter, clearAdvancedFilters } = useProductFilter()
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const { filteredProducts } = useProductFilter();

  type StatusType = '' | 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
  type TypeType = '' | 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices';



  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)
  const [tempFilters, setTempFilters] = useState<{
    vendor: string;
    brand: string;
    accountable: string;
    status: StatusType;
    type: TypeType;
    reference1: string;
    reference2: string;
    deadlineFrom: string;
    deadlineTo: string;
    country: string;  // Add this
  }>({
    vendor: filterState.vendor,
    brand: filterState.brand,
    accountable: filterState.accountable,
    status: filterState.status as StatusType,
    type: filterState.type as TypeType,
    reference1: filterState.reference1,
    reference2: filterState.reference2,
    deadlineFrom: filterState.deadlineFrom,
    deadlineTo: filterState.deadlineTo,
    country: filterState.country,  // Add this
  });

  useEffect(() => {
    const countries = getCountries();
    setAvailableCountries(countries);
  }, []);

  // useEffect(() => {
  //   if (isAdvancedOpen) {
  //     setTempFilters({
  //       vendor: filterState.vendor,
  //       brand: filterState.brand,
  //       accountable: filterState.accountable,
  //       status: filterState.status as StatusType,
  //       type: filterState.type as TypeType,
  //       reference1: filterState.reference1,
  //       reference2: filterState.reference2,
  //       deadlineFrom: filterState.deadlineFrom,
  //       deadlineTo: filterState.deadlineTo,
  //       country: filterState.country,  // Add this
  //     });
  //   }
  // }, [isAdvancedOpen, filterState]);

  useEffect(() => {
    if (isAdvancedOpen) {
      setTempFilters({
        vendor: filterState.vendor,
        brand: filterState.brand,
        accountable: filterState.accountable,
        status: filterState.status as StatusType,
        type: filterState.type as TypeType,
        reference1: filterState.reference1,
        reference2: filterState.reference2,
        deadlineFrom: filterState.deadlineFrom,
        deadlineTo: filterState.deadlineTo,
        country: filterState.country,  // Add this
      });
    }
  }, [isAdvancedOpen, filterState]);
  // const [activeMaturityFilters, setMaturityFilters] = useState([
  //   { id: 'one', name: OneSvg },
  //   { id: 'mearsk', name: MearskSvg },
  //   { id: 'cma', name: CmaSvg },
  //   { id: 'cosco', name: CoscoSvg },
  //   { id: 'kim', name: kimSvg }
  // ])


  const productHeaders: Array<{
    key: keyof ProductDevelopment;
    label: string;
  }> = [
      { key: '_id', label: 'ID' },
      { key: 'vendor', label: 'Vendor' },
      { key: 'destinationCountry', label: 'Destination Country' },
      { key: 'brand', label: 'Brand' },
      { key: 'originalSamplesAvailable', label: 'Original Samples Available' },
      { key: 'retailOrOnline', label: 'Retail or Online' },
      { key: 'accountable', label: 'Accountable' },
      { key: 'status', label: 'Status' },
      { key: 'reference1', label: 'Reference 1' },
      { key: 'reference2', label: 'Reference 2' },
      { key: 'deadline', label: 'Deadline' },
      { key: 'type', label: 'Type' },
      { key: 'description', label: 'Description' },
      { key: 'notes', label: 'Notes' },
      { key: 'progress', label: 'Progress' },
      { key: 'createdBy', label: 'Created By' },
      { key: 'companyId', label: 'Company ID' },
      { key: 'createdAt', label: 'Created At' },
      { key: 'updatedAt', label: 'Updated At' },
      // Note: documents will be stringified in CSV
    ];
  const keyMap: { [key: string]: keyof FilterState } = {
    VENDOR: 'vendor',
    BRAND: 'brand',
    ACCOUNTABLE: 'accountable',
    STATUS: 'status',
    TYPE: 'type',
    REFERENCE1: 'reference1',
    REFERENCE2: 'reference2',
    DEADLINEFROM: 'deadlineFrom',
    DEADLINETO: 'deadlineTo',
    COUNTRY: 'country',  // Add this line
  }

  const removeFilter = (filterId: string) => {
    const key = keyMap[filterId]
    if (key) updateFilter(key, '')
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

  // const removeFilter = (filterId: string) => {
  //   setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  // }

  // const clearAllFilters = () => {
  //   setActiveFilters([])
  // }

  // const removeMaturotyFilter = (filterId: string) => {
  //   setMaturityFilters(
  //     activeMaturityFilters.filter(filter => filter.id !== filterId)
  //   )
  // }

  // const clearAllMaturityFilters = () => {
  //   setMaturityFilters([])
  // }

  // const applyFilters = () => {
  //   setIsCarrierPopoverOpen(false)
  //   setIsETAPopoverOpen(false)
  //   setIsPODPopoverOpen(false)
  // }

  return (
    <div>
      {/* <Image src={MapImage3} alt='Map' className='w-full rounded-3xl' /> */}
      <Image
        src={MapImage3}
        alt='Map'
        width={1200}
        height={600}
        quality={75}
        priority
        placeholder="blur"
        blurDataURL="/placeholder.svg"
        className='w-full rounded-3xl'
      />
      <div className='sideBar mt-4 space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        {/* Header */}
        <header className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0 text-muted-foreground' />
                <span className='truncate'>Product Dev - Dashboard</span>
              </Button>
              <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <input
                  value={filterState.searchKeyword}
                  onChange={(e) => updateFilter('searchKeyword', e.target.value)}
                  className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                  placeholder='Search by keyword'
                  type='search'
                />
              </div>
            </div>
          </div>
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:ml-auto sm:flex-shrink-0 min-[640px]:flex-row'>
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
              <Popover open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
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
                  align='center'
                >
                  <div className='p-4'>
                    <div className='flex items-center justify-between'>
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
                        <Label className='mb-2 block text-sm font-medium'>Vendor</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Vendor'
                          value={tempFilters.vendor}
                          onChange={(e) => setTempFilters({ ...tempFilters, vendor: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Brand</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Brand'
                          value={tempFilters.brand}
                          onChange={(e) => setTempFilters({ ...tempFilters, brand: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Accountable</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Accountable'
                          value={tempFilters.accountable}
                          onChange={(e) => setTempFilters({ ...tempFilters, accountable: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Status</Label>
                        <Select
                          value={tempFilters.status === '' ? 'all' : tempFilters.status}
                          onValueChange={(v: StatusType | 'all') => {
                            const value = v === 'all' ? '' : v;
                            setTempFilters({ ...tempFilters, status: value });
                          }}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select Status' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='all'>All</SelectItem>
                            <SelectItem value='Pending'>Pending</SelectItem>
                            <SelectItem value='In Progress'>In Progress</SelectItem>
                            <SelectItem value='Completed'>Completed</SelectItem>
                            <SelectItem value='On Hold'>On Hold</SelectItem>
                            <SelectItem value='Cancelled'>Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Type</Label>
                        <Select
                          value={tempFilters.type === '' ? 'all' : tempFilters.type}
                          onValueChange={(v: TypeType | 'all') => {
                            const value = v === 'all' ? '' : v;
                            setTempFilters({ ...tempFilters, type: value });
                          }}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select Type' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='all'>All</SelectItem>
                            <SelectItem value='Legenda'>Legenda</SelectItem>
                            <SelectItem value='Priority 1'>Priority 1</SelectItem>
                            <SelectItem value='Priority 2'>Priority 2</SelectItem>
                            <SelectItem value='Priority 3'>Priority 3</SelectItem>
                            <SelectItem value='Priority 4'>Priority 4</SelectItem>
                            <SelectItem value='Priority 5'>Priority 5</SelectItem>
                            <SelectItem value='Priority 6'>Priority 6</SelectItem>
                            <SelectItem value='Worked out but Prices'>Worked out but Prices</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Reference 1</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={tempFilters.reference1}
                          onChange={(e) => setTempFilters({ ...tempFilters, reference1: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Reference 2</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                          value={tempFilters.reference2}
                          onChange={(e) => setTempFilters({ ...tempFilters, reference2: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Deadline From</Label>
                        <input
                          type='date'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          value={tempFilters.deadlineFrom}
                          onChange={(e) => setTempFilters({ ...tempFilters, deadlineFrom: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Deadline To</Label>
                        <input
                          type='date'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          value={tempFilters.deadlineTo}
                          onChange={(e) => setTempFilters({ ...tempFilters, deadlineTo: e.target.value })}
                        />
                      </div>
                      {filterState.activeFilters.length > 0 && (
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
                            {filterState.activeFilters.map(filter => (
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
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={() => clearAdvancedFilters()}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={() => {
                            Object.entries(tempFilters).forEach(([key, value]) => {
                              updateFilter(key as keyof FilterState, value)
                            })
                            setIsAdvancedOpen(false)
                          }}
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
                          'Assigned by Me',
                          'By Type',
                          'By Location',
                          'By Name'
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
                          'By Name',
                          'By Accountable',
                          'By Vervaldatum',
                          'By Type'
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
                            src={HorizrontalLine}
                            alt=''
                            className='mb-1 h-1 w-full text-gray-800'
                          />
                          <div
                            className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                            onClick={() => toggleColumnVisibility(column.id)}
                          >
                            <GripVertical className='h-4 w-4' />
                            <Label
                              className={`flex-1 cursor-pointer text-sm font-medium ${column.visible
                                ? 'text-[#012F53]'
                                : 'text-gray-500'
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
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                onClick={() => setIsAddProductModalOpen(true)}
              >
                <Edit className='h-4 w-4 flex-shrink-0' />
                <span className='truncate'>Add Product</span>
              </Button>
              {/* <Popover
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
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            {activeMaturityFilters.map((item, index) => (
                              <SelectItem key={index} value={item.id}>
                                <Image src={item.name} alt='img' />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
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
                            src={HorizrontalLine}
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
                            src={HorizrontalLine}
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
              </Popover> */}
              <Select
                value={filterState.country === '' ? 'all' : filterState.country}
                onValueChange={(v) => {
                  const value = v === 'all' ? '' : v;
                  updateFilter('country', value);
                }}
              >
                <SelectTrigger className='h-10 w-full rounded-3xl bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[130px]'>
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='all'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      All
                    </div>
                  </SelectItem>
                  {availableCountries.map((countryItem) => (
                    <SelectItem key={countryItem.id} value={countryItem.id}>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-3 w-4 fill-current' />
                        {countryItem.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
              <ImportButton />
              <ExportButton<ProductDevelopment>
                data={filteredProducts || []}
                headers={productHeaders}
                fileName={`products_export_${new Date().toISOString().split('T')[0]}.csv`}
                disabled={!filteredProducts || filteredProducts.length === 0}
              />
              {/* <ExportButton /> */}
            </div>
          </div>
        </div>
      </div>

      <AddProductDevelopmentModal
        isOpen={isAddProductModalOpen}
        setIsOpen={setIsAddProductModalOpen}
        onAddSuccess={() => {
          dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }));
          // toast.success('Product development added successfully!'); 
        }}
      />
    </div>
  )
}
