/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Task {
  id?: number
  createdBy: {
    name: string
    avatar: string
    department: string
  }
  assignedTo: {
    name: string
    avatar: string
  }
  reference1: string
  reference2: string
  taskType: {
    label: string
    status: "Shipment" | "Order"
  }
  createdAt: string
  dueDate: string
  priority: "P1" | "P2" | "P3"
  type?: string
  orderNumber?: string
  supplier?: string
  purchaseOrder?: string
  buyer?: {
    name: string
    department: string
  }
}

export interface FilterState {
  searchKeyword: string
  country: string
  selectType: string
  reference1: string
  reference2: string
  containerNr: string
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
  filteredTasks: Task[]
  setTasks: (tasks: Task[]) => void
  clearAllFilters: () => void
  addTask: (task: Task) => void
}

const TaskFilterContext = createContext<TaskFilterContextType | undefined>(undefined)

const initialFilterState: FilterState = {
  searchKeyword: "",
  country: "us",
  selectType: "",
  reference1: "",
  reference2: "",
  containerNr: "",
  blNumber: "",
  status: "",
  carrier: "",
  etaSender: "",
  etaRecipient: "",
  podSender: "",
  podRecipient: "",
  priority: "",
  activeFilters: [
    { id: "REFERENCE1", name: "REFERENCE 1" },
    { id: "REFERENCE2", name: "REFERENCE 2" },
    { id: "CONTAINER", name: "CONTAINER Nr" },
    { id: "STATUS", name: "STATUS" },
  ],
  columns: [
    { id: "CreatedBy", name: "Created By", visible: true },
    { id: "Assigned", name: "Assigned By", visible: true },
    { id: "Reference1", name: "Reference 1", visible: true },
    { id: "Reference2", name: "Reference 2", visible: true },
    { id: "TaskType", name: "Task Type", visible: true },
    { id: "CreatedAt", name: "Created At", visible: true },
    { id: "Date", name: "Due Date", visible: true },
    { id: "Priority", name: "Priority", visible: true },
  ],
}

export function TaskFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] = useState<FilterState>(initialFilterState)
  const [tasks, setTasksState] = useState<Task[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const setTasks = (newTasks: Task[]) => {
    setTasksState(newTasks)
  }

  const addTask = (task: Task) => {
    setTasksState((prev) => [...prev, { ...task, id: Date.now() }])
  }

  const clearAllFilters = () => {
    setFilterState((prev) => ({
      ...prev,
      searchKeyword: "",
      selectType: "",
      reference1: "",
      reference2: "",
      containerNr: "",
      blNumber: "",
      status: "",
      carrier: "",
      etaSender: "",
      etaRecipient: "",
      podSender: "",
      podRecipient: "",
      priority: "",
      activeFilters: [],
    }))
  }

  const filteredTasks = tasks.filter((task) => {
    // Search keyword filter - improved to search through names properly
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase()
      const searchableText = [
        task.createdBy.name,
        task.createdBy.department,
        task.assignedTo.name,
        task.reference1,
        task.reference2,
        task.taskType.label,
        task.taskType.status,
        task.createdAt,
        task.dueDate,
        task.priority,
        task.type || "",
        task.orderNumber || "",
        task.supplier || "",
        task.purchaseOrder || "",
        task.buyer?.name || "",
        task.buyer?.department || "",
      ]
        .filter(Boolean) // Remove undefined/null values
        .join(" ")
        .toLowerCase()

      if (!searchableText.includes(keyword)) return false
    }

    // Reference filters
    if (filterState.reference1 && !task.reference1.toLowerCase().includes(filterState.reference1.toLowerCase())) {
      return false
    }
    if (filterState.reference2 && !task.reference2.toLowerCase().includes(filterState.reference2.toLowerCase())) {
      return false
    }

    // Priority filter
    if (filterState.priority) {
      const priorityMap: { [key: string]: string } = {
        cat1: "P3", // Low
        cat2: "P2", // Medium
        cat3: "P1", // High
      }
      if (priorityMap[filterState.priority] && task.priority !== priorityMap[filterState.priority]) {
        return false
      }
    }

    // Task type filter
    if (filterState.selectType && !task.taskType.label.toLowerCase().includes(filterState.selectType.toLowerCase())) {
      return false
    }

    // Status filter
    if (filterState.status && task.taskType.status.toLowerCase() !== filterState.status.toLowerCase()) {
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
        addTask,
      }}
    >
      {children}
    </TaskFilterContext.Provider>
  )
}

export function useTaskFilter() {
  const context = useContext(TaskFilterContext)
  if (context === undefined) {
    throw new Error("useTaskFilter must be used within a TaskFilterProvider")
  }
  return context
}
