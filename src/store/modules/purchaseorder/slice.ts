import { createSlice } from '@reduxjs/toolkit'
import {
  getAllPurchaseOrdersAsync,
  getPurchaseOrderByIdAsync,
  updatePurchaseOrderAsync,
  deletePurchaseOrderAsync,
  createPurchaseOrderAsync,
  updateOrderStatusAsync,
  addPurchaseOrderDocumentAsync,
  getPurchaseOrderDocumentsAsync,
  deletePurchaseOrderDocumentAsync,
  deleteLineDocumentAsync,
  addPurchaseOrderLineAsync
} from './thunks'
import { PurchaseOrder } from './types'
// import type { WritableDraft } from 'immer'

// const asDraft = <T>(value: T): WritableDraft<T> => value as WritableDraft<T>;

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
  documentsLoading: boolean
  documentsError: string | null
  deletingDocument: boolean
  deleteError: string | null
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
  hasFetchedOrders: false,
  documentsLoading: false, // Add this
  documentsError: null,
  deletingDocument: false,
  deleteError: null as string | null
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

      //case for stutus update

      // Add this case to your extraReducers
      .addCase(updateOrderStatusAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateOrderStatusAsync.fulfilled, (state, action) => {
        state.loading = false

        // Update the specific order in the orders array
        const updatedOrder = action.payload.order
        const index = state.orders.findIndex(
          order => order._id === updatedOrder._id
        )

        if (index !== -1) {
          state.orders[index] = updatedOrder
        }

        // Also update currentOrder if it's the one being updated
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder
        }
      })
      .addCase(updateOrderStatusAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      .addCase(addPurchaseOrderDocumentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(addPurchaseOrderDocumentAsync.fulfilled, (state, action) => {
        state.loading = false
        // Optionally update currentOrder.documents if currentOrder exists
        if (state.currentOrder) {
          state.currentOrder.documents.push(action.payload)
        }
      })
      .addCase(addPurchaseOrderDocumentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      .addCase(getPurchaseOrderDocumentsAsync.pending, state => {
        state.documentsLoading = true
        state.documentsError = null
      })
      .addCase(getPurchaseOrderDocumentsAsync.fulfilled, (state, action) => {
        state.documentsLoading = false
        if (state.currentOrder) {
          state.currentOrder.documents = action.payload
        }
      })
      .addCase(getPurchaseOrderDocumentsAsync.rejected, (state, action) => {
        state.documentsLoading = false
        state.documentsError = action.payload as string
      })

      .addCase(deletePurchaseOrderDocumentAsync.pending, state => {
        state.deletingDocument = true
        state.deleteError = null
      })
      .addCase(deletePurchaseOrderDocumentAsync.fulfilled, (state, action) => {
        state.deletingDocument = false
        if (state.currentOrder) {
          state.currentOrder.documents = action.payload
        }
      })
      .addCase(deletePurchaseOrderDocumentAsync.rejected, (state, action) => {
        state.deletingDocument = false
        state.deleteError = action.payload || 'Delete failed'
      })

      //cases for delete line document

      // Add to your existing extraReducers
      .addCase(deleteLineDocumentAsync.pending, state => {
        state.deletingDocument = true
        state.deleteError = null
      })
      .addCase(deleteLineDocumentAsync.fulfilled, (state, action) => {
        state.deletingDocument = false

        const { order: updatedOrder } = action.payload

        // Update the current order if it's the one being modified
        if (state.currentOrder && state.currentOrder._id === updatedOrder._id) {
          state.currentOrder = updatedOrder
        }

        // Also update the order in the orders array if it exists there
        const orderIndex = state.orders.findIndex(
          order => order._id === updatedOrder._id
        )
        if (orderIndex !== -1) {
          state.orders[orderIndex] = updatedOrder
        }
      })
      .addCase(deleteLineDocumentAsync.rejected, (state, action) => {
        state.deletingDocument = false
        state.deleteError = action.payload as string
      })

      //cases for add order line


      .addCase(addPurchaseOrderLineAsync.pending, state => {
  state.loading = true;
  state.error = null;
})
.addCase(addPurchaseOrderLineAsync.fulfilled, (state, action) => {
  state.loading = false;
  const newLine = action.payload;

  // Append to currentOrder if it exists
  if (state.currentOrder) {
    state.currentOrder.lines = [...state.currentOrder.lines, newLine];
  }

  // Also append to the matching order in orders array
  const orderIndex = state.orders.findIndex(order => order._id === action.meta.arg.id);
  if (orderIndex !== -1) {
    state.orders[orderIndex].lines = [...state.orders[orderIndex].lines, newLine];
  }
})
.addCase(addPurchaseOrderLineAsync.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload as string;
})
  }
})

export const { clearError } = purchaseOrderSlice.actions
export default purchaseOrderSlice.reducer
