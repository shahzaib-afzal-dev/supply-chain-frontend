import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { User } from './types'

// Backend user interface and sanitize function
interface BackendUser {
  _id: string
  name: string
  email: string
  role: string
  companyId?: string
  phoneNumber?: string
  linkedinLink?: string
  position?: string
  language?: string
  notifications?: string
  subscription?: string
  profileImage?: string | undefined
  backgroundImage?: string | undefined
  twoFactorEnabled?: boolean
}

const sanitizeUser = (user: BackendUser): User => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  companyId: user.companyId,
  phoneNumber: user.phoneNumber,
  linkedinLink: user.linkedinLink,
  position: user.position,
  language: user.language,
  notifications: user.notifications,
  subscription: user.subscription,
  profileImage: user.profileImage || undefined,
  backgroundImage: user.backgroundImage || undefined,
  twoFactorEnabled: user.twoFactorEnabled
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

export interface InviteUserPayload {
  email: string
  name: string
  role: string
  position: string
  phoneNumber?: string
  companyId: string
  password: string
}

export interface InviteUserResponse {
  success: boolean
  message: string
  user: {
    _id: string
    name: string
    email: string
    role: string
    companyId: string
    phoneNumber?: string
    linkedinLink?: string
    position?: string
    twoFactorEnabled: boolean
    profileImage?: string
  }
}

export const updateProfileAsync = createAsyncThunk(
  'user/updateProfileAsync',
  async (
    payload: { id: string; formData: FormData },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put(
        `/users/profile/${payload.id}`,
        payload.formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      return sanitizeUser(response.data)
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Profile update failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deleteProfileImageAsync = createAsyncThunk(
  'user/deleteProfileImage',
  async (
    payload: { id: string; imageType: 'profileImage' | 'backgroundImage' },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      await api.delete(
        `/users/profile/${payload.id}/image/${payload.imageType}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      // Manually update the user locally since delete may not return the full user
      const currentUser = state.user.user // Now accessing user from user module
      if (!currentUser) {
        return rejectWithValue('No current user found')
      }

      const updatedUser = {
        ...currentUser,
        [payload.imageType]: undefined
      }

      return updatedUser
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Delete image failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const inviteUserAsync = createAsyncThunk(
  'user/inviteUser',
  async (payload: InviteUserPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.post<InviteUserResponse>(
        '/users/invite',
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
          err.response.data?.message || 'Invite user failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// In /store/modules/user/thunks.ts
export const fetchUserProfileAsync = createAsyncThunk(
  'user/fetchUserProfile',
  async (userId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get(`/users/profile/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return sanitizeUser(response.data.user)
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch user profile'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
);



// In /store/modules/user/thunks.ts
export const fetchUsersByCompanyAsync = createAsyncThunk(
  'user/fetchUsersByCompany',
  async (companyId: string, { rejectWithValue, getState }) => {
    console.log('Fetching users for company:', companyId);
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.get(`/users/company/${companyId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Sanitize the response to match the User type
      return response.data.map(sanitizeUser);
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch users by company'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

export const deleteUserAsync = createAsyncThunk(
  'user/deleteUser',
  async (userId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.delete(`/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete user'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);