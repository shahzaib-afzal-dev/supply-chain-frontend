import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { PurchaseOrder } from './types'
import { Document, Line } from './types'
export interface GetPurchaseOrdersParams {
  page?: number
  limit?: number
  status?: string
  orderType?: string
}

export interface UpdatePurchaseOrderParams {
  id: string
  updateData: Partial<PurchaseOrder> // Allows partial updates
}

export interface DeletePurchaseOrderResponse {
  success: boolean
  message: string
}

export interface UpdateOrderStatusParams {
  id: string
  status: string
  notes?: string
}

// In your thunk file, replace the thunk with this:
export const getAllPurchaseOrdersAsync = createAsyncThunk(
  'purchaseorder/getAllOrders',
  async (params: GetPurchaseOrdersParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<PurchaseOrder[]>( // Change to array type
        '/purchase-order/allOrders',
        {
          params: {
            page: params.page || 1,
            limit: params.limit || 10,
            status: params.status,
            orderType: params.orderType
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      console.log('Fetched purchase orders:', response.data)

      // Return the array directly since that's what the backend provides
      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch purchase orders'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getPurchaseOrderByIdAsync = createAsyncThunk(
  'purchaseorder/getOrderById',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<PurchaseOrder>(`/purchase-order/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch purchase order'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updatePurchaseOrderAsync = createAsyncThunk(
  'purchaseorder/updateOrder',
  async (
    { id, updateData }: UpdatePurchaseOrderParams,
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      // Make PUT request to update endpoint
      const response = await api.put<PurchaseOrder>(
        `/purchase-order/${id}`,
        updateData, // Send the update data in request body
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to update purchase order'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deletePurchaseOrderAsync = createAsyncThunk(
  'purchaseorder/deleteOrder',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      // Make DELETE request to delete endpoint
      const response = await api.delete<DeletePurchaseOrderResponse>(
        `/purchase-order/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return { id, message: response.data.message }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete purchase order'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const createPurchaseOrderAsync = createAsyncThunk(
  'purchaseorder/createOrder',
  async (orderData: Partial<PurchaseOrder>, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<PurchaseOrder>(
        '/purchase-order/create',
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to create purchase order'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateOrderStatusAsync = createAsyncThunk(
  'purchaseorder/updateOrderStatus',
  async (
    { id, status, notes }: UpdateOrderStatusParams,
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put<{
        success: boolean
        message: string
        order?: PurchaseOrder
      }>(
        `/purchase-order/${id}/status`,
        { status, notes },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to update order status'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const addPurchaseOrderDocumentAsync = createAsyncThunk(
  'purchaseorder/addOrderDocument',
  async (
    { id, formData }: { id: string; formData: FormData },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post(
        `/purchase-order/${id}/documents`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      return rejectWithValue(
        err.response?.data?.message || 'Failed to add order document'
      )
    }
  }
)

// Add document to purchase order line
export const addLineDocumentAsync = createAsyncThunk(
  'purchaseorder/addLineDocument',
  async (
    {
      orderId,
      lineId,
      formData
    }: { orderId: string; lineId: string; formData: FormData },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post(
        `/purchase-order/${orderId}/lines/${lineId}/documents`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      return { ...response.data, lineId } // Return with lineId for slice update
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      return rejectWithValue(
        err.response?.data?.message || 'Failed to add line document'
      )
    }
  }
)

export const getPurchaseOrderDocumentsAsync = createAsyncThunk(
  'purchaseorder/getOrderDocuments',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<{
        success: boolean
        documents: Document[]
      }>(`/purchase-order/${id}/documents`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data.documents // Return just the documents array for simplicity
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch documents'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deletePurchaseOrderDocumentAsync = createAsyncThunk<
  Document[], // Return type: updated documents array
  { orderId: string; documentId: string }, // Payload: just IDs
  { rejectValue: string } // Error type
>(
  'purchaseorder/deleteDocument', // Fixed typo: consistent with slice name
  async ({ orderId, documentId }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.delete<{
        success: boolean
        message: string
        order: { documents: Document[] }
      }>(`/purchase-order/${orderId}/documents/${documentId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.data.success) {
        // Extract and return just the updated documents array from the response
        return response.data.order.documents
      } else {
        return rejectWithValue(response.data.message || 'Delete failed')
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete document'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// Add to your existing thunks
export const deleteLineDocumentAsync = createAsyncThunk(
  'purchaseorder/deleteLineDocument',
  async (
    {
      orderId,
      lineId,
      documentId
    }: { orderId: string; lineId: string; documentId: string },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.delete<{
        success: boolean
        message: string
        order: PurchaseOrder
      }>(`/purchase-order/${orderId}/lines/${lineId}/documents/${documentId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.data.success) {
        // Return the updated order and lineId for state update
        return {
          order: response.data.order,
          lineId
        }
      } else {
        return rejectWithValue(response.data.message || 'Delete failed')
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete line document'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)




export const addPurchaseOrderLineAsync = createAsyncThunk(
  'purchaseorder/addLine',
  async (
    { id, lineData }: { id: string; lineData: Partial<Line> },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<Line>(
        `/purchase-order/${id}/lines`,
        lineData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data; // Returns the new line object
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to add order line'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);