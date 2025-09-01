'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { ChevronDown, Clock3, Flag, MoreHorizontal } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import { Button } from '@/components/ui/button'
import MenuPopover from '../MenuPopover'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { useState } from 'react'
import { useAppDispatch } from '@/store/hooks'
import {
  getTasksAsync,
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
import EditTaskForm from './EditTaskForm' // Adjust path
// import { Label } from '@/components/ui/label'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
// import { X } from 'lucide-react'
// import dayjs from 'dayjs'

// Replace the existing TaskSummary interface with this
// export interface TaskSummary {
//   _id: string
//   title: string
//   description: string
//   status: 'Open' | 'In Progress' | 'Completed' | 'Rejected'
//   priority: 'p1' | 'p2' | 'p3'
//   assignedTo: {
//     _id: string
//     name: string
//     email: string
//     avatar?: string // Optional, as backend doesn't provide
//   }
//   assignedBy: {
//     _id: string
//     name: string
//     email: string
//     avatar?: string // Optional
//     department?: string // Optional, hardcoded in render
//   }
//   relatedOrder: string
//   createdAt: string
//   updatedAt: string
//   __v?: number
//   referance1?: string
//   referance2?: string
//   type?: string
//   dueDate?: string
// }

interface TaskTableProps {
  title?: string
  filterFunction?: (task: TaskSummary) => boolean
}

export default function TaskListViewTable({
  title = 'CONVERSATION',
  filterFunction
}: TaskTableProps) {
  const { filteredTasks } = useTaskFilter()
  const typedFilteredTasks = filteredTasks as TaskSummary[]
  const router = useRouter()
  const User = useAppSelector(selectUser)
  const dispatch = useAppDispatch()

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<TaskSummary | null>(null)
  const [formData, setFormData] = useState<TaskSummary | null>(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [updating, setUpdating] = useState(false)
  // const [popoverPosition, setPopoverPosition] = useState<{ x: number; y: number } | null>(null)
  // const triggerRef = useRef<HTMLButtonElement | null>(null)

  const tasksToDisplay = filterFunction
    ? typedFilteredTasks.filter(filterFunction)
    : typedFilteredTasks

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
      dispatch(getTasksAsync({ page: 1, limit: 100 }))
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
      dispatch(getTasksAsync({ page: 1, limit: 100 }))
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

  // Function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className='mt-2 -space-y-4'>
      {title && (
        <div
          className={`w-fit rounded-lg pb-5 ${title === 'CONVERSATION' ? 'bg-[#FF5C5C]' : title === 'EXCEPTIONS' ? 'bg-[#7874FF]' : 'bg-[#FFA646]'} px-4 py-2`}
        >
          <span className='font-medium text-white'>{title}</span>
        </div>
      )}
      <Table>
        <TableHeader className='sideBar text-white'>
          <TableRow>
            <TableHead className='whitespace-nowrap rounded-tl-xl py-5 pl-8 text-white'>
              CREATED BY
            </TableHead>
            <TableHead className='whitespace-nowrap pl-8 text-white'>
              ASSIGNED TO
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              REFERENCE 2
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              TASK TYPE
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              CREATED AT
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              DUE DATE
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              PRIORITY
            </TableHead>
            <TableHead className='whitespace-nowrap rounded-tr-xl text-white'>
              ACTIONS
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasksToDisplay.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className='h-24 text-center'>
                No records found.
              </TableCell>
            </TableRow>
          ) : (
            tasksToDisplay.map((task, index) => {
              // Handle the case where assignedBy/assignedTo might be strings
              const assignedByName = task.assignedBy?.name || 'Unknown'
              const assignedToName = task.assignedTo?.name || 'Unknown'

              return (
                <TableRow
                  key={task._id}
                  className={cn(
                    'h-[72px] hover:cursor-pointer',
                    index % 2 === 1 ? 'bg-blue-50' : 'bg-pink-50'
                  )}
                  onClick={() =>
                    router.push(`/tasks/${task._id}`, { scroll: false })
                  }
                >
                  <TableCell>
                    <div className='flex items-center gap-2 whitespace-nowrap'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage
                          src={'https://avatar.iran.liara.run/public/86'}
                        />
                        <AvatarFallback>
                          {assignedByName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-sm font-medium'>
                          {assignedByName}
                        </span>
                        <span className='text-xs text-muted-foreground'>
                          Ocean Electronic
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='flex items-center gap-2 whitespace-nowrap'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage
                          src={'https://avatar.iran.liara.run/public/74'}
                        />
                        <AvatarFallback>
                          {assignedToName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-sm font-medium'>
                          {assignedToName}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{task?.reference1 || 'N/A'}</TableCell>
                  <TableCell>
                    <div className='flex flex-col whitespace-nowrap'>
                      <span>{task?.reference2 || 'N/A'}</span>
                      <span className='text-xs text-muted-foreground'>
                        92072 XPR-0108-0083
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='flex flex-col gap-1 whitespace-nowrap'>
                      <Badge
                        variant='secondary'
                        className={cn(
                          'w-20 text-center',
                          task.status === 'Completed' ||
                            task.status === 'Rejected'
                            ? 'flex justify-center gap-1 bg-[#BDFFB77A] text-blue-950'
                            : 'bg-[#FFB7B77D] text-center text-blue-950'
                        )}
                      >
                        {task.status === 'In Progress' ? (
                          <Clock3 size={12} className='' />
                        ) : (
                          ''
                        )}
                        {task.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='flex items-center gap-1 whitespace-nowrap'>
                      {formatDate(task.createdAt)}
                      <ChevronDown className='h-4 w-4' />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='whitespace-nowrap'>
                      {' '}
                      {task.dueDate ? formatDate(task.dueDate) : 'N/A'}{' '}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant='secondary'
                      className={cn(
                        'flex h-6 w-12 gap-1 rounded-sm',
                        task.priority === 'p1'
                          ? 'border-red-400 bg-red-100 text-red-700'
                          : task.priority === 'p2'
                            ? 'border-orange-400 bg-orange-100 text-orange-700'
                            : 'border-blue-400 bg-blue-100 text-blue-700'
                      )}
                    >
                      <Flag size={12} className='fill-current' />
                      {task.priority.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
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
                      onEdit={() => handleEdit(task)}
                      onDelete={() => handleDelete(task)}
                      userRole={User?.role}
                      isConditionallyRendered={false}
                    />
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'>
          <EditTaskForm
            formData={formData}
            setFormData={setFormData}
            handleSaveChanges={handleSaveChanges}
            updating={updating}
            setIsEditOpen={setIsEditOpen}
            showTitle={false} // Matches design (no title)
            showDescription={false} // No description
            showStatus={false} // No status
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
  )
}
