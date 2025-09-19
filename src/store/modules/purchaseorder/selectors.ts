// src/store/modules/purchaseorder/selectors.ts
import { RootState } from '../../index'

export const selectPurchaseOrders = (state: RootState) =>
  state.purchaseorder?.orders || []
export const selectPurchaseOrdersLoading = (state: RootState) =>
  state.purchaseorder?.loading || false
export const selectPurchaseOrdersError = (state: RootState) =>
  state.purchaseorder?.error || null
export const selectPurchaseOrdersPagination = (state: RootState) =>
  state.purchaseorder?.pagination || null
export const selectHasFetchedOrders = (state: RootState) =>
  state.purchaseorder?.hasFetchedOrders || false

export const selectCurrentPurchaseOrder = (state: RootState) =>
  state.purchaseorder?.currentOrder || null
export const selectCurrentOrderLoading = (state: RootState) =>
  state.purchaseorder?.currentOrderLoading || false
export const selectCurrentOrderError = (state: RootState) =>
  state.purchaseorder?.currentOrderError || null

export const selectUpdateLoading = (state: RootState) =>
  state.purchaseorder?.loading || false
export const selectUpdateError = (state: RootState) =>
  state.purchaseorder?.error || null

export const selectCreateLoading = (state: RootState) =>
  state.purchaseorder?.createLoading || false
export const selectCreateError = (state: RootState) =>
  state.purchaseorder?.createError || null

// Add to your selectors file
export const selectStatusUpdateLoading = (state: RootState) =>
  state.purchaseorder?.loading || false
export const selectStatusUpdateError = (state: RootState) =>
  state.purchaseorder?.error || null

// Add to your selectors file
export const selectDocumentsLoading = (state: RootState) =>
  state.purchaseorder?.documentsLoading || false
export const selectDocumentsError = (state: RootState) =>
  state.purchaseorder?.documentsError || null
export const selectOrderDocuments = (state: RootState) =>
  state.purchaseorder?.currentOrder?.documents || []

export const selectDeletingDocument = (state: RootState) =>
  state.purchaseorder.deletingDocument
export const selectDeleteError = (state: RootState) =>
  state.purchaseorder.deleteError

// Add to your selectors
export const selectLineDocumentDeletion = (state: RootState) => ({
  deleting: state.purchaseorder.deletingDocument,
  error: state.purchaseorder.deleteError
})
