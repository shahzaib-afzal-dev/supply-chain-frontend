'use client'
import Avatar from '@/assets/dashboard/tasks/avatar.svg'
import supplierIcon from '@/assets/dashboard/tasks/supplierIcon.svg'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ChevronLeft, ChevronRight, Filter, Search, Share2 } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import approvedIcon from '@/assets/dashboard/tasks/approved.svg'
import rejectIcon from '@/assets/dashboard/tasks/reject.svg'
import { useRouter } from 'next/navigation'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

const deliveries = [
  {
    id: 1,
    avatar: Avatar,
    supplier: 'Van Egmont Elikmeet 080380',
    buyer: 'Van Egmont Elikmeet',
    purchaseOrder: '980000000000002',
    destination: '083033333333003 oymen County Shpto',
    deliveryDate: '14 November 2024',
    taskType: 'Delivery time approval',
    status: 'approved'
  }
  // Repeat similar items for demonstration
].concat(
  Array(8)
    .fill(0)
    .map((_, i) => ({
      id: i + 2,
      avatar: Avatar,
      supplier: 'Van Egmont Elikmeet 080380',
      buyer: 'Van Egmont Elikmeet',
      purchaseOrder: '980000000000002',
      destination: '083033333333003 oymen County Shpto',
      deliveryDate: '14 November 2024',
      taskType: 'Loading approval',
      status: i % 2 === 0 ? 'approved' : 'rejected'
    }))
)

export default function Component() {
  
  const router = useRouter()
  return (
    <div className='tasktable rounded-lg bg-gray-50  py-4 sm:rounded-3xl sm:px-6'>
      {/* Modal Header */}
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-xl font-bold text-blue-900'>Tasks</h1>
        {/* <div className='flex space-x-4 rounded-3xl bg-white px-4 py-1 shadow-md'> */}
          {/* <Button className='bg-white px-6 py-1 text-gray-800 rounded-full hover:shadow-lg'>
            Close
          </Button>
          <Button className='sideBar rounded-full px-8 py-1 text-white hover:shadow-xl'>
            Open
          </Button> */}
          <Tabs defaultValue="close" className="shadow-lg rounded-full p-1 pb-2 bg-gray-50">
          <TabsList className="grid w-full grid-cols-2 bg-gray-50 px-2 rounded-full">
            <TabsTrigger
              value="close"
              className="rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
            >
              Close
            </TabsTrigger>
            <TabsTrigger
              value="open"
              className="rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
            >
              Open
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {/* </div> */}
      </div>
      <div className='w-full'>
        <div className='sideBar mb-4 rounded-3xl p-4 sm:rounded-full sm:p-6 sm:py-2 flex sm:flex-row flex-col justify-between'>
          {/* <nav className='flex items-center justify-between text-sm text-white overflow-scroll gap-6 sm:gap-0 element'>
            <span className='w-12'></span>
            <span className='w-1/6 sm:pl-12'>Supplier</span>
            <span className='w-1/6'>Buyer</span>
            <span className='w-1/6'>Purchase Order</span>
            <span className='w-1/6'>Destination</span>
            <span className='w-1/6 sm:pl-12'>First delivery</span>
            <span className='sm:w-12'>Process</span>
            <Image src={filterSvg} alt='filter Image' className='ml-6'/>
          </nav> */}
          <div className='relative mb-4 sm:mb-0'>
            <Search className='absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 transform text-black ' />
            <input
              type='text'
              placeholder='Search'
              className='w-full rounded-full border border-gray-300 p-2 pl-12 focus:ring-2 focus:ring-blue-400'
            />
          </div>
          <div className='flex sm:flex-row flex-col gap-4'>
          <Button className=' rounded-full p-5 bg-white text-[#002b5c] lg:flex-1'>
                <Filter className='mr-2 h-5 w-5 fill-white' />
                Filter
              </Button>
            <Button className=' rounded-full p-5 bg-white text-[#002b5c] lg:flex-1'>
              <Share2 className='mr-2 h-5 w-5' />
              Share
            </Button>
          </div>
        </div>

        <div className='rounded-lg border bg-white'>
          <Table>
            <TableHeader className=''>
              <TableRow className='sideBar hover:cursor-pointer'>
                <TableHead className='rounded-l-full py-9 text-white'></TableHead>
                <TableHead className='text-center text-white'>
                  Supplier
                </TableHead>
                <TableHead className='text-center text-white'>Buyer</TableHead>
                <TableHead className='text-center text-white'>
                  Purchase Order
                </TableHead>
                <TableHead className='text-center text-white'>
                  Destination
                </TableHead>
                <TableHead className='text-center text-white'>
                  First delivery
                </TableHead>
                <TableHead className='text-center text-white'>
                  Task Type
                </TableHead>
                <TableHead className='rounded-r-full text-white pr-6'>
                  Process
                </TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries.map(delivery => (
                <TableRow
                  key={delivery.id}
                  className={
                    // delivery.id === 5
                    //   ? 'rounded-lg border border-purple-200 bg-white'
                    //   : 'bg-gray-50'
                    'hover:h-20 hover:cursor-pointer hover:border-2 hover:border-pink-400'
                  }
                  onClick={() =>
                    router.push(`/tasks/${delivery.id}`, { scroll: false })
                  }
                >
                  <TableCell>
                    <Image
                      src={delivery.avatar}
                      alt='User avatar'
                      className='sm:h-12 sm:w-12'
                      // width={100}
                    />
                  </TableCell>
                  <TableCell className=''>
                    <div className='flex items-center gap-2'>
                      <Image
                        className='h-5 w-5 text-blue-600'
                        src={supplierIcon}
                        alt='supplier Icon'
                      />
                      {/* <Building2 className="w-5 h-5 text-blue-600" /> */}
                      <span className='text-sm'>{delivery.supplier}</span>
                    </div>
                  </TableCell>
                  <TableCell className=''>
                    <div className='flex items-center gap-2'>
                      <Image
                        className='h-5 w-5 text-blue-600'
                        src={supplierIcon}
                        alt='supplier Icon'
                      />
                      <span className='text-sm'>{delivery.buyer}</span>
                    </div>
                  </TableCell>
                  <TableCell className='text-sm'>
                    {delivery.purchaseOrder}
                  </TableCell>
                  <TableCell className='h-14 whitespace-normal text-sm'>
                    {delivery.destination}
                  </TableCell>
                  <TableCell className='text-sm'>
                    {delivery.deliveryDate}
                  </TableCell>
                  <TableCell >{delivery.taskType}</TableCell>
                  <TableCell >
                    {delivery.status === 'approved' ? (
                      <Image src={approvedIcon} alt='approved icon' />
                    ) : (
                      <Image src={rejectIcon} alt='reject icon' />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className='flex items-center justify-end border-t p-4'>
            <div className='flex items-center gap-2'>
              <span className='text-sm text-gray-500'>Items Per Page:</span>
              <Select defaultValue='10'>
                <SelectTrigger className='w-[70px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='10'>10</SelectItem>
                  <SelectItem value='20'>20</SelectItem>
                  <SelectItem value='30'>30</SelectItem>
                  <SelectItem value='40'>40</SelectItem>
                  <SelectItem value='50'>50</SelectItem>
                </SelectContent>
              </Select>
              <span className='text-sm text-gray-500'>0 of 0</span>
            </div>
            <div className='flex gap-2'>
              <button className='rounded-lg p-2 hover:bg-gray-100'>
                <ChevronLeft className='h-4 w-4' />
              </button>
              <button className='rounded-lg p-2 hover:bg-gray-100'>
                <ChevronRight className='h-4 w-4' />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
