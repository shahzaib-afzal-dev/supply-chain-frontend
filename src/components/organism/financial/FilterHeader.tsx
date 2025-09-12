/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import type React from 'react'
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import Image from 'next/image'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'
import ImportButton from '../Import'
// import ExportButton from '../Export'
import BellNotificationPopover from '../BellNotification'

interface FinancialFilterHeaderProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  filters: any
  onFiltersChange: (filters: any) => void
  onAddTransaction: (transaction: any) => void
}

export default function FinancialFilterHeader({
  searchTerm,
  onSearchChange,
  filters,
  onFiltersChange,
  onAddTransaction
}: FinancialFilterHeaderProps) {
  const [columns, setColumns] = useState([
    { id: 'vendor', name: 'Vendor', visible: true },
    { id: 'recipient', name: 'Recipient', visible: true },
    { id: 'reference-1', name: 'Reference 1', visible: true },
    { id: 'reference-2', name: 'Reference 2', visible: true },
    { id: 'payment-term', name: 'Payment term', visible: true },
    { id: 'original-amount', name: 'Original Amount', visible: true },
    { id: 'deposit-amount', name: 'Deposit Amount', visible: true },
    { id: 'transferred-amount', name: 'Transferred Amount', visible: true },
    { id: 'due-amount', name: 'Due Amount', visible: true }
  ])

  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isVendorPopoverOpen, setIsVendorPopoverOpen] = useState(false)
  const [isRecipientPopoverOpen, setIsRecipientPopoverOpen] = useState(false)
  const [isPaymentPopoverOpen, setIsPaymentPopoverOpen] = useState(false)
  const [isMaturityPopoverOpen, setIsMaturityPopoverOpen] = useState(false)

  const [newTransactionForm, setNewTransactionForm] = useState({
    vendor: '',
    recipientFrom: '',
    recipientTo: '',
    reference1: '',
    reference2: '',
    paymentTerm: '',
    originalAmount: '',
    depositAmount: '',
    transferredAmount: '',
    dueAmount: '',
    balanceAmount: '',
    maturityDate: ''
  })

  const [activeFilters, setActiveFilters] = useState([
    { id: 'Vendor', name: 'Vendor' },
    { id: 'Reference-1', name: 'Reference 1' },
    { id: 'Reference-2', name: 'Reference 2' },
    { id: 'PaymentTerm', name: 'Payment term' }
  ])

  const [activePaymentFilters, setPaymentFilters] = useState([
    { id: 'dueAmount', name: 'Due Amount' },
    { id: 'depositAmount', name: 'Deposit Amount' },
    { id: 'balanceAmount', name: 'Balance Amount' }
  ])

  const [activeVendorFilters, setVendorFilters] = useState([
    { id: 'Jack', name: 'Jack' },
    { id: 'Luke', name: 'Luke' },
    { id: 'Levi', name: 'Levi' }
  ])

  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: '-30', name: '-30' },
    { id: '-9', name: '-9' },
    { id: '13', name: '13' }
  ])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value)
  }

  const handleFilterChange = (
    filterType: string,
    value: string | { from: string; to: string }
  ) => {
    const newFilters = { ...filters, [filterType]: value }
    onFiltersChange(newFilters)
  }

  const handleAddTransaction = () => {
    if (newTransactionForm.vendor && newTransactionForm.originalAmount) {
      onAddTransaction(newTransactionForm)
      setNewTransactionForm({
        vendor: '',
        recipientFrom: '',
        recipientTo: '',
        reference1: '',
        reference2: '',
        paymentTerm: '',
        originalAmount: '',
        depositAmount: '',
        transferredAmount: '',
        dueAmount: '',
        balanceAmount: '',
        maturityDate: ''
      })
      setIsAddTransactionOpen(false)
    }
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
    onFiltersChange({
      vendor: '',
      recipient: { from: '', to: '' },
      reference1: '',
      reference2: '',
      paymentTerm: '',
      originalAmount: '',
      maturityDate: ''
    })
  }

  const removeMaturityFilter = (filterId: string) => {
    setMaturityFilters(
      activeMaturityFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const removePaymentFilter = (filterId: string) => {
    setPaymentFilters(
      activePaymentFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllPaymentFilters = () => {
    setPaymentFilters([])
  }

  const removeVendorFilter = (filterId: string) => {
    setVendorFilters(
      activeVendorFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllVendorFilters = () => {
    setVendorFilters([])
  }

  const applyFilters = () => {
    setIsVendorPopoverOpen(false)
    setIsRecipientPopoverOpen(false)
    setIsPaymentPopoverOpen(false)
    setIsMaturityPopoverOpen(false)
  }

  return (
    <div>
      <div className='sideBar mt-4 space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        {/* Header */}
        <header className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          {/* Left Section - Main Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0 text-muted-foreground' />
                <span className='truncate'>Financial - Dashboard</span>
              </Button>
              <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <input
                  className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                  placeholder='Search by keyword'
                  type='search'
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>
              <Popover
                open={isAddTransactionOpen}
                onOpenChange={setIsAddTransactionOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <Edit className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Add Financial</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 p-0 text-[#012F53] md:h-[600px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Add Financial</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsAddTransactionOpen(false)}
                      >
                        <X className='h-4 w-4' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Vendor
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Name'
                          value={newTransactionForm.vendor}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              vendor: e.target.value
                            })
                          }
                        />
                      </div>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            From
                          </Label>
                          <Select
                            value={newTransactionForm.recipientFrom}
                            onValueChange={value =>
                              setNewTransactionForm({
                                ...newTransactionForm,
                                recipientFrom: value
                              })
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select origin' />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='NL'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Netherlands
                                </div>
                              </SelectItem>
                              <SelectItem value='GR'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Greece
                                </div>
                              </SelectItem>
                              <SelectItem value='PK'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Pakistan
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            To
                          </Label>
                          <Select
                            value={newTransactionForm.recipientTo}
                            onValueChange={value =>
                              setNewTransactionForm({
                                ...newTransactionForm,
                                recipientTo: value
                              })
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select destination' />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='NL'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Netherlands
                                </div>
                              </SelectItem>
                              <SelectItem value='GR'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Greece
                                </div>
                              </SelectItem>
                              <SelectItem value='PK'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Pakistan
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={newTransactionForm.reference1}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              reference1: e.target.value
                            })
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
                          value={newTransactionForm.reference2}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              reference2: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Payment term
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Payment term'
                          value={newTransactionForm.paymentTerm}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              paymentTerm: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Original Amount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Original Amount'
                          value={newTransactionForm.originalAmount}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              originalAmount: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Deposit Amount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Deposit Amount'
                          value={newTransactionForm.depositAmount}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              depositAmount: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Transferred Amount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Transferred Amount'
                          value={newTransactionForm.transferredAmount}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              transferredAmount: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Due Amount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Due Amount'
                          value={newTransactionForm.dueAmount}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              dueAmount: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Balance Amount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Balance Amount'
                          value={newTransactionForm.balanceAmount}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              balanceAmount: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Maturity Date
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Maturity Date'
                          value={newTransactionForm.maturityDate}
                          onChange={e =>
                            setNewTransactionForm({
                              ...newTransactionForm,
                              maturityDate: e.target.value
                            })
                          }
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
                          onClick={handleAddTransaction}
                          disabled={
                            !newTransactionForm.vendor ||
                            !newTransactionForm.originalAmount
                          }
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
                        <Label className='mb-2 block text-sm font-medium'>
                          Vendor
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Name'
                          value={filters.vendor}
                          onChange={e =>
                            handleFilterChange('vendor', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={filters.reference1}
                          onChange={e =>
                            handleFilterChange('reference1', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Payment term
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Payment term'
                          value={filters.paymentTerm}
                          onChange={e =>
                            handleFilterChange('paymentTerm', e.target.value)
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
                          className='w-full rounded-lg bg-white p-2 pl-4'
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
                          'By Quarterly',
                          'By Monthly'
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
                          'By Original Amount',
                          'By Deposit Amount',
                          'By Transferred Amount',
                          'By Due Amount',
                          'By Balance Amount'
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
                              className={`flex-1 cursor-pointer text-sm font-medium ${
                                column.visible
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
              <Popover
                open={isVendorPopoverOpen}
                onOpenChange={setIsVendorPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Vendor</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filters by Vendor</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsVendorPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Enter Vendor Name
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Name'
                          value={filters.vendor}
                          onChange={e =>
                            handleFilterChange('vendor', e.target.value)
                          }
                        />
                      </div>
                      {activeVendorFilters.length > 0 && (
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
                            {activeVendorFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeVendorFilter(filter.id)}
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
                          onClick={clearAllVendorFilters}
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
                open={isRecipientPopoverOpen}
                onOpenChange={setIsRecipientPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Recipient</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter By Recipient</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsRecipientPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Departure
                          </Label>
                          <Select
                            value={filters.recipient?.from || ''}
                            onValueChange={value =>
                              handleFilterChange('recipient', {
                                ...filters.recipient,
                                from: value
                              })
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select departure' />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='NL'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Netherlands
                                </div>
                              </SelectItem>
                              <SelectItem value='GR'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Greece
                                </div>
                              </SelectItem>
                              <SelectItem value='PK'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Pakistan
                                </div>
                              </SelectItem>
                              <SelectItem value='CH'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  China
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Arrival
                          </Label>
                          <Select
                            value={filters.recipient?.to || ''}
                            onValueChange={value =>
                              handleFilterChange('recipient', {
                                ...filters.recipient,
                                to: value
                              })
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue placeholder='Select arrival' />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='NL'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Netherlands
                                </div>
                              </SelectItem>
                              <SelectItem value='GR'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Greece
                                </div>
                              </SelectItem>
                              <SelectItem value='PK'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  Pakistan
                                </div>
                              </SelectItem>
                              <SelectItem value='CH'>
                                <div className='flex items-center gap-2'>
                                  <Flag className='h-4 w-4 fill-current' />
                                  China
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllFilters}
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
                open={isPaymentPopoverOpen}
                onOpenChange={setIsPaymentPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Payment term</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>
                        Filters by Payment Terms
                      </h3>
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
                          Filter Original Amount
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='1000'>€ 1000</SelectItem>
                            <SelectItem value='2000'>€ 2000</SelectItem>
                            <SelectItem value='5000'>€ 5000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Filter Deposit Amount
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='50'>€ 50</SelectItem>
                            <SelectItem value='150'>€ 150</SelectItem>
                            <SelectItem value='200'>€ 200</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Filter Transferred Amount
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='500'>€ 500</SelectItem>
                            <SelectItem value='20000'>€ 20,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Filter Due Amount
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='0'>€ 0,00</SelectItem>
                            <SelectItem value='1500'>€ 1500</SelectItem>
                            <SelectItem value='80000'>€ 80,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Filter Balance Amount
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='500'>€ 500</SelectItem>
                            <SelectItem value='1500'>€ 1500</SelectItem>
                            <SelectItem value='5000'>€ 5000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {activePaymentFilters.length > 0 && (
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
                            {activePaymentFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removePaymentFilter(filter.id)}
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
                          onClick={clearAllPaymentFilters}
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
                open={isMaturityPopoverOpen}
                onOpenChange={setIsMaturityPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filters by Maturity Date</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>
                        Filters by Maturity Date
                      </h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsMaturityPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Maturity Date
                        </Label>
                        <Select
                          value={filters.maturityDate || ''}
                          onValueChange={value =>
                            handleFilterChange('maturityDate', value)
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='-30'>-30</SelectItem>
                            <SelectItem value='-9'>-9</SelectItem>
                            <SelectItem value='0'>0</SelectItem>
                            <SelectItem value='4'>4</SelectItem>
                            <SelectItem value='13'>13</SelectItem>
                            <SelectItem value='21'>21</SelectItem>
                          </SelectContent>
                        </Select>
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
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() =>
                                    removeMaturityFilter(filter.id)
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
            </div>
          </div>
          {/* Right Section */}
          <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
            <ImportButton />
            {/* <ExportButton /> */}
          </div>
        </div>
      </div>
    </div>
  )
}
