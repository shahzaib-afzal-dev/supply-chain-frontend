import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'

export interface CompanyUser {
  _id: string;
  name: string;
  role: string;
  email?: string;
}

export interface Company {
  _id: string
  name: string
  users: CompanyUser[]
}

export interface SearchCompaniesResponse {
  success: boolean
  data: Company[]
  count: number
}

export interface CreateConnectionRequest {
  targetCompany: string;
  connectionType: string;
  accountCode?: string;
  defaultOrderContact?: string;
  notes?: string;
}

export interface Connection {
  _id: string;
  connectedCompany: {
    _id: string;
    name: string;
  };
  connectionType: string;
  accountCode: string;
  defaultOrderContact: string;
  status: string;
  initiatedBy: {
    _id: string;
    name: string;
    email: string;
  };
  notes: string;
  connectedDate: string;
  isInitiator: boolean;
  relationshipDirection: string;
}

export interface CreateConnectionResponse {
  success: boolean;
  message: string;
  data: Connection;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalConnections: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetConnectionsResponse {
  success: boolean;
  data: Connection[];
  pagination: PaginationInfo;
}

export interface GetConnectionsParams {
  page?: number;
  limit?: number;
}

export const searchCompaniesAsync = createAsyncThunk(
  'Connections/searchCompanies',
  async (query: string, { rejectWithValue, getState }) => {
    try {
      if (query.length < 2) {
        return { success: true, data: [], count: 0 }
      }

      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<SearchCompaniesResponse>(
        '/connections/search',
        {
          params: {
            query,
            limit: 10
          },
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
          err.response.data?.message || 'Search failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)



export const createConnectionAsync = createAsyncThunk(
  'Connections/createConnection',
  async (connectionData: CreateConnectionRequest, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.post<CreateConnectionResponse>(
        '/connections',
        connectionData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Connection creation failed'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);



export const getConnectionsAsync = createAsyncThunk(
  'Connections/getConnections',
  async (params: GetConnectionsParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.get<GetConnectionsResponse>(
        '/connections',
        {
          params: {
            page: params.page || 1,
            limit: params.limit || 10
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch connections'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);



export const deleteConnectionAsync = createAsyncThunk(
  'Connections/deleteConnection',
  async (connectionId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.delete(
        `/connections/${connectionId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete connection'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);