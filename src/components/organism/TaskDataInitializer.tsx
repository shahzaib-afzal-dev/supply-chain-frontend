'use client'
import { useEffect } from 'react'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import { TaskSummary } from '@/store/modules/task/types'

interface TaskDataInitializerProps {
  initialTasks: TaskSummary[]
}

export default function TaskDataInitializer({
  initialTasks
}: TaskDataInitializerProps) {
  const { setTasks } = useTaskFilter()

  useEffect(() => {
    setTasks(initialTasks)
  }, [initialTasks, setTasks])

  return null
}
