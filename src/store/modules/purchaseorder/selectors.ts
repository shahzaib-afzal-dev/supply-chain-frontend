// src/store/modules/purchaseorder/selectors.ts
import { RootState } from '../../index';

export const selectPurchaseOrders = (state: RootState) => state.purchaseorder?.orders || [];
export const selectPurchaseOrdersLoading = (state: RootState) => state.purchaseorder?.loading || false;
export const selectPurchaseOrdersError = (state: RootState) => state.purchaseorder?.error || null;
export const selectPurchaseOrdersPagination = (state: RootState) => state.purchaseorder?.pagination || null;