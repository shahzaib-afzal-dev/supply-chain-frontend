'use client'

import { Fragment, useState, useEffect, useCallback } from 'react'
import {
  Calendar,
  ChevronDown,
  Edit3,
  Info,
  Maximize2,
  Minimize2,
  Plus,
  Search,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { convertFormDataToPurchaseOrder } from '@/utils/orderConversion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import OrderLineTable from '@/components/organism/orders/create/orderSlug/OrderLineTable'
import PaymentForm from '@/components/organism/orders/create/orderSlug/PrePayment'
import VendorHistory from '@/components/organism/orders/create/orderSlug/VendorHistory'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import Image from 'next/image'
import { Checkbox } from '@/components/ui/checkbox'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import { createPurchaseOrderAsync } from '@/store/modules/purchaseorder/thunks'
import { OrderFormData, OrderLine } from '@/types/order'
import { useDebounce } from '@/hooks/useDebounce' // Add this for debouncing search input
import { useAppDispatch, useAppSelector } from '@/store/hooks' // Already there, but confirm
import { Company } from '@/store/modules/company/types'
// import { PurchaseOrder } from '@/store/modules/purchaseorder/types'

import { searchCompaniesAsync } from '@/store/modules/connections/thunks'
import {
  selectSearchResults,
  selectSearchLoading,
  selectSearchError
} from '@/store/modules/connections/selectors'

export default function Createorder() {
  const dispatch = useAppDispatch()
  // const [selectedAddress, setSelectedAddress] = useState('default')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(true)

  const [vendorSearchQuery, setVendorSearchQuery] = useState('') // Search input in dialog
  const debouncedVendorSearchQuery = useDebounce(vendorSearchQuery, 500) // Debounce for API calls
  const [showVendorSearchResults, setShowVendorSearchResults] = useState(false) // Toggle showing results

  const companySearchResults = useAppSelector(selectSearchResults) // Array of companies with users
  const companySearchLoading = useAppSelector(selectSearchLoading)
  const companySearchError = useAppSelector(selectSearchError)
  // const [selectedAddress, setSelectedAddress] = useState('default')

  // const [isDialogOpen, setIsDialogOpen] = useState(false)
  // const [showDetails, setShowDetails] = useState(true)

  const [formData, setFormData] = useState<OrderFormData>({
    // General section defaults
    vendorName: '30000',
    contact: 'Graphic Design Institute',
    documentDate: '',
    buyFrom: '',
    address: '33 Hatch Drive',
    address2: '',
    city: 'Miami',
    state: 'FL',
    zipCode: '33125',
    country: 'US',
    contactNo: 'CT000015',
    contactPerson: 'Bryan Jasso',
    postingDate: '4/8/20',
    dueDate: '4/8/20',
    vendorInvoiceNo: '',
    purchaserCode: '',
    noOfArchivedVersions: '',
    orderDate: '4/8/20',
    quoteNo: '',
    vendorOrderNo: '',
    vendorShipmentNo: '',
    alternateVendorAddress: '',
    responsibilityCenter: '',
    assignedUserId: '',
    status: 'Open',

    // Order lines - empty array to start
    orderLines: [],

    // Payment information defaults
    shipTo: 'Default(Company Address)',
    remitToCode: '',
    payTo: 'Default(Vendor)',
    transactionSpecial: 'Default(Vendor)',
    transactionType: '',
    entryPoint: '',
    transportMethod: '',
    area: '',
    prepaymentPercent: '',
    compressPrePay: true,
    prepmtPayment: '30 DAGEN',
    prepaymentDue: '4/8/701',
    supplierCompany: '',
    supplierId: '',
    supplierAccountNumber: 'DEFAULT-ACCT-001'
  })

  const handleInputChange = useCallback(
    (field: keyof OrderFormData, value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    },
    []
  )
  // Handler for general form field changes
  // const handleInputChange = (field: keyof OrderFormData, value: string) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     [field]: value
  //   }))
  // }

  // const handleOrderLinesUpdate = useCallback((orderLines: OrderLine[]) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     orderLines
  //   }))
  // }, [])

  const handleOrderLinesUpdate = useCallback((orderLines: OrderLine[]) => {
  setFormData(prev => ({
    ...prev,
    orderLines
  }))
}, [])
  // Handler for order lines updates from child component
  // const handleOrderLinesUpdate = (orderLines: OrderLine[]) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     orderLines
  //   }))
  // }

  const handlePaymentFormUpdate = useCallback(
    (paymentData: Partial<OrderFormData>) => {
      setFormData(prev => ({
        ...prev,
        ...paymentData
      }))
    },
    []
  )
  // Handler for payment form updates from child component
  // const handlePaymentFormUpdate = (paymentData: Partial<OrderFormData>) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     ...paymentData
  //   }))
  // }

  const handleCitySelect = useCallback(
    (cityLabel: string) => {
      handleInputChange('city', cityLabel)
    },
    [handleInputChange]
  )

  // const handleCitySelect = (cityLabel: string) => {
  //   handleInputChange('city', cityLabel)
  // }

  // Submit handler
  // Fix the handleCreateOrder function
  const handleCreateOrder = async () => {
    try {
      // Convert form data to API format
      const apiData = convertFormDataToPurchaseOrder(formData)

      // Dispatch the create action
      await dispatch(createPurchaseOrderAsync(apiData)).unwrap()

      // Show success message or redirect
      alert('Order created successfully!')
    } catch (error) {
      console.error('Failed to create order:', error)
      alert('Failed to create order. Please try again.')
    }
  }

  useEffect(() => {
    if (debouncedVendorSearchQuery && isDialogOpen) {
      dispatch(searchCompaniesAsync(debouncedVendorSearchQuery)) // Call API without role; filter client-side
      setShowVendorSearchResults(true)
    } else {
      setShowVendorSearchResults(false)
    }
  }, [debouncedVendorSearchQuery, isDialogOpen, dispatch])

  const handleVendorSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVendorSearchQuery(e.target.value)
  }

  const clearVendorSearch = () => {
    setVendorSearchQuery('')
    setShowVendorSearchResults(false)
  }

  // const handleSelectVendor = (company: Company) => {
  //   handleInputChange('vendorName', company._id) // Set to company ID (matches numeric-like default '30000')
  //   handleInputChange('contact', company.name) // Set contact to company name (matches default example)
  //   setIsDialogOpen(false) // Close dialog
  // }
  const handleSelectVendor = (company: Company) => {
    const supplierUser = company.users?.find(u => u.role === 'supplier')
    if (!supplierUser) {
      alert('Selected company has no supplier user. Cannot select.')
      return
    }

    // Set display fields
    handleInputChange('vendorName', company.name) // Use name, not ID
    handleInputChange('contact', supplierUser.name || company.name) // Prefer user name if available

    // Set hidden IDs
    handleInputChange('supplierCompany', company._id)
    handleInputChange('supplierId', supplierUser._id)

    // Optionally set address from company (professional: sync form with selected data)
    // Optionally set address from company (professional: sync form with selected data)
    if (company.address) {
      handleInputChange('address', company.address || '')
    }

    // Close dialog
    setIsDialogOpen(false)
  }

  const city = [
    { id: 'default', label: 'Miami', hasEdit: true },
    { id: 'vendor', label: 'Jacksonville', hasEdit: false },
    { id: 'finance', label: 'Tampa', hasEdit: false },
    { id: 'external', label: 'Orlando', hasEdit: false }
  ]
  // const handleAddressChange = (addressId: string) => {
  //   setSelectedAddress(addressId)
  // }

  return (
    <div className='relative'>
      {/* Curved corner in top-right */}
      {/* <div className="absolute top-0 right-0 w-16 h-16 bg-[#003366] rounded-bl-3xl z-10"></div> */}

      <div className='max-h-screen rounded-lg bg-white'>
        <div className=''>
          <h1 className='mb-4 p-2 text-2xl font-bold text-[#003366]'>
            Royal Home
          </h1>

          <div className='overflow-hidden rounded-xl border-gray-200 p-2'>
            {/* Top Navigation */}
            <div className='sideBar element mb-4 flex space-x-4 overflow-x-scroll rounded-xl p-2 text-white'>
              <Button
                variant='ghost'
                className='rounded-lg bg-white px-6 text-blue-950 hover:bg-white/90'
              >
                Process
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Release
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Posting
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Order
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Request to approval
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Print
              </Button>
            </div>

            {/* Main Content */}
            <div className='mb-4 flex flex-col p-6 pb-4 md:flex-row'>
              {/* Left Form Section */}
              <div className='flex-1 pr-0 md:pl-2 md:pr-4'>
                <div className='mb-4 flex items-center justify-between border-b'>
                  <h2 className='text-lg font-semibold text-[#002b49]'>
                    General
                  </h2>
                  <button
                    className='text-sm text-[#002b49]'
                    onClick={() => {
                      setShowDetails(!showDetails)
                    }}
                  >
                    Show {showDetails ? 'less' : 'more'}
                  </button>
                </div>

                {showDetails && (
                  <div className='grid h-[700px] grid-cols-1 gap-4 overflow-y-scroll md:grid-cols-2'>
                    {/* Left Column */}
                    <div className='space-y-4'>
                      {/* <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Name
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.vendorName}
                            onChange={e =>
                              handleInputChange('vendorName', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500 hover:cursor-pointer' />
                        </div>
                      </div> */}

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Name
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.vendorName}
                            onChange={e =>
                              handleInputChange('vendorName', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly // Make it read-only so user selects from dialog
                          />
                          <button
                            className='absolute -top-1 right-2 text-3xl text-gray-500'
                            onClick={() => setIsDialogOpen(true)}
                          >
                            ...
                          </button>
                        </div>
                      </div>

                      <input
                        type='hidden'
                        value={formData.supplierCompany}
                        onChange={e =>
                          handleInputChange('supplierCompany', e.target.value)
                        }
                      />
                      <input
                        type='hidden'
                        value={formData.supplierId}
                        onChange={e =>
                          handleInputChange('supplierId', e.target.value)
                        }
                      />
                      <input
                        type='hidden'
                        value={formData.supplierAccountNumber}
                        onChange={e =>
                          handleInputChange(
                            'supplierAccountNumber',
                            e.target.value
                          )
                        }
                      />

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <input
                          type='text'
                          value={formData.contact}
                          onChange={e =>
                            handleInputChange('contact', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      {/* <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.contact}
                            onChange={e =>
                              handleInputChange('contact', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button
                            className='absolute -top-1 right-2 text-3xl text-gray-500'
                            onClick={() => setIsDialogOpen(true)}
                          >
                            ...
                          </button>
                        </div>
                      </div> */}

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Document Date
                        </label>
                        <input
                          type='text'
                          value={formData.documentDate}
                          onChange={e =>
                            handleInputChange('documentDate', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          BUY-FROM
                        </label>
                        <input
                          type='text'
                          value={formData.buyFrom}
                          onChange={e =>
                            handleInputChange('buyFrom', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.address}
                            onChange={e =>
                              handleInputChange('address', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address 2
                        </label>
                        <input
                          type='text'
                          value={formData.address2}
                          onChange={e =>
                            handleInputChange('address2', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>City</label>
                        <div className='relative'>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant='outline'
                                className='w-full justify-between bg-gray-100 text-left font-normal'
                              >
                                <span className='text-gray-700'>
                                  {formData.city}
                                </span>
                                <ChevronDown className='h-4 w-4 text-gray-500' />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className='productdevelopmentpopup w-64 p-0'
                              align='end'
                            >
                              <div className='p-4'>
                                <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                                  Select City
                                </h3>
                                <Image
                                  src={HorizrontalLine}
                                  alt=''
                                  className='mb-2 h-1 w-full text-gray-800'
                                />
                                <div className='relative py-2'>
                                  <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                                  <input
                                    className='w-full rounded-lg bg-gray-100 p-2 pl-9'
                                    placeholder='Search City'
                                    type='search'
                                  />
                                </div>
                                <div className='space-y-3 px-1'>
                                  {city.map(cityItem => (
                                    <div
                                      key={cityItem.id}
                                      className='flex items-center justify-between'
                                    >
                                      <div className='flex items-center space-x-3'>
                                        <Checkbox
                                          id={cityItem.id}
                                          checked={
                                            formData.city === cityItem.label
                                          }
                                          onCheckedChange={() =>
                                            handleCitySelect(cityItem.label)
                                          }
                                          className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                                        />
                                        <label
                                          htmlFor={cityItem.id}
                                          className={`cursor-pointer text-sm ${
                                            formData.city === cityItem.label
                                              ? 'font-medium text-blue-950'
                                              : 'text-gray-600'
                                          }`}
                                        >
                                          {cityItem.label}
                                        </label>
                                      </div>
                                      {cityItem.hasEdit &&
                                        formData.city === cityItem.label && (
                                          <Button
                                            variant='ghost'
                                            size='sm'
                                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                                          >
                                            <Edit3 className='h-4 w-4' />
                                          </Button>
                                        )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </PopoverContent>
                          </Popover>
                        </div>
                        {/* <div className='relative'>
                          <input
                            type='text'
                            value='Miami'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div> */}
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>State</label>
                        <input
                          type='text'
                          value='FL'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                          readOnly
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          ZIP Code
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.zipCode}
                            onChange={e =>
                              handleInputChange('zipCode', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Country/Region
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.country}
                            onChange={e =>
                              handleInputChange('country', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact No.
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.contactNo}
                            onChange={e =>
                              handleInputChange('contactNo', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.contactPerson}
                            onChange={e =>
                              handleInputChange('contactPerson', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <button className='absolute -top-1.5 right-2 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Document Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.documentDate}
                            onChange={e =>
                              handleInputChange('documentDate', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Posting Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.postingDate}
                            onChange={e =>
                              handleInputChange('postingDate', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className='space-y-4'>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Due Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.dueDate}
                            onChange={e =>
                              handleInputChange('dueDate', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Invoice No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorInvoiceNo}
                          onChange={e =>
                            handleInputChange('vendorInvoiceNo', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Purchaser Code
                        </label>
                        <input
                          type='text'
                          value={formData.purchaserCode}
                          onChange={e =>
                            handleInputChange('purchaserCode', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          No. of Archived Versions
                        </label>
                        <input
                          type='text'
                          value={formData.noOfArchivedVersions}
                          onChange={e =>
                            handleInputChange(
                              'noOfArchivedVersions',
                              e.target.value
                            )
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Order Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.orderDate}
                            onChange={e =>
                              handleInputChange('orderDate', e.target.value)
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Quote No.
                        </label>
                        <input
                          type='text'
                          value={formData.quoteNo}
                          onChange={e =>
                            handleInputChange('quoteNo', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Order No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorOrderNo}
                          onChange={e =>
                            handleInputChange('vendorOrderNo', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Shipment No.
                        </label>
                        <input
                          type='text'
                          value={formData.vendorShipmentNo}
                          onChange={e =>
                            handleInputChange(
                              'vendorShipmentNo',
                              e.target.value
                            )
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Alternate Vendor Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.alternateVendorAddress}
                            onChange={e =>
                              handleInputChange(
                                'alternateVendorAddress',
                                e.target.value
                              )
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Responsibility Center
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value={formData.responsibilityCenter}
                            onChange={e =>
                              handleInputChange(
                                'responsibilityCenter',
                                e.target.value
                              )
                            }
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Assigned User ID
                        </label>
                        <input
                          type='text'
                          value={formData.assignedUserId}
                          onChange={e =>
                            handleInputChange('assignedUserId', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>Status</label>
                        <input
                          type='text'
                          value={formData.status}
                          onChange={e =>
                            handleInputChange('status', e.target.value)
                          }
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sidebar */}
              <div className='purchaseorderPopoverRightside h-fit w-80 rounded-xl border-l p-4 pb-44'>
                <Tabs defaultValue='details'>
                  <TabsList className='grid grid-cols-2'>
                    <TabsTrigger
                      value='details'
                      className='flex items-center gap-1'
                    >
                      <Info className='h-4 w-4' />
                      <span>Details</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value='attachment'
                      className='flex items-center gap-1'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='h-4 w-4'
                      >
                        <path d='M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48' />
                      </svg>
                      <span>Attachment</span>
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value='details' className='mt-4'>
                    <div className='space-y-4 whitespace-nowrap'>
                      <h3 className='font-medium text-[#003366]'>
                        Vendor Statistics
                      </h3>
                      <div className='grid grid-cols-2 gap-1 text-sm'>
                        <div className='text-blue-950'>Vendor No.</div>
                        <div className='text-right font-medium'>30000</div>
                        <div className='text-blue-950'>Balance ($)</div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Outstanding Orders ($)
                        </div>
                        <div className='text-right font-medium'>3,880.45</div>
                        <div className='text-blue-950'>
                          Amt. Rcd. Not Invd. ($)
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>
                          Outstanding Invoices ($)
                        </div>
                        <div className='text-right font-medium'>4,508.39</div>
                        <div className='text-blue-950'>Total ($)</div>
                        <div className='text-right font-medium'>15,368.41</div>
                        <div className='text-blue-950'>
                          Overdue Amounts ($) as of 0
                        </div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Invoiced Prepayment Amoun
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Payments ($)</div>
                        <div className='text-right font-medium'>76,172.85</div>
                        <div className='text-blue-950'>Refunds ($)</div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Last Payment Date</div>
                        <div className='text-right font-medium'>2/14/2019</div>
                      </div>

                      <Separator className='my-4' />
                    </div>
                  </TabsContent>
                  <TabsContent value='attachment'>
                    <div className='flex h-96 items-center justify-center text-gray-500'>
                      No attachments
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            <OrderLineTable
              onOrderLinesUpdate={handleOrderLinesUpdate}
              initialLines={formData.orderLines}
            />
            {/* <PrepaymentForm /> */}
            <div className='mt-4 flex flex-col gap-6 rounded-lg bg-white p-4 md:flex-row'>
              <div className='w-full md:w-3/5'>
                <PaymentForm
                  onPaymentFormUpdate={handlePaymentFormUpdate}
                  initialData={formData}
                />
              </div>
              <div className='mt-4 w-full md:mt-0 md:w-2/5'>
                <VendorHistory />
              </div>
            </div>
            <div className='mt-6 flex justify-end p-4'>
              <Button
                onClick={handleCreateOrder}
                className='bg-[#00264c] px-6 py-2 text-white hover:bg-[#003a63]'
              >
                Create Order
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
          <DialogTitle className='sr-only'>Select Vendors</DialogTitle>
          <div className='mt-2 flex items-center justify-between rounded-xl px-4 py-2 text-blue-950'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Suppliers</h2>{' '}
              {/* Changed to Suppliers */}
              <div className='flex items-center rounded-md border-none px-2 py-1 hover:cursor-pointer'>
                <Search className='mr-1 h-4 w-4 text-blue-950' />
                <ChevronDown className='h-4 w-4 text-blue-950' />
              </div>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-1 border-none bg-transparent text-blue-950 hover:bg-[#003a63] hover:text-white'
              >
                <Plus className='h-3 w-3' />
                <span>New</span>
              </Button>
            </div>
            <div className='-mt-4 mr-4 flex items-center gap-2'>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Maximize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Minimize2 className='h-3 w-3' />
              </Button>
            </div>
          </div>

          {/* Add Search Input Here */}
          <div className='px-4 py-2'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Search suppliers by name or other details'
                value={vendorSearchQuery}
                onChange={handleVendorSearchChange}
                className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-10'
              />
              {vendorSearchQuery && (
                <X
                  className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-400'
                  onClick={clearVendorSearch}
                />
              )}
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-white hover:bg-gray-100'>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      NO.
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Name
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Location Code
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Address
                    </TableHead>
                    {/* Map to email or add field if needed */}
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      City
                    </TableHead>
                    {/* Map to appropriate field */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {showVendorSearchResults ? (
                    companySearchLoading ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : companySearchError ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className='p-4 text-center text-red-500'
                        >
                          {companySearchError}
                        </TableCell>
                      </TableRow>
                    ) : companySearchResults.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          No suppliers found
                        </TableCell>
                      </TableRow>
                    ) : (
                      (() => {
                        const filteredCompanies = companySearchResults.filter(
                          company =>
                            company.users?.some(u => u.role === 'supplier')
                        )
                        return filteredCompanies.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className='p-4 text-center'>
                              No suppliers found
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredCompanies.map((company, index) => (
                            <Fragment key={index}>
                              <TableRow
                                onClick={() => handleSelectVendor(company)} // Make row clickable to select
                                className='bg-[#EEEEEE] hover:cursor-pointer hover:bg-[#e5f0ff]'
                              >
                                <TableCell className='rounded-l-xl px-2 py-3 text-sm'>
                                  {company._id}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {company.name}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {''}{' '}
                                  {/* No locationCode in API; leave empty */}
                                </TableCell>
                                <TableCell className='px-2 py-3 text-sm'>
                                  {/* {company.address || company.email || ''}{' '} */}
                                  {/* Use address if available, fallback to email */}
                                </TableCell>
                                <TableCell className='rounded-r-xl px-2 py-3 text-sm'>
                                  {''} {/* No city in API; leave empty */}
                                </TableCell>
                              </TableRow>
                              <tr>
                                <td
                                  colSpan={5}
                                  className='h-2 bg-transparent'
                                ></td>
                              </tr>
                            </Fragment>
                          ))
                        )
                      })()
                    )
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className='p-4 text-center'>
                        Start searching for suppliers
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
