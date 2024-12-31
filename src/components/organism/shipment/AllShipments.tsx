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
  ChevronRight,
  Edit,
  FileSymlink,
  Filter,
  Flag,
  MoreHorizontal,
  Package,
  Search,
  Share2,
  Ship,
  Table2,
  Truck
} from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { MoreVertical } from 'lucide-react'

interface ShipmentData {
  id: string
  status: 'Delivered'
  deliveryNote: string
  shippedDate: string
  timeAgoShipped: string
  deliveryDate: string
  timeAgoDelivery: string
  origin: 'US' | 'UK'
  destination: 'US' | 'CH'
  carrier: string
}

const shipments: ShipmentData[] = [
  {
    id: 'REF9237459287B',
    status: 'Delivered',
    deliveryNote: '5 AUG - Delivered At Font',
    shippedDate: '2023-09-10',
    timeAgoShipped: '3 Months ago',
    deliveryDate: '2024-12-09',
    timeAgoDelivery: '2 Months ago',
    origin: 'US',
    destination: 'CH',
    carrier: 'carrier-1'
  },
  {
    id: 'GDA9237459234A',
    status: 'Delivered',
    deliveryNote: '5 AUG - Delivered At Font',
    shippedDate: '2023-09-10',
    timeAgoShipped: '3 Months ago',
    deliveryDate: '2024-12-09',
    timeAgoDelivery: '2 Months ago',
    origin: 'UK',
    destination: 'CH',
    carrier: 'maersk'
  },
  {
    id: 'REF9237459287C',
    status: 'Delivered',
    deliveryNote: '5 AUG - Delivered At Font',
    shippedDate: '2023-09-10',
    timeAgoShipped: '3 Months ago',
    deliveryDate: '2024-12-09',
    timeAgoDelivery: '2 Months ago',
    origin: 'US',
    destination: 'CH',
    carrier: 'carrier-1'
  },
  {
    id: 'GDA9237459234C',
    status: 'Delivered',
    deliveryNote: '5 AUG - Delivered At Font',
    shippedDate: '2023-09-10',
    timeAgoShipped: '3 Months ago',
    deliveryDate: '2024-12-09',
    timeAgoDelivery: '2 Months ago',
    origin: 'UK',
    destination: 'CH',
    carrier: 'maersk'
  }
  // Add more shipment data here
]

export default function ShipmentDashboard() {
  return (
    <div className='w-full rounded-xl bg-blue-50'>
      {/* Header */}
      <header className='flex items-center justify-between border-b p-4'>
        <div className='flex flex-col md:flex-row items-center gap-4'>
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
            />
          </div>
        </div>
        <div className='flex flex-col md:flex-row items-center gap-4'>
          <Button size='icon' variant='outline'>
            <Bell className='h-5 w-5' />
          </Button>
          <Button variant='outline'>
            <Filter className='mr-2 h-4 w-4' />
            Filter
          </Button>
          <Button variant='outline'>
            <Share2 className='mr-2 h-4 w-4' />
            Share
          </Button>
        </div>
      </header>

      {/* Toolbar */}
      <div className='flex flex-col sm:flex-row items-center justify-between border-b p-4'>
        <div className='flex flex-col sm:flex-row items-center gap-4'>
          <Button className='gap-2'>
            <Table2 className='h-4 w-4' />
            Select Columns
          </Button>
          <div className='relative'>
            <Search className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              MultiSearch
            </Button>
          </div>
          <div className='relative'>
            <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              Add Shipments
            </Button>
          </div>
          <div className='relative'>
            <FileSymlink className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-950 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              Add Shipments
            </Button>
          </div>
        </div>
        <div className='flex flex-col sm:flex-row items-center gap-4'>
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
          <Button size='icon' variant='outline'>
            <MoreHorizontal className='h-4 w-4' />
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className='md:p-4 '>
          <div className='w-full overflow-scroll'>
            {/* Header */}
            <div className='flex bg-[#002B49] px-10 py-4 text-sm font-medium text-white rounded-t-xl'>
              <div className='w-[220px]'>SHIPMENTS</div>
              <div className='w-[220px]'>STATUS</div>
              <div className='w-[180px]'>SHIPPED</div>
              <div className='w-[180px]'>DELIVERY</div>
              <div className='w-[180px]'>RECIPNET ↑</div>
              <div className='flex-1'>CARRIER</div>
            </div>

            {/* Table Body */}
            <div className='divide-y divide-gray-100 bg-white py-1  rounded-xl'>
              {shipments.map((shipment, index) => (
                <div
                  key={shipment.id}
                  className={`flex items-center px-6 py-4 rounded-xl m-2  ${
                    index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'
                  }`}
                >
                  {/* Shipment ID */}
                  <div className='flex w-[220px] items-center gap-3'>
                    <Checkbox className='rounded-sm' />
                    <div className='flex items-center gap-2'>
                      <span className='text-sm font-medium'>{shipment.id}</span>
                      <div className='h-1.5 w-1.5 rounded-full bg-blue-600'></div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className='w-[220px]'>
                    <div className='flex flex-col gap-1'>
                      <span className='inline-flex w-fit items-center rounded-full bg-[#e6fff2] px-2 py-0.5 text-xs font-medium text-green-700'>
                        • Delivered
                      </span>
                      <span className='text-xs text-gray-500'>
                        {shipment.deliveryNote}
                      </span>
                    </div>
                  </div>

                  {/* Shipped Date */}
                  <div className='w-[180px]'>
                    <div className='flex flex-col'>
                      <div className='flex items-center gap-1'>
                      <Truck className='w-4 h-4'/>
                      <span className='text-sm'>{shipment.shippedDate}</span>
                      </div>
                      <span className='text-xs pl-3 text-gray-500'>
                        {shipment.timeAgoShipped}
                      </span>
                    </div>
                  </div>

                  {/* Delivery Date */}
                  <div className='w-[180px]'>
                    <div className='flex flex-col'>
                    <div className='flex items-center gap-1'>
                      <Package className='w-4 h-4'/>
                      <span className='text-sm'>{shipment.shippedDate}</span>
                      </div>
                      <span className='text-xs pl-3 text-gray-500'>
                        {shipment.timeAgoDelivery}
                      </span>
                    </div>
                  </div>

                  {/* Origin/Destination */}
                  <div className='flex w-[200px] items-center'>
                    <div className='flex items-center gap-2'>
                      <Flag
                        className='h-4 w-5 rounded-sm object-cover fill-current'
                      />
                      <span className='text-sm'>{shipment.origin}</span>
                      <span className='mx-1 text-gray-400'>→</span>
                      <Flag
                        className='h-4 w-5 rounded-sm object-cover fill-current'
                      />
                      <span className='text-sm'>{shipment.destination}</span>
                    </div>
                  </div>

                  {/* Carrier */}
                  <div className='flex flex-1 items-center justify-between'>
                    <Ship
                      className='h-6 w-auto'
                    />
                    <Button variant='ghost' size='icon' className='h-8 w-8'>
                      <MoreVertical className='h-4 w-4' />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
      </div>
    </div>
  )
}
