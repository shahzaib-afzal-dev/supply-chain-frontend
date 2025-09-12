'use client'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { useRouter } from 'next/navigation'
// Add these imports at the top of OrdersDataTable
import { useOrderFilter } from '@/contexts/OrderFilterContext'
// import { useAppSelector } from '@/store/hooks'
// import { selectUser } from '@/store/modules/user/selectors'
import dayjs from 'dayjs'
// import { useState } from 'react'
// import { Loader2 } from 'lucide-react'

export default function OrdersDataTable() {
  const router = useRouter()
  const { filteredOrders } = useOrderFilter()
  // const User = useAppSelector(selectUser)
  // const [loadingOrders, setLoadingOrders] = useState({})

  //   const formatAmount = (amount: number) => {
  //   return new Intl.NumberFormat('en-US', {
  //     style: 'currency',
  //     currency: 'USD',
  //   }).format(amount)
  // }
  // Sample data based on the image
  // const tableData = [
  //   {
  //     id: "106037",
  //     reference1: "RHB2412NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "GCXU5872924",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "2-10-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "70,732.56",
  //   },
  //   {
  //     id: "106038",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "CMAU8573317",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "67,673.40",
  //   },
  //   {
  //     id: "106039",
  //     reference1: "RHB2415NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "SEGU4862635",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "78,786.24",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2415NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "TCNU2692789",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "70,732.56",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "CSNU6433944",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "67,080.00",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "FCIU8608805",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "78,786.24",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2412NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "CCLU7714254",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "70,732.56",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "ODLU8872347",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "78,786.24",
  //   },
  //   {
  //     id: "106037",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "GCXU5872924",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "2-10-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "70,732.56",
  //   },
  //   {
  //     id: "106038",
  //     reference1: "RHB2418NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "CMAU8573317",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "67,673.40",
  //   },
  //   {
  //     id: "106039",
  //     reference1: "RHB2412NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "SEGU4862635",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "78,786.24",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2412NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "TCNU2692789",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "70,732.56",
  //   },
  //   {
  //     id: "106040",
  //     reference1: "RHB2412NL",
  //     reference2: "ETD 30-05-2024 NAC\nB0072 XPR-01DB-0063",
  //     googleDriveUrl: "CSNU6433944",
  //     buyFromVendorNo: "L00440",
  //     buyFromVendor: "Royal Home",
  //     documentDate: "21-8-2024",
  //     status: "001-RHB-1172/2024",
  //     edocumentStatus: "Released",
  //     amount: "67,080.00",
  //   },
  // ]

  if (filteredOrders.length === 0) {
    return (
      <div className='flex h-[300px] w-full items-center justify-center rounded-md border'>
        <p className='text-gray-500'>No orders found</p>
      </div>
    )
  }

  return (
    <div className='flex h-[600px] w-full flex-col overflow-hidden rounded-md border'>
      <div className='flex-1 overflow-auto'>
        <Table className='relative w-full'>
          <TableHeader className='sideBar sticky top-0 z-30 text-white'>
            <TableRow className='border-none'>
              <TableHead className='sideBar sticky left-0 z-20 w-[50px] min-w-[50px] rounded-l-2xl p-3 font-normal text-white'>
                NO.
              </TableHead>
              <TableHead className='min-w-[80px] whitespace-nowrap p-3 font-normal text-white'>
                REFERENCE 1
              </TableHead>
              <TableHead className='min-w-[180px] p-3 font-normal text-white'>
                REFERENCE 2
              </TableHead>
              <TableHead className='min-w-[180px] p-3 font-normal text-white'>
                GOOGLE <br /> DRIVE ETD URL
              </TableHead>
              <TableHead className='min-w-[140px] p-3 font-normal text-white'>
                BUY-FROM <br /> VENDOR NO.
              </TableHead>
              <TableHead className='min-w-[140px] p-3 font-normal text-white'>
                BUY-FROM
                <br /> VENDOR
              </TableHead>
              <TableHead className='min-w-[140px] p-3 font-normal text-white'>
                DOCUMENT
                <br /> DATE
              </TableHead>
              <TableHead className='min-w-[180px] p-3 font-normal text-white'>
                STATUS
              </TableHead>
              <TableHead className='min-w-[120px] p-3 font-normal text-white'>
                EDOCUMENT
                <br /> STATUS
              </TableHead>
              <TableHead className='min-w-[70px] p-3 pl-4 font-normal text-white'>
                AMOUNT
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order, index) => (
              <TableRow
                key={index}
                className={`hover:cursor-pointer ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100`}
                onClick={() =>
                  router.push(`/orders/create/${order._id}`, { scroll: false })
                }
              >
                <TableCell className='sticky left-0 z-10 bg-inherit p-3'>
                  <div className='flex items-center gap-2'>
                    <Checkbox id={`checkbox-${index}`} />
                    <span>{order._id}</span>
                  </div>
                </TableCell>
                <TableCell className='p-3'>{order.reference1}</TableCell>
                <TableCell className='whitespace-pre-line p-3'>
                  {order.reference2}
                </TableCell>
                <TableCell className='p-3'>no data</TableCell>
                <TableCell className='p-3'>{order.buyerParty?.id}</TableCell>
                <TableCell className='p-3'>{order.buyerParty?.names}</TableCell>
                <TableCell className='p-3'>
                  {dayjs(order.lines[0]?.deliverySchedule[0]?.date).format(
                    'DD MMM YYYY'
                  )}
                </TableCell>
                <TableCell className='p-3'>{order?.status}</TableCell>
                <TableCell className='p-3'>no data</TableCell>
                <TableCell className='p-3 text-right'>
                  {order.lines[0]?.prices?.netPrice}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {/* <div className="flex justify-between items-center p-2 bg-gray-100 border-t">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
        </div>
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-gray-500" />
        </div>
      </div> */}
    </div>
  )
}
