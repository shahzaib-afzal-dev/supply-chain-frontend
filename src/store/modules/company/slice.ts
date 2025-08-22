import { createSlice } from '@reduxjs/toolkit'
import { createCompanyAsync, getCompanyAsync, updateCompanyAsync } from './thunks'

export interface Company {
  _id: string
  name: string
  email?: string
  address?: string
  phone?: string
  website?: string
}

interface CompanyState {
  loading: boolean
  error: string | null
  companies: Company[]
  currentCompany: Company | null
}

const initialState: CompanyState = {
  loading: false,
  error: null,
  companies: [],
  currentCompany: null
}

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(createCompanyAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createCompanyAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (action.payload.company) {
          state.currentCompany = action.payload.company
          state.companies.push(action.payload.company)
        }
      })
      .addCase(createCompanyAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(getCompanyAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getCompanyAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentCompany = action.payload
      })
      .addCase(getCompanyAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(updateCompanyAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateCompanyAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (state.currentCompany) {
          state.currentCompany = { ...state.currentCompany, ...action.payload }
        }
      })
      .addCase(updateCompanyAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError } = companySlice.actions
export default companySlice.reducer