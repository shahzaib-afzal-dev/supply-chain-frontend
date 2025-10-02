'use client'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import ShipmentSmallTable from '@/components/organism/shipment/ShipmentSmallTable'
import ShipmentDashboardGridView from '@/components/organism/shipment/ShipmentDashboardGridView'
import DashboardBoardView from '@/components/organism/shipment/DashboardBoardView'
import ShipmentHeader from '@/components/organism/shipment/ShipmentHeader'
import { ShipmentFilterProvider } from '@/contexts/ShipmentFilterContext' // Ensure this import
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import {
  selectShipments,
  selectShipmentsLoading,
  selectShipmentsError
} from '@/store/modules/shipments/selectors'
import { useEffect } from 'react'
import { getShipmentsAsync } from '@/store/modules/shipments/thunks'
import ShipmentDataInitializer from '@/components/organism/shipment/ShipmentDataInitializer' // Ensure this import

export default function ShipmentDashboard() {
  const shipments = useAppSelector(selectShipments)
  const loading = useAppSelector(selectShipmentsLoading)
  const error = useAppSelector(selectShipmentsError)
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(getShipmentsAsync({ page: 1, limit: 50 })) // Fetch on mount
  }, [dispatch])

  if (loading) {
    return <div className='flex h-64 items-center justify-center'>Loading shipments...</div>
  }

  if (error) {
    return <div className='flex h-64 items-center justify-center text-red-500'>Error: {error}</div>
  }

  return (
    <ShipmentFilterProvider>  {/* Add this wrapper */}
      <ShipmentDataInitializer initialShipments={shipments} />  {/* Add this */}
      <div>
        <Tabs defaultValue='List' className='w-full'>
          <div className='mb-8 flex w-full justify-end lg:-mt-16'>
            <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg min-[640px]:w-3/4 lg:w-5/12'>
              <TabsTrigger value='List' className='flex items-center gap-1 rounded-sm border-r px-4 data-[state=active]:bg-[#012f53] data-[state=active]:text-white sm:px-6'>
                <List className='h-3 w-3' /> List View
              </TabsTrigger>
              <TabsTrigger value='Grid' className='flex items-center gap-1 rounded-sm border-r px-4 data-[state=active]:bg-[#012f53] data-[state=active]:text-white sm:px-6'>
                <LayoutGrid className='h-3 w-3 fill-current' /> Grid View
              </TabsTrigger>
              <TabsTrigger value='Board' className='flex items-center gap-1 rounded-sm px-4 data-[state=active]:bg-[#012f53] data-[state=active]:text-white sm:px-6'>
                <LayoutDashboard className='h-3 w-3 fill-current' /> Board View
              </TabsTrigger>
            </TabsList>
          </div>
          <ShipmentHeader />
          <TabsContent value='List'>
            <ShipmentSmallTable activeTransport='all' />
            <ShipmentSmallTable activeTransport='ocean' />
            <ShipmentSmallTable activeTransport='rail' />
            <ShipmentSmallTable activeTransport='air' />
            <ShipmentSmallTable activeTransport='all' />  {/* Add this for completeness */}
            <ShipmentSmallTable activeTransport='road' />  {/* Add this for completeness */}
          </TabsContent>
          <TabsContent value='Grid'>
            <ShipmentDashboardGridView />
          </TabsContent>
          <TabsContent value='Board'>
            <DashboardBoardView />
          </TabsContent>
        </Tabs>
      </div>
    </ShipmentFilterProvider>
  )
}