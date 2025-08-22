import { createSlice } from '@reduxjs/toolkit'
import { UserState } from './types'
import {
  updateProfileAsync,
  deleteProfileImageAsync,
  fetchUserProfileAsync,
  fetchUsersByCompanyAsync,
  deleteUserAsync
} from './thunks'
import { logout } from '../auth/slice'
const initialState: UserState = {
  user: null,
  users: [],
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
      state.users = []
    }
  },
  extraReducers: builder => {
    builder
      .addCase(logout, state => {
        state.user = null
        state.users = []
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

      //fetchUsersByCompanyAsync
      .addCase(fetchUsersByCompanyAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsersByCompanyAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.users = action.payload // Store the fetched users
      })
      .addCase(fetchUsersByCompanyAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      //delete user case
      .addCase(deleteUserAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        // Remove the deleted user from the users array
        state.users = state.users.filter(user => user.id !== action.meta.arg)
      })
      .addCase(deleteUserAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { setUser, clearError, clearUser } = userSlice.actions
export default userSlice.reducer
