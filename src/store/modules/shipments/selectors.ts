import { RootState } from '../../index'
import { createSelector } from '@reduxjs/toolkit'

export const selectShipments = (state: RootState) => state.shipments.shipments || []
export const selectCurrentShipment = (state: RootState) => state.shipments.currentShipment
export const selectShipmentsLoading = (state: RootState) => state.shipments.loading
export const selectShipmentsError = (state: RootState) => state.shipments.error
export const selectShipmentsPagination = (state: RootState) => state.shipments.pagination

// Container selectors
export const selectContainers = (state: RootState) => state.shipments.containers || []
export const selectContainersLoading = (state: RootState) => state.shipments.containersLoading
export const selectContainersError = (state: RootState) => state.shipments.containersError

// Memoized selectors for filtered data
export const selectShipmentsByStatus = createSelector(
  [selectShipments, (state, status: string) => status],
  (shipments, status) => shipments.filter(shipment => 
    shipment.status.toLowerCase() === status.toLowerCase()
  )
)

export const selectShipmentsByCarrier = createSelector(
  [selectShipments, (state, carrier: string) => carrier],
  (shipments, carrier) => shipments.filter(shipment => 
    shipment.carrier?.toLowerCase().includes(carrier.toLowerCase())
  )
)

export const selectUpcomingShipments = createSelector(
  [selectShipments],
  (shipments) => shipments.filter(shipment => 
    new Date(shipment.scheduledDeliveryDate) > new Date() &&
    shipment.status !== 'Delivered' &&
    shipment.status !== 'Cancelled'
  ).sort((a, b) => 
    new Date(a.scheduledDeliveryDate).getTime() - new Date(b.scheduledDeliveryDate).getTime()
  )
)