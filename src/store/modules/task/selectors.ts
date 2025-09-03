import { RootState } from '../../index'

export const selectTasks = (state: RootState) => state.task.tasks
export const selectTasksLoading = (state: RootState) => state.task.loading
export const selectTasksError = (state: RootState) => state.task.error
export const selectTasksPagination = (state: RootState) => state.task.pagination
export const selectCurrentTask = (state: RootState) => state.task.currentTask
export const selectCurrentTaskLoading = (state: RootState) =>
  state.task.currentTaskLoading
export const selectCurrentTaskError = (state: RootState) =>
  state.task.currentTaskError

//update task selectors
export const selectTaskUpdateLoading = (state: RootState) => state.task.loading
export const selectTaskUpdateError = (state: RootState) => state.task.error

export const selectTaskCreateLoading = (state: RootState) => state.task.loading
export const selectTaskCreateError = (state: RootState) => state.task.error
