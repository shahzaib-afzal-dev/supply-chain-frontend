import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import {
  Shipment,
  CreateShipmentPayload,
  UpdateShipmentPayload,
  GetShipmentsParams,
  CreateShipmentResponse,
  PaginationInfo,
  ShipmentDocument,
  ContainersResponse
} from './types'

export const createShipmentAsync = createAsyncThunk(
  'shipments/createShipment',
  async (payload: CreateShipmentPayload, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      if (!payload.purchaseOrder || !payload.lineId) {
        return rejectWithValue('Purchase Order ID and Line ID are required')
      }

      // Exclude documents from payload for creation
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { documents, ...creationPayload } = payload; // Suppress ESLint warning

      // Always use JSON for creation (no files here)
      const response = await api.post<CreateShipmentResponse>(
        `/shipment/purchase-orders/${payload.purchaseOrder}/lines/${payload.lineId}`,
        creationPayload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Shipment creation failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)
export const addShipmentDocumentAsync = createAsyncThunk(
  'shipment/addDocument',
  async ({ id, document }: { id: string; document: Omit<ShipmentDocument, '_id'> }, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      if (!document.file) {
        return rejectWithValue('Document file is required')
      }

      if (!document.name) {
        return rejectWithValue('Document name is required')
      }

      if (!document.type) {
        return rejectWithValue('Document type is required')
      }

      const formData = new FormData();
      formData.append('type', document.type);
      formData.append('name', document.name);
      formData.append('description', document.description || '');
      formData.append('document', document.file);
      console.log('FormData contents:', Object.fromEntries(formData)); // Debug FormData

      const response = await api.post<{
        success: boolean
        message: string
        document: ShipmentDocument
      }>(
        `/shipment/${id}/documents`, // Ensure endpoint matches backend
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // No Content-Type; browser sets multipart
          }
        }
      );

      return response.data.document; // Return the added document
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Document upload failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getShipmentsAsync = createAsyncThunk(
  'shipments/getShipments',
  async (
    params: GetShipmentsParams = { page: 1, limit: 10 },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      // Convert status to match backend enum if provided
      const apiParams = {
        ...params,
        status: params.status ? 
          params.status.split('_').map((word: string) => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' ') : undefined
      }

      const response = await api.get<{
        data: Shipment[]
        pagination: PaginationInfo
      }>('/shipment', {
        params: apiParams,
        headers: {
          Authorization: `Bearer ${token}`
        }
      })


   console.log('Fetched shipments:', response.data)
let normalizedResponse: { data: Shipment[]; pagination: PaginationInfo } = response.data;

// If backend returns an array, wrap it manually
if (Array.isArray(response.data)) {
  normalizedResponse = {
    data: response.data,
    pagination: {
      currentPage: params.page || 1,
      totalPages: Math.ceil(response.data.length / (params.limit || 10)),
      totalItems: response.data.length,
      itemsPerPage: params.limit || 10
    }
  };
}

return normalizedResponse;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch shipments'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const getShipmentAsync = createAsyncThunk(
  'shipments/getShipment',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<Shipment>(`/shipment/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log('Fetched shipment:', response.data) 

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch shipment'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateShipmentAsync = createAsyncThunk(
  'shipments/updateShipment',
  async (
    { id, payload }: { id: string; payload: UpdateShipmentPayload },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.patch<Shipment>(`/shipment/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Shipment update failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deleteShipmentAsync = createAsyncThunk(
  'shipments/deleteShipment',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.delete<{ success: boolean; message: string }>(
        `/shipment/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return { id, ...response.data }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Shipment deletion failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateShipmentStatusAsync = createAsyncThunk(
  'shipments/updateShipmentStatus',
  async (
    { 
      id, 
      status, 
      note 
    }: { 
      id: string; 
      status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled';
      note?: string;
    },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.patch<Shipment>(
        `/shipment/${id}/status`,
        { status, note },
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
          err.response.data?.message || 'Status update failed'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)


export const getShipmentDocumentsAsync = createAsyncThunk(
  'shipments/getShipmentDocuments',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.get<ShipmentDocument[]>(
        `/shipment/${id}/documents`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Fetched shipment documents:', response.data);
      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch shipment documents'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

// Delete shipment document
export const deleteShipmentDocumentAsync = createAsyncThunk(
  'shipments/deleteShipmentDocument',
  async (
    { id, documentId }: { id: string; documentId: string },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.delete<{ success: boolean; message: string }>(
        `/shipment/${id}/documents/${documentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return { id, documentId, ...response.data };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Shipment document deletion failed'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

export const getShipmentContainersAsync = createAsyncThunk(
  'shipments/getShipmentContainers',
  async (shipmentId: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.get<ContainersResponse>(
        `/shipment/${shipmentId}/containers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Fetched shipment containers:', response.data);
      return response.data.containers;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch shipment containers'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);

export const deleteContainerAsync = createAsyncThunk(
  'shipments/deleteContainer',
  async (
    { shipmentId, containerId }: { shipmentId: string; containerId: string },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      const response = await api.delete<{ success: boolean; message: string }>(
        `/shipment/${shipmentId}/containers/${containerId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Deleted container:', response.data);
      return { containerId, ...response.data };
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete container'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);