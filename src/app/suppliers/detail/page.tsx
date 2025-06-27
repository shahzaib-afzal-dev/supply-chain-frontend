'use client'
import React from 'react'
import StatusBar from '@/components/molecules/orders/StatusBar'
import SupplierDetail from '@/components/organism/suppliers/SupplierDetail'
import SupplierDetailTable from '@/components/organism/suppliers/SupplierDetailsTable'

export default function Orders() {
  // const [currentSteps, setCurrentSetp] = useState(3)
  const currentSteps=2;
  return (
    <div>
      <StatusBar currentStep={currentSteps} />
      <SupplierDetail currentStep= {currentSteps}/>
     <SupplierDetailTable/>
      
    </div>
  )
}
