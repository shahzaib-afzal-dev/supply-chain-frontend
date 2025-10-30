import { createSlice } from '@reduxjs/toolkit'
import { getMessagesAsync, sendMessageAsync, getChatMessagesAsync, sendDirectMessageAsync } from './thunks'
import { Message } from './types'

interface MessageState {
  messages: Message[]
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  } | null
}

const initialState: MessageState = {
  messages: [],
  loading: false,
  error: null,
  pagination: null
}

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(getMessagesAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getMessagesAsync.fulfilled, (state, action) => {
        state.loading = false
        state.messages = action.payload.messages
        state.pagination = action.payload.pagination
      })
      .addCase(getMessagesAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(getChatMessagesAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getChatMessagesAsync.fulfilled, (state, action) => {
        state.loading = false
        state.messages = action.payload.messages
        state.pagination = action.payload.pagination
      })
      .addCase(getChatMessagesAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(sendMessageAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(sendMessageAsync.fulfilled, (state, action) => {
        state.loading = false
        state.messages.unshift(action.payload)
        if (state.pagination) {
          state.pagination.total += 1
          state.pagination.pages = Math.ceil(state.pagination.total / state.pagination.limit)
          state.pagination.hasNextPage = state.pagination.pages > state.pagination.page
          state.pagination.hasPrevPage = state.pagination.page > 1
        }
      })
      .addCase(sendMessageAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(sendDirectMessageAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(sendDirectMessageAsync.fulfilled, (state, action) => {
        state.loading = false
        state.messages.unshift(action.payload)
        if (state.pagination) {
          state.pagination.total += 1
          state.pagination.pages = Math.ceil(state.pagination.total / state.pagination.limit)
          state.pagination.hasNextPage = state.pagination.pages > state.pagination.page
          state.pagination.hasPrevPage = state.pagination.page > 1
        }
      })
      .addCase(sendDirectMessageAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError } = messageSlice.actions
export default messageSlice.reducer