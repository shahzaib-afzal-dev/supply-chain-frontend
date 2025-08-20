import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'

export interface CreateCompanyPayload {
  name: string
  email: string
}

// Define the response type
export interface CreateCompanyResponse {
  success: boolean
  message: string
  company: {
    _id: string
    name: string
    email: string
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
