"use client"
import { useEffect } from "react"
import { useTaskFilter, type Task } from "@/contexts/TaskFilterContext"

interface TaskDataInitializerProps {
  initialTasks: Task[]
}

export default function TaskDataInitializer({ initialTasks }: TaskDataInitializerProps) {
  const { setTasks } = useTaskFilter()

  useEffect(() => {
    setTasks(initialTasks)
  }, [initialTasks, setTasks])

  return null
}
