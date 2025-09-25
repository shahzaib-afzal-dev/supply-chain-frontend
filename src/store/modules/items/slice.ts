// src/store/modules/items/slice.ts

import { createSlice } from '@reduxjs/toolkit'
import {
  createMaterialAsync,
  createAttributesAsync,
  createSupplierAsync,
  getItemsAsync,
  getItemAsync,
  updateItemAsync,
  deleteItemAsync
} from './thunks'
import { Item } from './types'

interface ItemsState {
  loading: boolean
  error: string | null
  items: Item[]
  currentItem: Item | null
}

const initialState: ItemsState = {
  loading: false,
  error: null,
  items: [],
  currentItem: null
}

const itemsSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(createMaterialAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createMaterialAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (action.payload.item) {
          state.items.push(action.payload.item)
          state.currentItem = action.payload.item
        }
      })
      .addCase(createMaterialAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createAttributesAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createAttributesAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (action.payload.item) {
          state.items.push(action.payload.item)
          state.currentItem = action.payload.item
        }
      })
      .addCase(createAttributesAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createSupplierAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createSupplierAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        if (action.payload.item) {
          state.items.push(action.payload.item)
          state.currentItem = action.payload.item
        }
      })
      .addCase(createSupplierAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(getItemsAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getItemsAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.items = action.payload
      })
      .addCase(getItemsAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(getItemAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getItemAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentItem = action.payload
      })
      .addCase(getItemAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(updateItemAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateItemAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.currentItem = action.payload
        const index = state.items.findIndex(i => i._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(updateItemAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(deleteItemAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteItemAsync.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.items = state.items.filter(i => i._id !== action.payload.id)
        if (state.currentItem?._id === action.payload.id) {
          state.currentItem = null
        }
      })
      .addCase(deleteItemAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError } = itemsSlice.actions
export default itemsSlice.reducer
