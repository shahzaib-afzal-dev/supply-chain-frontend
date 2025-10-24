'use client'

import { useEffect } from 'react';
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
  // Calendar,
  // ChevronDown,
  ChevronRight,
  Edit,
  FileDown,
  // FileUp,
  Filter,
  Flag,
  GripVertical,
  // MapPin,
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { useState } from 'react'
import { useSupplierFilter } from '@/contexts/SupplierFilterContext'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import BellNotificationPopover from '../BellNotification'
import { getCountries } from '@/utils/locationData';
import ExportButton from '../Export';
import { Supplier } from '@/store/modules/suppliers/types';

export default function SupplierDatabaseHeader() {
  const {
    priorityFilter,
    setPriorityFilter,
    // statusFilter,
    setStatusFilter,
    countryFilter,
    setCountryFilter,
    searchTerm,
    setSearchTerm,
    clearFilters,
    filteredSuppliers
  } = useSupplierFilter()

  const [columns, setColumns] = useState([
    { id: 'vendor-id', name: 'Vendor ID', visible: true },
    { id: 'vendor', name: 'Vendor', visible: true },
    { id: 'contact-name', name: 'Contact Name', visible: true },
    { id: 'contact-email', name: 'Contact Email', visible: true },
    { id: 'contact-number', name: 'Contact Number', visible: true },
    { id: 'address', name: 'Address', visible: true },
    { id: 'category', name: 'Category', visible: true },
    { id: 'country', name: 'Country', visible: true },
    { id: 'additional-info', name: 'Additional Information', visible: true }
  ])
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)

  type StatusType = '' | 'Active' | 'Inactive' | 'Pending';  // Adjust based on your supplier statuses
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState<{
    vendor: string;
    contact: string;
    id: string;
    address: string;
    date: string;
    status: StatusType;
  }>({
    vendor: '',
    contact: '',
    id: '',
    address: '',
    date: '',
    status: '',
  });
  const [activeFilters, setActiveFilters] = useState<{ id: string; name: string }[]>([]);  // For displaying chips
  // Filter states
  // const [activeFilters, setActiveFilters] = useState([
  //   { id: 'address', name: 'By Address' },
  //   { id: 'contact', name: 'By Contact' },
  //   { id: 'id', name: 'By ID' },
  //   { id: 'country', name: 'By Country' }
  // ])

  const [availableCountries, setAvailableCountries] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    const countries = getCountries();
    setAvailableCountries(countries);
  }, []);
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
  //   clearFilters() // Clear context filters as well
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

      <div className='sideBar mb-8 mt-4 w-full rounded-xl p-3 sm:p-4'>
        {/* Header */}
        <header className='element flex flex-col gap-3 sm:w-full sm:items-center sm:justify-between sm:gap-4 sm:overflow-scroll sm:pb-2 min-[640px]:flex-row'>
          <div className='flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row min-[640px]:gap-2'>
            <div className='relative flex items-center gap-2 whitespace-nowrap rounded-lg bg-white p-2 px-3 text-sm text-muted-foreground sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='truncate pl-5'>Supplier Database</span>
            </div>
            <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <input
                className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                placeholder='Search by keyword'
                type='search'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select
              value={countryFilter ?? 'all'}
              onValueChange={(v) => {
                const value = v === 'all' ? '' : v;
                setCountryFilter(value);
              }}
            >
              <SelectTrigger className='h-10 w-full rounded-3xl bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[130px]'>
                <SelectValue placeholder="Filter By Country" />
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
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
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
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
                        <Label className='mb-2 block text-sm font-medium'>Filter By Name</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Name'
                          value={tempFilters.vendor}
                          onChange={(e) => setTempFilters({ ...tempFilters, vendor: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Filter By ID</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter ID'
                          value={tempFilters.id}
                          onChange={(e) => setTempFilters({ ...tempFilters, id: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Filter By Contact</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Contact'
                          value={tempFilters.contact}
                          onChange={(e) => setTempFilters({ ...tempFilters, contact: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Filter By Address</Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Address'
                          value={tempFilters.address}
                          onChange={(e) => setTempFilters({ ...tempFilters, address: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Filter By Date</Label>
                        <input
                          type='date'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          value={tempFilters.date}
                          onChange={(e) => setTempFilters({ ...tempFilters, date: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>Filter By Status</Label>
                        <Select
                          value={tempFilters.status === '' ? 'all' : tempFilters.status}
                          onValueChange={(v: StatusType | 'all') => {
                            const value = v === 'all' ? '' : v;
                            setTempFilters({ ...tempFilters, status: value });
                            setStatusFilter(value);  // Update context directly if needed
                          }}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select Status' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='all'>All</SelectItem>
                            <SelectItem value='Active'>Active</SelectItem>
                            <SelectItem value='Inactive'>Inactive</SelectItem>
                            <SelectItem value='Pending'>Pending</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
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
                                  onClick={() => {
                                    setActiveFilters(activeFilters.filter(f => f.id !== filter.id));
                                    // Clear corresponding temp filter if needed
                                  }}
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
                          onClick={() => {
                            clearFilters();
                            setActiveFilters([]);
                            setTempFilters({ vendor: '', contact: '', id: '', address: '', date: '', status: '' });
                          }}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={() => {
                            // Apply to context (add setters in context if needed)
                            // For example: setVendorFilter(tempFilters.vendor); etc.
                            // Update active filters based on non-empty values
                            const newActive = [];
                            if (tempFilters.vendor) newActive.push({ id: 'vendor', name: 'By Name' });
                            if (tempFilters.id) newActive.push({ id: 'id', name: 'By ID' });
                            // ... add for others
                            setActiveFilters(newActive);
                            setIsAdvancedOpen(false);
                          }}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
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
                          <SelectContent>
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
                        <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Button
                variant='outline'
                className='h-10 w-10 flex-shrink-0 bg-white'
              >
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </header>

        {/* Toolbar */}
        <div className='element flex flex-col gap-3 sm:overflow-scroll pt-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex flex-col gap-2 sm:w-full sm:flex-1 sm:justify-between  min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Popover
                open={isColumnPopoverOpen}
                onOpenChange={setIsColumnPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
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
                            className='flex cursor-pointer items-center space-x-3 rounded bg-transparent p-1'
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
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[100px]'
                  >
                    <Edit className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Category</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='element productdevelopmentpopup w-80 overflow-y-scroll rounded-xl border-2 border-white p-0 shadow-lg'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-4 flex items-center justify-between'>
                      <h3 className='font-semibold text-[#012F53]'>
                        Add Category Filter
                      </h3>
                      <Button
                        onClick={() => setIsPopoverOpen(false)}
                        variant='ghost'
                        size='icon'
                        className='h-6 w-6'
                      >
                        <X className='h-4 w-4 text-[#012F53]' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label
                          htmlFor='vendor-id'
                          className='text-sm font-medium text-[#012F53]'
                        >
                          Vendor ID
                        </Label>
                        <input
                          id='vendor-id'
                          className='w-full rounded-md border p-2 text-sm'
                          placeholder='Enter vendor ID'
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor='category'
                          className='text-sm font-medium text-[#012F53]'
                        >
                          Category
                        </Label>
                        <Select>
                          <SelectTrigger className='mt-1 rounded-full bg-white'>
                            <SelectValue placeholder='Select category' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='electronics'>
                              Electronics
                            </SelectItem>
                            <SelectItem value='clothing'>Clothing</SelectItem>
                            <SelectItem value='food'>
                              Food & Beverages
                            </SelectItem>
                            <SelectItem value='automotive'>
                              Automotive
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className='grid grid-cols-2 gap-3'>
                        <div>
                          <Label
                            htmlFor='vendor-name'
                            className='text-sm font-medium text-[#012F53]'
                          >
                            Vendor Name
                          </Label>
                          <input
                            id='vendor-name'
                            className='mt-1 w-full rounded-md bg-white px-2 py-2'
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor='vendor-contact'
                            className='text-sm font-medium text-[#012F53]'
                          >
                            Vendor Contact
                          </Label>
                          <input
                            id='vendor-contact'
                            className='mt-1 w-full rounded-md bg-white px-2 py-2'
                          />
                        </div>
                      </div>
                      <div className='flex items-center space-x-2'>
                        <Checkbox
                          id='in-stock'
                          className='checked border-[#012F53]'
                        />
                        <Label
                          htmlFor='in-stock'
                          className='text-sm font-medium text-[#012F53]'
                        >
                          In Stock
                        </Label>
                      </div>
                      <div className='flex justify-end gap-2 pt-2'>
                        <Button
                          className='rounded-full bg-transparent text-blue-950'
                          size='sm'
                          onClick={() => setIsPopoverOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size='sm'
                          className='sideBar rounded-full'
                          onClick={() => setIsPopoverOpen(false)}
                        >
                          Apply Filter
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select value={priorityFilter || 'all'} onValueChange={(value) => setPriorityFilter(value === 'all' ? null : value)}>
                <SelectTrigger className='h-10 w-full rounded-3xl bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[130px]'>
                  <SelectValue placeholder='Filter By Priority' />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='Legenda'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#19A600]' />
                      Legenda
                    </div>
                  </SelectItem>
                  <SelectItem value='Priority 2'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#D97E00]' />
                      Priority 2
                    </div>
                  </SelectItem>
                  <SelectItem value='Priority 3'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#BD0000]' />
                      Priority 3
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
              <Button className='importExportBtn flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium text-blue-950 hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'>
                <FileDown className='h-4 w-4 flex-shrink-0' />
                <span className='truncate'>Import</span>
              </Button>
              <ExportButton<Supplier>
                data={filteredSuppliers}
                headers={[
                  { key: '_id', label: 'ID' },
                  { key: 'companyName', label: 'Vendor' },
                  { key: 'email', label: 'Contact Email' },
                  { key: 'country', label: 'Country' },
                  { key: 'state', label: 'State' },
                  { key: 'city', label: 'City' },
                  { key: 'postalCode', label: 'Postal Code' },
                  { key: 'accountCode', label: 'Account Code' },
                  { key: 'vendorId', label: 'Vendor ID' },
                  { key: 'defaultOrderContact', label: 'Default Order Contact' },
                  { key: 'status', label: 'Status' },
                  { key: 'notes', label: 'Notes' },
                  { key: 'connectedDate', label: 'Connected Date' },
                  { key: 'createdAt', label: 'Created At' },
                  { key: 'updatedAt', label: 'Updated At' },
                ]}
                fileName={`suppliers_export_${new Date().toISOString().split('T')[0]}.csv`}
                disabled={filteredSuppliers.length === 0}
              />
              {/* <Button className='importExportBtn flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium text-blue-950 hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'>
                <FileUp className='h-4 w-4 flex-shrink-0' />
                <span className='truncate'>Export</span>
              </Button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
