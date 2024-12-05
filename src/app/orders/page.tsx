import React from 'react'
import StatusBar from '@/components/molecules/orders/StatusBar'
import Orderdetail from '@/components/organism/orders/Orderdetail'
import PurchaseOrdersTable from '@/components/molecules/orders/Table'

export default function Orders() {
  return (
    <div>
      <div className='flex items-end gap-2'>
        <p className='text-lg font-semibold text-blue-900'>Order: </p>
        <span>080-807073-07</span>
      </div>
      <StatusBar currentStep={2} />
      <Orderdetail/>
      <PurchaseOrdersTable/>
    </div>
  )
}
