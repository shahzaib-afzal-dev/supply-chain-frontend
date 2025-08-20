import { createSlice } from '@reduxjs/toolkit' // Removed PayloadAction import
import { createCompanyAsync } from './thunks'

// Define a proper interface for Company instead of using 'any'
interface Company {
  _id: string
  name: string
  email: string
  address?: string
  phone?: string
  website?: string
}

interface CompanyState {
  loading: boolean
  error: string | null
  companies: Company[] // Use the Company interface instead of any[]
}

const initialState: CompanyState = {
  loading: false,
  error: null,
  companies: []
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
        // Add the new company to the companies array
        if (action.payload.company) {
          state.companies.push(action.payload.company)
        }
      })
      .addCase(createCompanyAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError } = companySlice.actions
export default companySlice.reducer
