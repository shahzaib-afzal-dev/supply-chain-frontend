import CreatePurchaseOrder from '@/components/organism/orders/create/CreatePurchaseOrder'
import React from 'react'
import { OrderFilterProvider } from '@/contexts/OrderFilterContext'

export default function CreateOrder() {
  return (
    <div>
      <OrderFilterProvider>
        <CreatePurchaseOrder />
      </OrderFilterProvider>
    </div>
  )
}
