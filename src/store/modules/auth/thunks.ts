import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosError } from 'axios';
import api from '../../../services/api';

interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
  };
}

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
      const response = await api.post<LoginResponse>('/auth/login', {
        email,
        password,
      });
      const { token, user } = response.data;
      localStorage.setItem('token', token); // Store token securely
      return user.name; // Return email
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
      username,
      password,
      email,
    }: { username: string; password: string; email: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post<RegisterResponse>('/auth/register', {
        username,
        password,
        email,
      });
      const { token, user } = response.data;
      localStorage.setItem('token', token); // Store token securely
      return user.name; // Return username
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
