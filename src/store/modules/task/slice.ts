// store/modules/task/slice.ts
import { createSlice } from '@reduxjs/toolkit'
import {
  getTasksAsync,
  getTaskByIdAsync,
  updateTaskAsync,
  deleteTaskAsync,
  createTaskAsync
} from './thunks'
import { TaskDetail, TaskSummary } from './types'

interface TaskState {
  tasks: TaskSummary[]
  currentTask: TaskDetail | null
  loading: boolean
  currentTaskLoading: boolean
  error: string | null
  currentTaskError: string | null
  pagination: {
    page: number
    limit: number
    total: number
  } | null
}

const initialState: TaskState = {
  tasks: [],
  currentTask: null,
  loading: false,
  currentTaskLoading: false,
  error: null,
  currentTaskError: null,
  pagination: null
}

const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
      state.currentTaskError = null
    },
    clearCurrentTask: state => {
      state.currentTask = null
    }
  },
  extraReducers: builder => {
    builder
      // Get all tasks
      .addCase(getTasksAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getTasksAsync.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload.tasks
        state.pagination = action.payload.pagination
      })
      .addCase(getTasksAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get task by ID
      .addCase(getTaskByIdAsync.pending, state => {
        state.currentTaskLoading = true
        state.currentTaskError = null
      })
      .addCase(getTaskByIdAsync.fulfilled, (state, action) => {
        state.currentTaskLoading = false
        state.currentTask = action.payload
      })
      .addCase(getTaskByIdAsync.rejected, (state, action) => {
        state.currentTaskLoading = false
        state.currentTaskError = action.payload as string
      })
      // Update task
      .addCase(updateTaskAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(updateTaskAsync.fulfilled, (state, action) => {
        state.loading = false
        const updatedTask = action.payload // TaskSummary
        const index = state.tasks.findIndex(
          task => task._id === updatedTask._id
        )
        if (index !== -1) {
          state.tasks[index] = updatedTask
        }
        // Update currentTask if it's the one being edited (map common fields, preserve detailed relatedOrder)
        if (state.currentTask && state.currentTask._id === updatedTask._id) {
          state.currentTask = {
            ...state.currentTask,
            title: updatedTask.title,
            description: updatedTask.description,
            status: updatedTask.status,
            priority: updatedTask.priority,
            assignedTo: updatedTask.assignedTo,
            assignedBy: updatedTask.assignedBy,
            reference1: updatedTask.reference1,
            reference2: updatedTask.reference2,
            type: updatedTask.type,
            createdAt: updatedTask.createdAt,
            dueDate: updatedTask.dueDate,
            orderNumber: updatedTask.orderNumber,
            supplier: updatedTask.supplier,
            purchaseOrder: updatedTask.purchaseOrder,
            buyer: updatedTask.buyer,
            updatedAt: updatedTask.updatedAt,
            __v: updatedTask.__v
            // Preserve the full Order object
          }
        }
      })
      .addCase(updateTaskAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Delete task
      .addCase(deleteTaskAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.loading = false
        // Remove the deleted task from the tasks array
        state.tasks = state.tasks.filter(task => task._id !== action.payload.id)
        // Clear currentTask if it was the deleted one
        if (state.currentTask && state.currentTask._id === action.payload.id) {
          state.currentTask = null
        }
      })
      .addCase(deleteTaskAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })

      //case create task
      // Add to your extraReducers in taskSlice
      .addCase(createTaskAsync.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(createTaskAsync.fulfilled, (state, action) => {
        state.loading = false
        // Add the new task to the beginning of the tasks array
        state.tasks.unshift(action.payload)
      })
      .addCase(createTaskAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { clearError, clearCurrentTask } = taskSlice.actions
export default taskSlice.reducer
