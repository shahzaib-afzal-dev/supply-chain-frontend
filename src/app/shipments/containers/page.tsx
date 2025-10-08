'use client'

import ContainerTracking from '@/components/organism/shipment/details/classicView/Containers'
import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'  // <-- Added/Changed import
import { getShipmentsAsync } from '@/store/modules/shipments/thunks' 
import { selectShipments } from '@/store/modules/shipments/selectors';  // <-- Added import (add to selectors.ts if missing)

export default function Container() {
  const dispatch = useAppDispatch()  // <-- Replaced useDispatch
  const shipments = useAppSelector(selectShipments);  // <-- Added to get list from store

  useEffect(() => {
    dispatch(getShipmentsAsync({ page: 1, limit: 100 }))
  }, [dispatch])

  return (
    <div>
      <ContainerTracking shipments={shipments} /> 
    </div>
  )
}