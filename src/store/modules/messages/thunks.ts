import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { Message, GetChatMessagesParams, DirectMessageParams, ChatMessagesResponse, SendMessageResponse } from './types'

export interface GetMessagesParams {
  entityType: 'order' | 'shipment'
  entityId: string
  page?: number
  limit?: number
  sort?: 'newest' | 'oldest'
  priority?: 'low' | 'normal' | 'high' | 'urgent'
}

export const getMessagesAsync = createAsyncThunk(
  'message/getMessages',
  async (params: GetMessagesParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<{ success: boolean; messages: Message[]; pagination: { page: number; limit: number; total: number; pages: number; hasNextPage: boolean; hasPrevPage: boolean } }>(
        `/message/${params.entityType}/${params.entityId}`,
        {
          params: {
            page: params.page || 1,
            limit: params.limit || 10,
            sort: params.sort || 'newest',
            priority: params.priority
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
          err.response.data?.message || 'Failed to fetch messages'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// New thunk for getting chat messages between users
export const getChatMessagesAsync = createAsyncThunk(
  'message/getChatMessages',
  async (params: GetChatMessagesParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<ChatMessagesResponse>(
        `/message/chat/${params.userId}`,
        {
          params: {
            page: params.page || 1,
            limit: params.limit || 20,
            sort: params.sort || 'newest'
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
          err.response.data?.message || 'Failed to fetch chat messages'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export interface SendMessageParams {
  entityType: 'order' | 'shipment'
  entityId: string
  content: string
  type: string
}

export const sendMessageAsync = createAsyncThunk(
  'message/sendMessage',
  async (params: SendMessageParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const messageData = {
        content: params.content,
        type: params.type
      }

      const response = await api.post<{ success: boolean; message: string; data: Message }>(
        `/message/${params.entityType}/${params.entityId}/send`,
        messageData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to send message'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// New thunk for sending direct messages
export const sendDirectMessageAsync = createAsyncThunk(
  'message/sendDirectMessage',
  async (params: DirectMessageParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const messageData = {
        content: params.content
      }

      const response = await api.post<SendMessageResponse>(
        `/message/send/${params.receiverId}`,
        messageData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      return response.data.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to send direct message'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)