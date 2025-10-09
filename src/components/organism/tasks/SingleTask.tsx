'use client'
import React, { useState, useEffect } from 'react'
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from '@/components/ui/button'
// import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { ThumbsUp, ThumbsDown, Trash2, X } from 'lucide-react'
import Image from 'next/image'
import profileImage from '@/assets/dashboard/tasks/avatar.svg'
import { Share2, Filter } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useParams } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectCurrentTask,
  selectCurrentTaskLoading,
  selectCurrentTaskError
} from '@/store/modules/task/selectors'
import { getTaskByIdAsync } from '@/store/modules/task/thunks'
import { clearCurrentTask } from '@/store/modules/task/slice'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
// import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
// import onesvg from '@/assets/productDevelopment/oneDrive.svg'
// import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import SearchPopover from './popovers/SearchPopover'
import SharedLinkComponent from '../product-development/boardView/sharedLink'
import dayjs from 'dayjs'
import { updatePurchaseOrderAsync } from '@/store/modules/purchaseorder/thunks'
import { updateShipmentStatusAsync } from '@/store/modules/shipments/thunks'
import { deleteTaskAsync } from '@/store/modules/task/thunks'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

export default function SingleTask() {

  const router = useRouter()

  const { slug } = useParams()

  const dispatch = useAppDispatch()
  const task = useAppSelector(selectCurrentTask)
  const loading = useAppSelector(selectCurrentTaskLoading)
  const error = useAppSelector(selectCurrentTaskError)
  const [isProcessing, setIsProcessing] = useState(false)
  // const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)

  const handleApprove = async () => {
    if (isProcessing) return
    setIsProcessing(true)
    try {
      // Check if task type is 'Shipment' or if task has relatedShipment
      if (task?.type === 'Shipment' || task?.relatedShipment) {
        // Handle shipment task - update shipment status to 'In Transit'
        const shipmentId = typeof task?.relatedShipment === 'string' 
          ? task.relatedShipment 
          : task?.relatedShipment?._id
        if (!shipmentId) {
          throw new Error('Shipment ID not found')
        }
        
        await dispatch(updateShipmentStatusAsync({
          id: shipmentId,
          status: 'In Transit'
        })).unwrap()
        
        toast.success('Shipment approved and status updated to In Transit')
      } else if (task?.relatedOrder?._id) {
        // Handle order task - update order status to 'Confirmed'
        await dispatch(updatePurchaseOrderAsync({
          id: task?.relatedOrder._id,
          updateData: { status: 'Confirmed' }
        })).unwrap()
        
        toast.success('Order approved and status updated to Confirmed')
      } else {
        throw new Error('No related order or shipment found')
      }

      // Delete the task
      await dispatch(deleteTaskAsync(task?._id)).unwrap()

      toast.success('Task removed successfully')
      router.push('/tasks/overview') // Redirect to tasks list or wherever appropriate
    } catch (error) {
      const errorMessage =
        typeof error === 'object' && error !== null && 'message' in error
          ? (error as { message?: string }).message
          : undefined;
      toast.error(errorMessage || 'Failed to approve', {
        position: 'top-left',
        autoClose: 3000,
      });
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReject = async () => {
    if (isProcessing) return
    setIsProcessing(true)
    try {
      // Check if task type is 'Shipment' or if task has relatedShipment
      if (task?.type === 'Shipment' || task?.relatedShipment) {
        // Handle shipment task - update shipment status to 'Cancelled'
        const shipmentId = typeof task?.relatedShipment === 'string' 
          ? task.relatedShipment 
          : task?.relatedShipment?._id
        if (!shipmentId) {
          throw new Error('Shipment ID not found')
        }
        
        await dispatch(updateShipmentStatusAsync({
          id: shipmentId,
          status: 'Cancelled'
        })).unwrap()
        
        toast.success('Shipment rejected and status updated to Cancelled')
      } else if (task?.relatedOrder?._id) {
        // Handle order task - update order status to 'Rejected'
        await dispatch(updatePurchaseOrderAsync({
          id: task?.relatedOrder?._id,
          updateData: { status: 'Rejected' }
        })).unwrap()
        
        toast.success('Order rejected and status updated to Rejected')
      } else {
        throw new Error('No related order or shipment found')
      }

      // Delete the task
      await dispatch(deleteTaskAsync(task?._id)).unwrap()

      toast.success('Task removed successfully')
      router.push('/tasks/overview') // Redirect to tasks list or wherever appropriate
    } catch (error) {
      const errorMessage =
        typeof error === 'object' && error !== null && 'message' in error
          ? (error as { message?: string }).message
          : undefined;
      toast.error(errorMessage || 'Failed to reject', {
        position: 'top-left',
        autoClose: 3000,
      });
    } finally {
      setIsProcessing(false)
    }
  }


  const [activeFilters, setActiveFilters] = useState([
    { id: 'SupplierItem', name: 'Supplier Item' },
    { id: 'TaskType', name: 'Task Type' },
    { id: 'Price', name: 'Price' },
    { id: 'GrossDiscount', name: 'Gross Discount' }
  ])
  const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
  }
  useEffect(() => {
    if (slug && typeof slug === 'string') {
      console.log('Fetching task with ID:', slug)
      const result = dispatch(getTaskByIdAsync(slug))
      console.log('Dispatched getTaskByIdAsync, result:', result)
    } else {
      console.log('Invalid or missing task ID:', slug)
    }

    return () => {
      dispatch(clearCurrentTask())
    }
  }, [dispatch, slug])

  // Show loading state
  if (loading) {
    return (
      <div className='flex h-64 items-center justify-center'>
        Loading task details...
      </div>
    )
  }

  // Show error state
  if (error) {
    return (
      <div className='flex h-64 items-center justify-center text-red-500'>
        Error: {error}
      </div>
    )
  }

  // Show message if no task found
  if (!task) {
    return (
      <div className='flex h-64 items-center justify-center'>
        Task not found
      </div>
    )
  }

  return (
    <div className='tasktable rounded-lg bg-gray-50 px-2 py-4 sm:rounded-3xl sm:px-6'>
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-2xl font-semibold text-[#0A2472]'>Tasks</h1>
        {/* <div className='flex space-x-4 rounded-3xl bg-white px-4 py-1 shadow-md'>
          <Button className='bg-white px-6 py-1 rounded-full text-gray-800 hover:border'>
            Close
          </Button>
          <Button className='sideBar rounded-full px-8 py-1 text-white hover:shadow-xl  hover:bg-[#002b5c]'>
            Open
          </Button>
        </div> */}
        <Tabs
          defaultValue='close'
          className='rounded-full bg-gray-50 p-1 pb-2 shadow-lg'
        >
          <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 px-2'>
            <TabsTrigger
              value='close'
              className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              Close
            </TabsTrigger>
            <TabsTrigger
              value='open'
              className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              Open
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className='space-y-6'>
        {/* {tasks.map(task => ( */}
        <div key={task._id} className='rounded-lg shadow-sm lg:p-4'>
          <div className='mb-4 lg:flex lg:items-start lg:gap-4'>
            <Image
              src={profileImage}
              alt=''
              className='mb-4 ml-[45%] h-12 w-12 lg:mb-0 lg:ml-0'
            />
            <div className='flex-1'>
              <div className='items-center gap-x-52 text-center lg:flex'>
                <div>
                  <h2 className='font-medium'>
                    {task.assignedBy.name}
                    {/* {task.user.name} */}
                  </h2>
                  <p className='text-sm text-gray-600'>
                    {task.assignedBy.email}
                    {/* {task.user.company} */}
                  </p>
                </div>
                <div className='text-sm text-gray-600'>{task._id}</div>
                <p className='mt-2 text-sm'>
                  {task.description}
                  {/* {task.changeDescription} */}
                </p>
              </div>
            </div>
          </div>
          <div className='justify-between lg:flex'>
            <h3 className='mb-4 mt-8 text-lg font-semibold text-[#0A2472] lg:mb-0'>
              Order Line Details
            </h3>
            <div className='flex flex-col gap-3 lg:flex-row'>
              {/* <Button className='lg:flex-1 rounded-full sideBar py-6 text-white hover:bg-[#002b5c] px-6'>
                  <Search className='mr-2 h-5 w-5' />
                  Search
                </Button> */}
              <SearchPopover />
              <Popover>
                <PopoverTrigger asChild>
                  <Button className='sideBar rounded-full px-6 py-6 text-white hover:bg-[#002b5c] lg:flex-1'>
                    <Share2 className='mr-2 h-5 w-5 fill-white' />
                    share
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-[590px]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Share Drive Links</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                      // onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <SharedLinkComponent />
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />

                      {/* Action Buttons */}
                      <div
                        className='flex items-center justify-end gap-2 pt-2'
                      // onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button className='sideBar rounded-full px-6 py-6 text-white hover:bg-[#002b5c] lg:flex-1'>
                    <Filter className='mr-2 h-5 w-5 fill-white' />
                    Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='end'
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
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Item
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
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
                          Supplier Item
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Supplier Item'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Quantity
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Quantity'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Delivery
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Delivery'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Gross Discount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Gross Discount'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Price
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Price'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Task Type
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Task Type'
                        />
                      </div>

                      {/* Active Filters */}
                      {activeFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine}
                            alt=''
                            className='mb-4 h-1 w-full text-gray-800'
                          />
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
                          <Image
                            src={HorizrontalLine}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button className='sideBar rounded-lg px-6 py-2 text-white'>
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className='mt-4 rounded-3xl bg-white p-2 lg:p-8'>
            <div className='mb-4'>
              {/* <div className='sideBar bg-[#001F3F] mb-4 rounded-lg p-2 sm:rounded-full sm:p-6 sm:py-6'>
                  <nav className='element flex items-center justify-between gap-6 overflow-scroll text-sm text-white sm:gap-0'>
                    <span className='w-1/6'>Item</span>
                    <span className='w-1/6 sm:pl-12'>Supplier Item</span>
                    <span className='w-1/6'>Quantity</span>
                    <span className='w-1/6'>Delivery</span>
                    <span className='w-1/6'>Gross Discount</span>
                    <span className='w-1/6 sm:pl-20'>Price</span>
                    <span className='w-1/6 sm:pl-20'>Task Type</span>
                  </nav>
                </div> */}
              <div className='element overflow-x-auto'>
                <Table>
                  <TableHeader className=''>
                    <TableRow className='element sideBar rounded-full px-2 hover:bg-[#0A2472]'>
                      <TableHead className='rounded-l-full py-3 text-left font-medium text-white'>
                        Item
                      </TableHead>
                      <TableHead className='py-3 text-left font-medium text-white'>
                        Supplier Item
                      </TableHead>
                      <TableHead className='py-3 text-left font-medium text-white'>
                        Quantity
                      </TableHead>
                      <TableHead className='py-3 text-left font-medium text-white'>
                        Delivery
                      </TableHead>
                      <TableHead className='py-3 text-left font-medium text-white'>
                        Gross Discount
                      </TableHead>
                      <TableHead className='py-3 text-left font-medium text-white'>
                        Price
                      </TableHead>
                      <TableHead className='rounded-r-full py-3 text-left font-medium text-white'>
                        Task Type
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className='element'>
                    <TableRow>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/6' */}
                        <div>
                          {task.assignedBy?.name}
                          <div className='mt-1 text-sm text-gray-500'>
                            {task.relatedOrder?.lines?.[0].item?.name}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/7 pl-8' */}
                        {task.relatedOrder?.lines?.[0].item?.supplierItemNumber}
                        asdas
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/7 ' */}
                        {
                          task.relatedOrder?.lines?.[0].deliverySchedule?.[0]
                            .quantity
                        }{' '}
                        Piece
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/7' */}
                        {dayjs(task.relatedOrder?.lines?.[0].deliverySchedule?.[0]
                          .date).format(
                            'DD MMM YYYY'
                          )}
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/6' */}
                        {task.relatedOrder?.lines?.[0].prices.discountPercentage}
                        %
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* No change, was empty */}
                        {
                          task.relatedOrder?.lines?.[0].prices
                            .priceInTransactionCurrency.value
                        }
                      </TableCell>
                      <TableCell className='text-left'>
                        {' '}
                        {/* Removed 'w-1/7' */}
                        {task.relatedOrder?.orderType}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
            {task._id != '98-000000-003' ? (
              <div className='mb-2 flex items-center gap-1 border-t-2 pt-6'>
                <Button
                  variant='ghost'
                  className='rounded-full px-6 text-green-500 hover:bg-green-100 hover:text-green-600'
                  onClick={handleApprove}
                  disabled={isProcessing}
                >
                  <ThumbsUp className='mr-2 h-5 w-5' />
                  Approve
                </Button>
                <Button
                  variant='ghost'
                  className='rounded-full px-6 text-red-500 hover:bg-red-100 hover:text-red-600'
                  onClick={handleReject}
                  disabled={isProcessing}
                >
                  <ThumbsDown className='mr-2 h-5 w-5' />
                  Reject
                </Button>
              </div>
            ) : (
              <div>
                <div className='mb-4'>
                  <label>Type Your Message Here</label>
                  <input
                    placeholder='Of Course, No Problem'
                    className='mb-4 w-full border-b-2 text-sm outline-none'
                  />
                </div>
                <div className='flex gap-2'>
                  <Button className='sideBar rounded-full px-4 py-2 text-sm text-white'>
                    Save & Close
                  </Button>
                  <Button className='sideBar rounded-full px-4 py-2 text-sm text-white'>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* <div>
              <input 
                placeholder="Type Your Message Here"
                className="mb-4 border-gray-300 text-sm"
              />
              <div className="flex gap-2">
                <Button className="bg-[#0A2472] text-white text-sm px-4 py-2">Save & Close</Button>
                <Button variant="outline" className="text-[#0A2472] border-[#0A2472] text-sm px-4 py-2">Close</Button>
              </div>
            </div> */}
        </div>
        {/* ))} */}
      </div>
    </div>
  )
}
