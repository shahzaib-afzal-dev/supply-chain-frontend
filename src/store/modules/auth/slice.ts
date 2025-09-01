import { createSlice } from '@reduxjs/toolkit'
import { AuthState } from './types'
// import { User } from '../user/types'
import {
  loginAsync,
  registerAsync,
  resetPasswordRequestAsync,
  updatePasswordAsync,
  verifyTwoFactorAsync,
  // updateProfileAsync,
  // deleteProfileImageAsync,
  verifyRegistrationOTPAsync,
  resendRegistrationOTPAsync,
  googleAuthAsync
  // Remove: getCurrentUserAsync

} from './thunks'

const initialState: AuthState = {
  isAuthenticated: false,
  // user: null,
  token: null,
  loading: false,
  error: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true
      state.token = action.payload.token
      // state.user = action.payload.user ?? null
      state.error = null
    },
    logout: state => {
      state.isAuthenticated = false
      // state.user = null
      state.token = null
      state.loading = false
      state.error = null
    },
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      // Login cases (unchanged)
      .addCase(loginAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        if (action.payload.twoFactorEnabled) {
          state.loading = false
          state.error = null
          return
        }
        state.isAuthenticated = true
        state.token = action.payload.token
        state.loading = false
        state.error = null
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isAuthenticated = false
        // state.user = null
        state.token = null
        state.loading = false
        state.error = action.payload as string
      })

      // Register cases (unchanged)
      .addCase(registerAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.isAuthenticated = false
        state.token = action.payload.token
        // state.user = action.payload.user
        state.loading = false
        state.error = null
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.isAuthenticated = false
        // state.user = null
        state.token = null
        state.loading = false
        state.error = action.payload as string
      })

      // Reset password request cases (unchanged)
      .addCase(resetPasswordRequestAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(resetPasswordRequestAsync.fulfilled, state => {
        state.loading = false
        state.error = null
      })
      .addCase(resetPasswordRequestAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      // Update password cases (unchanged)
      .addCase(updatePasswordAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updatePasswordAsync.fulfilled, state => {
        state.loading = false
        state.error = null
      })
      .addCase(updatePasswordAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      // 2FA verification cases (unchanged)
      .addCase(verifyTwoFactorAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyTwoFactorAsync.fulfilled, (state, action) => {
        state.isAuthenticated = true
        state.token = action.payload.token
        // state.user = action.payload.user
        state.loading = false
        state.error = null
      })
      .addCase(verifyTwoFactorAsync.rejected, (state, action) => {
        state.isAuthenticated = false
        state.loading = false
        state.error = action.payload as string
      })

      // Update Profile cases (unchanged)
      // .addCase(updateProfileAsync.pending, state => {
      //   state.loading = true
      //   state.error = null
      // })
      // .addCase(updateProfileAsync.fulfilled, (state, action) => {
      //   state.loading = false
      //   state.error = null
      //   state.user = action.payload // Full sanitized user
      // })
      // .addCase(updateProfileAsync.rejected, (state, action) => {
      //   state.loading = false
      //   state.error = action.payload as string
      // })
      // .addCase(deleteProfileImageAsync.pending, state => {
      //   state.loading = true
      //   state.error = null
      // })
      // .addCase(deleteProfileImageAsync.fulfilled, (state, action) => {
      //   state.loading = false
      //   state.error = null
      //   state.user = action.payload // Update user with new image data
      // })
      // .addCase(deleteProfileImageAsync.rejected, (state, action) => {
      //   state.loading = false
      //   state.error = action.payload as string
      // })

      .addCase(verifyRegistrationOTPAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyRegistrationOTPAsync.fulfilled, state => {
        state.loading = false
        state.error = null
        // No need to set isAuthenticated here, as we'll redirect to login
      })
      .addCase(verifyRegistrationOTPAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(resendRegistrationOTPAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(resendRegistrationOTPAsync.fulfilled, state => {
        state.loading = false
        state.error = null
      })
      .addCase(resendRegistrationOTPAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      //case for google auth

      .addCase(googleAuthAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(googleAuthAsync.fulfilled, state => {
        state.loading = false
        state.error = null
        // Note: We don't set isAuthenticated here because the actual authentication happens in the callback
      })
      .addCase(googleAuthAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { login, logout, clearError } = authSlice.actions
export default authSlice.reducer
