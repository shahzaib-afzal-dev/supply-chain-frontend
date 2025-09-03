import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { PurchaseOrder } from './types'

export interface GetPurchaseOrdersParams {
  page?: number
  limit?: number
  status?: string
  orderType?: string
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
