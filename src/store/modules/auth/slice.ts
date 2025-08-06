import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { AuthState } from './types'
import { loginAsync } from './thunks'

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = true
      state.user = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true
      })
      .addCase(loginAsync.fulfilled, (state, action: PayloadAction<string>) => {
        state.isAuthenticated = true
        state.user = action.payload
        state.loading = false
      })
      .addCase(loginAsync.rejected, (state) => {
        state.isAuthenticated = false
        state.user = null
        state.loading = false
      })
  }
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
