import { createSlice } from '@reduxjs/toolkit'
import {
  searchCompaniesAsync,
  createConnectionAsync,
  getConnectionsAsync,
  deleteConnectionAsync
} from './thunks'
import { Company } from './thunks'
// Add Connection type import or definition
import type { Connection } from './thunks'
// Add PaginationInfo type import or definition
import type { PaginationInfo } from './thunks'

interface ConnectionsState {
  loading: boolean
  error: string | null
  results: Company[]
  count: number
  creatingConnection: boolean
  createConnectionError: string | null
  connections: Connection[]
  connectionsLoading: boolean
  connectionsError: string | null
  pagination: PaginationInfo | null
  deletingConnection: boolean
  deleteConnectionError: string | null
}

const initialState: ConnectionsState = {
  loading: false,
  error: null,
  results: [],
  count: 0,
  creatingConnection: false,
  createConnectionError: null,
  connections: [],
  connectionsLoading: false,
  connectionsError: null,
  pagination: null,
  deletingConnection: false,
  deleteConnectionError: null
}

const ConnectionsSlice = createSlice({
  name: 'Connections',
  initialState,
  reducers: {
    clearResults: state => {
      state.results = []
      state.count = 0
    },
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(searchCompaniesAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(searchCompaniesAsync.fulfilled, (state, action) => {
        state.loading = false
        state.results = action.payload.data
        state.count = action.payload.count
      })
      .addCase(searchCompaniesAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createConnectionAsync.pending, state => {
        state.creatingConnection = true
        state.createConnectionError = null
      })
      .addCase(createConnectionAsync.fulfilled, state => {
        state.creatingConnection = false
        // state.connections.push(action.payload)
        // You might want to update your connections list here
      })
      .addCase(createConnectionAsync.rejected, (state, action) => {
        state.creatingConnection = false
        state.createConnectionError = action.payload as string
      })
      .addCase(getConnectionsAsync.pending, state => {
        state.connectionsLoading = true
        state.connectionsError = null
      })
      .addCase(getConnectionsAsync.fulfilled, (state, action) => {
        state.connectionsLoading = false
        state.connections = action.payload.data
        state.pagination = action.payload.pagination
      })
      .addCase(getConnectionsAsync.rejected, (state, action) => {
        state.connectionsLoading = false
        state.connectionsError = action.payload as string
      })

      //delete connection cases
      .addCase(deleteConnectionAsync.pending, state => {
        state.deletingConnection = true
        state.deleteConnectionError = null
      })
      .addCase(deleteConnectionAsync.fulfilled, (state, action) => {
        state.deletingConnection = false
        // Remove the deleted connection from the state
        state.connections = state.connections.filter(
          conn => conn._id !== action.meta.arg
        )
      })
      .addCase(deleteConnectionAsync.rejected, (state, action) => {
        state.deletingConnection = false
        state.deleteConnectionError = action.payload as string
      })
  }
})

export const { clearResults, clearError } = ConnectionsSlice.actions
export default ConnectionsSlice.reducer
