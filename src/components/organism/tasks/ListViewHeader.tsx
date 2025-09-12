'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ChevronDown,
  // ArrowLeftRight,
  AudioLines,
  ChevronRight,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  PenSquare,
  Plus,
  Search,
  Share2,
  // Table2,
  Trash2,
  X
} from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import Image from 'next/image'
import { useState } from 'react'
import ImportButton from '../Import'
import ExportButton from '../Export'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser, selectUsers } from '@/store/modules/user/selectors'
import { fetchUsersByCompanyAsync } from '@/store/modules/user/thunks'
import { getAllPurchaseOrdersAsync } from '@/store/modules/purchaseorder/thunks'
import {
  selectPurchaseOrders,
  selectPurchaseOrdersLoading,
  selectHasFetchedOrders
} from '@/store/modules/purchaseorder/selectors'
import type { PurchaseOrder } from '@/store/modules/purchaseorder/types' // If types are in a separate file; adjust path if needed
import { createTaskAsync } from '@/store/modules/task/thunks'
import { selectTaskCreateLoading } from '@/store/modules/task/selectors'
import { TaskSummary } from '@/store/modules/task/types'
// import { useAppDispatch, useAppSelector } from "@/store/hooks"
// import { getTasksAsync } from "@/store/modules/task/thunks"
// import { selectTasks, selectTasksLoading, selectTasksError } from "@/store/modules/task/selectors"

// import { useCallback } from "react"

export default function TaskListViewHeader() {
  const { filterState, updateFilter, clearAllFilters, filteredTasks } = useTaskFilter()
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectUser)
  const companyUsers = useAppSelector(selectUsers)
  const orders = useAppSelector(selectPurchaseOrders)
  const hasFetchedOrders = useAppSelector(selectHasFetchedOrders)

  const ordersLoading = useAppSelector(selectPurchaseOrdersLoading)
  const createLoading = useAppSelector(selectTaskCreateLoading)
  // const createError = useAppSelector(selectTaskCreateError);

  // const dispatch = useAppDispatch()
  // const tasks = useAppSelector(selectTasks)
  // const loading = useAppSelector(selectTasksLoading)
  // const error = useAppSelector(selectTasksError)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isPromotionPopoverOpen, setIsPromotionPopoverOpen] = useState(false)
  type AdvancedFilterKeys =
    | 'selectType'
    | 'reference1'
    | 'reference2'
    | 'containerNr'
    | 'blNumber'
    | 'status'

  const [columns, setColumns] = useState([
    { id: 'CreatedBy', name: 'Created By', visible: true },
    { id: 'Assigned', name: 'Assigned By', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'TaskType', name: 'Task Type', visible: true },
    { id: 'CreatedAt', name: 'Created At', visible: true },
    { id: 'Date', name: 'Due Date', visible: true },
    { id: 'Priority', name: 'Priority', visible: true }
  ])

  const [activeFilters, setActiveFilters] = useState([
    { id: 'STATUS', name: 'STATUS' },
    { id: 'REFERENCE1', name: 'REFERENCE 1' },
    { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'CONTAINER', name: 'CONTAINER Nr' }
  ])

  const [advancedFilters, setAdvancedFilters] = useState({
    selectType: filterState.selectType,
    reference1: filterState.reference1,
    reference2: filterState.reference2,
    // containerNr: filterState.containerNr,
    blNumber: filterState.blNumber,
    status: filterState.status
  } as Record<AdvancedFilterKeys, string>)

  const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  }

  // const clearAllFilters = () => {
  //   setActiveFilters([])
  // }

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(
      columns.map(col =>
        col.id === columnId ? { ...col, visible: !col.visible } : col
      )
    )
  }

  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
        name: newColumnName,
        visible: true
      }
      setColumns([...columns, newColumn])
      setNewColumnName('')
      setShowAddInput(false)
    }
  }

  const removeColumn = (columnId: string) => {
    setColumns(columns.filter(col => col.id !== columnId))
  }

  useEffect(() => {
    if (currentUser?.companyId && companyUsers.length === 0) {
      dispatch(fetchUsersByCompanyAsync(currentUser.companyId))
    }
  }, [dispatch, currentUser?.companyId, companyUsers.length])
  useEffect(() => {
    // Only fetch if we have a company ID, not currently loading, and haven't fetched orders yet
    if (currentUser?.companyId && !ordersLoading && orders.length === 0 && !hasFetchedOrders) {
      dispatch(
        getAllPurchaseOrdersAsync({
          page: 1,
          limit: 100
        })
      )
    }
  }, [dispatch, currentUser?.companyId, ordersLoading, orders.length, hasFetchedOrders]) // eslint-disable-next-line react-hooks/exhaustive-deps

  useEffect(() => {
    setActiveFilters(filterState.activeFilters)
  }, [filterState.activeFilters])
  const [taskForm, setTaskForm] = useState({
    orderId: '',
    assignedTo: '',
    reference1: '',
    reference2: '',
    taskType: '',
    createdAt: new Date().toISOString().split('T')[0], // Default to today's date in yyyy-mm-dd format
    dueDate: '',
    priority: ''
  })

  const handleFormChange = (field: keyof typeof taskForm, value: string) => {
    setTaskForm(prev => ({ ...prev, [field]: value }))
  }

const handleCreateTask = async () => {
  if (!taskForm.orderId) {
    alert('Please select an order ID');
    return;
  }

  if (!taskForm.assignedTo) {
    alert('Please select someone to assign the task to');
    return;
  }

  try {
    const result = await dispatch(createTaskAsync({
      orderId: taskForm.orderId,
      taskData: {
        title: taskForm.taskType || 'New Task',
        description: '', // Add appropriate description field if needed
        assignedToId: taskForm.assignedTo, // Pass as ID string
        assignedById: currentUser?.id || '', // Pass as ID string
        reference1: taskForm.reference1,
        reference2: taskForm.reference2,
        type: taskForm.taskType,
        dueDate: taskForm.dueDate ? new Date(taskForm.dueDate).toISOString() : undefined,
        priority: taskForm.priority as 'p1' | 'p2' | 'p3',
      }
    })).unwrap();

    console.log('Task created successfully:', result);
    setIsPopoverOpen(false);
    
    // Reset form
    setTaskForm({
      orderId: '',
      assignedTo: '',
      reference1: '',
      reference2: '',
      taskType: '',
      createdAt: new Date().toISOString().split('T')[0],
      dueDate: '',
      priority: ''
    });
    
  } catch (error) {
    console.error('Failed to create task:', error);
  }
};

const taskHeaders: Array<{ key: keyof TaskSummary; label: string }> = [
    { key: '_id', label: '_id' },
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'assignedBy', label: 'Assigned By' },
    { key: 'reference1', label: 'Reference 1' },
    { key: 'reference2', label: 'Reference 2' },
    { key: 'orderNumber', label: 'Order Number' },
    { key: 'purchaseOrder', label: 'Purchase Order' },
    { key: 'type', label: 'Type' },
    { key: 'createdAt', label: 'Created At' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'relatedOrder', label: 'Related Order' },
  ]

  // In the fetchTasks function
  // const fetchTasks = useCallback(() => {
  //   console.log('Fetching tasks...');
  //   dispatch(getTasksAsync({
  //     page: 1,
  //     limit: 100,
  //   }))
  //     .unwrap()
  //     .then(result => {
  //       console.log('Tasks fetched successfully:', result);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching tasks:', error);
  //     });
  // }, [dispatch])

  // Remove the useCallback and replace with this useEffect
  // useEffect(() => {
  //   console.log('Fetching tasks...');
  //   dispatch(getTasksAsync({
  //     page: 1,
  //     limit: 100,
  //   }))
  //     .unwrap()
  //     .then(result => {
  //       console.log('Tasks fetched successfully:', result);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching tasks:', error);
  //     });
  // }, [dispatch]); // Only dispatch as dependency

  return (
    <>
      <div className='sideBar relative space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        {/* {loading && <div>Loading tasks...</div>} */}
        {/* Top Navigation Bar */}
        <div className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          {/* Left Section - Main Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            {/* First Group */}
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0' />
                <span className='truncate'>Task - Dashboard</span>
              </Button>

              <Popover
                open={isColumnPopoverOpen}
                onOpenChange={setIsColumnPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white sm:flex-shrink min-[640px]:w-auto min-[640px]:min-w-[120px] xl:flex-grow-0'
                  >
                    <span className='truncate'>Select Columns</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='start'
                >
                  <div className='p-4'>
                    <div className='mb-4 flex items-center justify-between'>
                      <h3 className='font-semibold'>Displayed columns</h3>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='h-6 w-6 rounded-full'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        <X className='h-4 w-4 text-[#012F53]' />
                      </Button>
                    </div>
                    <div className='space-y-2'>
                      {columns.map(column => (
                        <div key={column.id}>
                          <div className='mb-1 h-1 w-full rounded bg-gray-300'></div>
                          <div
                            key={column.id}
                            className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                            onClick={() => toggleColumnVisibility(column.id)}
                          >
                            <GripVertical className='h-4 w-4' />
                            <Label
                              className={`flex-1 cursor-pointer text-sm font-medium ${
                                column.visible
                                  ? 'text-[#012F53]'
                                  : 'text-gray-500'
                              }`}
                            >
                              {column.name}
                            </Label>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-6 w-6 hover:bg-red-100'
                              onClick={e => {
                                e.stopPropagation()
                                removeColumn(column.id)
                              }}
                            >
                              <X className='h-3 w-3 text-[#012F53]' />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <div className='pt-2'>
                        {showAddInput ? (
                          <div className='flex gap-3'>
                            <input
                              value={newColumnName}
                              onChange={e => setNewColumnName(e.target.value)}
                              placeholder='Enter column name'
                              className='rounded-md bg-white px-2 text-sm'
                            />
                            <Button
                              size='sm'
                              onClick={addNewColumn}
                              disabled={!newColumnName.trim()}
                            >
                              <Plus className='h-3 w-3' />
                            </Button>
                            <Button
                              size='sm'
                              variant='outline'
                              onClick={() => {
                                setShowAddInput(false)
                                setNewColumnName('')
                              }}
                            >
                              <X className='h-3 w-3' />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant='outline'
                            className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
                            onClick={() => setShowAddInput(true)}
                          >
                            <div className='flex items-center gap-2'>
                              <Plus className='h-4 w-4' />
                              <span>Add column</span>
                            </div>
                            <ChevronRight className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                      <div className='flex justify-end gap-1 pt-6'>
                        <Button
                          size='sm'
                          className='rounded-full border-gray-300 bg-white px-6 py-2 text-gray-700 hover:shadow-none'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size='sm'
                          className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Apply Filter
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Second Group */}
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white min-[640px]:w-auto min-[640px]:min-w-[100px] xl:flex-shrink xl:flex-grow-0'
                  >
                    <PenSquare className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Add Task</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Add Task</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        <X className='h-4 w-4' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      {/* <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created By
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Created By'
                        />
                      </div> */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Order ID
                        </Label>
                        <Select
                          value={taskForm.orderId}
                          onValueChange={value =>
                            handleFormChange('orderId', value)
                          }
                        >
                          <SelectTrigger className='w-full rounded-lg bg-white'>
                            <SelectValue placeholder='Select order ID' />
                          </SelectTrigger>
                          <SelectContent className='productdevelopmentpopup'>
                            {ordersLoading ? (
                              <SelectItem value='' disabled>
                                Loading tasks...
                              </SelectItem>
                            ) : orders && orders.length > 0 ? (
                              orders.map((order: PurchaseOrder) => (
                                <SelectItem key={order._id} value={order._id}>
                                  {order.purchaseOrderNumber || order._id}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem value='' disabled>
                                No orders available
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Assigned To
                        </Label>
                        <Select
                          value={taskForm.assignedTo}
                          onValueChange={value =>
                            handleFormChange('assignedTo', value)
                          }
                        >
                          <SelectTrigger className='w-full rounded-lg bg-white'>
                            <SelectValue placeholder='Select user to assign' />
                          </SelectTrigger>
                          <SelectContent className='productdevelopmentpopup'>
                            {companyUsers
                              .filter(user => user.id !== currentUser?.id)
                              .map(user => (
                                <SelectItem key={user.id} value={user.id}>
                                  {user.name}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {/*optional*/}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={taskForm.reference1}
                          onChange={e =>
                            handleFormChange('reference1', e.target.value)
                          }
                        />
                      </div>

                      {/*optional*/}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          type='text '
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                          value={taskForm.reference2}
                          onChange={e =>
                            handleFormChange('reference2', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Task Type
                        </Label>
                        <input
                          type='text'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Task Type'
                          value={taskForm.taskType}
                          onChange={e =>
                            handleFormChange('taskType', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created At
                        </Label>
                        <input
                          type='date'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Created At'
                          value={taskForm.createdAt}
                          onChange={e =>
                            handleFormChange('createdAt', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Due Date
                        </Label>
                        <input
                          type='date'
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Due Date'
                          value={taskForm.dueDate}
                          onChange={e =>
                            handleFormChange('dueDate', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Priority
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Priority'
                          value={taskForm.priority}
                          onChange={e =>
                            handleFormChange('priority', e.target.value)
                          }
                        />
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300'></div>
                      <div className='flex items-center justify-between pt-0'>
                        <Button
                          className='sideBar w-full rounded-lg px-6 py-2 text-white'
                          onClick={handleCreateTask}
                          disabled={createLoading}
                        >
                          {createLoading ? 'Creating...' : 'Save & Continue'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Select
                value={filterState.priority}
                onValueChange={value => updateFilter('priority', value)}
              >
                <SelectTrigger
                  aria-label='Filter By Priority'
                  className='flex h-10 w-full items-center justify-between bg-white min-[640px]:w-[140px] xl:flex-shrink xl:flex-grow-0'
                >
                  <div className='flex items-center gap-2'>
                    <span className='truncate'>Filter By Priority</span>
                  </div>
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
                  <SelectItem value='cat1'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#19A600]' />{' '}
                      Low
                    </div>
                  </SelectItem>
                  <SelectItem value='cat2'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#D97E00]' />
                      Medium
                    </div>
                  </SelectItem>
                  <SelectItem value='cat3'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 w-4 fill-current text-[#BD0000]' />
                      High
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Right Section - Action Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:ml-auto sm:flex-shrink-0 min-[640px]:flex-row'>
            {/* Search and Pagination Group */}
            <div className='flex gap-2 overflow-x-auto'>
              <Button
                aria-label='search'
                variant='ghost'
                size='icon'
                className='h-10 w-10 flex-shrink-0 bg-white hover:bg-gray-50'
              >
                <Search className='h-4 w-4' />
              </Button>
              <Select defaultValue='100'>
                <SelectTrigger
                  aria-label='select page'
                  className='h-10 w-full bg-white text-sm font-medium min-[640px]:w-[120px] xl:flex-shrink xl:flex-grow-0'
                >
                  <div className='flex w-full items-center justify-between'>
                    <span className='truncate'>100 Per Page</span>
                  </div>
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Filter and Share Group */}
            <div className='flex gap-2 overflow-x-auto'>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white min-[640px]:w-auto min-[640px]:min-w-[80px] xl:flex-shrink xl:flex-grow-0'
                  >
                    <Filter className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Filter</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Advanced Filters</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-600'
                      >
                        + Add More Filters
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Type
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='name1'>
                              Supplier Name 1
                            </SelectItem>
                            <SelectItem value='name2'>
                              Supplier Name 2
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={advancedFilters.reference1}
                          onChange={e =>
                            setAdvancedFilters({
                              ...advancedFilters,
                              reference1: e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          CONTAINER Nr
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CONTAINER Nr'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          BL NUMBER
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BL NUMBER'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          STATUS
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter STATUS'
                          value={advancedFilters.status}
                          onChange={e =>
                            setAdvancedFilters({
                              ...advancedFilters,
                              status: e.target.value
                            })
                          }
                        />
                      </div>
                      {activeFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='h-1 w-full rounded bg-gray-300'></div>
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeFilter(filter.id)}
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300'></div>
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>

                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={() => {
                            // Only update filters for keys that exist in filterState
                            ;(
                              Object.entries(advancedFilters) as [
                                AdvancedFilterKeys,
                                string
                              ][]
                            )
                              .filter(([key]) => key in filterState)
                              .forEach(([key, value]) => {
                                updateFilter(
                                  key as keyof typeof filterState,
                                  value
                                )
                              })
                            setIsPopoverOpen(false) // Close the filter popover
                          }}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Popover
                open={isSharePopoverOpen}
                onOpenChange={setIsSharePopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white min-[640px]:w-auto min-[640px]:min-w-[80px] xl:flex-shrink xl:flex-grow-0'
                  >
                    <Share2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Share</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Share Drive Links</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Drive
                        </Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue></SelectValue>
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={googlesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={onesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={dropboxsvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300'></div>
                      <div
                        className='flex items-center justify-end gap-2 pt-2'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Popover
                open={isMenuPopoverOpen}
                onOpenChange={setIsMenuPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-10 flex-shrink-0 bg-white'
                  >
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Customize</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsMenuPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          TITLE
                        </Label>
                        <input
                          className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                          placeholder='My Reminders'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW TAB
                        </Label>
                        {[
                          'By Events',
                          'With Dates',
                          'Assigned by Me',
                          'By Type',
                          'By Location',
                          'By REFERENCE 1',
                          'By REFERENCE 2'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY REFERENCES
                        </Label>
                        {['By Material', 'By CONTAINER Nr', 'By BL NUMBER'].map(
                          (val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY Columns
                        </Label>
                        {[
                          'By ETD/POL',
                          'By ETA/POD',
                          'By RECIPIENT',
                          'By CARRIER'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300'></div>
                      <div className='flex items-center justify-end pt-0'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsMenuPopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between'>
          {/* Left Section */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <Tabs
              value={filterState.status || 'open'} // Use filterState.status, default to 'open'
              onValueChange={value => updateFilter('status', value)} // Update filter state on tab change
              defaultValue='open'
              className='w-full rounded-full bg-gray-50 pb-1 shadow-lg sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[150px]'
            >
              <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 px-2'>
                <TabsTrigger
                  value='close'
                  className='rounded-full px-4 py-2 text-sm data-[state=active]:bg-[#012f53] data-[state=active]:text-white sm:px-8'
                >
                  Close
                </TabsTrigger>
                <TabsTrigger
                  value='open'
                  className='rounded-full px-4 py-2 text-sm data-[state=active]:bg-[#012f53] data-[state=active]:text-white sm:px-8'
                >
                  Open
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className='relative w-full min-[640px]:w-[150px] xl:flex-shrink xl:flex-grow-0'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                placeholder='Search by keyword'
                className='h-10 w-full rounded-3xl bg-white pl-9 pr-4 text-sm'
                value={filterState.searchKeyword}
                onChange={e => updateFilter('searchKeyword', e.target.value)}
              />
            </div>

            <Select defaultValue='us'>
              <SelectTrigger
                aria-label='select country'
                className='w-full rounded-3xl bg-white min-[640px]:w-[130px] xl:flex-shrink xl:flex-grow-0'
              >
                <SelectValue></SelectValue>
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup'>
                <SelectItem value='us'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-3 w-4 fill-current' />
                    United State
                  </div>
                </SelectItem>
                <SelectItem value='ch'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-3 w-4 fill-current' />
                    China
                  </div>
                </SelectItem>
                <SelectItem value='ca'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-3 w-4 fill-current' />
                    Canada
                  </div>
                </SelectItem>
                <SelectItem value='gr'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-3 w-4 fill-current' />
                    Germany
                  </div>
                </SelectItem>
                <SelectItem value='uk'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-3 w-4 fill-current' />
                    United Kingdom
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {/* <Button
              variant='outline'
              className='h-10 w-full gap-2 bg-white text-sm font-medium hover:bg-gray-50 min-[640px]:w-auto min-[640px]:min-w-[140px] xl:flex-shrink xl:flex-grow-0'
            >
              <span className='truncate'>Promotion/NOOS</span>
              <ArrowLeftRight className='h-3.5 w-3.5 flex-shrink-0' />
            </Button> */}
            <Popover
              open={isPromotionPopoverOpen}
              onOpenChange={setIsPromotionPopoverOpen}
            >
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 min-[640px]:w-auto min-[640px]:min-w-[140px] xl:flex-shrink xl:flex-grow-0'
                >
                  <span className='truncate'>Promotion/NOOS</span>
                  <ChevronDown className='h-4 w-4 flex-shrink-0' />{' '}
                  {/* Changed icon to ChevronDown for dropdown feel */}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                align='center'
              >
                <div className='p-4'>
                  <div className='mb-6 flex items-center justify-between'>
                    <h3 className='font-semibold'>Filter By Promotion</h3>
                    <Button
                      variant='link'
                      className='h-auto p-0 text-sm text-blue-950'
                      onClick={() => setIsPromotionPopoverOpen(false)}
                    >
                      <X />
                    </Button>
                  </div>
                  <div className='space-y-4'>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Select
                      </Label>
                      <Select
                      // value={filterState.promotion || ''} {/* Assume 'promotion' in filterState; replace with advancedFilters.promotion if using local state */}
                      // onValueChange={value => updateFilter('promotion', value)} {/* Update context */}
                      >
                        <SelectTrigger className='rounded-lg bg-white'>
                          <SelectValue placeholder='Select' />
                        </SelectTrigger>
                        <SelectContent className=''>
                          <SelectItem value='promotion'>Promotion</SelectItem>
                          <SelectItem value='noos'>NOOS</SelectItem>
                          {/* Add more options if needed, based on your domain */}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='h-1 w-full rounded bg-gray-300' />{' '}
                    {/* The center line (divider) */}
                    <div className='flex items-center justify-end gap-4 pt-2'>
                      {' '}
                      {/* Buttons side by side */}
                      <Button
                        size='sm'
                        className='rounded-full border-gray-300 bg-white px-6 py-2 text-gray-700 hover:shadow-none'
                        onClick={() => setIsPromotionPopoverOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        size='sm'
                        className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                        onClick={() => {
                          // Optionally apply logic here; context is already updated via onValueChange
                          setIsPromotionPopoverOpen(false)
                        }}
                      >
                        Apply Filter
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Right Section */}
          <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0 min-[640px]:justify-end'>
            <ImportButton />
            <ExportButton<TaskSummary>
              data={filteredTasks || []}
              headers={taskHeaders}
              fileName='tasks_export.csv'
              disabled={!filteredTasks || filteredTasks.length === 0}
            />
            {/* <ExportButton /> */}
          </div>
        </div>
      </div>
    </>
  )
}
