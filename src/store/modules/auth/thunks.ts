import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosError } from 'axios';
import api from '../../../services/api';

// interface LoginResponse {
//   token: string;
//   user: {
//     id: string;
//     name: string;
//     role: string;
//     email: string;
//     twoFactorEnabled: boolean;
//   };
// }

interface RegisterResponse {
  token: string;
  user: {
    id: string;
    name: string;
  };
}

// LOGIN
export const loginAsync = createAsyncThunk(
  'auth/loginAsync',
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post('/auth/login', { email, password });

      // 2FA enabled → different response shape
      if (response.data.twoFactorEnabled) {
        return {
          twoFactorEnabled: true,
          userId: response.data.userId,
          message: response.data.message
        };
      }

      // Normal login
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      return { token, user, twoFactorEnabled: false };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Login failed');
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);


// REGISTER
export const registerAsync = createAsyncThunk(
  'auth/registerAsync',
  async (
    {
      name,
      password,
      email,
    }: { name: string; password: string; email: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post<RegisterResponse>('/auth/register', {
        name,
        password,
        email,
      });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      return { token, user };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Registration failed'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

// RESET PASSWORD REQUEST
export const resetPasswordRequestAsync = createAsyncThunk(
  'auth/resetPasswordRequestAsync',
  async ({ email }: { email: string }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/reset-password-request', { email });
      return response.data.message || 'Password reset email sent';
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Request failed');
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

// UPDATE PASSWORD
export const updatePasswordAsync = createAsyncThunk(
  'auth/updatePasswordAsync',
  async (
    { token, password }: { token: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.put('/auth/reset-password', {
        token,
        password,
      });
      return response.data.message || 'Password updated successfully';
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(err.response.data?.message || 'Update failed');
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);





// VERIFY 2FA OTP
export const verifyTwoFactorAsync = createAsyncThunk(
  'auth/verifyTwoFactorAsync',
  async (
    { userId, twoFactorCode }: { userId: string; twoFactorCode: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post('/auth/verify-2fa', {
        userId,
        twoFactorCode
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);

      return { token, user };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'OTP verification failed'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);
