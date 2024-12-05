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
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import approvedIcon from '@/assets/dashboard/tasks/approved.svg'
import rejectIcon from '@/assets/dashboard/tasks/reject.svg'
import filterSvg from '@/assets/dashboard/tasks/filter.svg'
import { useRouter } from 'next/navigation'

const deliveries = [
  {
    id: 1,
    avatar: Avatar,
    supplier: 'Van Egmont Elikmeet 080380',
    buyer: 'Van Egmont Elikmeet',
    purchaseOrder: '980000000000002',
    destination: '083033333333003 oymen County Shpto',
    deliveryDate: '14 November 2024',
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
      status: i % 2 === 0 ? 'approved' : 'rejected'
    }))
)

export default function Component() {
  const router = useRouter()
  return (
    <div className='tasktable rounded-lg sm:rounded-3xl bg-gray-50 px-2 sm:px-6 py-4'>
      {/* Modal Header */}
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-xl font-bold text-blue-900'>Tasks</h1>
        <div className='flex space-x-4 rounded-3xl bg-white px-4 py-1 shadow-md'>
          <Button className='bg-white px-6 py-1 text-gray-800 hover:shadow-lg'>
            Close
          </Button>
          <Button className='sideBar rounded-full px-8 py-1 text-white hover:shadow-xl'>
            Open
          </Button>
        </div>
      </div>
      <div className='w-full'>
        <div className='mb-4 rounded-lg sm:rounded-full sideBar p-2 sm:p-6 sm:py-6'>
          <nav className='flex items-center justify-between text-sm text-white overflow-scroll gap-6 sm:gap-0 element'>
            <span className='w-12'></span>
            <span className='w-1/6 sm:pl-12'>Supplier</span>
            <span className='w-1/6'>Buyer</span>
            <span className='w-1/6'>Purchase Order</span>
            <span className='w-1/6'>Destination</span>
            <span className='w-1/6 sm:pl-12'>First delivery</span>
            <span className='sm:w-12'>Process</span>
            <Image src={filterSvg} alt='filter Image' className='ml-6'/>
          </nav>
        </div>

        <div className='rounded-lg border bg-white sm:px-3 '>
          <Table>
            <TableHeader className='hidden'>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Purchase Order</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Delivery Date</TableHead>
                <TableHead>Status</TableHead>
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
                    'hover:border-2 hover:border-pink-400 hover:h-20 hover:cursor-pointer'
                  }
                  onClick={()=>router.push(`/tasks/${delivery.id}`, { scroll: false })}
                >
                  <TableCell className='"w-12 pl-4'>
                    <Image
                      src={delivery.avatar}
                      alt='User avatar'
                      className='sm:h-8 sm:w-8'
                      width={80}
                    />
                  </TableCell>
                  <TableCell className="w-1/6">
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
                  <TableCell className="w-1/6">
                    <div className='flex items-center gap-2'>
                      <Image
                        className='h-5 w-5 text-blue-600'
                        src={supplierIcon}
                        alt='supplier Icon'
                      />
                      <span className='text-sm'>{delivery.buyer}</span>
                    </div>
                  </TableCell>
                  <TableCell className='text-sm w-1/6'>
                    {delivery.purchaseOrder}
                  </TableCell>
                  <TableCell className='text-sm whitespace-normal h-14'>
                    {delivery.destination}
                  </TableCell>
                  <TableCell className='text-sm lg:w-1/6 '>
                    {delivery.deliveryDate}
                  </TableCell>
                  <TableCell className='w-12 md:pr-4'>
                    {delivery.status === 'approved' ? (
                      <Image src={approvedIcon} alt='approved icon' />
                    ) : (
                      <Image src={rejectIcon} alt='reject icon' />
                    )}
                  </TableCell>
                  <TableCell className='pr-8  '></TableCell>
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
