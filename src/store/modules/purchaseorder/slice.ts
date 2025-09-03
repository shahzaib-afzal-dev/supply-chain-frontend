import { createSlice } from '@reduxjs/toolkit'
import { getAllPurchaseOrdersAsync } from './thunks'
import { PurchaseOrder } from './types'

interface PurchaseOrderState {
  orders: PurchaseOrder[]
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
  } | null
}

const initialState: PurchaseOrderState = {
  orders: [],
  loading: false,
  error: null,
  pagination: null
}

const purchaseOrderSlice = createSlice({
  name: 'purchaseorder',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      // Get all purchase orders
      .addCase(getAllPurchaseOrdersAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      // In your slice file, update the fulfilled case:
      .addCase(
        getAllPurchaseOrdersAsync.fulfilled,
        (
          state,
          action: {
            payload:
              | PurchaseOrder[]
              | {
                  orders: PurchaseOrder[]
                  pagination: PurchaseOrderState['pagination']
                }
          }
        ) => {
          state.loading = false
          // If the backend returns an array directly, assign it to orders
          state.orders = Array.isArray(action.payload)
            ? action.payload
            : action.payload.orders
          // If you need pagination, you might need to handle it differently
          state.pagination = Array.isArray(action.payload)
            ? null
            : action.payload.pagination
          console.log('State after fetching orders:', state)
          console.log('Fetched orders:', state.orders)
        }
      )
      .addCase(getAllPurchaseOrdersAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError } = purchaseOrderSlice.actions
export default purchaseOrderSlice.reducer
