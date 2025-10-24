import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import api from '@/services/api'
import { RootState } from '@/store'
import { Supplier, SuppliersResponse, GetSuppliersParams } from './types'

// Get suppliers with pagination and filtering
export const getSuppliersAsync = createAsyncThunk(
  'suppliers/getSuppliers',
  async (
    params: GetSuppliersParams = { page: 1, limit: 100 },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<SuppliersResponse>('/suppliers', {
        params: {
          page: params.page || 1,
          limit: params.limit || 100,
          priority: params.priority,
          status: params.status,
          country: params.country
        },
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return {
        suppliers: response.data.data,
        pagination: response.data.pagination
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch suppliers'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// Get supplier by ID
export const getSupplierByIdAsync = createAsyncThunk(
  'suppliers/getSupplierById',
  async (supplierId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<{ success: boolean; data: Supplier }>(
        `/suppliers/${supplierId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return response.data.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch supplier'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// Update supplier user priority
export const updateSupplierUserPriorityAsync = createAsyncThunk(
  'suppliers/updateUserPriority',
  async (
    { userId, priority }: { userId: string; priority: string },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put(
        `/suppliers/users/${userId}/priority`,
        { priority },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return {
        userId,
        priority,
        success: response.data.success || true
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to update priority'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)
