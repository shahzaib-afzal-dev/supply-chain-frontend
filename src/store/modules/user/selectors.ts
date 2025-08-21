import { RootState } from '../../index'

export const selectUser = (state: RootState) => state.user.user
export const selectUsers = (state: RootState) => state.user.users
export const selectUserLoading = (state: RootState) => state.user.loading
export const selectUserError = (state: RootState) => state.user.error
