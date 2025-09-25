// src/store/modules/items/selectors.ts

import { RootState } from '../../index'

export const selectItems = (state: RootState) => state.items.items
export const selectCurrentItem = (state: RootState) => state.items.currentItem
export const selectItemsLoading = (state: RootState) => state.items.loading
export const selectItemsError = (state: RootState) => state.items.error
