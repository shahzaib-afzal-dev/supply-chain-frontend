'use client'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getShipmentsAsync } from '@/store/modules/shipments/thunks'
import { selectShipments, selectShipmentsError, selectShipmentsLoading } from '@/store/modules/shipments/selectors'
import { useEffect } from 'react'
import { ShipmentFilterProvider } from '@/contexts/ShipmentFilterContext'
import ShipmentDataInitializer from '@/components/organism/shipment/ShipmentDataInitializer'
import ShipmentDashboard from '@/components/organism/shipment/AllShipments' // Assuming this is the updated component name or path

export default function DashboardDetails() {
  const dispatch = useAppDispatch()
  const shipments = useAppSelector(selectShipments)
  const loading = useAppSelector(selectShipmentsLoading)
  const error = useAppSelector(selectShipmentsError)

  useEffect(() => {
    dispatch(getShipmentsAsync({ page: 1, limit: 50 }))
  }, [dispatch])

  if (loading) {
    return <div className='flex h-64 items-center justify-center'>Loading...</div>
  }

  if (error) {
    return <div className='flex h-64 items-center justify-center text-red-500'>Error: {error}</div>
  }

  return (
    <ShipmentFilterProvider>
      <ShipmentDataInitializer initialShipments={shipments} />
      <ShipmentDashboard />
    </ShipmentFilterProvider>
  )
}