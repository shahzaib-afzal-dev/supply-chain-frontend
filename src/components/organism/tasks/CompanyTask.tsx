'use client'
import Avatar from '@/assets/dashboard/tasks/avatar.svg'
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
import { Bookmark, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
// import { Button } from '@/components/ui/button'
import filterSvg from '@/assets/dashboard/tasks/filter.svg'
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

export default function CompanyTask() {
  const router = useRouter()
  return (
    <div className='tasktable rounded-lg bg-gray-50 px-2 py-4 sm:rounded-3xl sm:px-6'>
      {/* Modal Header */}
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-xl font-bold text-blue-900'>Tasks</h1>
        {/* <div className='flex space-x-4 rounded-3xl bg-white px-4 py-1 shadow-md'>
          <Button className='bg-white px-6 py-1 text-gray-800 hover:shadow-lg rounded-full'>
            Close
          </Button>
          <Button className='sideBar rounded-full px-8 py-1 text-white hover:shadow-xl'>
            Open
          </Button>
        </div> */}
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
      </div>
      <div className='w-full'>
        {/* <div className='mb-4 rounded-lg sm:rounded-full sideBar p-2 sm:p-6 sm:py-6'>
          <nav className='flex items-center justify-between text-sm text-white overflow-scroll gap-6 sm:gap-0 element'>
            <span className='pr-12'>Created By</span>
            <span className=' '>Assigned To</span>
            <span className=''>Order Number</span>
            <span className=''>Task Type</span>
            <div className='flex justify-between'>
            <span className='mr-24'>Created At</span>
            <Image src={filterSvg} alt='filter Image' className='ml-6'/>
            </div>
          </nav>
        </div> */}

        <div className='rounded-lg'>
          <Table>
            <TableHeader className='sideBar hover:cursor-pointer'>
              <TableRow className='h-16 text-base'>
                <TableHead className='rounded-l-full py-7 text-center text-white'>
                  Created By
                </TableHead>
                <TableHead className='text-center text-white '>
                  Assigned To
                </TableHead>
                <TableHead className='text-center text-white'>
                  Order Number
                </TableHead>
                <TableHead className='text-center text-white'>
                  Task Type
                </TableHead>
                <TableHead className='text-center text-white'>
                  Created At
                </TableHead>
                <TableHead className='rounded-r-full'>
                  {' '}
                  <Image src={filterSvg} alt='filter Image' />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className='w-full border bg-white'>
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
                  <TableCell className='flex items-center justify-center gap-2'>
                    <Image
                      src={delivery.avatar}
                      alt='User avatar'
                      className='sm:h-12 sm:w-12'
                      width={80}
                    />
                    <div>
                      <p className='font-semibold'>Lisa Carolos</p>
                      <p className='text-sm'>Ocean Electronic</p>
                    </div>
                  </TableCell>
                  <TableCell className=''>
                    {/* <div className='flex items-center justify-center gap-2'>
                      <Image
                        className='h-8 w-8 text-blue-600'
                        src={delivery.avatar}
                        alt='supplier Icon'
                      />
                      <div>
                        <p className='font-semibold'>Lisa Carolos</p>
                      </div>
                    </div> */}
                    <div className='flex items-center gap-4 rounded-lg p-2 justify-center'>
                      <div className='relative'>
                          <Image
                            src={delivery.avatar}
                            alt='Lisa Carolos'
                            className='sm:h-12 sm:w-12'
                          />
                          {/* <AvatarFallback>LC</AvatarFallback> */}
                        <div className='absolute -bottom-1 -right-1 rounded-full bg-white'>
                          <Bookmark className='w-4 h-4 text-[#012F53] fill-current' />
                        </div>
                      </div>
                      <h1 className='text-sm font-semibold'>Lisa Carolos</h1>
                    </div>
                  </TableCell>
                  <TableCell className=''>
                    <div className='flex items-center justify-center gap-2'>
                      <span className='text-sm'>OP-23234234423</span>
                    </div>
                  </TableCell>
                  <TableCell className='text-center text-sm'>
                    Message: “Thank You”
                  </TableCell>
                  <TableCell className='flex h-14 items-center justify-center gap-2 whitespace-normal text-sm'>
                    14 November
                    <ChevronDown className='h-4 w-4' />
                  </TableCell>
                  <TableCell className='text-sm'></TableCell>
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
