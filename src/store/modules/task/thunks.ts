import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import api from '../../../services/api'
import { RootState } from '@/store'
import { TaskSummary, TaskDetail, TaskBase } from './types'
// store/modules/task/thunks.ts

// export interface Task {
//   _id: string
//   title: string
//   priority: 'p1' | 'p2' | 'p3'
//   description: string
//   status: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
//   assignedTo: {
//     _id: string
//     name: string
//     email?: string
//   }
//   assignedBy: {
//     _id: string
//     name: string
//     email?: string
//   }

//   relatedOrder: {
//     _id: string
//     orderType: string //
//     lines: {
//       item: {
//         name: string
//         supplierItemNumber: string
//       }
//       deliverySchedule: {
//         date: string
//         quantity: number
//       }[]
//       prices: {
//         grossPrice: number
//         discountPercentage: number
//         netPrice: number
//         priceInTransactionCurrency: {
//           value: number
//         }
//       }
//     }[]
//   }

//   createdAt: string
//   updatedAt: string
//   __v?: number
//   type?: string
//   referance1?: string
//   referance2?: string
//   dueDate?: string
// }

export interface GetTasksResponse extends Array<TaskSummary> {
  success: boolean
  tasks: TaskSummary[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}

export interface GetTasksParams {
  page?: number
  limit?: number
  status?: string
  priority?: string
}

// store/modules/task/thunks.ts Order
export const getTasksAsync = createAsyncThunk(
  'task/getTasks',
  async (params: GetTasksParams, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.get<TaskSummary[]>('/task/allTasks', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status,
          priority: params.priority
        },
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      console.log(
        'Tasks fetched:',
        response.data.map(task => ({
          _id: task._id,
          relatedOrder: task.relatedOrder
        }))
      )

      return {
        success: true,
        tasks: response.data,
        pagination: {
          page: params.page || 1,
          limit: params.limit || 10,
          total: response.data.length
        }
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch tasks'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)
// Add this after your existing getTasksAsync thunk
export const getTaskByIdAsync = createAsyncThunk(
  'task/getTaskById',
  async (taskId: string, { rejectWithValue, getState }) => {
    console.log('getTaskByIdAsync called with taskId:', taskId)
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')
      console.log('Token:', token)

      if (!token) {
        console.log('No token found')
        return rejectWithValue('No token found')
      }

      console.log('Making API request to:', `/task/taskid/${taskId}`)
      const response = await api.get<{ success: boolean; task: TaskDetail }>(
        `/task/taskid/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      console.log('API response:', response.data)

      return response.data.task
    } catch (error: unknown) {
      console.error('Error in getTaskByIdAsync:', error)
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        console.log('Server error:', err.response.data?.message)
        return rejectWithValue(
          err.response.data?.message || 'Failed to fetch task'
        )
      } else if (err.request) {
        console.log('No response from server')
        return rejectWithValue('No response from server')
      } else {
        console.log('General error:', err.message)
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const updateTaskAsync = createAsyncThunk(
  'task/updateTask',
  async (
    { id, taskData }: { id: string; taskData: Partial<TaskBase> },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.put<TaskSummary>(
        `/task/taskid/${id}`,
        taskData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      return response.data
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to update task'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

export const deleteTaskAsync = createAsyncThunk(
  'task/deleteTask',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state = getState() as RootState
      const token = state.auth?.token || localStorage.getItem('token')

      if (!token) {
        return rejectWithValue('No token found')
      }

      const response = await api.delete<{
        success: boolean
        message: string
      }>(`/task/taskid/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      return { id, ...response.data }
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to delete task'
        )
      } else if (err.request) {
        return rejectWithValue('No response from server')
      } else {
        return rejectWithValue(err.message || 'An error occurred')
      }
    }
  }
)

// Add to your existing thunks
export const createTaskAsync = createAsyncThunk(
  'task/createTask',
  async (
    { orderId, taskData }: { orderId: string; taskData: Partial<TaskBase> },
    { rejectWithValue, getState }
  ) => {
    try {
      const state = getState() as RootState;
      const token = state.auth?.token || localStorage.getItem('token');

      if (!token) {
        return rejectWithValue('No token found');
      }

      // Prepare the API payload with string IDs
      const apiPayload = {
        title: taskData.title,
        description: taskData.description,
        assignedTo: taskData.assignedToId, // Use the ID string
        assignedBy: taskData.assignedById, // Use the ID string
        priority: taskData.priority,
        dueDate: taskData.dueDate,
        reference1: taskData.reference1,
        reference2: taskData.reference2,
        type: taskData.type
      };

      // Make POST request to create task API
      const response = await api.post<TaskSummary>(
        `/task/${orderId}`,
        apiPayload,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error: unknown) {
      const err = error as AxiosError<{ message?: string }>;
      if (err.response) {
        return rejectWithValue(
          err.response.data?.message || 'Failed to create task'
        );
      } else if (err.request) {
        return rejectWithValue('No response from server');
      } else {
        return rejectWithValue(err.message || 'An error occurred');
      }
    }
  }
);
