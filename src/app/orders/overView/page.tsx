'use client'

import ProcessStatus from '@/components/organism/orders/productionStatus/ProcessStatusTable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import LogisticsStatus from '@/components/organism/orders/productionStatus/LogisticalStatusGridView'
import FiltersHeader from '@/components/organism/orders/FiltersHeader'
import OrdersBoardView from '@/components/organism/orders/productionStatus/StatusBoardView'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectPurchaseOrders,
  selectPurchaseOrdersLoading,
  selectPurchaseOrdersError
} from '@/store/modules/purchaseorder/selectors'
import { getAllPurchaseOrdersAsync } from '@/store/modules/purchaseorder/thunks'
import { OrderFilterProvider } from '@/contexts/OrderFilterContext'
import OrderDataInitializer from '@/components/organism/orders/OrderDataInitializer'
import { useEffect, useState } from 'react'

export default function OverView() {
  const dispatch = useAppDispatch()
  const orders = useAppSelector(selectPurchaseOrders)
  const loading = useAppSelector(selectPurchaseOrdersLoading)
  const error = useAppSelector(selectPurchaseOrdersError)
  const [activeTab, setActiveTab] = useState('List')
  const [hasInitialLoad, setHasInitialLoad] = useState(false)

  useEffect(() => {
    dispatch(
      getAllPurchaseOrdersAsync({
        page: 1,
        limit: 100,
        status: '',
        orderType: ''
      })
    )
      .unwrap()
      .then(() => {
        setHasInitialLoad(true)
      })
  }, [dispatch])

  // Only show loading for initial load, not for updates
  if (loading && !hasInitialLoad) {
    return (
      <div className='flex h-64 items-center justify-center'>
        Loading orders...
      </div>
    )
  }

  if (error && !hasInitialLoad) {
    return (
      <div className='flex h-64 items-center justify-center text-red-500'>
        Error: {error}
      </div>
    )
  }

  return (
    <OrderFilterProvider>
      <OrderDataInitializer initialOrders={orders || []} />
      <div>
        <div className='mb-8 flex items-center justify-between'>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className='w-full'
          >
            <div className='mb-8 flex w-full justify-end lg:-mt-16'>
              <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
                <TabsTrigger
                  value='List'
                  className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <List className='h-3 w-3' />
                  List View
                </TabsTrigger>
                <TabsTrigger
                  value='Grid'
                  className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <LayoutGrid className='h-3 w-3 fill-current' />
                  Grid View
                </TabsTrigger>
                <TabsTrigger
                  value='Board'
                  className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <LayoutDashboard className='h-3 w-3 fill-current' />
                  Board View
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value='List' className=''>
              <FiltersHeader />
              <ProcessStatus title='Transit' />
              <ProcessStatus title='Under Production Pre booked Cargo Ready Soon' />
              <ProcessStatus title='Under Production Not Shipped Yet' />
            </TabsContent>
            <TabsContent value='Grid'>
              <FiltersHeader />
              <LogisticsStatus />
            </TabsContent>
            <TabsContent value='Board'>
              <FiltersHeader />
              <OrdersBoardView />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </OrderFilterProvider>
  )
}
// 'use client'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
// import { Button } from '@/components/ui/button'
// import {
//   AudioLines,
//   Bell,
//   ChevronRight,
//   CirclePlus,
//   Edit,
//   FileDown,
//   FileUp,
//   Filter,
//   Flag,
//   MoreHorizontal,
//   Search,
//   Share2,
//   Table2,
// } from 'lucide-react'
// import OrderTable from '@/components/organism/orders/overview/OrdersTable'
// import Mapsvg from '@/assets/shipment/map.svg'
// import Image from 'next/image'
// import { useState } from 'react'

// type TransportType = 'all orders' | 'UnFilled' | 'Unpaid' | 'Open' | 'Closed' | 'Add'

// export default function OrdersOvervew() {
//   const [ActiveType, SetActiveType] = useState<TransportType>('all orders')

//   const buttons = [
//     { type: 'all orders', label: 'All orders', },
//     { type: 'UnFilled', label: 'UnFilled', },
//     { type: 'Unpaid', label: 'Unpaid', },
//     { type: 'Open', label: 'Open', },
//     { type: 'Closed', label: 'Closed', },
//     { type: 'Add', label: 'Add', icon: CirclePlus }
//   ] as const
//   return (
//     <div>
//       <Image src={Mapsvg} alt='Map'/>
//       <div className='mb-4 items-center justify-end mt-4 md:flex'>
//         <div className='flex flex-col gap-1 border bg-white px-2 md:flex-row md:rounded-full shadow-md'>
//           {/* <Button className=' border-r bg-white text-blue-900 px-6'>
//             All Orders
//           </Button>
//           <Button className='border-x px-8 rounded-full bg-[#002B49]'>
//             UnFilled
//           </Button>
//           <Button className='border-x bg-white px-8 text-blue-900'>
//             Unpaid
//           </Button>
//           <Button className='border-r bg-white px-8 text-blue-900'>
//             Open
//           </Button>
//           <Button className='border-r bg-white px-8 text-blue-900'>
//             Closed
//           </Button>
//           <Button className='bg-white px-8 text-blue-900'>
//             <CirclePlus/>
//             Add
//           </Button> */}
//           {buttons.map(({ type, label }) => (
//             <Button
//               key={type}
//               className={`rounded-full px-6 ${
//                 ActiveType === type
//                   ? 'bg-[#002B49] text-white'
//                   : 'bg-white text-blue-900'
//               } ${type !== 'UnFilled' ? 'border-r' : ''}`}
//               onClick={() => SetActiveType(type)}
//             >
//               {type=="Add"? <CirclePlus className='mr-2 h-4 w-4' />:<></>}
//               {label}
//             </Button>
//             ))}
//         </div>
//       </div>
//       <div className='w-full rounded-xl bg-blue-50 '>
//         {/* Header */}
//         <header className='flex flex-col md:flex-row gap-1 items-center justify-between border-b p-4 overflow-x-scroll element'>
//           <div className='flex flex-col items-center gap-4 md:flex-row'>
//             <div className='flex items-center gap-2'>
//               <h1 className='text-xl font-semibold text-blue-900'>Orders</h1>
//               <ChevronRight className='h-4 w-4 text-muted-foreground' />
//             </div>
//             <div className='relative flex items-center gap-2 rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
//               <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <span className='pl-5'>In Orders - Dashboard</span>
//             </div>
//             <div className='relative'>
//               <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <input
//                 className='rounded-full p-2 pl-9'
//                 placeholder='Search by keyword'
//                 type='search'
//               />
//             </div>
//           </div>
//           <div className='flex flex-col items-center gap-1 md:flex-row'>
//             <div className='flex gap-1'>
//             <Button size='icon' variant='outline'>
//               <Bell className='h-5 w-5' />
//             </Button>
//             <Select defaultValue='100'>
//               <SelectTrigger className='w-[130px]'>
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value='50'>50 Per Page</SelectItem>
//                 <SelectItem value='100'>100 Per Page</SelectItem>
//                 <SelectItem value='200'>200 Per Page</SelectItem>
//               </SelectContent>
//             </Select>
//             <Select defaultValue='1'>
//               <SelectTrigger className='w-[100px]'>
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value='1'>1 Page</SelectItem>
//                 <SelectItem value='2'>2 Page</SelectItem>
//                 <SelectItem value='3'>3 Page</SelectItem>
//               </SelectContent>
//             </Select>
//             </div>
//             <div className='flex gap-1'>
//             <Button variant='outline'>
//               <Filter className='mr-2 h-4 w-4' />
//               Filter
//             </Button>
//             <Button variant='outline'>
//               <Share2 className='mr-2 h-4 w-4' />
//               Share
//             </Button>
//             <Button size='icon' variant='outline'>
//               <MoreHorizontal className='h-4 w-4' />
//             </Button>
//             </div>
//           </div>
//         </header>

//         {/* Toolbar */}
//         <div className='flex flex-col items-center justify-between border-b p-4 sm:flex-row overflow-x-scroll element'>
//           <div className='flex flex-col items-center gap-4 sm:flex-row'>
//             <Button className='gap-2'>
//               <Table2 className='h-4 w-4' />
//               Select Columns
//             </Button>

//             <div className='flex flex-col gap-1 md:flex-row'>

//               <div className='relative'>
//                 <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//                 <Button variant='outline' className='pl-8'>
//                   Create Orders
//                 </Button>
//               </div>
//               <Select>
//                 <SelectTrigger className='w-[150px] bg-white'>
//                   <SelectValue placeholder='Filter By Carrier' />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value='cat1'>Category 1</SelectItem>
//                   <SelectItem value='cat2'>Category 2</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select>
//                 <SelectTrigger className='w-[140px] bg-white'>
//                   <SelectValue placeholder='Filter By ETA' />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value='brand1'>Brand 1</SelectItem>
//                   <SelectItem value='brand2'>Brand 2</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select>
//                 <SelectTrigger className='w-[140px] bg-white'>
//                   <SelectValue placeholder='Filter By POD' />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value='cat1'>Category 1</SelectItem>
//                   <SelectItem value='cat2'>Category 2</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select defaultValue='us'>
//                 <SelectTrigger className='w-[150px] bg-white'>
//                   <SelectValue>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       United State
//                     </div>
//                   </SelectValue>
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value='us'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       United State
//                     </div>
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className='flex gap-2 md:ml-auto'>
//               <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
//                 <FileDown className='mr-2 h-4 w-4' />
//                 Import
//               </Button>
//               <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
//                 <FileUp className='mr-2 h-4 w-4' />
//                 Export
//               </Button>
//             </div>
//           </div>
//         </div>

//         <OrderTable/>
//       </div>
//     </div>
//   )
// }
