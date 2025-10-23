'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { Supplier } from '@/store/modules/suppliers/types'

interface SupplierFilterContextType {
  filteredSuppliers: Supplier[]
  setFilteredSuppliers: (suppliers: Supplier[]) => void
  priorityFilter: string | null
  setPriorityFilter: (priority: string | null) => void
  statusFilter: string | null
  setStatusFilter: (status: string | null) => void
  countryFilter: string | null
  setCountryFilter: (country: string | null) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  clearFilters: () => void
}

const SupplierFilterContext = createContext<SupplierFilterContextType | undefined>(undefined)

interface SupplierFilterProviderProps {
  children: ReactNode
}

export function SupplierFilterProvider({ children }: SupplierFilterProviderProps) {
  const [filteredSuppliers, setFilteredSuppliers] = useState<Supplier[]>([])
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [countryFilter, setCountryFilter] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState<string>('')

  const clearFilters = () => {
    setPriorityFilter(null)
    setStatusFilter(null)
    setCountryFilter(null)
    setSearchTerm('')
  }

  return (
    <SupplierFilterContext.Provider
      value={{
        filteredSuppliers,
        setFilteredSuppliers,
        priorityFilter,
        setPriorityFilter,
        statusFilter,
        setStatusFilter,
        countryFilter,
        setCountryFilter,
        searchTerm,
        setSearchTerm,
        clearFilters,
      }}
    >
      {children}
    </SupplierFilterContext.Provider>
  )
}

export function useSupplierFilter() {
  const context = useContext(SupplierFilterContext)
  if (context === undefined) {
    throw new Error('useSupplierFilter must be used within a SupplierFilterProvider')
  }
  return context
}
