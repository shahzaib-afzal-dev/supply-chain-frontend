// slice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  createProductDevelopmentAsync,
  getProductDevelopmentsAsync,
  searchProductDevelopmentsAsync,
  getProductDevelopmentStatsAsync,
  getProductDevelopmentAsync,
  updateProductDevelopmentAsync,
  deleteProductDevelopmentAsync,
  updateStatusAsync,
  updateProgressAsync,
  addDocumentAsync,
  getDocumentsAsync,
  deleteDocumentAsync,
} from './thunks';
import { ProductDevelopment, Pagination, ProductDevelopmentStats, Doc } from './types';

interface ProductDevelopmentState {
  loading: boolean;
  error: string | null;
  productDevelopments: ProductDevelopment[];
  currentProductDevelopment: ProductDevelopment | null;
  stats: ProductDevelopmentStats | null;
  pagination: Pagination | null;
}

const initialState: ProductDevelopmentState = {
  loading: false,
  error: null,
  productDevelopments: [],
  currentProductDevelopment: null,
  stats: null,
  pagination: null,
};

const productDevelopmentSlice = createSlice({
  name: 'productDevelopment',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createProductDevelopmentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProductDevelopmentAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        state.productDevelopments.push(action.payload);
        state.currentProductDevelopment = action.payload;
      })
      .addCase(createProductDevelopmentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get All
      .addCase(getProductDevelopmentsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductDevelopmentsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.productDevelopments = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getProductDevelopmentsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Search
      .addCase(searchProductDevelopmentsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProductDevelopmentsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.productDevelopments = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(searchProductDevelopmentsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Stats
      .addCase(getProductDevelopmentStatsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductDevelopmentStatsAsync.fulfilled, (state, action: PayloadAction<ProductDevelopmentStats>) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(getProductDevelopmentStatsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get By ID
      .addCase(getProductDevelopmentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductDevelopmentAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        state.currentProductDevelopment = action.payload;
      })
      .addCase(getProductDevelopmentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update
      .addCase(updateProductDevelopmentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProductDevelopmentAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.productDevelopments[index] = action.payload;
        }
        state.currentProductDevelopment = action.payload;
      })
      .addCase(updateProductDevelopmentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete
      .addCase(deleteProductDevelopmentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProductDevelopmentAsync.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.productDevelopments = state.productDevelopments.filter((p) => p._id !== action.payload);
        if (state.currentProductDevelopment?._id === action.payload) {
          state.currentProductDevelopment = null;
        }
      })
      .addCase(deleteProductDevelopmentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update Status
      .addCase(updateStatusAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStatusAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.productDevelopments[index] = action.payload;
        }
        state.currentProductDevelopment = action.payload;
      })
      .addCase(updateStatusAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update Progress
      .addCase(updateProgressAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProgressAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.productDevelopments[index] = action.payload;
        }
        state.currentProductDevelopment = action.payload;
      })
      .addCase(updateProgressAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Add Document
      .addCase(addDocumentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addDocumentAsync.fulfilled, (state, action: PayloadAction<ProductDevelopment>) => {
        state.loading = false;
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.productDevelopments[index] = action.payload;
        }
        if (state.currentProductDevelopment?._id === action.payload._id) {
          state.currentProductDevelopment = action.payload;
        }
      })
      .addCase(addDocumentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get Documents
      .addCase(getDocumentsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDocumentsAsync.fulfilled, (state, action: PayloadAction<{ id: string; documents: Doc[] }>) => {
        state.loading = false;
        if (state.currentProductDevelopment?._id === action.payload.id) {
          state.currentProductDevelopment.documents = action.payload.documents;
        }
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload.id);
        if (index !== -1) {
          state.productDevelopments[index].documents = action.payload.documents;
        }
      })
      .addCase(getDocumentsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete Document
      .addCase(deleteDocumentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDocumentAsync.fulfilled, (state, action: PayloadAction<{ id: string; documentId: string }>) => {
        state.loading = false;
        if (state.currentProductDevelopment?._id === action.payload.id) {
          state.currentProductDevelopment.documents = state.currentProductDevelopment.documents.filter(
            (d) => d._id !== action.payload.documentId
          );
        }
        const index = state.productDevelopments.findIndex((p) => p._id === action.payload.id);
        if (index !== -1) {
          state.productDevelopments[index].documents = state.productDevelopments[index].documents.filter(
            (d) => d._id !== action.payload.documentId
          );
        }
      })
      .addCase(deleteDocumentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = productDevelopmentSlice.actions;
export default productDevelopmentSlice.reducer;