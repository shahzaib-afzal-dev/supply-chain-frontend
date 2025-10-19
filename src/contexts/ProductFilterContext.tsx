// contexts/ProductFilterContext.tsx

/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  type ReactNode
} from 'react'
import { ProductDevelopment } from '@/store/modules/product/types'

export interface FilterState {
  searchKeyword: string
  vendor: string
  brand: string
  accountable: string
  status: '' | 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  type: '' | 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices'
  reference1: string
  reference2: string
  deadlineFrom: string
  deadlineTo: string
  country: string  // Add this line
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

const advancedKeys = ['vendor', 'brand', 'accountable', 'status', 'type', 'reference1', 'reference2', 'deadlineFrom', 'deadlineTo', 'country']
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
  country: '',  // Add this line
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

interface ProductFilterProviderProps {
  children: ReactNode
  initialProducts?: ProductDevelopment[]
}

export function ProductFilterProvider({
  children,
  initialProducts = []
}: ProductFilterProviderProps) {
  const [filterState, setFilterState] = useState<FilterState>(initialFilterState)
  const [products, setProductsState] = useState<ProductDevelopment[]>(initialProducts)

  // Update products when initialProducts prop changes (from Redux)
  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) {
      setProductsState(initialProducts)
    }
  }, [initialProducts])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState(prev => {
      const newState = { ...prev, [key]: value }

      // Update active filters for advanced filters
      if (advancedKeys.includes(key)) {
        const newActive = [...prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))]

        if (value && value !== '') {
          newActive.push({
            id: key.toUpperCase(),
            name: `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`
          })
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

  // Memoized filtered products computation
  const filteredProducts = useMemo(() => {
    return (products || []).filter(product => {
      // Search keyword filter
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
          product.destinationCountry,  // Add this for country search
          product.description || '',
          product.notes || '',
        ].filter(Boolean).join(' ').toLowerCase()

        if (!searchableText.includes(keyword)) return false
      }

      // Individual field filters
      if (filterState.vendor && product.vendor.toLowerCase() !== filterState.vendor.toLowerCase()) return false
      if (filterState.brand && product.brand.toLowerCase() !== filterState.brand.toLowerCase()) return false
      if (filterState.accountable && product.accountable.toLowerCase() !== filterState.accountable.toLowerCase()) return false
      if (filterState.status && product.status !== filterState.status) return false
      if (filterState.type && product.type !== filterState.type) return false
      if (filterState.reference1 && product.reference1 !== filterState.reference1) return false
      if (filterState.reference2 && product.reference2 !== filterState.reference2) return false
      if (filterState.country && product.destinationCountry.toLowerCase() !== filterState.country.toLowerCase()) return false  // Add this line for country filter

      // Date range filters
      if (filterState.deadlineFrom) {
        const productDate = new Date(product.deadline)
        const fromDate = new Date(filterState.deadlineFrom)
        if (productDate < fromDate) return false
      }

      if (filterState.deadlineTo) {
        const productDate = new Date(product.deadline)
        const toDate = new Date(filterState.deadlineTo)
        if (productDate > toDate) return false
      }

      return true
    })
  }, [products, filterState])

  // Removed unused removeFilter function

  const value: ProductFilterContextType = {
    filterState,
    updateFilter,
    filteredProducts,
    setProducts,
    clearAdvancedFilters,
    addProduct
  }

  return (
    <ProductFilterContext.Provider value={value}>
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

// Export types for use in other components
export type { ProductFilterContextType }