import { createSlice } from '@reduxjs/toolkit'
import {
  createShipmentAsync,
  getShipmentsAsync,
  getShipmentAsync,
  updateShipmentAsync,
  deleteShipmentAsync,
  updateShipmentStatusAsync,
  addShipmentDocumentAsync,
  getShipmentDocumentsAsync,
  deleteShipmentDocumentAsync,
  getShipmentContainersAsync,
  deleteContainerAsync
} from './thunks'
import { Shipment, PaginationInfo, Container } from './types'

interface ShipmentsState {
  loading: boolean
  error: string | null
  shipments: Shipment[]
  currentShipment: Shipment | null
  pagination: PaginationInfo | null
  containers: Container[]
  containersLoading: boolean
  containersError: string | null
}

const initialState: ShipmentsState = {
  loading: false,
  error: null,
  shipments: [],
  currentShipment: null,
  pagination: null,
  containers: [],
  containersLoading: false,
  containersError: null
}

const shipmentsSlice = createSlice({
  name: 'shipments',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
    clearCurrentShipment: state => {
      state.currentShipment = null
    },
    addDocumentToCurrent: (state, action) => {
      if (state.currentShipment) {
        state.currentShipment.documents.push(action.payload)
      }
    },
    removeDocumentFromCurrent: (state, action) => {
      if (state.currentShipment) {
        state.currentShipment.documents =
          state.currentShipment.documents.filter(
            doc => doc._id !== action.payload
          )
      }
    },
    clearContainers: state => {
      state.containers = []
      state.containersError = null
    }
  },
  extraReducers: builder => {
    builder
      // Create Shipment
      .addCase(createShipmentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createShipmentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (action.payload.shipment) {
          state.shipments.push(action.payload.shipment)
          state.currentShipment = action.payload.shipment
        }
      })
      .addCase(createShipmentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get Shipments
      .addCase(getShipmentsAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getShipmentsAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        // Handle both object and array payloads for robustness
        const payloadData = Array.isArray(action.payload)
          ? action.payload
          : action.payload.data || []
        state.shipments = Array.isArray(payloadData) ? payloadData : []
        state.pagination = Array.isArray(action.payload)
          ? null
          : action.payload.pagination || null
      })
      .addCase(getShipmentsAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get Single Shipment
      .addCase(getShipmentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getShipmentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentShipment = action.payload
      })
      .addCase(getShipmentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Shipment
      .addCase(updateShipmentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateShipmentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentShipment = action.payload
        const index = state.shipments.findIndex(
          s => s._id === action.payload._id
        )
        if (index !== -1) {
          state.shipments[index] = action.payload
        }
      })
      .addCase(updateShipmentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Delete Shipment
      .addCase(deleteShipmentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteShipmentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.shipments = state.shipments.filter(
          s => s._id !== action.payload.id
        )
        if (state.currentShipment?._id === action.payload.id) {
          state.currentShipment = null
        }
      })
      .addCase(deleteShipmentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Update Status
      .addCase(updateShipmentStatusAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateShipmentStatusAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentShipment = action.payload
        const index = state.shipments.findIndex(
          s => s._id === action.payload._id
        )
        if (index !== -1) {
          state.shipments[index] = action.payload
        }
      })
      .addCase(updateShipmentStatusAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      //case for add shipment document

      // Add Single Document
      .addCase(addShipmentDocumentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(addShipmentDocumentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (state.currentShipment) {
          state.currentShipment.documents.push(action.payload)
        }
      })
      .addCase(addShipmentDocumentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      // Get Shipment Documents
      .addCase(getShipmentDocumentsAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getShipmentDocumentsAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (state.currentShipment) {
          state.currentShipment.documents = action.payload
        }
      })
      .addCase(getShipmentDocumentsAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Delete Shipment Document
      .addCase(deleteShipmentDocumentAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteShipmentDocumentAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (state.currentShipment) {
          state.currentShipment.documents =
            state.currentShipment.documents.filter(
              doc => doc._id !== action.payload.documentId
            )
        }
      })
      .addCase(deleteShipmentDocumentAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get Shipment Containers
      .addCase(getShipmentContainersAsync.pending, state => {
        state.containersLoading = true
        state.containersError = null
      })
      .addCase(getShipmentContainersAsync.fulfilled, (state, action) => {
        state.containersLoading = false
        state.containersError = null
        state.containers = action.payload
      })
      .addCase(getShipmentContainersAsync.rejected, (state, action) => {
        state.containersLoading = false
        state.containersError = action.payload as string
      })
      // Delete Container
      .addCase(deleteContainerAsync.pending, state => {
        state.containersLoading = true
        state.containersError = null
      })
      .addCase(deleteContainerAsync.fulfilled, (state, action) => {
        state.containersLoading = false
        state.containersError = null
        state.containers = state.containers.filter(
          container => container._id !== action.payload.containerId
        )
      })
      .addCase(deleteContainerAsync.rejected, (state, action) => {
        state.containersLoading = false
        state.containersError = action.payload as string
      })
  }
})

export const {
  clearError,
  clearCurrentShipment,
  addDocumentToCurrent,
  removeDocumentFromCurrent,
  clearContainers
} = shipmentsSlice.actions

export default shipmentsSlice.reducer
