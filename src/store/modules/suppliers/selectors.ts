/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSelector } from '@reduxjs/toolkit'
import { RootState } from '@/store'

export const selectSuppliers = (state: RootState) => state.suppliers.suppliers
export const selectSelectedSupplier = (state: RootState) => state.suppliers.selectedSupplier
export const selectSuppliersLoading = (state: RootState) => state.suppliers.loading
export const selectSuppliersError = (state: RootState) => state.suppliers.error
export const selectSuppliersPagination = (state: RootState) => state.suppliers.pagination

// Memoized selector for suppliers by priority to prevent unnecessary re-renders
export const selectSuppliersByPriority = createSelector(
  [selectSuppliers, (state: RootState, priority: string) => priority],
  (suppliers, priority) => {
    const result: any[] = []
    
    suppliers.forEach(supplier => {
      // Find ALL users with the matching priority (not just the first one)
      const usersWithPriority = supplier.supplierUsers.filter(user => user.priority === priority)
      
      // Create a separate entry for each user with the matching priority
      usersWithPriority.forEach((user) => {
        const supplierWithUser = {
          ...supplier,
          // Override supplierUsers with only this specific user
          supplierUsers: [user],
          // Add the specific user's vendorId to the supplier level for easy access
          vendorId: supplier.accountCode,
          // Use the user's _id as unique key
          uniqueKey: user._id
        }
        result.push(supplierWithUser)
      })
    })
    
    return result
  }
)

// Select suppliers by status
export const selectSuppliersByStatus = (status: string) => (state: RootState) => {
  return state.suppliers.suppliers.filter(supplier => supplier.status === status)
}

// Select suppliers by country
export const selectSuppliersByCountry = (country: string) => (state: RootState) => {
  return state.suppliers.suppliers.filter(supplier => 
    supplier.country.toLowerCase().includes(country.toLowerCase())
  )
}

// Enhanced selector for filtered suppliers by priority with additional filters
export const selectFilteredSuppliersByPriority = createSelector(
  [
    selectSuppliers, 
    (state: RootState, priority: string) => priority,
    (state: RootState, priority: string, searchTerm: string) => searchTerm,
    (state: RootState, priority: string, searchTerm: string, statusFilter: string) => statusFilter,
    (state: RootState, priority: string, searchTerm: string, statusFilter: string, countryFilter: string) => countryFilter
  ],
  (suppliers, priority, searchTerm = '', statusFilter = '', countryFilter = '') => {
    let filtered = suppliers

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(supplier => 
        supplier.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        supplier.supplierUsers.some(user => 
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    // Apply status filter
    if (statusFilter) {
      filtered = filtered.filter(supplier => supplier.status === statusFilter)
    }

    // Apply country filter
    if (countryFilter) {
      filtered = filtered.filter(supplier => 
        supplier.country.toLowerCase().includes(countryFilter.toLowerCase())
      )
    }

    // Apply priority filter - find suppliers with users having the specific priority
    const result: any[] = []
    filtered.forEach(supplier => {
      // Find ALL users with the matching priority (not just the first one)
      const usersWithPriority = supplier.supplierUsers.filter(user => user.priority === priority)
      
      // Create a separate entry for each user with the matching priority
      usersWithPriority.forEach((user) => {
        const supplierWithUser = {
          ...supplier,
          supplierUsers: [user],
          vendorId: supplier.accountCode,
          // Use the user's _id as unique key
          uniqueKey: user._id
        }
        result.push(supplierWithUser)
      })
    })

    return result
  }
)
