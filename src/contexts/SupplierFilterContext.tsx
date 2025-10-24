'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { Supplier } from '@/store/modules/suppliers/types'
import { useAppSelector } from '@/store/hooks'

interface SupplierFilterContextType {
  filteredSuppliers: Supplier[]
  priorityFilter: string | null
  setPriorityFilter: (priority: string | null) => void
  statusFilter: string | null
  setStatusFilter: (status: string | null) => void
  countryFilter: string | null
  setCountryFilter: (country: string | null) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  vendorFilter: string
  setVendorFilter: (vendor: string) => void
  idFilter: string
  setIdFilter: (id: string) => void
  contactFilter: string
  setContactFilter: (contact: string) => void
  addressFilter: string
  setAddressFilter: (address: string) => void
  dateFilter: string
  setDateFilter: (date: string) => void
  clearFilters: () => void
}

const SupplierFilterContext = createContext<SupplierFilterContextType | undefined>(undefined)

interface SupplierFilterProviderProps {
  children: ReactNode
}

export function SupplierFilterProvider({ children }: SupplierFilterProviderProps) {
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [countryFilter, setCountryFilter] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [vendorFilter, setVendorFilter] = useState<string>('')
  const [idFilter, setIdFilter] = useState<string>('')
  const [contactFilter, setContactFilter] = useState<string>('')
  const [addressFilter, setAddressFilter] = useState<string>('')
  const [dateFilter, setDateFilter] = useState<string>('')
  const [filteredSuppliers, setFilteredSuppliers] = useState<Supplier[]>([])

  const allSuppliers = useAppSelector(state => state.suppliers.suppliers || [])

  useEffect(() => {
    let filtered = [...allSuppliers]
    const lowerSearch = searchTerm.toLowerCase()
    const lowerVendor = vendorFilter.toLowerCase()
    const lowerId = idFilter.toLowerCase()
    const lowerContact = contactFilter.toLowerCase()
    const lowerAddress = addressFilter.toLowerCase()

    if (priorityFilter) filtered = filtered.filter(s => s.priority === priorityFilter)
    if (statusFilter) filtered = filtered.filter(s => s.status === statusFilter)
    if (countryFilter) filtered = filtered.filter(s => s.country === countryFilter)
    if (searchTerm) filtered = filtered.filter(s => s.companyName.toLowerCase().includes(lowerSearch) || s.email.toLowerCase().includes(lowerSearch))
    if (vendorFilter) filtered = filtered.filter(s => s.companyName.toLowerCase().includes(lowerVendor))
    if (idFilter) filtered = filtered.filter(s => s.vendorId.toLowerCase().includes(lowerId))
    if (contactFilter) filtered = filtered.filter(s => s.email.toLowerCase().includes(lowerContact))
    if (addressFilter) filtered = filtered.filter(s => `${s.city} ${s.state} ${s.country}`.toLowerCase().includes(lowerAddress))
    if (dateFilter) filtered = filtered.filter(s => s.connectedDate.includes(dateFilter))

    setFilteredSuppliers(filtered)
  }, [allSuppliers, priorityFilter, statusFilter, countryFilter, searchTerm, vendorFilter, idFilter, contactFilter, addressFilter, dateFilter])

  const clearFilters = () => {
    setPriorityFilter(null)
    setStatusFilter(null)
    setCountryFilter(null)
    setSearchTerm('')
    setVendorFilter('')
    setIdFilter('')
    setContactFilter('')
    setAddressFilter('')
    setDateFilter('')
  }

  return (
    <SupplierFilterContext.Provider
      value={{
        filteredSuppliers,
        priorityFilter,
        setPriorityFilter,
        statusFilter,
        setStatusFilter,
        countryFilter,
        setCountryFilter,
        searchTerm,
        setSearchTerm,
        vendorFilter,
        setVendorFilter,
        idFilter,
        setIdFilter,
        contactFilter,
        setContactFilter,
        addressFilter,
        setAddressFilter,
        dateFilter,
        setDateFilter,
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