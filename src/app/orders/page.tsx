'use client'
import React from 'react'
import StatusBar from '@/components/molecules/orders/StatusBar'
import Orderdetail from '@/components/organism/orders/Orderdetail'
import PurchaseOrdersTable from '@/components/molecules/orders/Table'

export default function Orders() {
  // const [currentSteps, setCurrentSetp] = useState(3)
  const currentSteps=2;
  return (
    <div>
      <div className='flex items-end gap-2'>
        <p className='text-lg font-semibold text-blue-900'>Order: </p>
        <span>080-807073-07</span>
      </div>
      <StatusBar currentStep={currentSteps} />
      <Orderdetail currentStep= {currentSteps}/>
      {
        currentSteps == 2 ?<PurchaseOrdersTable order={null}/>:<div></div>
      }
      
    </div>
  )
}
