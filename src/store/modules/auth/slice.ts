import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from './types';
import {
  loginAsync,
  registerAsync,
  resetPasswordRequestAsync,
  updatePasswordAsync,
  verifyTwoFactorAsync
} from './thunks';

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ token: string; user: User }>
    ) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = {
        id: action.payload.user.id,
        name: action.payload.user.name,
        role: action.payload.user.role,
        email: action.payload.user.email
      };
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('token');
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
.addCase(loginAsync.fulfilled, (state, action) => {
  if (action.payload.twoFactorEnabled) {
    // Don't set isAuthenticated yet
    state.loading = false;
    state.error = null;
    // You could store userId in state to use in OTP verification later
    state.user = { id: action.payload.userId, name: '', role: '', email: '' };
    return;
  }

  // Normal login flow
  state.isAuthenticated = true;
  state.token = action.payload.token;
  state.user = action.payload.user;
  state.loading = false;
  state.error = null;
})

      .addCase(loginAsync.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.loading = false;
        state.error = action.payload as string;
      })

      // Register cases
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        registerAsync.fulfilled,
        (state, action) => {
          state.isAuthenticated = true;
          state.token = action.payload.token;
          // If action.payload.user may not have role/email, set them to null or default
          state.user = {
            id: action.payload.user.id,
            name: action.payload.user.name,
            role: (action.payload.user as User).role ?? '',
            email: (action.payload.user as User).email ?? ''
          };
          state.loading = false;
          state.error = null;
        }
      )
      .addCase(registerAsync.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.loading = false;
        state.error = action.payload as string;
      })

      // Reset password request cases
      .addCase(resetPasswordRequestAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPasswordRequestAsync.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(resetPasswordRequestAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update password cases
      .addCase(updatePasswordAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePasswordAsync.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(updatePasswordAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //2FA verification cases

      builder
  .addCase(verifyTwoFactorAsync.pending, (state) => {
    state.loading = true;
    state.error = null;
  })
  .addCase(verifyTwoFactorAsync.fulfilled, (state, action) => {
    state.isAuthenticated = true;
    state.token = action.payload.token;
    state.user = action.payload.user;
    state.loading = false;
    state.error = null;
  })
  .addCase(verifyTwoFactorAsync.rejected, (state, action) => {
    state.isAuthenticated = false;
    state.loading = false;
    state.error = action.payload as string;
  });
  }
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
