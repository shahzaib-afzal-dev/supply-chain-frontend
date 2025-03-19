'use client'

import { Search, Flag, ChevronsDown, Edit, ArrowRightLeft } from 'lucide-react'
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

// const closedItems: ShipmentItem[] = [
//   {
//     id: "6",
//     reference: "ETD 28-02-2024 MAR NARE APM GHAR UDEA Area YD to Area ANTW x VEHICLE",
//     product: "Keep in Box",
//     status: "Closed"
//   },
//   {
//     id: "7",
//     reference: "ETD 20-04-2024 NARE MAR Bamboo Plate NgD Carb x in house by PaynX",
//     product: "Bamboo plate & dishwasher",
//     status: "Closed"
//   }
// ]

export default function ShipmentStatus() {
  return (
    //max-w-[1400px]
    <div className='mx-auto w-full p-4'>
      <h1 className='mb-4 text-xl font-bold text-blue-900'>Shipment Status</h1>
      <div className='sideBar mb-2 rounded-3xl py-6 md:px-8'>
        <div className='flex flex-col items-center gap-2 md:flex-row md:gap-4'>
          <div className='flex-1'>
            <div className='mb-2 text-white'>What Are You Looking For?</div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500' />
              <input
                placeholder='Search For Category'
                className='w-full rounded-full bg-white py-2 pl-10'
              />
            </div>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Category</div>
            <Select>
              <SelectTrigger className='w-[180px] bg-white'>
                <SelectValue placeholder='All' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All</SelectItem>
                <SelectItem value='electronics'>Electronics</SelectItem>
                <SelectItem value='clothing'>Clothing</SelectItem>
                <SelectItem value='books'>Books</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Status</div>
            <Select>
              <SelectTrigger className='w-[180px] bg-white'>
                <SelectValue placeholder='All' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All</SelectItem>
                <SelectItem value='transit'>Transit</SelectItem>
                <SelectItem value='production'>Under Production</SelectItem>
                <SelectItem value='closed'>Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Country</div>
            <div className='flex gap-2'>
              <Select>
                <SelectTrigger className='w-[180px] bg-white'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-5 w-5 rounded-sm object-cover' />
                    <span>United State</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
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
              <div className='flex items-center justify-center rounded-lg bg-white px-2'>
                <ChevronsDown className='text-gray-500' />
              </div>
            </div>
          </div>

          <div className='md:pt-8'>
            <Button className='rounded-full bg-slate-500 bg-opacity-50 px-8 text-white hover:bg-opacity-40'>
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className='space-y-6'>
        <ShipmentSection title='Transit' items={transitItems} />
        <ShipmentSection
          title='Under production (not shipped yet)'
          items={productionItems}
        />
        <ShipmentSection title='Closed' items={transitItems} />
      </div>
    </div>
  )
}

// function ShipmentSection({ title }: { title: string; items: ShipmentItem[] }) {
//   return (
//     <div className=' overflow-x-scroll element'>
//       <h2 className='mb-1 mt-4 pl-4 font-bold text-blue-900'>{title}</h2>
//       <div className='rounded-lg w-fit'>
//         <div className='sideBar rounded-xl text-white'>
//           <div className='flex items-center justify-between px-4'>
//             <div className='flex items-center gap-4'>
//               <Button
//                 variant='ghost'
//                 size='sm'
//                 className='button flex h-8 items-center gap-2 rounded-md bg-white text-blue-900'
//               >
//                 Reference 1
//                 <ArrowRightLeft className='h-3 w-3' />
//               </Button>
//               <Button
//                 variant='ghost'
//                 size='sm'
//                 className='ml-3 h-8 text-white hover:bg-blue-300'
//               >
//                 Reference 2
//               </Button>
//             </div>
//             <div className='py-4 pl-72 text-sm font-medium'>Products</div>
//             <div className='py-4 pl-20 text-sm font-medium whitespace-nowrap'>Brand + Brand Country</div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Production Stage</div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Approval Pending </div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Production On Time/Delayed</div>
//             <div className='py-4  text-sm font-medium '>Expected Production Ready Date if Delayed</div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Reason Delay</div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Marketing Pictures</div>
//             <div className='py-4  text-sm font-medium whitespace-nowrap'>Samples Dispatch Report</div>
//             {/* <div className='py-4  text-sm font-medium whitespace-nowrap'>Production On Time/Delayed</div> */}
//           </div>
//         </div>
//         <div className='statusBg relative'>
//           {/* //bg-gradient-to-r from-blue-50 to-purple-50 */}
//           <ScrollArea className='h-[200px] border border-gray-100'>
//             <div className='min-w-[800px]'>
//               {transitItems.map(item => (
//                 <div
//                   key={item.referenceNumber}
//                   className='statusColor whitespace-nowrap mx-3 mb-2 mt-2 flex items-center rounded-3xl text-blue-950 transition-colors hover:cursor-pointer'
//                 >
//                   <div className='w-36 p-4 text-sm font-medium'>
//                     {item.referenceNumber}
//                   </div>
//                   <div className='flex-1 p-4 text-sm'>{item.description}</div>
//                   <div className='w-64 whitespace-nowrap p-4 text-sm'>
//                     {item.product}
//                   </div>
//                   <div className='w-64 whitespace-nowrap p-4 text-sm'>
//                     {item.BrandBrandCountry}
//                   </div>
//                   <div className='w-64 whitespace-nowrap p-4 text-sm'>
//                     {item.ProductionStage}
//                   </div>
//                   <div className='w-64 whitespace-nowrap p-4 text-sm'>
//                     {item.ApprovalPending}
//                   </div>
//                   <div className='w-64 whitespace-nowrap p-4 text-sm'>
//                   {item.ProductionOnTimeDelayed}
//                   </div>
//                   <div className='w-96 whitespace-nowrap p-4 text-sm'>
//                   {item.expactedProduction}
//                   </div>
//                   <div className='w-72 whitespace-nowrap p-4 text-sm'>
//                   {item.ReasonDelay}
//                   </div>
//                   <div className='w-72 whitespace-nowrap p-4 text-sm'>
//                   {item.Marketingpictures}
//                   </div>
//                   <div className='w-72 whitespace-nowrap p-4 text-sm'>
//                   {item.sampleDispatchReport}
//                   </div>
//                   <Button
//                     variant='ghost'
//                     size='icon'
//                     className='mr-2 hover:bg-transparent'
//                   >
//                     <Edit className='h-4 w-4' />
//                   </Button>
//                 </div>
//               ))}
//             </div>
//             {/* Custom Vertical Scrollbar */}
//             <div className='absolute bottom-1 left-0 top-1 w-2'>
//               <div className='relative h-full w-full'>
//                 {/* Scrollbar Track */}
//                 <div className='absolute inset-0 rounded-full bg-gray-200' />
//                 {/* Scrollbar Thumb */}
//                 <div
//                   className='absolute left-0 top-0 h-24 w-full rounded-full bg-gradient-to-b from-blue-400 to-blue-900'
//                   style={{ top: '20%' }}
//                 />
//                 {/* End Caps */}
//                 <div className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
//                 <div className='absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
//               </div>
//             </div>
//             {/* Custom Horizontal Scrollbar */}
//             <div className='absolute bottom-1 left-0 right-1 h-2'>
//               <div className='relative h-full w-full'>
//                 {/* Scrollbar Track */}
//                 <div className='absolute inset-0 rounded-full bg-gray-200' />
//                 {/* Scrollbar Thumb */}
//                 <div
//                   className='absolute left-0 top-0 h-full w-56 rounded-full bg-gradient-to-r from-blue-400 to-blue-900'
//                   style={{ left: '15%' }}
//                 />
//                 {/* End Caps */}
//                 <div className='absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900 text-white'/>
//                 <div className='absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900' />
//               </div>
//             </div>
//           </ScrollArea>
//         </div>
//       </div>
//     </div>
//   )
// }

export function ShipmentSection({
  title,
  items
}: {
  title: string
  items: ShipmentItem[]
}) {
  return (
    <div className=' overflow-x-scroll'>
      <h2 className='mb-1 mt-4 pl-4 font-bold text-blue-900'>{title}</h2>
      <div className='w-fit rounded-lg'>
        <div className='relative rounded-xl bg-gray-100'>
          <ScrollArea className='h-fit border border-gray-100'> {/*h-[300px] */}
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
                  <TableHead className='py-4 text-sm text-white whitespace-nowrap'>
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
                  <TableHead className='py-4 text-sm text-white rounded-r-2xl'>
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className=''>
                {items.map(item => (
                  <TableRow
                    key={item.referenceNumber}
                    className='statusColor mx-3 mb-2 mt-2 whitespace-nowrap text-blue-950 transition-colors hover:cursor-pointer'
                  >
                    <TableCell className='w-36 p-4 text-sm font-medium'>
                      {item.referenceNumber}
                    </TableCell>
                    <TableCell className='flex-1 p-4 text-sm'>
                      {item.description}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {item.product}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {item.BrandBrandCountry}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {item.ProductionStage}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {item.ApprovalPending}
                    </TableCell>
                    <TableCell className='w-64 whitespace-nowrap p-4 text-sm'>
                      {item.ProductionOnTimeDelayed}
                    </TableCell>
                    <TableCell className='w-96 whitespace-nowrap p-4 text-sm'>
                      {item.expactedProduction}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.ReasonDelay}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Marketingpictures}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.sampleDispatchReport}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.inspactionReport}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.cargoType}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.CBM}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.googledriveproduction}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.googledrivedocument}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.seaFreight}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.deposit}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.balancevalue}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.originalValue}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.PaymentTerm}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.MaturityDate}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.paymentRecieved}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.etd}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.eta}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.dayseta}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.transitTime}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.departurePort}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.destinationport}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.TrackingLink}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.ShippingLineCarrier}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.TelexArranged}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.ContainerNumber}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.BLNumber}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Vessel}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.UpdatedinERP}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Scheduledfordelivery}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Deliveredforstorage}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.DeliveredorHandedoverFinalDestination}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Deliveryschedulefinaldestinationdatetime}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Deliveryschedulestorageifapplydatetime}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.Packingslipmade}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.DestinationPaymentReceived}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.invoiceNR}
                    </TableCell>
                    <TableCell className='w-72 whitespace-nowrap p-4 text-sm'>
                      {item.bcprocessed}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='mr-2 hover:bg-transparent'
                      >
                        <Edit className='h-4 w-4' />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
          {/* Custom Vertical Scrollbar */}
          {/* <div className='absolute bottom-1 left-0 top-20 w-2'>
            <div className='relative h-full w-full'>
              <div className='absolute inset-0 rounded-full bg-gray-200' />
              <div
                className='absolute left-0 top-0 h-24 w-full rounded-full bg-gradient-to-b from-blue-400 to-blue-900'
                style={{ top: '20%' }}
              />
              <div className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
              <div className='absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
            </div>
          </div> */}
          {/* Custom Horizontal Scrollbar */}
          {/* <div className='absolute bottom-1 left-0 right-1 h-2'>
            <div className='relative h-full w-full'>
              <div className='absolute inset-0 rounded-full bg-gray-200' />
              <div
                className='absolute left-0 top-0 h-full w-56 rounded-full bg-gradient-to-r from-blue-400 to-blue-900'
                style={{ left: '15%' }}
              />
              <div className='absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900 text-white' />
              <div className='absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900' />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}
