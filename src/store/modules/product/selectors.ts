// selectors.ts

import { RootState } from '../../index'; 

export const selectProductDevelopments = (state: RootState) => state.productDevelopment.productDevelopments;
export const selectCurrentProductDevelopment = (state: RootState) => state.productDevelopment.currentProductDevelopment;
export const selectProductDevelopmentStats = (state: RootState) => state.productDevelopment.stats;
export const selectProductDevelopmentPagination = (state: RootState) => state.productDevelopment.pagination;
export const selectProductDevelopmentLoading = (state: RootState) => state.productDevelopment.loading;
export const selectProductDevelopmentError = (state: RootState) => state.productDevelopment.error;