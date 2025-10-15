// contexts/ProductFilterContext.tsx

/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { ProductDevelopment } from '@/store/modules/product/types'

export interface FilterState {
  searchKeyword: string
  vendor: string
  brand: string
  accountable: string
  status: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled' | ''
  type: 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices' | ''
  reference1: string
  reference2: string
  deadlineFrom: string
  deadlineTo: string
  activeFilters: Array<{ id: string; name: string }>
  columns: Array<{ id: string; name: string; visible: boolean }>
}

interface ProductFilterContextType {
  filterState: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  filteredProducts: ProductDevelopment[]
  setProducts: (products: ProductDevelopment[]) => void
  clearAdvancedFilters: () => void
  addProduct: (product: ProductDevelopment) => void
}

const ProductFilterContext = createContext<ProductFilterContextType | undefined>(
  undefined
)

const advancedKeys = ['vendor', 'brand', 'accountable', 'status', 'type', 'reference1', 'reference2', 'deadlineFrom', 'deadlineTo']

const initialFilterState: FilterState = {
  searchKeyword: '',
  vendor: '',
  brand: '',
  accountable: '',
  status: '',
  type: '',
  reference1: '',
  reference2: '',
  deadlineFrom: '',
  deadlineTo: '',
  activeFilters: [
    { id: 'VENDOR', name: 'Vendor' },
    { id: 'BRAND', name: 'Brand' },
    { id: 'ACCOUNTABLE', name: 'Accountable' },
    { id: 'STATUS', name: 'Status' },
    { id: 'TYPE', name: 'Type' },
  ],
  columns: [
    { id: 'VENDOR', name: 'Vendor', visible: true },
    { id: 'BRAND', name: 'Brand', visible: true },
    { id: 'ACCOUNTABLE', name: 'Accountable', visible: true },
    { id: 'STATUS', name: 'Status', visible: true },
    { id: 'TYPE', name: 'Type', visible: true },
    { id: 'REFERENCE1', name: 'Reference 1', visible: true },
    { id: 'REFERENCE2', name: 'Reference 2', visible: true },
    { id: 'DEADLINE', name: 'Deadline', visible: true },
  ]
}

export function ProductFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] =
    useState<FilterState>(initialFilterState)
  const [products, setProductsState] = useState<ProductDevelopment[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState(prev => {
      const newState = { ...prev, [key]: value }
      if (advancedKeys.includes(key)) {
        const newActive = [...prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))]
        if (value) {
          newActive.push({ id: key.toUpperCase(), name: `${key.toUpperCase()}: ${value}` })
        }
        newState.activeFilters = newActive
      }
      return newState
    })
  }

  const setProducts = (newProducts: ProductDevelopment[]) => {
    setProductsState(newProducts)
  }

  const addProduct = (product: ProductDevelopment) => {
    setProductsState(prev => [...prev, { ...product, _id: Date.now().toString() }])
  }

  const clearAdvancedFilters = () => {
    setFilterState(prev => ({
      ...prev,
      vendor: '',
      brand: '',
      accountable: '',
      status: '',
      type: '',
      reference1: '',
      reference2: '',
      deadlineFrom: '',
      deadlineTo: '',
      activeFilters: prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))
    }))
  }

  const filteredProducts = products.filter(product => {
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase()
      const searchableText = [
        product.vendor,
        product.brand,
        product.accountable,
        product.status,
        product.type,
        product.reference1,
        product.reference2,
        product.deadline,
        product.description,
        product.notes,
      ].filter(Boolean).join(' ').toLowerCase()

      if (!searchableText.includes(keyword)) return false
    }

    if (filterState.vendor && product.vendor.toLowerCase() !== filterState.vendor.toLowerCase()) return false
    if (filterState.brand && product.brand.toLowerCase() !== filterState.brand.toLowerCase()) return false
    if (filterState.accountable && product.accountable.toLowerCase() !== filterState.accountable.toLowerCase()) return false
    if (filterState.status && product.status.toLowerCase() !== filterState.status.toLowerCase()) return false
    if (filterState.type && product.type.toLowerCase() !== filterState.type.toLowerCase()) return false
    if (filterState.reference1 && product.reference1 !== filterState.reference1) return false
    if (filterState.reference2 && product.reference2 !== filterState.reference2) return false
    if (filterState.deadlineFrom && new Date(product.deadline) < new Date(filterState.deadlineFrom)) return false
    if (filterState.deadlineTo && new Date(product.deadline) > new Date(filterState.deadlineTo)) return false

    return true
  })

  return (
    <ProductFilterContext.Provider
      value={{
        filterState,
        updateFilter,
        filteredProducts,
        setProducts,
        clearAdvancedFilters,
        addProduct
      }}
    >
      {children}
    </ProductFilterContext.Provider>
  )
}

export function useProductFilter() {
  const context = useContext(ProductFilterContext)
  if (context === undefined) {
    throw new Error('useProductFilter must be used within a ProductFilterProvider')
  }
  return context
}