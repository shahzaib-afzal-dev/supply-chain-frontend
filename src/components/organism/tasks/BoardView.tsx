// 'use client'

// import { Card, CardContent } from '@/components/ui/card'
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import {
//   Calendar,
//   MoreHorizontal,
//   ChevronDown
// } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { useRouter } from 'next/navigation'
// import MenuPopover from '../MenuPopover'
// // import refreshSvg from '@/assets/refresh.svg'
// // import Image from 'next/image'

// const productions = [
//   {
//     id: 1,
//     type: 'NOOS Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 2,
//     type: 'Promotion Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 3,
//     type: 'Home Textile Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 4,
//     type: 'Airfryer Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 5,
//     type: 'Pakistan Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 6,
//     type: 'Bangladesh Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 7,
//     type: 'China Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 8,
//     type: 'Suitcases Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 9,
//     type: 'Candles Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB00000000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   }
// ]

// export default function TasksBoardView() {
//   const router = useRouter();
//   const getTypeStyles = (type: string) => {
//     switch (type) {
//       case 'NOOS Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Promotion Productions':
//         return 'bg-[#FFF8E6] text-[#B99B4B]'
//       case 'Home Textile Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       case 'Airfryer Productions':
//         return 'bg-[#E6FFF8] text-[#4BB99B]'
//       case 'Pakistan Productions':
//         return 'bg-[#F1FFE6] text-[#4BB94B]'
//       case 'Bangladesh Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'China Productions':
//         return 'bg-[#FFE6E6] text-[#B94B4B]'
//       case 'Suitcases Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Candles Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       default:
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//     }
//   }

//   return (
//     <div className='container mx-auto w-full rounded-xl bg-blue-50 p-4'>
//       <div className='mb-6'>
//         <h2 className='text-xl font-bold text-[#1B2559]'>Task Status</h2>
//       </div>

//       <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
//         {productions.map(production => (
//           <Card
//             key={production.id}
//             className='boardViewCard relative bg-white text-blue-950 shadow-sm hover:cursor-pointer'
//             onClick={() => router.push(`/tasks/1`, { scroll: false })}
//           >
//             <CardContent className='flex h-full flex-col p-6'>
//               <div className='flex h-full flex-col space-y-6'>
//                 <div className='flex items-start justify-between'>
//                   <div
//                     className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(production.type)}`}
//                   >
//                     {production.type}
//                   </div>
//                   <MenuPopover trigger={
//                     <Button variant='ghost' size='icon' className='h-8 w-8'>
//                         <MoreHorizontal className='h-4 w-4' />
//                       </Button>
//                   }/>

//                 </div>

//                 <div className='flex-grow space-y-4'>
//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         CREATED BY
//                       </div>
//                       <div className='flex items-center gap-3'>
//                         <Avatar className='h-6 w-6 border border-gray-200'>
//                           <AvatarImage src={production.createdBy.avatar} />
//                         </Avatar>
//                         <div>
//                           <div className='text-xs font-medium leading-tight'>
//                             {production.createdBy.name}
//                           </div>
//                           <div className='text-xs font-medium leading-tight text-gray-500'>
//                             {production.createdBy.role}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         ASSIGNED TO
//                       </div>
//                       <div className='flex items-center gap-3'>
//                         <Avatar className='h-6 w-6 border border-gray-200'>
//                           <AvatarImage src={production.assignedTo.avatar} />
//                         </Avatar>
//                         <div className='text-xs font-medium leading-tight'>
//                           {production.assignedTo.name}
//                         </div>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         CREATED AT
//                       </div>
//                       <div className='flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-tight'>
//                         {production.createdAt}
//                         <ChevronDown className='hover:cursor-pointer' />
//                       </div>
//                     </div>
//                   </div>

//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 whitespace-nowrap text-xs font-bold uppercase'>
//                         ORDER NUMBER
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.orderNumber}
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         SUPPLIER
//                       </div>
//                       <div className='flex flex-col text-xs font-medium leading-tight'>
//                         {production.supplier}
//                         <span className='text-gray-500'>080380707307</span>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 whitespace-nowrap text-xs font-bold uppercase'>
//                         PURCHASE ORDER
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.purchaseOrder}
//                       </div>
//                     </div>
//                   </div>

//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         TASK TYPE
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.taskType}
//                       </div>
//                       <div className='text-xs leading-tight text-gray-500'>
//                         {production.taskTypeNote}
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         BUYER
//                       </div>
//                       <div className='flex items-center gap-1 text-xs font-medium leading-tight'>
//                         {/* <Image src={refreshSvg} alt='svg' height={14}/> */}
//                         {production.buyer.name}
//                       </div>
//                       <div className='text-xs leading-tight text-gray-500'>
//                         {production.buyer.department}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className='mt-auto flex items-center justify-between border-t pt-4'>
//                   <div className='flex -space-x-2'>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src={production.createdBy.avatar} />
//                     </Avatar>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src={production.assignedTo.avatar} />
//                     </Avatar>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src='https://avatar.iran.liara.run/public/22' />
//                     </Avatar>
//                   </div>
//                   <div className='flex items-center text-sm text-blue-950'>
//                     <Calendar className='mr-2 h-4 w-4' />
//                     {production.date}
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }

'use client'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Calendar, MoreHorizontal, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import MenuPopover from '../MenuPopover'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import dayjs from 'dayjs'
// import { Label } from '@/components/ui/label'
import EditTaskForm from './EditTaskForm'
import { Dialog, DialogContent } from '@/components/ui/dialog'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
import { useState } from 'react'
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

export default function TasksBoardView() {
  const User = useAppSelector(selectUser)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<TaskSummary | null>(null)
  const [formData, setFormData] = useState<TaskSummary | null>(null)
  const { filteredTasks } = useTaskFilter()
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [updating, setUpdating] = useState(false)
  const dispatch = useAppDispatch()
  const router = useRouter()
  // const [popoverPosition, setPopoverPosition] = useState<{ x: number; y: number } | null>(null)
  // const triggerRef = useRef<HTMLButtonElement | null>(null)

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
        dueDate: formData.dueDate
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

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'NOOS Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Promotion Productions':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'Home Textile Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'Airfryer Productions':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'Pakistan Productions':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'Bangladesh Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'China Productions':
        return 'bg-[#FFE6E6] text-[#B94B4B]'
      case 'Suitcases Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Candles Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      default:
        return 'bg-[#EEF1FF] text-[#4B57B9]'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'P1':
        return 'bg-red-100 text-red-800'
      case 'P2':
        return 'bg-yellow-100 text-yellow-800'
      case 'P3':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const boardTasks = filteredTasks.map((task, index) => ({
    _id: task._id || `task-${index}`,
    title: task.title,
    description: task.description,
    status: task.status ?? 'Open',
    priority: task.priority,
    type: task?.type || ' Productions',
    assignedBy: {
      _id: task.assignedBy._id,
      name: task.assignedBy.name,
      role: task.assignedBy.department,
      avatar: task.assignedBy.avatar
    },
    assignedTo: {
      _id: task.assignedTo._id,
      name: task.assignedTo.name,
      avatar: task.assignedTo.avatar,
      email: task?.assignedTo.email
    },
    createdAt: task.createdAt,
    orderNumber: task.orderNumber || task.reference1,
    // supplier: task.supplier || 'Van Merksteijn',
    purchaseOrder: task.purchaseOrder || task.reference2,
    relatedOrder: task.relatedOrder,
    buyer: task.buyer || {
      name: 'Zigmunt',
      department: 'Einkmarket'
    },
    dueDate: task.dueDate
  }))

  return (
    <div className='container mx-auto w-full rounded-xl bg-blue-50 p-4'>
      <div className='mb-6'>
        <h2 className='text-xl font-bold text-[#1B2559]'>
          Task Status ({filteredTasks.length} tasks)
        </h2>
      </div>
      {boardTasks.length > 0 ? (
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {boardTasks.map(task => (
            <Card
              key={task._id}
              className='element boardViewCard relative bg-white text-blue-950 shadow-sm hover:cursor-pointer'
              onClick={() =>
                router.push(`/tasks/${task._id}`, { scroll: false })
              }
            >
              <CardContent className='flex h-full flex-col p-6'>
                <div className='flex h-full flex-col space-y-6'>
                  <div className='flex items-start justify-between'>
                    <div
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(task?.type)}`}
                    >
                      {task?.type || 'N/A'}
                    </div>
                    <div className='flex items-center gap-2'>
                      <div
                        className={`rounded px-2 py-1 text-xs font-medium ${getPriorityColor(task.priority)}`}
                      >
                        {task.priority}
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
                        onEdit={() => handleEdit(task)}
                        onDelete={() => handleDelete(task)}
                        userRole={User?.role}
                        isConditionallyRendered={false}
                      />
                    </div>
                  </div>
                  <div className='flex-grow space-y-4'>
                    <div className='grid grid-cols-3 gap-6'>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          CREATED BY
                        </div>
                        <div className='flex items-center gap-3'>
                          <Avatar className='h-6 w-6 border border-gray-200'>
                            <AvatarImage
                              src={
                                task.assignedBy.avatar ||
                                'https://avatar.iran.liara.run/public/86'
                              }
                            />
                          </Avatar>
                          <div>
                            <div className='text-xs font-medium leading-tight'>
                              {task.assignedBy.name}
                            </div>
                            <div className='text-xs font-medium leading-tight text-gray-500'>
                              {task.assignedBy.role}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          ASSIGNED TO
                        </div>
                        <div className='flex items-center gap-3'>
                          <Avatar className='h-6 w-6 border border-gray-200'>
                            <AvatarImage
                              src={
                                task.assignedTo.avatar ||
                                'https://avatar.iran.liara.run/public/86'
                              }
                            />
                          </Avatar>
                          <div className='text-xs font-medium leading-tight'>
                            {task.assignedTo.name}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          CREATED AT
                        </div>
                        <div className='flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-tight'>
                          {dayjs(task.createdAt).format('DD MMM YYYY')}
                          <ChevronDown className='hover:cursor-pointer' />
                        </div>
                      </div>
                    </div>
                    <div className='grid grid-cols-3 gap-6'>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          ORDER NUMBER
                        </div>
                        <div className='break-all text-xs font-medium leading-tight'>
                          {task.orderNumber}
                        </div>
                      </div>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          SUPPLIER
                        </div>
                        <div className='flex flex-col break-words text-xs font-medium leading-tight'>
                          {task.assignedTo.name}
                          <span className='break-all text-gray-500'>
                            {task.assignedTo.email}

                            {/* 080380707307 */}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          PURCHASE ORDER
                        </div>
                        <div className='break-all text-xs font-medium leading-tight'>
                          {task.purchaseOrder}
                        </div>
                      </div>
                    </div>
                    <div className='grid grid-cols-3 gap-6'>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          TASK TYPE
                        </div>
                        <div className='text-xs font-medium leading-tight'>
                          {task?.type || 'N/A'}
                        </div>
                      </div>
                      <div>
                        <div className='mb-1 text-xs font-bold uppercase'>
                          BUYER
                        </div>
                        <div className='flex items-center gap-1 text-xs font-medium leading-tight'>
                          {task.assignedTo.name}
                        </div>
                        <div className='text-xs leading-tight text-gray-500'>
                          {task.buyer.department}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='mt-auto flex items-center justify-between border-t pt-4'>
                    <div className='flex -space-x-2'>
                      <Avatar className='border-2 border-white'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/20' />
                      </Avatar>
                      <Avatar className='border-2 border-white'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/22' />
                      </Avatar>
                      <Avatar className='border-2 border-white'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/23' />
                      </Avatar>
                    </div>
                    <div className='flex items-center text-sm text-blue-950'>
                      <Calendar className='mr-2 h-4 w-4' />
                      {dayjs(task.dueDate).format('DD MMM YYYY')}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className='flex h-64 items-center justify-center text-gray-500'>
          <div className='text-center'>
            <p className='text-lg font-medium'>No task found</p>
            <p className='text-sm'>
              Try adjusting your filters or add a new task
            </p>
          </div>
        </div>
      )}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'>
          <EditTaskForm
            formData={formData}
            setFormData={setFormData}
            handleSaveChanges={handleSaveChanges}
            updating={updating}
            setIsEditOpen={setIsEditOpen}
            showTitle={false} // Matches your current design (no title)
            showDescription={false} // No description
            showStatus={false} // No status
            reference1Label='Reference 1' // Or 'Order Number' if preferred
            reference2Label='Reference 2' // Or 'Purchase Order'
            reference1Key='orderNumber' // Matches your task object keys
            reference2Key='purchaseOrder'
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
