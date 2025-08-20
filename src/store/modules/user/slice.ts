import { createSlice } from '@reduxjs/toolkit'
import { UserState } from './types'
import {
  updateProfileAsync,
  deleteProfileImageAsync,
  fetchUserProfileAsync
} from './thunks'
import { logout } from '../auth/slice'
const initialState: UserState = {
  user: null,
  loading: false,
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
    },
    clearError: state => {
      state.error = null
    },
    clearUser: state => {
      state.user = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(logout, state => {
        state.user = null
      })
      .addCase(updateProfileAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateProfileAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload
      })
      .addCase(updateProfileAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(deleteProfileImageAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteProfileImageAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload
      })
      .addCase(deleteProfileImageAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(fetchUserProfileAsync.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(fetchUserProfileAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { setUser, clearError, clearUser } = userSlice.actions
export default userSlice.reducer
