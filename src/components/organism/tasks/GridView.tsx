// 'use client'

// import { Card } from '@/components/ui/card'
// import { ChevronDown } from 'lucide-react'
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import { useRouter } from 'next/navigation'

// export default function TasksGridView() {

//   return (
//     <div className='w-full bg-[#F8F9FE] p-6'>
//       <div className='mb-6 justify-between lg:flex lg:items-center'>
//         <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
//           Task Status
//         </h2>
//       </div>

//       <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
//         {/* Delivered Column */}
//         <div>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='delivered' />
//             </div>
//           ))}
//         </div>

//         {/* Canceled Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='canceled' />
//             </div>
//           ))}
//         </div>

//         {/* Overdue Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='overdue' />
//             </div>
//           ))}
//         </div>

//         {/* Rejected Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='rejected' />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// function ShippingCard({
//   variant
// }: {
//   variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
// }) {
//   const router = useRouter();
//   const variantStyles = {
//     delivered:
//       'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',

//     canceled:
//       'border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
//     overdue:
//       'border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
//     rejected:
//       'border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]'
//   }

//   return (
//     <Card className='rounded-xl hover:cursor-pointer' onClick={() => router.push(`/tasks/1`, { scroll: false })}>
//       <div
//         className={`border-l-8 py-3 px-4 ${variantStyles[variant]} space-y-1 rounded-xl`}
//       >
//         <div className='flex items-start justify-between '>
//           <div>
//             <div className=' text-sm font-medium text-blue-950'>
//               CREATED BY
//             </div>
//             <div className="flex">
//             <Avatar className='border-2 border-white'>
//                 <AvatarImage src='https://avatar.iran.liara.run/public/12' className='h-7 w-7' />
//             </Avatar>
//             <div className='flex flex-col'>
//               <span className="text-xs text-blue-950">Lisa Carolos</span>
//               <span className="text-xs text-blue-950">Ocean Electronic</span>
//             </div>
//             </div>
//           </div>
//           <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-blue-950'>
//             1
//           </button>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             ASSIGNED TO
//           </div>
//           <div className="flex items-center">
//             <Avatar className='border-2 border-white'>
//                 <AvatarImage src='https://avatar.iran.liara.run/public/13' className='h-7 w-7' />
//             </Avatar>
//               <span className="text-xs text-blue-950">Lisa Carolos</span>
//             </div>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             Order Number
//           </div>
//           <div className='text-xs text-blue-950'>Week 2 2024</div>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             Task Type
//           </div>
//           <div className="text-xs text-blue-950">Message</div>
//           <div className="text-xs text-blue-950">Thank You</div>
//         </div>

//         <div className='flex items-center lg:gap-4 gap-12'>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             Supplier
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>Van Egmont</div>

//             <div>080380707307</div>
//           </div>
//           </div>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             Buyer
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>Egmont</div>
//             <div>Eliktmeet</div>
//           </div>
//           </div>
//         </div>

//         <div className='flex items-center lg:gap-4 gap-12'>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             CREATED AT
//           </div>
//           <div className='text-xs flex items-center gap-1 text-blue-950'>
//             <div className=''>November</div>

//             <ChevronDown size={16}/>
//           </div>
//           </div>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             PURCHASE ORDER
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>98000000000002</div>
//           </div>
//           </div>
//         </div>
//       </div>
//     </Card>
//   )
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { ChevronDown, MoreHorizontal } from 'lucide-react'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { useRouter } from 'next/navigation'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import dayjs from 'dayjs'
import { Button } from '@/components/ui/button'
import MenuPopover from '../MenuPopover'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
// import { Label } from '@/components/ui/label'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
// import { useState } from 'react'
import { useAppDispatch } from '@/store/hooks'
import {
  // getTasksAsync,
  updateTaskAsync,
  deleteTaskAsync
} from '@/store/modules/task/thunks'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { TaskSummary } from '@/store/modules/task/types'
// import {
//   Popover,
//   PopoverContent,
// } from '@/components/ui/popover'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import EditTaskForm from './EditTaskForm'

// export interface TaskSummary {
//   _id: string
//   title: string
//   description: string
//   status: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
//   priority: 'p1' | 'p2' | 'p3'
//   assignedTo: {
//     _id: string
//     name: string
//     avatar?: string
//   }
//   assignedBy: {
//     _id: string
//     name: string
//     avatar?: string
//     department?: string
//   }
//   reference1?: string
//   reference2?: string
//   orderNumber?: string
//   purchaseOrder?: string
//   type: string
//   createdAt: string
//   dueDate: string
//   relatedOrder: string
// }

type ColumnType = {
  id: string
  title: string
  tasks: TaskSummary[]
}

type DraggedTask = {
  taskId: string
  columnId: string
  index: number
} | null

export default function TasksGridView() {

  const dragStyles = `
.dragging {
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2); /* Gray-tinted shadow for depth */
  transform: rotate(5deg);
  opacity: 1 !important; /* Ensure visibility during drag */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); /* Bouncy ease for natural feel */
}
  
  .card-drop-indicator {
    height: 4px;
    background-color: #3b82f6;
    border-radius: 2px;
    margin: 8px 0;
    transition: all 0.2s ease;
  }

.touch-dragging {
  position: fixed;
  z-index: 200;
  pointer-events: none;
  opacity: 1 !important;
  transform: scale(1.08) rotate(8deg); /* Match desktop tilt and scale */
  transition: transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
  border-radius: 12px;
  border: 3px solid rgba(0, 0, 0, 0.1);
  background-color: white !important;
}
  .drag-placeholder {
  background-color: rgba(128, 128, 128, 0.2); /* Light gray BG like under-card in image */
  border-radius: 12px;
  opacity: 1 !important; /* Ensure visibility */
  transition: opacity 0.3s ease; /* Fade in/out smoothly */
  pointer-events: none; /* Don't interfere with drag */
  height: 0; /* Start hidden, we'll set height in JS */
  overflow: hidden;
  bgcolor: black;
}
  .column-highlight {
    background-color: rgba(59, 130, 246, 0.1);
    border-radius: 8px;
    transition: all 0.2s ease;
  }

  .card-active {
    background-color: #012F53 !important;
    color: white !important;
  }

  .card-active .text-gray-800 {
    color: white !important;
  }

  .card-active .text-gray-600 {
    color: rgba(255, 255, 255, 0.8) !important;
  }

  .card-active .text-gray-500 {
    color: rgba(255, 255, 255, 0.7) !important;
  }
    .dropping {
  animation: dropBounce 0.5s ease-out forwards;
}
@keyframes dropBounce {
  0% {
    transform: translateY(-20px) scale(1.08); /* Start above (from drag lift) */
  }
  70% {
    transform: translateY(10px) scale(1.0); /* Drop down with slight squash */
  }
  100% {
    transform: translateY(0) scale(1.0); /* Settle with tiny bounce */
  }
}
`
  const { filteredTasks } = useTaskFilter()
  const User = useAppSelector(selectUser)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<TaskSummary | null>(null)
  const [formData, setFormData] = useState<TaskSummary | null>(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [updating, setUpdating] = useState(false)
  const dispatch = useAppDispatch()




  const [columns, setColumns] = useState<ColumnType[]>([])
const [draggedTask, setDraggedTask] = useState<DraggedTask>(null)
const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null)
const [dragOverPosition, setDragOverPosition] = useState<'top' | 'bottom' | null>(null)
const [touchDragging, setTouchDragging] = useState(false)
const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
const touchMoveCountRef = useRef<number>(0)
const revertSnapshotRef = useRef<ColumnType[] | null>(null) // For optimistic revert if API fails
  // const [popoverPosition, setPopoverPosition] = useState<{ x: number; y: number } | null>(null)




  useEffect(() => {
  const initialColumns: ColumnType[] = [
    { id: 'open', title: 'Open', tasks: groupedTasks.open },
    { id: 'inProgress', title: 'In Progress', tasks: groupedTasks.inProgress },
    { id: 'completed', title: 'Completed', tasks: groupedTasks.completed },
    { id: 'rejected', title: 'Rejected', tasks: groupedTasks.rejected }
  ]
  setColumns(initialColumns)
}, [filteredTasks]) // Depend on filteredTasks to re-group when it changes




useEffect(() => {
  return () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
    }
    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
    }
  }
}, [touchCardClone])

  // Group tasks by status for grid view
  const groupedTasks = {
    open: filteredTasks
      .filter(task => task.status === 'Open')
      .map(task => ({
        ...task,
        orderNumber: task.reference1 || task.orderNumber,
        purchaseOrder: task.reference2 || task.purchaseOrder
      })),
    inProgress: filteredTasks
      .filter(task => task.status === 'In Progress')
      .map(task => ({
        ...task,
        orderNumber: task.reference1 || task.orderNumber,
        purchaseOrder: task.reference2 || task.purchaseOrder
      })),
    completed: filteredTasks
      .filter(task => task.status === 'Completed')
      .map(task => ({
        ...task,
        orderNumber: task.reference1 || task.orderNumber,
        purchaseOrder: task.reference2 || task.purchaseOrder
      })),
    rejected: filteredTasks
      .filter(task => task.status === 'Rejected')
      .map(task => ({
        ...task,
        orderNumber: task.reference1 || task.orderNumber,
        purchaseOrder: task.reference2 || task.purchaseOrder
      }))
  }

  const handleEdit = (task: TaskSummary) => {
    setSelectedTask(task)
    setFormData({ ...task })
    setIsEditOpen(true)
  }

  const handleDelete = (task: TaskSummary) => {
    setSelectedTask(task)
    setDeleteConfirmOpen(true)
  }

  const confirmDelete = async () => {
    if (!selectedTask?._id) return
    setDeleting(true)
    try {
      await dispatch(deleteTaskAsync(selectedTask._id)).unwrap()
      toast.success('Task deleted successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
      setDeleteConfirmOpen(false)
      setSelectedTask(null)
      // dispatch(getTasksAsync({ page: 1, limit: 100 }))
    } catch (error: unknown) {
      let errorMessage = 'Failed to delete task. Please try again.'
      if (error instanceof Error) {
        errorMessage = error.message
      } else if (typeof error === 'string') {
        errorMessage = error
      } else if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message
      }
      toast.error(errorMessage, {
        autoClose: 3000,
        position: 'top-right'
      })
    } finally {
      setDeleting(false)
    }
  }

  const handleSaveChanges = async () => {
    if (!formData || !selectedTask?._id || updating) return
    setUpdating(true)
    try {
      const updatedData: Partial<TaskSummary> = {
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        status: formData.status,
        dueDate: formData.dueDate,
        reference1: formData.reference1,
        reference2: formData.reference2,
        type: formData.type
      }
      await dispatch(
        updateTaskAsync({ id: selectedTask._id, taskData: updatedData })
      ).unwrap()
      toast.success('Task updated successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
      setIsEditOpen(false)
      setFormData(null)
      setSelectedTask(null)
      // dispatch(getTasksAsync({ page: 1, limit: 100 }))
    } catch (error: unknown) {
      let errorMessage = 'Failed to update task. Please try again.'
      if (error instanceof Error) {
        errorMessage = error.message
      } else if (typeof error === 'string') {
        errorMessage = error
      } else if (error && typeof error === 'object' && 'message' in error) {
        errorMessage = (error as { message: string }).message
      }
      toast.error(errorMessage, {
        autoClose: 3000,
        position: 'top-right'
      })
    } finally {
      setUpdating(false)
    }
  }



  const handleDragStart = (
  e: React.DragEvent,
  taskId: string,
  columnId: string,
  index: number
) => {
  e.stopPropagation()
  e.dataTransfer.setData('taskId', taskId)
  e.dataTransfer.setData('sourceColumnId', columnId)
  e.dataTransfer.setData('sourceIndex', index.toString())
  e.dataTransfer.effectAllowed = 'move'

  setDraggedTask({ taskId, columnId, index })

  const taskElement = document.getElementById(`task-${taskId}`)
  if (taskElement) {
    const rect = taskElement.getBoundingClientRect()
    const clone = taskElement.cloneNode(true) as HTMLElement
    clone.classList.add('touch-dragging')
    const computed = window.getComputedStyle(taskElement)
    clone.style.opacity = '1'
    clone.style.background = computed.background
    clone.style.width = `${rect.width}px`
    clone.style.height = `${rect.height}px`
    clone.style.top = '-9999px'
    document.body.appendChild(clone)
    e.dataTransfer.setDragImage(clone, rect.width / 2, rect.height / 2)
    taskElement.classList.add('dragging')
    taskElement.style.opacity = '1'
  }
}

const handleDragOver = (e: React.DragEvent, columnId: string) => {
  e.preventDefault()
  setDragOverColumn(columnId)
}

const handleDragOverTask = (
  e: React.DragEvent,
  taskId: string,
  columnId: string
) => {
  e.preventDefault()
  if (draggedTask?.taskId === taskId) return

  setDragOverTaskId(taskId)
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const y = e.clientY - rect.top
  const position = y < rect.height / 2 ? 'top' : 'bottom'
  setDragOverPosition(position)

  const column = document.querySelector(`[data-column-id="${columnId}"]`)
  if (column) {
    const tasks = column.querySelectorAll('.draggable-task')
    tasks.forEach(taskElem => {
      const elem = taskElem as HTMLElement
      const id = elem.id.replace('task-', '')
      if (draggedTask && id !== draggedTask.taskId) {
        elem.style.transform = 'translateY(0)'
        if (id === dragOverTaskId && position === 'top') {
          elem.style.transform = 'translateY(10px)'
        }
      }
    })
  }
}

const handleDragLeave = () => {
  setDragOverTaskId(null)
  setDragOverPosition(null)
  const tasks = document.querySelectorAll('.draggable-task')
  tasks.forEach(elem => (elem as HTMLElement).style.transform = '')
}

const handleDrop = async (e: React.DragEvent, targetColumnId: string) => {
  e.preventDefault()
  const taskId = e.dataTransfer.getData('taskId')
  const sourceColumnId = e.dataTransfer.getData('sourceColumnId')

  if (sourceColumnId === targetColumnId) return // No change if same column

  // Take snapshot for revert
  revertSnapshotRef.current = JSON.parse(JSON.stringify(columns)) as ColumnType[]

  // Optimistic UI update: Move task locally
  setColumns(prevColumns => {
    const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]
    const sourceIndex = newColumns.findIndex(col => col.id === sourceColumnId)
    const targetIndex = newColumns.findIndex(col => col.id === targetColumnId)
    if (sourceIndex === -1 || targetIndex === -1) return prevColumns

    const taskIdx = newColumns[sourceIndex].tasks.findIndex(t => t._id === taskId)
    if (taskIdx === -1) return prevColumns

    const [movedTask] = newColumns[sourceIndex].tasks.splice(taskIdx, 1)

    let insertIndex = newColumns[targetIndex].tasks.length // Default to end
    if (dragOverTaskId) {
      const targetTaskIdx = newColumns[targetIndex].tasks.findIndex(t => t._id === dragOverTaskId)
      if (targetTaskIdx !== -1) {
        insertIndex = dragOverPosition === 'top' ? targetTaskIdx : targetTaskIdx + 1
      }
    }
    newColumns[targetIndex].tasks.splice(insertIndex, 0, movedTask)

    return newColumns
  })

  // Animate drop
  const taskElement = document.getElementById(`task-${taskId}`)
  if (taskElement) {
    taskElement.classList.add('dropping')
    setTimeout(() => {
      taskElement.classList.remove('dropping')
      taskElement.style.transform = ''
    }, 500)
  }

  // Get new status from target column
  let newStatus: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
  switch (targetColumnId) {
    case 'open': newStatus = 'Open'; break;
    case 'inProgress': newStatus = 'In Progress'; break;
    case 'completed': newStatus = 'Completed'; break;
    case 'rejected': newStatus = 'Rejected'; break;
    default: return; // Invalid
  }

  // API update
  try {
    await dispatch(updateTaskAsync({ id: taskId, taskData: { status: newStatus } })).unwrap()
    toast.success('Task status updated!')
    // dispatch(getTasksAsync({ page: 1, limit: 100 })) // Refresh
  }  
     catch (error) {
      if (revertSnapshotRef.current) {
      setColumns(revertSnapshotRef.current)
    }
              const errorMessage =
                typeof error === 'object' && error !== null && 'message' in error
                  ? (error as { message?: string }).message
                  : undefined;
             toast.error(errorMessage || 'Failed to update status. Reverted.', {
        position: 'top-left',
        autoClose: 3000
      });
            }finally {
    revertSnapshotRef.current = null
  }

  // Reset drag states
  setDraggedTask(null)
  setDragOverColumn(null)
  setDragOverTaskId(null)
  setDragOverPosition(null)
}

const handleDragEnd = () => {
  const tasks = document.querySelectorAll('.draggable-task')
  tasks.forEach(elem => {
    const el = elem as HTMLElement
    el.style.opacity = '1'
    el.style.transform = ''
    el.classList.remove('dragging')
  })
  setDraggedTask(null)
  setDragOverColumn(null)
  setDragOverTaskId(null)
  setDragOverPosition(null)
}

// Touch handlers (similar to sample, adapted for tasks)
const handleTouchStart = (
  e: React.TouchEvent,
  taskId: string,
  columnId: string,
  index: number
) => {
  const touch = e.touches[0]
  const taskElem = e.currentTarget as HTMLElement
  const rect = taskElem.getBoundingClientRect()
  setTouchOffset({ x: touch.clientX - rect.left, y: touch.clientY - rect.top })
  setTouchSourceColumnId(columnId)
  setTouchSourceIndex(index)
  touchMoveCountRef.current = 0

  touchTimeoutRef.current = setTimeout(() => {
    setTouchDragging(true)
    setDraggedTask({ taskId, columnId, index })
    setTouchCard(taskElem)
    const clone = taskElem.cloneNode(true) as HTMLElement
    clone.classList.add('touch-dragging')
    clone.style.width = `${rect.width}px`
    clone.style.left = `${touch.clientX - touchOffset.x}px`
    clone.style.top = `${touch.clientY - touchOffset.y}px`
    clone.style.backgroundColor = window.getComputedStyle(taskElem).backgroundColor
    document.body.appendChild(clone)
    setTouchCardClone(clone)
  }, 200)
}

const handleTouchMove = (e: React.TouchEvent) => {
  touchMoveCountRef.current += 1
  if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
    clearTimeout(touchTimeoutRef.current)
    touchTimeoutRef.current = null
    return
  }
  if (!touchDragging || !touchCardClone) return
  e.preventDefault()
  const touch = e.touches[0]
  touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
  touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

  const elementsUnder = document.elementsFromPoint(touch.clientX, touch.clientY)
  let taskElement: HTMLElement | null = null
  let columnElement: HTMLElement | null = null
  for (const el of elementsUnder) {
    if (el.classList.contains('draggable-task') && el !== touchCard) {
      taskElement = el as HTMLElement
      break
    }
    if (el.hasAttribute('data-column-id')) {
      columnElement = el as HTMLElement
      break
    }
  }
  if (!columnElement && taskElement) {
    columnElement = taskElement.closest('[data-column-id]') as HTMLElement
  }

  setDragOverTaskId(null)
  setDragOverPosition(null)
  setDragOverColumn(null)
  document.querySelectorAll('[data-column-id]').forEach(col => col.classList.remove('column-highlight'))

  if (taskElement) {
    const taskId = taskElement.id.replace('task-', '')
    const rect = taskElement.getBoundingClientRect()
    const position = touch.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom'
    setDragOverTaskId(taskId)
    setDragOverPosition(position)
    const column = taskElement.closest('[data-column-id]') as HTMLElement
    if (column) {
      const columnId = column.getAttribute('data-column-id')
      setDragOverColumn(columnId)
      column.classList.add('column-highlight')
    }
  } else if (columnElement) {
    const columnId = columnElement.getAttribute('data-column-id')
    setDragOverColumn(columnId)
    columnElement.classList.add('column-highlight')
  }
}

const handleTouchEnd = async () => {
  if (touchTimeoutRef.current) {
    clearTimeout(touchTimeoutRef.current)
    touchTimeoutRef.current = null
  }
  if (!touchDragging) return

  if (dragOverColumn && touchSourceColumnId !== dragOverColumn) {
    // Similar to handleDrop: optimistic move + API
    revertSnapshotRef.current = JSON.parse(JSON.stringify(columns)) as ColumnType[]

    setColumns(prevColumns => {
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]
      const sourceIndex = newColumns.findIndex(col => col.id === touchSourceColumnId)
      const targetIndex = newColumns.findIndex(col => col.id === dragOverColumn)
      if (sourceIndex === -1 || targetIndex === -1 || touchSourceIndex === null) return prevColumns

      const taskIdx = touchSourceIndex
      if (taskIdx < 0 || taskIdx >= newColumns[sourceIndex].tasks.length) return prevColumns

      const [movedTask] = newColumns[sourceIndex].tasks.splice(taskIdx, 1)

      let insertIndex = newColumns[targetIndex].tasks.length
      if (dragOverTaskId) {
        const targetTaskIdx = newColumns[targetIndex].tasks.findIndex(t => t._id === dragOverTaskId)
        if (targetTaskIdx !== -1) {
          insertIndex = dragOverPosition === 'top' ? targetTaskIdx : targetTaskIdx + 1
        }
      }
      newColumns[targetIndex].tasks.splice(insertIndex, 0, movedTask)

      return newColumns
    })

    // API update (same as handleDrop)
    let newStatus: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
    switch (dragOverColumn) {
      case 'open': newStatus = 'Open'; break;
      case 'inProgress': newStatus = 'In Progress'; break;
      case 'completed': newStatus = 'Completed'; break;
      case 'rejected': newStatus = 'Rejected'; break;
      default: return;
    }

    try {
      if (draggedTask?.taskId) {
        await dispatch(updateTaskAsync({ id: draggedTask.taskId, taskData: { status: newStatus } })).unwrap()
        // toast.success('Task statyus updated!')
        // dispatch(getTasksAsync({ page: 1, limit: 100 }))
      }
    } catch (error) {
       if (revertSnapshotRef.current) {
        setColumns(revertSnapshotRef.current)
      }
              const errorMessage =
                typeof error === 'object' && error !== null && 'message' in error
                  ? (error as { message?: string }).message
                  : undefined;
             toast.error(errorMessage || 'Failed to update status. Reverted.', {
        position: 'top-left',
        autoClose: 3000
      });
            }finally {
      revertSnapshotRef.current = null
    }
  }

  if (touchCard) touchCard.style.opacity = '1'
  if (touchCardClone && document.body.contains(touchCardClone)) {
    document.body.removeChild(touchCardClone)
    setTouchCardClone(null)
  }
  document.querySelectorAll('[data-column-id]').forEach(col => col.classList.remove('column-highlight'))

  setTouchDragging(false)
  setTouchCard(null)
  setDraggedTask(null)
  setDragOverColumn(null)
  setDragOverTaskId(null)
  setDragOverPosition(null)
  setTouchSourceColumnId(null)
  setTouchSourceIndex(null)

  const tasks = document.querySelectorAll('.draggable-task')
  tasks.forEach(elem => (elem as HTMLElement).style.transform = 'translateY(0)')
}

  return (
    <>
    <style jsx>{dragStyles}</style>
    <div className='w-full bg-[#F8F9FE] p-6'>
      <div className='mb-6 justify-between lg:flex lg:items-center'>
        <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
          Task Status ({filteredTasks.length} tasks)
        </h2>
      </div>
<div className='element flex gap-4 overflow-x-auto pb-4'>
  {columns.map(column => (
    <div
      key={column.id}
      data-column-id={column.id}
      className={`w-[350px] flex-shrink-0 ${dragOverColumn === column.id ? 'column-highlight' : ''}`}
      onDragOver={e => handleDragOver(e, column.id)}
      onDrop={e => handleDrop(e, column.id)}
    >
      <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
        {column.title} ({column.tasks.length})
      </div>
      <div className='min-h-[200px] bg-blue-50'>
        {column.tasks.length > 0 ? (
          column.tasks.map((task, index) => (
            <div
              key={task._id}
              id={`task-${task._id}`}
              className='draggable-task p-2 relative cursor-pointer transition-all duration-300 ease-in-out'
              draggable
              onDragStart={e => {
                e.stopPropagation() // Prevent card click navigation
                handleDragStart(e, task._id, column.id, index)
              }}
              onDragOver={e => handleDragOverTask(e, task._id, column.id)}
              onDragLeave={handleDragLeave}
              onDrop={e => handleDrop(e, column.id)}
              onDragEnd={handleDragEnd}
              onTouchStart={e => {
                e.stopPropagation()
                handleTouchStart(e, task._id, column.id, index)
              }}
              onTouchMove={handleTouchMove}
              onTouchEnd={e => {
                e.stopPropagation()
                handleTouchEnd()
              }}
            >
              {dragOverTaskId === task._id && dragOverPosition === 'top' && (
                <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
              )}
              <ShippingCard
                task={task}
                variant={column.id === 'open' ? 'delivered' : column.id === 'inProgress' ? 'overdue' : column.id === 'completed' ? 'canceled' : 'rejected'}
                onEdit={() => handleEdit(task)}
                onDelete={() => handleDelete(task)}
                userRole={User?.role}
              />
              {dragOverTaskId === task._id && dragOverPosition === 'bottom' && (
                <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
              )}
            </div>
          ))
        ) : (
          <div className='p-4 text-center text-sm text-gray-500'>
            No {column.title.toLowerCase()} tasks
          </div>
        )}
      </div>
    </div>
  ))}
</div>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'>
          <EditTaskForm
            formData={formData}
            setFormData={setFormData}
            handleSaveChanges={handleSaveChanges}
            updating={updating}
            setIsEditOpen={setIsEditOpen}
            showTitle={true} // Matches your design (has title)
            showDescription={true} // Has description
            showStatus={true} // Has status
            reference1Label='Reference 1'
            reference2Label='Reference 2'
            reference1Key='reference1'
            reference2Key='reference2'
          />
        </DialogContent>
      </Dialog>
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deleting}
        title='Confirm Task Deletion'
        description='Are you sure you want to delete this task? This action cannot be undone.'
      />
    </div>
    </>
  )
}

function ShippingCard({
  task,
  variant,
  // setPopoverPosition,
  onEdit,
  onDelete,
  userRole
}: {
  task: TaskSummary
  variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
  // setPopoverPosition: (pos: { x: number; y: number }) => void
  onEdit: (task: TaskSummary) => void
  onDelete: (task: TaskSummary) => void
  userRole: string | undefined
}) {
  const router = useRouter()

  const variantStyles = {
    delivered:
      'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    canceled:
      'border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    overdue:
      'border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    rejected:
      'border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]'
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'p1':
        return 'bg-red-100 text-red-800'
      case 'p2':
        return 'bg-yellow-100 text-yellow-800'
      case 'p3':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isDraggingRef = useRef(false)

  return (
    <Card
      className='rounded-xl hover:cursor-pointer'
      onClick={() => {
  if (isDraggingRef.current) return
  router.push(`/tasks/${task._id}`, { scroll: false })
}}
    >
      <div
        className={`border-l-8 px-4 py-3 ${variantStyles[variant]} space-y-1 rounded-xl`}
      >
        <div className='flex items-start justify-between'>
          <div>
            <div className='text-sm font-medium text-blue-950'>CREATED BY</div>
            <div className='flex'>
              <Avatar className='border-2 border-white'>
                <AvatarImage
                  src={
                    task.assignedBy.avatar ||
                    'https://avatar.iran.liara.run/public/86'
                  }
                  className='h-7 w-7'
                />
              </Avatar>
              <div className='flex flex-col'>
                <span className='text-xs text-blue-950'>
                  {task?.assignedBy.name || 'N/A'}
                </span>
                <span className='text-xs text-blue-950'>
                  {task?.assignedBy.department}
                </span>
              </div>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <div
              className={`rounded px-2 py-1 text-xs font-medium ${getPriorityColor(task.priority)}`}
            >
              {task.priority.toUpperCase()}
            </div>
            <MenuPopover
              trigger={
                <Button
                  onClick={e => {
                    e.stopPropagation()
                  }}
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8'
                >
                  <MoreHorizontal className='h-4 w-4' />
                </Button>
              }
              onEdit={() => onEdit(task)}
              onDelete={() => onDelete(task)}
              userRole={userRole}
              isConditionallyRendered={false}
            />
          </div>
        </div>
        <div>
          <div className='text-sm font-medium text-[#1B2559]'>ASSIGNED TO</div>
          <div className='flex items-center'>
            <Avatar className='border-2 border-white'>
              <AvatarImage
                src={
                  task.assignedTo.avatar ||
                  'https://avatar.iran.liara.run/public/86'
                }
                className='h-7 w-7'
              />
            </Avatar>
            <span className='text-xs text-blue-950'>
              {task.assignedTo.name}
            </span>
          </div>
        </div>
        <div>
          <div className='text-sm font-medium text-[#1B2559]'>Reference 1</div>
          <div className='text-xs text-blue-950'>
            {task.orderNumber || 'N/A'}
          </div>
        </div>
        <div>
          <div className='text-sm font-medium text-[#1B2559]'>Reference 2</div>
          <div className='text-xs text-blue-950'>
            {task.purchaseOrder || 'N/A'}
          </div>
        </div>
        <div>
          <div className='text-sm font-medium text-[#1B2559]'>Task Type</div>
          <div className='text-xs text-blue-950'>{task.type || 'N/A'}</div>
        </div>
        <div className='flex items-center gap-12 lg:gap-4'>
          <div>
            <div className='mb-1 text-sm font-medium text-[#1B2559]'>
              CREATED AT
            </div>
            <div className='flex items-center gap-1 text-xs text-blue-950'>
              <div className=''>
                {dayjs(task.createdAt).format('DD MMM YYYY')}
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
          <div>
            <div className='mb-1 text-sm font-medium text-[#1B2559]'>
              DUE DATE
            </div>
            <div className='text-xs text-blue-950'>
              <div className=''>
                {dayjs(task.dueDate).format('DD MMM YYYY')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
