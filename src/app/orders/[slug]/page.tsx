'use client'
import React from 'react'
import StatusBar from '@/components/molecules/orders/StatusBar'
import Orderdetail from '@/components/organism/orders/Orderdetail'
import PurchaseOrdersTable from '@/components/molecules/orders/Table'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getPurchaseOrderByIdAsync } from '@/store/modules/purchaseorder/thunks'
import { selectCurrentPurchaseOrder } from '@/store/modules/purchaseorder/selectors'
import { useParams } from 'next/navigation'

export default function Orders() {
  const dispatch = useAppDispatch()
  const { slug } = useParams()
  const order = useAppSelector(selectCurrentPurchaseOrder)

  useEffect(() => {
    if (slug && typeof slug === 'string') {
      dispatch(getPurchaseOrderByIdAsync(slug))
    }
  }, [dispatch, slug])
  // const [currentSteps, setCurrentSetp] = useState(3)
  const currentSteps = 2
  return (
    <div>
      <div className='flex items-end gap-2'>
        <p className='text-lg font-semibold text-blue-900'>Order: </p>
        <span>080-807073-07</span>
      </div>
      <StatusBar currentStep={currentSteps} />
      <Orderdetail currentStep={currentSteps} order={order} />
      {currentSteps == 2 ? <PurchaseOrdersTable order={order} /> : <div></div>}
    </div>
  )
}
