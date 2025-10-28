import { RootState } from '../../index'

export const selectMessages = (state: RootState) => state.message.messages
export const selectMessagesLoading = (state: RootState) => state.message.loading
export const selectMessagesError = (state: RootState) => state.message.error
export const selectMessagesPagination = (state: RootState) => state.message.pagination