import { createSlice } from '@reduxjs/toolkit'
import {
  getAllPurchaseOrdersAsync,
  getPurchaseOrderByIdAsync,
  updatePurchaseOrderAsync,
  deletePurchaseOrderAsync,
  createPurchaseOrderAsync
} from './thunks'
import { PurchaseOrder } from './types'

interface PurchaseOrderState {
  orders: PurchaseOrder[]
  currentOrder: PurchaseOrder | null
  loading: boolean
  currentOrderLoading: boolean
  createLoading: boolean
  error: string | null
  currentOrderError: string | null
  createError: string | null
  pagination: {
    page: number
    limit: number
    total: number
  } | null
  hasFetchedOrders: boolean
}

const initialState: PurchaseOrderState = {
  orders: [],
  currentOrder: null,
  loading: false,
  currentOrderLoading: false,
  createLoading: false,
  error: null,
  currentOrderError: null,
  createError: null,
  pagination: null,
  hasFetchedOrders: false
}

const purchaseOrderSlice = createSlice({
  name: 'purchaseorder',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
      state.currentOrderError = null
    },
    clearCurrentOrder: state => {
      // Add this reducer
      state.currentOrder = null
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
          state.hasFetchedOrders = true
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
        state.hasFetchedOrders = true
      })
      // Get purchase order by ID
      .addCase(getPurchaseOrderByIdAsync.pending, state => {
        state.currentOrderLoading = true
        state.currentOrderError = null
      })
      .addCase(getPurchaseOrderByIdAsync.fulfilled, (state, action) => {
        state.currentOrderLoading = false
        state.currentOrder = action.payload
      })
      .addCase(getPurchaseOrderByIdAsync.rejected, (state, action) => {
        state.currentOrderLoading = false
        state.currentOrderError = action.payload as string
      })

      //update order

      .addCase(updatePurchaseOrderAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updatePurchaseOrderAsync.fulfilled, (state, action) => {
        state.loading = false

        // Update the specific order in the orders array
        const updatedOrder = action.payload
        const index = state.orders.findIndex(
          order => order._id === updatedOrder._id
        )

        if (index !== -1) {
          state.orders[index] = updatedOrder
        }

        // Also update currentOrder if it's the one being edited
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder
        }
      })
      .addCase(updatePurchaseOrderAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      //delete order

      .addCase(deletePurchaseOrderAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deletePurchaseOrderAsync.fulfilled, (state, action) => {
        state.loading = false

        // Remove the deleted order from the orders array
        state.orders = state.orders.filter(
          order => order._id !== action.payload.id
        )

        // Also clear currentOrder if it's the one being deleted
        if (
          state.currentOrder &&
          state.currentOrder._id === action.payload.id
        ) {
          state.currentOrder = null
        }
      })
      .addCase(deletePurchaseOrderAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      //create order cases
      .addCase(createPurchaseOrderAsync.pending, state => {
        state.createLoading = true
        state.createError = null
      })
      .addCase(createPurchaseOrderAsync.fulfilled, (state, action) => {
        state.createLoading = false
        state.orders.unshift(action.payload) // Add new order to beginning of list
      })
      .addCase(createPurchaseOrderAsync.rejected, (state, action) => {
        state.createLoading = false
        state.createError = action.payload as string
      })
  }
})

export const { clearError } = purchaseOrderSlice.actions
export default purchaseOrderSlice.reducer
