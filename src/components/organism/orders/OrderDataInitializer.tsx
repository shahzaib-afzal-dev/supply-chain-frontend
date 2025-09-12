'use client'

import { useEffect } from 'react'
import { useOrderFilter } from '@/contexts/OrderFilterContext'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types' // Adjust path

interface OrderDataInitializerProps {
  initialOrders: PurchaseOrder[]
}

export default function OrderDataInitializer({
  initialOrders
}: OrderDataInitializerProps) {
  const { setOrders } = useOrderFilter()

  useEffect(() => {
    setOrders(initialOrders)
  }, [initialOrders, setOrders])

  return null
}
