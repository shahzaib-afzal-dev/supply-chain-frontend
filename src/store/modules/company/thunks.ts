import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { Company } from './types'
// Define or import the Company type


export interface CreateCompanyPayload {
  name: string
  email: string
  country?: string
  state?: string
  city?: string
  postalCode?: string
}

export interface CreateCompanyResponse {
  success: boolean
  message: string
  company: {
    _id: string
    name: string
    email: string
    country?: string
    state?: string
    city?: string
    postalCode?: string
    address?: string
    phone?: string
    website?: string
  }
}

export const createCompanyAsync = createAsyncThunk(
  'company/createCompany',
  async (payload: CreateCompanyPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<CreateCompanyResponse>(
        '/company/createCompany',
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
          err.response.data?.message || 'Company creation failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getCompanyAsync = createAsyncThunk(
  'company/getCompany',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<Company>(
        `/company/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      console.log('Company fetched data :', response.data)

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch company'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateCompanyAsync = createAsyncThunk(
  'company/updateCompany',
  async ({ id, payload }: { id: string; payload: CreateCompanyPayload }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put<Company>(
        `/company/${id}`,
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
          err.response.data?.message || 'Company update failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)