import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Supplier } from './types'
import { getSuppliersAsync, updateSupplierUserPriorityAsync } from './thunks'

interface SuppliersState {
  suppliers: Supplier[]
  selectedSupplier: Supplier | null
  loading: boolean
  error: string | null
  pagination: {
    totalSuppliers: number
    currentPage: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  } | null
}

const initialState: SuppliersState = {
  suppliers: [],
  selectedSupplier: null,
  loading: false,
  error: null,
  pagination: null
}

const suppliersSlice = createSlice({
  name: 'suppliers',
  initialState,
  reducers: {
    clearSuppliers: (state) => {
      state.suppliers = []
      state.pagination = null
    },
    clearError: (state) => {
      state.error = null
    },
    setSelectedSupplier: (state, action: PayloadAction<Supplier | null>) => {
      state.selectedSupplier = action.payload
    }
  },
  extraReducers: (builder) => {
    // Get suppliers
    builder
      .addCase(getSuppliersAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getSuppliersAsync.fulfilled, (state, action) => {
        state.loading = false
        state.suppliers = action.payload.suppliers
        state.pagination = action.payload.pagination
        state.error = null
      })
      .addCase(getSuppliersAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update user priority
      .addCase(updateSupplierUserPriorityAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateSupplierUserPriorityAsync.fulfilled, (state, action) => {
        state.loading = false
        // Update the supplier user's priority in the suppliers array
        const { userId, priority } = action.payload
        state.suppliers = state.suppliers.map(supplier => ({
          ...supplier,
          supplierUsers: supplier.supplierUsers.map(user => 
            user._id === userId ? { ...user, priority } : user
          )
        }))
        state.error = null
      })
      .addCase(updateSupplierUserPriorityAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearSuppliers, clearError, setSelectedSupplier } = suppliersSlice.actions
export default suppliersSlice.reducer
