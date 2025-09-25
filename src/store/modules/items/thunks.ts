// src/store/modules/items/thunks.ts

import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import {
  Item,
  CreateMaterialPayload,
  CreateAttributesPayload,
  CreateSupplierPayload,
  CreateResponse,
  UpdateItemPayload
} from './types'

export interface GetItemsParams {
  page?: number
  limit?: number
}

export const createMaterialAsync = createAsyncThunk(
  'items/createMaterial',
  async (payload: CreateMaterialPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<CreateResponse>(
        '/api/items/material',
        payload,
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
          err.response.data?.message || 'Material item creation failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const createAttributesAsync = createAsyncThunk(
  'items/createAttributes',
  async (payload: CreateAttributesPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<CreateResponse>(
        '/api/items/attributes',
        payload,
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
          err.response.data?.message || 'Attributes item creation failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const createSupplierAsync = createAsyncThunk(
  'items/createSupplier',
  async (payload: CreateSupplierPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<CreateResponse>(
        '/api/items/supplier',
        payload,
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
          err.response.data?.message || 'Supplier item creation failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getItemsAsync = createAsyncThunk(
  'items/getItems',
  async (
    params: GetItemsParams = { page: 1, limit: 100 },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<{
        data: Item[]
        pagination: {
          totalItems: number
          currentPage: number
          totalPages: number
        }
      }>('/items', {
        params, // Pass page/limit
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch items'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getItemAsync = createAsyncThunk(
  'items/getItem',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<Item>(`/items/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch item'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateItemAsync = createAsyncThunk(
  'items/updateItem',
  async (
    { id, payload }: { id: string; payload: UpdateItemPayload },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put<Item>(`/items/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Item update failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deleteItemAsync = createAsyncThunk(
  'items/deleteItem',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.delete<{ success: boolean; message: string }>(
        `/items/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return { id, ...response.data }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Item deletion failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)
