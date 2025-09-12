'use client'

import type React from 'react'

import { useState, useRef, useEffect } from 'react'
import {
  Search,
  Flag,
  ChevronsDown,
  Edit,
  ArrowRightLeft,
  X,
  Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export interface ShipmentItem {
  referenceNumber: string
  description: string
  product: string
  BrandBrandCountry: string
  ProductionStage: string
  ApprovalPending: string
  ProductionOnTimeDelayed: string
  expactedProduction: string
  ReasonDelay: string
  Marketingpictures: string
  sampleDispatchReport: string
  inspactionReport: string
  cargoType: string
  CBM: string
  googledriveproduction: string
  googledrivedocument: string
  seaFreight: string
  deposit: string
  balancevalue: string
  originalValue: string
  PaymentTerm: string
  MaturityDate: string
  paymentRecieved: string
  etd: string
  eta: string
  dayseta: string
  transitTime: string
  departurePort: string
  destinationport: string
  TrackingLink: string
  ShippingLineCarrier: string
  TelexArranged: string
  ContainerNumber: string
  BLNumber: string
  Vessel: string
  UpdatedinERP: string
  Scheduledfordelivery: string
  Deliveredforstorage: string
  DeliveredorHandedoverFinalDestination: string
  Deliveryschedulefinaldestinationdatetime: string
  Deliveryschedulestorageifapplydatetime: string
  Packingslipmade: string
  DestinationPaymentReceived: string
  invoiceNR: string
  bcprocessed: string
}

const transitItems: ShipmentItem[] = [
  {
    referenceNumber: 'RHB2412NL',
    description:
      'ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra + WhiteX',
    product: 'Fleece Plaid Sherpa',
    BrandBrandCountry: 'Nightcare The Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'N.A.',
    sampleDispatchReport: 'Old Method'
  },
  {
    referenceNumber: 'RHB2418NL',
    description:
      'ETD 10-05-2024 NAC 92951 XWeighted Blanket V-Package week 31X',
    product: 'Weighted blanket,mattress sample',
    BrandBrandCountry: 'V Pack The Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'N.A.',
    sampleDispatchReport: 'Old Method'
  },
  {
    referenceNumber: 'RHB2415NL',
    description: 'ETD 04-09-2024 NAP 92951 XPrayer Mat Week 4-2025X',
    product: 'bamboo pillow',
    BrandBrandCountry: 'PRO VBI Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '92951 XPrayer Mat Week 4-',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'Uploaded for Approval',
    sampleDispatchReport: 'Completed'
  }
]

const productionItems: ShipmentItem[] = [
  {
    referenceNumber: 'RHB2412NL',
    description:
      'ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra + WhiteX',
    product: 'purple Mat',
    BrandBrandCountry: 'Nightcare The Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '92951 XPrayer Mat Week 4-2025X',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'N.A.',
    sampleDispatchReport: 'Old Method'
  },
  {
    referenceNumber: 'RHB2415NL',
    description: 'ETD 04-09-2024 NAP 92951 XPrayer Mat Week 4-2025X',
    product: 'Bamboo plate',
    BrandBrandCountry: 'Nightcare The Netherlands',
    ProductionStage: 'Completed',
    ApprovalPending: 'Completed',
    ProductionOnTimeDelayed: 'Delayed 7 Days',
    inspactionReport:
      'Inspection Report Completed CBM Sheet Old Method Not Required',
    cargoType: '1x40FTHQ',
    CBM: '56',
    googledriveproduction: 'https ://drive.google .com/drive/f',
    googledrivedocument: 'https ://drive.google .com/drive/f',
    seaFreight: '7135',
    deposit: '9450',
    balancevalue: '0',
    originalValue: '29444.5',
    PaymentTerm: '20/80% Before Arrival',
    MaturityDate: ' ',
    paymentRecieved: 'Received',
    etd: '22-06-2024',
    eta: '21-06-2024',
    dayseta: '=Y44-TODAY()',
    transitTime: '=X7-Y7',
    departurePort: 'SHANGHAI',
    destinationport: 'ROTTERDAM',
    TrackingLink: '',
    ShippingLineCarrier: 'one',
    TelexArranged: 'ARRANGED',
    ContainerNumber: 'ONEU1208572',
    BLNumber: 'ONEYSHAE30796600',
    Vessel: 'HMM COPENHAGEN 014W',
    UpdatedinERP: '',
    Scheduledfordelivery: '',
    Deliveredforstorage: '',
    DeliveredorHandedoverFinalDestination: '',
    Deliveryschedulefinaldestinationdatetime: '',
    Deliveryschedulestorageifapplydatetime: '',
    Packingslipmade: '',
    DestinationPaymentReceived: '',
    invoiceNR: '',
    bcprocessed: '',
    expactedProduction: '92951 XPrayer Mat Week 4-2025X',
    ReasonDelay: 'Loading Approval',
    Marketingpictures: 'N.A.',
    sampleDispatchReport: 'Old Method'
  }
]

export default function ShipmentStatus() {
  const [transitData, setTransitData] = useState<ShipmentItem[]>(transitItems)
  const [productionData, setProductionData] =
    useState<ShipmentItem[]>(productionItems)
  const [closedData, setClosedData] = useState<ShipmentItem[]>(transitItems)

  return (
    <div className='mx-auto w-full p-4'>
      <h1 className='mb-4 text-xl font-bold text-blue-900'>Shipment Status</h1>
      <div className='sideBar rounded-3xl px-4 py-4 min-[640px]:px-6 min-[640px]:py-5 lg:px-8 lg:py-6'>
        <div className='element min-[640px]:scrollable-non-mobile flex flex-col gap-3 overflow-scroll sm:items-center sm:justify-between min-[640px]:flex-row'>
          <div className='flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row min-[640px]:gap-2'>
            <div className='flex-1 space-y-2'>
              <div className='text-sm font-medium text-white'>
                What Are You Looking For?
              </div>
              <div className='relative'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500' />
                <input
                  placeholder='Search For Category'
                  className='h-10 w-full rounded-3xl bg-white py-2 pl-10 pr-4 text-sm sm:flex-1 min-[640px]:min-w-[360px]'
                />
              </div>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Category</div>
              <Select>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
                  <SelectValue placeholder='All' />
                </SelectTrigger>
                <SelectContent className=''>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='electronics'>Electronics</SelectItem>
                  <SelectItem value='clothing'>Clothing</SelectItem>
                  <SelectItem value='books'>Books</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Status</div>
              <Select>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
                  <SelectValue placeholder='All' />
                </SelectTrigger>
                <SelectContent className=''>
                  <SelectItem value='all'>All</SelectItem>
                  <SelectItem value='transit'>Transit</SelectItem>
                  <SelectItem value='production'>Under Production</SelectItem>
                  <SelectItem value='closed'>Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <div className='text-sm font-medium text-white'>Country</div>
              <div className='flex gap-2'>
                <Select>
                  <SelectTrigger className='h-10 w-full rounded-3xl bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[160px]'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-5 w-5 rounded-sm object-cover' />
                      <span className='truncate'>United State</span>
                    </div>
                  </SelectTrigger>
                  <SelectContent className=''>
                    <SelectItem value='us'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-5 w-5 rounded-sm object-cover' />
                        United State
                      </div>
                    </SelectItem>
                    <SelectItem value='uk'>
                      <div className='flex items-center gap-2'>
                        <Flag className='h-5 w-5 rounded-sm object-cover' />
                        United Kingdom
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-white'>
                  <ChevronsDown className='h-5 w-5 text-gray-500' />
                </div>
              </div>
            </div>
          </div>
          <div className='flex items-end pt-8 sm:ml-auto sm:w-[240px] sm:pl-10 min-[640px]:flex-shrink-0'>
            <Button className='h-10 w-full rounded-full bg-slate-500 bg-opacity-50 px-6 text-sm font-medium text-white hover:bg-opacity-40 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-full min-[640px]:min-w-[100px]'>
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className='space-y-6'>
        <ShipmentSection
          title='Transit'
          items={transitData}
          onUpdateItems={updatedItems => setTransitData(updatedItems)}
        />
        <ShipmentSection
          title='Under production (not shipped yet)'
          items={productionData}
          onUpdateItems={updatedItems => setProductionData(updatedItems)}
        />
        <ShipmentSection
          title='Closed'
          items={closedData}
          onUpdateItems={updatedItems => setClosedData(updatedItems)}
        />
      </div>
    </div>
  )
}

export function ShipmentSection({
  title,
  items,
  onUpdateItems
}: {
  title: string
  items: ShipmentItem[]
  onUpdateItems: (items: ShipmentItem[]) => void
}) {
  const [editingCell, setEditingCell] = useState<{
    rowIndex: number
    columnKey: keyof ShipmentItem
    value: string
  } | null>(null)

  const [editingRow, setEditingRow] = useState<{
    rowIndex: number
    item: ShipmentItem
  } | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input when editing cell
  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus()
    }
  }, [editingCell])

  // Handle double click on cell
  const handleCellDoubleClick = (
    rowIndex: number,
    columnKey: keyof ShipmentItem,
    value: string
  ) => {
    setEditingCell({
      rowIndex,
      columnKey,
      value
    })
  }

  // Handle cell edit save
  const handleCellEditSave = () => {
    if (editingCell) {
      const updatedItems = [...items]
      updatedItems[editingCell.rowIndex] = {
        ...updatedItems[editingCell.rowIndex],
        [editingCell.columnKey]: editingCell.value
      }
      onUpdateItems(updatedItems)
      setEditingCell(null)
    }
  }

  // Handle cell edit cancel
  const handleCellEditCancel = () => {
    setEditingCell(null)
  }

  // Handle edit button click
  const handleEditButtonClick = (rowIndex: number) => {
    setEditingRow({
      rowIndex,
      item: { ...items[rowIndex] }
    })
  }

  // Handle row edit save
  const handleRowEditSave = () => {
    if (editingRow) {
      const updatedItems = [...items]
      updatedItems[editingRow.rowIndex] = editingRow.item
      onUpdateItems(updatedItems)
      setEditingRow(null)
    }
  }

  // Handle row edit field change
  const handleRowEditChange = (key: keyof ShipmentItem, value: string) => {
    if (editingRow) {
      setEditingRow({
        ...editingRow,
        item: {
          ...editingRow.item,
          [key]: value
        }
      })
    }
  }

  // Handle key press in cell edit
  const handleCellKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCellEditSave()
    } else if (e.key === 'Escape') {
      handleCellEditCancel()
    }
  }

  // Render cell content
  const renderCellContent = (
    item: ShipmentItem,
    key: keyof ShipmentItem,
    rowIndex: number
  ) => {
    const value = item[key]

    if (
      editingCell &&
      editingCell.rowIndex === rowIndex &&
      editingCell.columnKey === key
    ) {
      return (
        <div className='flex items-center'>
          <input
            ref={inputRef}
            type='text'
            value={editingCell.value}
            onChange={e =>
              setEditingCell({ ...editingCell, value: e.target.value })
            }
            onKeyDown={handleCellKeyPress}
            onBlur={handleCellEditSave}
            className='w-full rounded-md border border-blue-500 p-1'
          />
          <div className='ml-1 flex'>
            <button
              onClick={handleCellEditSave}
              className='p-1 text-green-600 hover:text-green-800'
            >
              <Check className='h-4 w-4' />
            </button>
            <button
              onClick={handleCellEditCancel}
              className='p-1 text-red-600 hover:text-red-800'
            >
              <X className='h-4 w-4' />
            </button>
          </div>
        </div>
      )
    }

    return (
      <div
        onDoubleClick={() =>
          handleCellDoubleClick(rowIndex, key, value as string)
        }
        className='cursor-pointer rounded p-1 transition-colors hover:bg-blue-50'
      >
        {value as string}
      </div>
    )
  }

  return (
    <div className='overflow-x-scroll'>
      <h2 className='mb-1 mt-4 pl-4 font-bold text-blue-900'>{title}</h2>
      <div className='w-fit rounded-lg'>
        <div className='relative rounded-xl bg-gray-100'>
          <ScrollArea className='h-fit border border-gray-100'>
            <Table>
              <TableHeader className='sideBar sticky top-0 text-white'>
                <TableRow>
                  <TableHead className='rounded-l-2xl py-4 text-sm'>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='button flex h-8 items-center gap-2 rounded-md bg-white text-blue-900'
                    >
                      Reference 1
                      <ArrowRightLeft className='h-3 w-3' />
                    </Button>
                  </TableHead>
                  <TableHead className='py-4 text-sm'>
                    <Button
                      variant='ghost'
                      size='sm'
                      className='ml-3 h-8 text-white hover:bg-blue-300'
                    >
                      Reference 2
                    </Button>
                  </TableHead>
                  <TableHead className='py-4 text-sm text-white'>
                    Products
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Brand + Brand Country
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Production Stage
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Approval Pending
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Production On Time/Delayed
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Expected Production Ready Date if Delayed
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Reason Delay
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Marketing Pictures
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Samples Dispatch Report
                  </TableHead>

                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Inspection report + CBM Sheet
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Cargo Type
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    CBM
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Google drive link ETD Production
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Google drive link Documents
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Sea freight
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Deposit
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Balance Value
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Original Value
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Payment Term
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Maturity Date
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Payment received
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    ETD
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    ETA
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Days ETA
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Transit Time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Departure Port
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Destination Port
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Tracking Link
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Shipping Line/Carrier
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Telex Arranged
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Container Number
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    BL Number
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Vessel
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Updated in ERP
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Scheduled for delivery
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivered for storage
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivered or Handed over Final Destination
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivery schedule final destination date + time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Delivery schedule storage if apply date + time
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Packingslip made
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Destination Payment Received
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    Invoice NR
                  </TableHead>
                  <TableHead className='whitespace-nowrap py-4 text-sm text-white'>
                    BC Processed
                  </TableHead>
                  <TableHead className='rounded-r-2xl py-4 text-sm text-white'>
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className=''>
                {items.map((item, rowIndex) => (
                  <TableRow
                    key={`${item.referenceNumber}-${rowIndex}`}
                    className='statusColor mx-3 mb-2 mt-2 whitespace-nowrap text-blue-950 transition-colors hover:cursor-pointer'
                  >
                    <TableCell className='w-36 p-4 text-sm font-medium'>
                      {renderCellContent(item, 'referenceNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='flex-1 p-4 text-sm'>
                      {renderCellContent(item, 'description', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'product', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'BrandBrandCountry', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ProductionStage', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ApprovalPending', rowIndex)}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'ProductionOnTimeDelayed',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-96 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'expactedProduction', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ReasonDelay', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Marketingpictures', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'sampleDispatchReport',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'inspactionReport', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'cargoType', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'CBM', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'googledriveproduction',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'googledrivedocument', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'seaFreight', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'deposit', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'balancevalue', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'originalValue', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'PaymentTerm', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'MaturityDate', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'paymentRecieved', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'etd', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'eta', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'dayseta', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'transitTime', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'departurePort', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'destinationport', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'TrackingLink', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ShippingLineCarrier', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'TelexArranged', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'ContainerNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'BLNumber', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Vessel', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'UpdatedinERP', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Scheduledfordelivery',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Deliveredforstorage', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'DeliveredorHandedoverFinalDestination',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Deliveryschedulefinaldestinationdatetime',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'Deliveryschedulestorageifapplydatetime',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'Packingslipmade', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(
                        item,
                        'DestinationPaymentReceived',
                        rowIndex
                      )}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'invoiceNR', rowIndex)}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {renderCellContent(item, 'bcprocessed', rowIndex)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='mr-2 hover:bg-transparent'
                        onClick={() => handleEditButtonClick(rowIndex)}
                      >
                        <Edit className='h-4 w-4' />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      </div>

      {/* Edit Row Dialog */}
      <Dialog
        open={editingRow !== null}
        onOpenChange={open => !open && setEditingRow(null)}
      >
        <DialogContent className='max-h-[90vh] max-w-5xl overflow-y-auto'>
          <DialogHeader>
            <DialogTitle>Edit Shipment Details</DialogTitle>
          </DialogHeader>

          {editingRow && (
            <div className='grid grid-cols-3 gap-4 py-4'>
              <div className='space-y-2'>
                <Label htmlFor='referenceNumber'>Reference Number</Label>
                <input
                  id='referenceNumber'
                  value={editingRow.item.referenceNumber}
                  onChange={e =>
                    handleRowEditChange('referenceNumber', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='product'>Product</Label>
                <input
                  id='product'
                  value={editingRow.item.product}
                  onChange={e => handleRowEditChange('product', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='BrandBrandCountry'>Brand + Brand Country</Label>
                <input
                  id='BrandBrandCountry'
                  value={editingRow.item.BrandBrandCountry}
                  onChange={e =>
                    handleRowEditChange('BrandBrandCountry', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='col-span-3 space-y-2'>
                <Label htmlFor='description'>Description</Label>
                <input
                  id='description'
                  value={editingRow.item.description}
                  onChange={e =>
                    handleRowEditChange('description', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ProductionStage'>Production Stage</Label>
                <input
                  id='ProductionStage'
                  value={editingRow.item.ProductionStage}
                  onChange={e =>
                    handleRowEditChange('ProductionStage', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ApprovalPending'>Approval Pending</Label>
                <input
                  id='ApprovalPending'
                  value={editingRow.item.ApprovalPending}
                  onChange={e =>
                    handleRowEditChange('ApprovalPending', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ProductionOnTimeDelayed'>
                  Production On Time/Delayed
                </Label>
                <input
                  id='ProductionOnTimeDelayed'
                  value={editingRow.item.ProductionOnTimeDelayed}
                  onChange={e =>
                    handleRowEditChange(
                      'ProductionOnTimeDelayed',
                      e.target.value
                    )
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='expactedProduction'>
                  Expected Production Ready Date
                </Label>
                <input
                  id='expactedProduction'
                  value={editingRow.item.expactedProduction}
                  onChange={e =>
                    handleRowEditChange('expactedProduction', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ReasonDelay'>Reason Delay</Label>
                <input
                  id='ReasonDelay'
                  value={editingRow.item.ReasonDelay}
                  onChange={e =>
                    handleRowEditChange('ReasonDelay', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='Marketingpictures'>Marketing Pictures</Label>
                <input
                  id='Marketingpictures'
                  value={editingRow.item.Marketingpictures}
                  onChange={e =>
                    handleRowEditChange('Marketingpictures', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='sampleDispatchReport'>
                  Sample Dispatch Report
                </Label>
                <input
                  id='sampleDispatchReport'
                  value={editingRow.item.sampleDispatchReport}
                  onChange={e =>
                    handleRowEditChange('sampleDispatchReport', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='inspactionReport'>Inspection Report</Label>
                <input
                  id='inspactionReport'
                  value={editingRow.item.inspactionReport}
                  onChange={e =>
                    handleRowEditChange('inspactionReport', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='cargoType'>Cargo Type</Label>
                <input
                  id='cargoType'
                  value={editingRow.item.cargoType}
                  onChange={e =>
                    handleRowEditChange('cargoType', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='CBM'>CBM</Label>
                <input
                  id='CBM'
                  value={editingRow.item.CBM}
                  onChange={e => handleRowEditChange('CBM', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='seaFreight'>Sea Freight</Label>
                <input
                  id='seaFreight'
                  value={editingRow.item.seaFreight}
                  onChange={e =>
                    handleRowEditChange('seaFreight', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='deposit'>Deposit</Label>
                <input
                  id='deposit'
                  value={editingRow.item.deposit}
                  onChange={e => handleRowEditChange('deposit', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='balancevalue'>Balance Value</Label>
                <input
                  id='balancevalue'
                  value={editingRow.item.balancevalue}
                  onChange={e =>
                    handleRowEditChange('balancevalue', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='originalValue'>Original Value</Label>
                <input
                  id='originalValue'
                  value={editingRow.item.originalValue}
                  onChange={e =>
                    handleRowEditChange('originalValue', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='PaymentTerm'>Payment Term</Label>
                <input
                  id='PaymentTerm'
                  value={editingRow.item.PaymentTerm}
                  onChange={e =>
                    handleRowEditChange('PaymentTerm', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='paymentRecieved'>Payment Received</Label>
                <input
                  id='paymentRecieved'
                  value={editingRow.item.paymentRecieved}
                  onChange={e =>
                    handleRowEditChange('paymentRecieved', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='etd'>ETD</Label>
                <input
                  id='etd'
                  value={editingRow.item.etd}
                  onChange={e => handleRowEditChange('etd', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='eta'>ETA</Label>
                <input
                  id='eta'
                  value={editingRow.item.eta}
                  onChange={e => handleRowEditChange('eta', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='departurePort'>Departure Port</Label>
                <input
                  id='departurePort'
                  value={editingRow.item.departurePort}
                  onChange={e =>
                    handleRowEditChange('departurePort', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='destinationport'>Destination Port</Label>
                <input
                  id='destinationport'
                  value={editingRow.item.destinationport}
                  onChange={e =>
                    handleRowEditChange('destinationport', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ShippingLineCarrier'>
                  Shipping Line/Carrier
                </Label>
                <input
                  id='ShippingLineCarrier'
                  value={editingRow.item.ShippingLineCarrier}
                  onChange={e =>
                    handleRowEditChange('ShippingLineCarrier', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='ContainerNumber'>Container Number</Label>
                <input
                  id='ContainerNumber'
                  value={editingRow.item.ContainerNumber}
                  onChange={e =>
                    handleRowEditChange('ContainerNumber', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='BLNumber'>BL Number</Label>
                <input
                  id='BLNumber'
                  value={editingRow.item.BLNumber}
                  onChange={e =>
                    handleRowEditChange('BLNumber', e.target.value)
                  }
                  className='w-full rounded-md border p-2'
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='Vessel'>Vessel</Label>
                <input
                  id='Vessel'
                  value={editingRow.item.Vessel}
                  onChange={e => handleRowEditChange('Vessel', e.target.value)}
                  className='w-full rounded-md border p-2'
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant='outline' onClick={() => setEditingRow(null)}>
              Cancel
            </Button>
            <Button onClick={handleRowEditSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
