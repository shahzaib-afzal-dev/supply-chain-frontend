/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types' // Adjust path if needed
import { isParty } from '@/store/modules/purchaseorder/types';
// import { getCountries } from '@/utils/locationData';


// const countries = getCountries();

export interface FilterState {
  searchKeyword: string
  country: string
  reference1: string // Maps to purchaseOrderNumber
  reference2: string // Placeholder (no direct match; can map to e.g., supplierAccountNumber)
  status: string
  carrier: string // Placeholder (no direct match in API; skip or map if added later)
  etaSender: string // Placeholder
  etaRecipient: string // Placeholder
  podSender: string // Placeholder
  podRecipient: string // Placeholder
  priority: string // Placeholder (no direct match; can add if API updates)
  createdBy: string // Placeholder (no direct match; can add if API updates)
  brand: string
  activeFilters: Array<{ id: string; name: string }>
  columns: Array<{ id: string; name: string; visible: boolean }>
}

interface OrderFilterContextType {
  filterState: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  filteredOrders: PurchaseOrder[]
  setOrders: (orders: PurchaseOrder[]) => void
  clearAllFilters: () => void
  addOrder: (order: PurchaseOrder) => void
}

const OrderFilterContext = createContext<OrderFilterContextType | undefined>(
  undefined
)

const initialFilterState: FilterState = {
  searchKeyword: '',
  country: 'all',
  reference1: '',
  reference2: '',
  status: '',
  carrier: '',
  etaSender: '',
  etaRecipient: '',
  podSender: '',
  podRecipient: '',
  priority: '',
  brand: '',
  createdBy: '',
  activeFilters: [
    // { id: 'REFERENCE1', name: 'REFERENCE 1' },
    // { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'STATUS', name: 'STATUS' },
    { id: 'BRAND', name: 'BRAND' } // Adapted to your FiltersHeader
  ],
  columns: [
    { id: 'CreatedBy', name: 'Created By', visible: true },
    { id: 'Assigned', name: 'Assigned By', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'status', name: 'Status', visible: true },
    { id: 'ETD/POL', name: 'ETD/POL', visible: true },
    { id: 'RECIPIENT', name: 'RECIPIENT', visible: true },
    { id: 'CARRIER', name: 'CARRIER', visible: true },
    { id: 'Brand', name: 'Brand', visible: true }
  ]
}

export function OrderFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] =
    useState<FilterState>(initialFilterState)
  const [orders, setOrdersState] = useState<PurchaseOrder[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState(prev => ({ ...prev, [key]: value }))
  }

  const setOrders = (newOrders: PurchaseOrder[]) => {
    setOrdersState(newOrders)
  }

  const addOrder = (order: PurchaseOrder) => {
    setOrdersState(prev => [...prev, { ...order, _id: Date.now().toString() }]) // Use _id as string
  }

  const clearAllFilters = () => {
    setFilterState(prev => ({
      ...prev,
      searchKeyword: '',
      reference1: '',
      reference2: '',
      status: '',
      carrier: '',
      etaSender: '',
      etaRecipient: '',
      podSender: '',
      podRecipient: '',
      priority: '',
      createdBy: '',
      activeFilters: []
    }))
  }

  const filteredOrders = orders.filter(order => {
    // Search keyword filter (search through key fields)
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase()
      const searchableText = [
       isParty(order.createdBy) ? order.createdBy.name : order.createdBy,
       isParty(order.supplierId) ? order.supplierId.name : order.supplierId || '',
        order.purchaseOrderNumber,
        order.status,
        order.logisticalStatus,
        order.orderType,
        order.createdAt,
        order.updatedAt,
        order.supplierAccountNumber,
        order.reference1,
        order.reference2,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      if (!searchableText.includes(keyword)) return false
    }
    if (
      filterState.createdBy &&
       (
      isParty(order.createdBy)
        ? !order.createdBy.name?.includes(filterState.createdBy)
        : !order.createdBy?.includes(filterState.createdBy) // 
    )
    ) {
      console.log('Filtering out order due to createdBy mismatch:', order)
      return false
    }

    // Reference1 filter (purchaseOrderNumber)
    if (
      filterState.reference1 &&
      !order.purchaseOrderNumber
        ?.toLowerCase()
        .includes(filterState.reference1.toLowerCase())
    ) {
      return false
    }

   if (filterState.country && filterState.country !== 'all') {
  // Normalize to uppercase for comparison (your data uses 'US', filter uses 'us')
  const selectedCode = filterState.country.toUpperCase();
  const orderCountryCode = order.destination?.countryCodeIso2?.toUpperCase() || '';
  if (orderCountryCode !== selectedCode) {
    return false;
  }
}

    // Reference2 filter (map to supplierAccountNumber as example)
    if (
      filterState.reference2 &&
      !order.supplierAccountNumber
        ?.toLowerCase()
        .includes(filterState.reference2.toLowerCase())
    ) {
      return false
    }
    // Carrier filter (exact match - adjust to .includes() if partial match needed)
   if (filterState.carrier) {
      const selectedCarriers = filterState.carrier.split(',').map((c) => c.trim());
      if (!selectedCarriers.includes(order.carrier)) {
        return false;
      }
    }

    // Priority filter (exact match on order.priority)
    if (filterState.priority && order.priority !== filterState.priority) {
      return false
    }

    // Brand filter (text search on order.brand - if brand exists in data)
    if (
      filterState.brand &&
      !order.brand?.toLowerCase().includes(filterState.brand.toLowerCase())
    ) {
      return false
    }

    // Status filter (combine status + logisticalStatus)
    if (
      filterState.status &&
      ![order.status, order.logisticalStatus].includes(
        filterState.status as typeof order.status
      )
    ) {
      return false
    }

    // Skip unmapped filters (e.g., carrier, priority) or add logic if API adds them
    return true
  })

  return (
    <OrderFilterContext.Provider
      value={{
        filterState,
        updateFilter,
        filteredOrders,
        setOrders,
        clearAllFilters,
        addOrder
      }}
    >
      {children}
    </OrderFilterContext.Provider>
  )
}

export function useOrderFilter() {
  const context = useContext(OrderFilterContext)
  if (context === undefined) {
    throw new Error('useOrderFilter must be used within a OrderFilterProvider')
  }
  return context
}
