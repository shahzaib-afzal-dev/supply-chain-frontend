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
    return suppliers.filter(supplier => {
      // Check if any supplier user has the matching priority
      return supplier.supplierUsers.some(user => user.priority === priority)
    })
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
