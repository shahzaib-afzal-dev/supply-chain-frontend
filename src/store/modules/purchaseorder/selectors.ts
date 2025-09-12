// src/store/modules/purchaseorder/selectors.ts
import { RootState } from '../../index';

export const selectPurchaseOrders = (state: RootState) => state.purchaseorder?.orders || [];
export const selectPurchaseOrdersLoading = (state: RootState) => state.purchaseorder?.loading || false;
export const selectPurchaseOrdersError = (state: RootState) => state.purchaseorder?.error || null;
export const selectPurchaseOrdersPagination = (state: RootState) => state.purchaseorder?.pagination || null;
export const selectHasFetchedOrders = (state: RootState) => state.purchaseorder?.hasFetchedOrders || false;


export const selectCurrentPurchaseOrder = (state: RootState) => state.purchaseorder?.currentOrder || null;
export const selectCurrentOrderLoading = (state: RootState) => state.purchaseorder?.currentOrderLoading || false;
export const selectCurrentOrderError = (state: RootState) => state.purchaseorder?.currentOrderError || null;


export const selectUpdateLoading = (state: RootState) => state.purchaseorder?.loading || false;
export const selectUpdateError = (state: RootState) => state.purchaseorder?.error || null;


export const selectCreateLoading = (state: RootState) => state.purchaseorder?.createLoading || false;
export const selectCreateError = (state: RootState) => state.purchaseorder?.createError || null;