import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { setUser } from '../user/slice'
// import { RootState } from '@/store';

interface BackendUser {
  _id: string
  name: string
  email: string
  role: string
  phoneNumber?: string
  linkedinLink?: string
  position?: string
  language?: string
  notifications?: string
  subscription?: string
  profileImage?: string | undefined
  backgroundImage?: string | undefined
  twoFactorEnabled?: boolean
  companyId?: string
}

const sanitizeUser = (user: BackendUser) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  phoneNumber: user.phoneNumber,
  linkedinLink: user.linkedinLink,
  position: user.position,
  language: user.language,
  notifications: user.notifications,
  subscription: user.subscription,
  profileImage: user.profileImage || undefined,
  backgroundImage: user.backgroundImage || undefined,
  twoFactorEnabled: user.twoFactorEnabled,
  companyId: user.companyId
})

export interface UpdateProfilePayload {
  id: string
  name?: string
  phoneNumber?: string
  linkedinLink?: string
  position?: string
  language?: string
  notifications?: string
  subscription?: string
  profileImage?: File | undefined
  backgroundImage?: File | undefined
}

interface RegisterResponse {
  token: string
  user: {
    id: string
    name: string
    email: string
    role: string
  }
}

// LOGIN (unchanged)
export const loginAsync = createAsyncThunk(
  'auth/loginAsync',
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response = await api.post('/auth/login', { email, password })

      // 2FA enabled → different response shape
      if (response.data.twoFactorEnabled) {
        return {
          twoFactorEnabled: true,
          userId: response.data.userId,
          message: response.data.message
        }
      }

      // Normal login
      const { token, user } = response.data
      const mappedUser = sanitizeUser(user)
      dispatch(setUser(mappedUser))
      // localStorage.setItem('token', token); // Not needed with persist
      return { token, user: mappedUser, twoFactorEnabled: false }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Login failed')
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// REGISTER (unchanged)
export const registerAsync = createAsyncThunk(
  'auth/registerAsync',
  async (
    {
      name,
      password,
      email
    }: { name: string; password: string; email: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post<RegisterResponse>('/auth/register', {
        name,
        password,
        email
      })
      const { token, user } = response.data
      // localStorage.setItem('token', token); // Not needed

      return { token, user }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Registration failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// RESET PASSWORD REQUEST (unchanged)
export const resetPasswordRequestAsync = createAsyncThunk(
  'auth/resetPasswordRequestAsync',
  async ({ email }: { email: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/reset-password-request', { email })
      return response.data.message || 'Password reset email sent'
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Request failed')
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// UPDATE PASSWORD (unchanged)
export const updatePasswordAsync = createAsyncThunk(
  'auth/updatePasswordAsync',
  async (
    { token, password }: { token: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.put('/auth/reset-password', {
        token,
        password
      })
      return response.data.message || 'Password updated successfully'
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Update failed')
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// VERIFY 2FA OTP (unchanged)
export const verifyTwoFactorAsync = createAsyncThunk(
  'auth/verifyTwoFactorAsync',
  async (
    { userId, twoFactorCode }: { userId: string; twoFactorCode: string },
    { rejectWithValue, dispatch }
  ) => {
    try {
      const response = await api.post('/auth/verify-2fa', {
        userId,
        twoFactorCode
      })
      const { token, user } = response.data

      const mappedUser = sanitizeUser(user)
      dispatch(setUser(mappedUser))

      // localStorage.setItem('token', token); // Not needed
      return { token, user: mappedUser }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'OTP verification failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)
// UPDATE PROFILE

// export const updateProfileAsync = createAsyncThunk(
//   'auth/updateProfileAsync',
//   async (payload: { id: string; formData: FormData }, { rejectWithValue, getState }) => {
//     try {
//       const state = getState() as RootState;
//       const token = state.auth?.token || localStorage.getItem('token');

//       if (!token) {
//         return rejectWithValue('No token found');
//       }

//       const response = await api.put(
//         `/users/profile/${payload.id}`,
//         payload.formData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );

//       return sanitizeUser(response.data);
//     } catch (error: unknown) {
//       const err = error as AxiosError<{ message?: string }>;
//       if (err.response) {
//         return rejectWithValue(err.response.data?.message || 'Profile update failed');
//       } else if (err.request) {
//         return rejectWithValue('No response from server');
//       } else {
//         return rejectWithValue(err.message || 'An error occurred');
//       }
//     }
//   }
// );

// Add this to your thunks file

// export const deleteProfileImageAsync = createAsyncThunk(
//   'auth/deleteProfileImage',
//   async (
//     payload: { id: string; imageType: 'profileImage' | 'backgroundImage' },
//     { rejectWithValue, getState }
//   ) => {
//     try {
//       const state = getState() as RootState;
//       const token = state.auth?.token || localStorage.getItem('token');

//       if (!token) {
//         return rejectWithValue('No token found');
//       }

//       await api.delete(
//         `/users/profile/${payload.id}/image/${payload.imageType}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       // Manually update the user locally since delete may not return the full user
//       const currentUser = state.auth.user;
//       if (!currentUser) {
//         return rejectWithValue('No current user found');
//       }

//       const updatedUser = {
//         ...currentUser,
//         [payload.imageType]: undefined,
//       };

//       return updatedUser; // Return the full updated user
//     } catch (error: unknown) {
//       const err = error as AxiosError<{ message?: string }>;
//       if (err.response) {
//         return rejectWithValue(err.response.data?.message || 'Delete image failed');
//       } else if (err.request) {
//         return rejectWithValue('No response from server');
//       } else {
//         return rejectWithValue(err.message || 'An error occurred');
//       }
//     }
//   }
// );

export const verifyRegistrationOTPAsync = createAsyncThunk(
  'auth/verifyRegistrationOTP',
  async (
    { email, otp }: { email: string; otp: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post('/auth/verify-otp', { email, otp })
      // Assuming the response is { message: 'OTP verified successfully' } or similar
      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'OTP verification failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const resendRegistrationOTPAsync = createAsyncThunk(
  'auth/resendRegistrationOTP',
  async ({ email }: { email: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/resend-otp', { email })
      return response.data.message || 'OTP resent successfully'
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Resend failed')
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)




export const googleAuthAsync = createAsyncThunk(
  'auth/googleAuthAsync',
  async (_, { rejectWithValue }) => {
    try {
      // Redirect the browser to the Google OAuth endpoint
      window.location.href = 'http://localhost:5000/api/auth/google';
      // Return null as the redirect handles the flow
      return null;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.message || 'An error occurred');
    }
  }
);
