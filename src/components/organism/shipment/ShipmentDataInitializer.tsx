'use client'
import { useEffect } from 'react'
import { useShipmentFilter } from '@/contexts/ShipmentFilterContext'
import { Shipment } from '@/store/modules/shipments/types'

interface ShipmentDataInitializerProps {
  initialShipments: Shipment[]
}

export default function ShipmentDataInitializer({
  initialShipments
}: ShipmentDataInitializerProps) {
  const { setShipments } = useShipmentFilter()

  useEffect(() => {
    setShipments(initialShipments)
  }, [initialShipments, setShipments])

  return null
}