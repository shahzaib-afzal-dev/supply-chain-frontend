// thunks.ts

import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AxiosError } from 'axios';
import api from '../../../services/api'; // Assuming this is your axios instance
import { RootState } from '@/store';
import { ProductDevelopment, Pagination, ProductDevelopmentStats, Doc } from './types';

export interface CreateProductDevelopmentPayload {
  vendor: string;
  destinationCountry: string;
  brand: string;
  originalSamplesAvailable: 'Yes' | 'No' | 'Partial';
  retailOrOnline: 'Retail' | 'Online' | 'Both';
  accountable: string;
  status?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
  reference1: string;
  reference2: string;
  deadline: string;
  type: 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices';
  description?: string;
  notes?: string;
  progress?: number;
  documents?: Doc[];
  createdBy?: string;
  companyId?: string;
}

export interface GetProductDevelopmentsParams {
  page?: number;
  limit?: number;
  status?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
  type?: 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices';
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface SearchProductDevelopmentsParams {
  q: string;
  page?: number;
  limit?: number;
}

export interface UpdateStatusPayload {
  status: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
}

export interface UpdateProgressPayload {
  progress: number;
}

export interface AddDocumentPayload {
  document: File;
  type: 'Invoice' | 'Shipping' | 'Contract' | 'General' | 'Custom Clearance' | 'Design' | 'Sample' | 'Specification';
  name?: string;
  description?: string;
}

export interface CreateProductDevelopmentResponse {
  success: boolean;
  message: string;
  data: ProductDevelopment;
}

export interface GetProductDevelopmentsResponse {
  success: boolean;
  message: string;
  data: ProductDevelopment[];
  pagination: Pagination;
}

export interface SearchProductDevelopmentsResponse {
  success: boolean;
  message: string;
  data: ProductDevelopment[];
  pagination: Pagination;
}

export interface GetStatsResponse {
  success: boolean;
  message: string;
  data: ProductDevelopmentStats;
}

export interface AddDocumentResponse {
  success: boolean;
  message: string;
  product: ProductDevelopment;
}

export interface GetDocumentsResponse {
  success: boolean;
  message: string;
  data: Doc[];
}

export const createProductDevelopmentAsync = createAsyncThunk(
  'productDevelopment/create',
  async (payload: CreateProductDevelopmentPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.post<CreateProductDevelopmentResponse>(
        '/product-development',
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to create product development');
    }
  }
);

export const getProductDevelopmentsAsync = createAsyncThunk(
  'productDevelopment/getAll',
  async (params: GetProductDevelopmentsParams = {}, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.get<GetProductDevelopmentsResponse>(
        '/product-development',
        { params, headers: { Authorization: `Bearer ${token}` } }
      );

      console.log('Fetched product developments:', response.data.data);
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch product developments');
    }
  }
);

export const searchProductDevelopmentsAsync = createAsyncThunk(
  'productDevelopment/search',
  async (params: SearchProductDevelopmentsParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.get<SearchProductDevelopmentsResponse>(
        '/product-development/search',
        { params, headers: { Authorization: `Bearer ${token}` } }
      );
      // console.log(response.data);
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to search product developments');
    }
  }
);

export const getProductDevelopmentStatsAsync = createAsyncThunk(
  'productDevelopment/getStats',
  async (_, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.get<GetStatsResponse>(
        '/product-development/stats',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch stats');
    }
  }
);

export const getProductDevelopmentAsync = createAsyncThunk(
  'productDevelopment/getById',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.get<ProductDevelopment>(
        `/product-development/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch product development');
    }
  }
);

export const updateProductDevelopmentAsync = createAsyncThunk(
  'productDevelopment/update',
  async ({ id, payload }: { id: string; payload: Partial<CreateProductDevelopmentPayload> }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.put<ProductDevelopment>(
        `/product-development/${id}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to update product development');
    }
  }
);

export const deleteProductDevelopmentAsync = createAsyncThunk(
  'productDevelopment/delete',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      await api.delete(
        `/product-development/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return id;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to delete product development');
    }
  }
);

export const updateStatusAsync = createAsyncThunk(
  'productDevelopment/updateStatus',
  async ({ id, payload }: { id: string; payload: UpdateStatusPayload }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.patch<ProductDevelopment>(
        `/product-development/${id}/status`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to update status');
    }
  }
);

export const updateProgressAsync = createAsyncThunk(
  'productDevelopment/updateProgress',
  async ({ id, payload }: { id: string; payload: UpdateProgressPayload }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.patch<ProductDevelopment>(
        `/product-development/${id}/progress`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to update progress');
    }
  }
);

export const addDocumentAsync = createAsyncThunk(
  'productDevelopment/addDocument',
  async ({ id, payload }: { id: string; payload: AddDocumentPayload }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const formData = new FormData();
      formData.append('document', payload.document);
      formData.append('type', payload.type);
      if (payload.name) formData.append('name', payload.name);
      if (payload.description) formData.append('description', payload.description);
      const response = await api.post<AddDocumentResponse>(
        `/product-development/${id}/documents`,
        formData,
        { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' } }
      );
      return response.data.product;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to add document');
    }
  }
);

export const getDocumentsAsync = createAsyncThunk(
  'productDevelopment/getDocuments',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      const response = await api.get<GetDocumentsResponse>(
        `/product-development/${id}/documents`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return { id, documents: response.data.data };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch documents');
    }
  }
);

export const deleteDocumentAsync = createAsyncThunk(
  'productDevelopment/deleteDocument',
  async ({ id, documentId }: { id: string; documentId: string }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');
      if (!token) {
        return rejectWithValue('No token found');
      }
      await api.delete(
        `/product-development/${id}/documents/${documentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return { id, documentId };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      return rejectWithValue(err.response?.data?.message || 'Failed to delete document');
    }
  }
);