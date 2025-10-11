/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { TaskSummary } from '@/store/modules/task/types'
// export interface Task {
//   _id?: string
//   title: string
//   description: string
//   relatedOrder: string
//   // status: string,
//   // priority: string,
//   assignedBy: {
//     _id: string
//     name: string
//     avatar?: string
//     department?: string
//   }
//   assignedTo: {
//     _id: string
//     name: string
//     avatar?: string
//     email?: string
//   }
//   reference1?: string
//   reference2?: string
//   taskType?: {
//     label: string
//     status: 'Shipment' | 'Order'
//   }
//   createdAt: string
//   dueDate?: string
//   priority: 'p1' | 'p2' | 'p3'
//   type?: string
//   orderNumber?: string
//   supplier?: string
//   purchaseOrder?: string
//   status?: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
//   // status?: string
//   buyer?: {
//     name: string
//     department: string
//   }
// }

export interface FilterState {
  searchKeyword: string
  country: string
  selectType: string
  reference1: string
  reference2: string
  // containerNr: string
  blNumber: string
  status: string
  carrier: string
  etaSender: string
  etaRecipient: string
  podSender: string
  podRecipient: string
  priority: string
  activeFilters: Array<{ id: string; name: string }>
  columns: Array<{ id: string; name: string; visible: boolean }>
}

interface TaskFilterContextType {
  filterState: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  filteredTasks: TaskSummary[]
  setTasks: (tasks: TaskSummary[]) => void
  clearAllFilters: () => void
  addTask: (task: TaskSummary) => void
}

const TaskFilterContext = createContext<TaskFilterContextType | undefined>(
  undefined
)

const initialFilterState: FilterState = {
  searchKeyword: '',
  country: 'all',
  selectType: '',
  reference1: '',
  reference2: '',
  // containerNr: "",
  blNumber: '',
  status: '',
  carrier: '',
  etaSender: '',
  etaRecipient: '',
  podSender: '',
  podRecipient: '',
  priority: '',
  activeFilters: [
    { id: 'REFERENCE1', name: 'REFERENCE 1' },
    { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'CONTAINER', name: 'CONTAINER Nr' },
    { id: 'STATUS', name: 'STATUS' }
  ],
  columns: [
    { id: 'assignedBy', name: 'Created By', visible: true },
    { id: 'Assigned', name: 'Assigned By', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'TaskType', name: 'Task Type', visible: true },
    { id: 'CreatedAt', name: 'Created At', visible: true },
    { id: 'Date', name: 'Due Date', visible: true },
    { id: 'Priority', name: 'Priority', visible: true }
  ]
}

export function TaskFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] =
    useState<FilterState>(initialFilterState)
  const [tasks, setTasksState] = useState<TaskSummary[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const setTasks = (newTasks: TaskSummary[]) => {
    setTasksState(newTasks)
  }

  const addTask = (task: TaskSummary) => {
    setTasksState(prev => [...prev, { ...task, id: Date.now() }])
  }

  const clearAllFilters = () => {
    setFilterState(prev => ({
      ...prev,
      searchKeyword: '',
      selectType: '',
      reference1: '',
      reference2: '',
      containerNr: '',
      blNumber: '',
      status: '',
      carrier: '',
      etaSender: '',
      etaRecipient: '',
      podSender: '',
      podRecipient: '',
      priority: '',
      activeFilters: []
    }))
  }

  const filteredTasks = tasks.filter(task => {
    // Search keyword filter - improved to search through names properly
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase()
      const searchableText = [
        task.assignedBy.name,
        // task.assignedBy.department,
        task.assignedTo.name,
        task.reference1,
        task.reference2,
        task.status,
        // task.taskType?.label,
        // task.taskType?.status,
        task.createdAt,
        task.dueDate,
        task.priority,
        task.type || '',
        task.orderNumber || '',
        task.supplier || '',
        task.purchaseOrder || '',
        task.buyer?.name || '',
        task.buyer?.department || ''
      ]
        .filter(Boolean) // Remove undefined/null values
        .join(' ')
        .toLowerCase()

      if (!searchableText.includes(keyword)) return false
    }

    // Reference filters
    if (
      filterState.reference1 &&
      !task.reference1
        ?.toLowerCase()
        .includes(filterState.reference1.toLowerCase())
    ) {
      return false
    }
    if (
      filterState.reference2 &&
      !task.reference2
        ?.toLowerCase()
        .includes(filterState.reference2.toLowerCase())
    ) {
      return false
    }

    if (filterState.country && filterState.country !== 'all') {
  const selectedCode = filterState.country.toUpperCase();
  // Assuming tasks have a 'countryCode' field (adjust based on your TaskSummary type; if not, add it or skip filtering)
  const taskCountryCode = task.countryCode?.toUpperCase() || ''; // Replace 'countryCode' with actual field if exists
  if (taskCountryCode !== selectedCode) {
    return false;
  }
}

    // Priority filter
    if (filterState.priority) {
      const priorityMap: { [key: string]: string } = {
        cat1: 'p3', // Low
        cat2: 'p2', // Medium
        cat3: 'p1' // High
      }
      if (
        priorityMap[filterState.priority] &&
        task.priority !== priorityMap[filterState.priority]
      ) {
        return false
      }
    }

    // Task type filter
    // if (
    //   filterState.selectType &&
    //   !task.taskType?.label
    //     .toLowerCase()
    //     .includes(filterState.selectType.toLowerCase())
    // ) {
    //   return false
    // }

    // Status filter
    if (
      filterState.status &&
      task.status?.toLowerCase() !== filterState.status.toLowerCase()
    ) {
      return false
    }

    return true
  })

  return (
    <TaskFilterContext.Provider
      value={{
        filterState,
        updateFilter,
        filteredTasks,
        setTasks,
        clearAllFilters,
        addTask
      }}
    >
      {children}
    </TaskFilterContext.Provider>
  )
}

export function useTaskFilter() {
  const context = useContext(TaskFilterContext)
  if (context === undefined) {
    throw new Error('useTaskFilter must be used within a TaskFilterProvider')
  }
  return context
}
