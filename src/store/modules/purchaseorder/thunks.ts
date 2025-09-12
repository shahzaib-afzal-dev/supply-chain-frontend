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


export interface UpdatePurchaseOrderParams {
  id: string;
  updateData: Partial<PurchaseOrder>; // Allows partial updates
}

export interface DeletePurchaseOrderResponse {
  success: boolean;
  message: string;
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

      const response = await api.get<PurchaseOrder>(
        `/purchase-order/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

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
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      // Make PUT request to update endpoint
      const response = await api.put<PurchaseOrder>(
        `/purchase-order/${id}`,
        updateData, // Send the update data in request body
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to update purchase order'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);





export const deletePurchaseOrderAsync = createAsyncThunk(
  'purchaseorder/deleteOrder',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      // Make DELETE request to delete endpoint
      const response = await api.delete<DeletePurchaseOrderResponse>(
        `/purchase-order/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return { id, message: response.data.message };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete purchase order'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);




export const createPurchaseOrderAsync = createAsyncThunk(
  'purchaseorder/createOrder',
  async (orderData: Partial<PurchaseOrder>, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.post<PurchaseOrder>(
        '/purchase-order/create',
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to create purchase order'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);