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
import { useEffect, useState } from 'react'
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

export default function TasksGridView() {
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

  // const [popoverPosition, setPopoverPosition] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const groupedTasks = {
      order: filteredTasks
        .filter(task => task.type === 'Order')
        .map(task => ({
          ...task,
          orderNumber: task.reference1 || task.orderNumber,
          purchaseOrder: task.reference2 || task.purchaseOrder
        })),
      shipment: filteredTasks
        .filter(task => task.type === 'Shipment')
        .map(task => ({
          ...task,
          orderNumber: task.reference1 || task.orderNumber,
          purchaseOrder: task.reference2 || task.purchaseOrder
        }))
    }

    const initialColumns: ColumnType[] = [
      { id: 'shipment', title: 'Shipment', tasks: groupedTasks.shipment },
      { id: 'order', title: 'Order', tasks: groupedTasks.order },
      {
        id: 'High Priority',
        title: 'High Priority',
        tasks: groupedTasks.shipment
      },
      {
        id: 'Low Priority',
        title: 'Low Priority',
        tasks: groupedTasks.shipment
      }
    ]

    setColumns(initialColumns)
  }, [filteredTasks]) // Depend on filteredTasks to re-group when it changes

  // Group tasks by status for grid view
  // const groupedTasks = {
  //   open: filteredTasks
  //     .filter(task => task.status === 'Open')
  //     .map(task => ({
  //       ...task,
  //       orderNumber: task.reference1 || task.orderNumber,
  //       purchaseOrder: task.reference2 || task.purchaseOrder
  //     })),
  //   inProgress: filteredTasks
  //     .filter(task => task.status === 'In Progress')
  //     .map(task => ({
  //       ...task,
  //       orderNumber: task.reference1 || task.orderNumber,
  //       purchaseOrder: task.reference2 || task.purchaseOrder
  //     })),
  //   completed: filteredTasks
  //     .filter(task => task.status === 'Completed')
  //     .map(task => ({
  //       ...task,
  //       orderNumber: task.reference1 || task.orderNumber,
  //       purchaseOrder: task.reference2 || task.purchaseOrder
  //     })),
  //   rejected: filteredTasks
  //     .filter(task => task.status === 'Rejected')
  //     .map(task => ({
  //       ...task,
  //       orderNumber: task.reference1 || task.orderNumber,
  //       purchaseOrder: task.reference2 || task.purchaseOrder
  //     }))
  // }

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

  return (
    <>
      <div className='w-full bg-[#F8F9FE] p-6'>
        <div className='mb-6 justify-between lg:flex lg:items-center'>
          <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
            Task Types ({filteredTasks.length} tasks)
          </h2>
        </div>
        <div className='element flex gap-4 overflow-x-auto pb-4'>
          {columns.map(column => (
            <div
              key={column.id}
              data-column-id={column.id}
              className={`w-[350px] flex-shrink-0`}
            >
              <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
                {column.title} ({column.tasks.length})
              </div>
              <div className='min-h-[200px] bg-blue-50'>
                {column.tasks.length > 0 ? (
                  column.tasks.map(task => (
                    <div key={task._id} className='p-2'>
                      <ShippingCard
                        task={task}
                        variant={column.id === 'order' ? 'Order' : 'Shipment'}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        userRole={User?.role}
                      />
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
  variant: 'Order' | 'Shipment'
  // setPopoverPosition: (pos: { x: number; y: number }) => void
  onEdit: (task: TaskSummary) => void
  onDelete: (task: TaskSummary) => void
  userRole: string | undefined
}) {
  const router = useRouter()

  const variantStyles = {
    Order:
      'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    Shipment:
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

  return (
    <Card
      className='rounded-xl hover:cursor-pointer'
      onClick={() => router.push(`/tasks/${task._id}`, { scroll: false })}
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
