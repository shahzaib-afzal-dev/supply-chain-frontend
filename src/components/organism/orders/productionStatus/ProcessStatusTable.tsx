'use client'
// import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useRouter } from 'next/navigation'
import { Flag, SquarePen } from 'lucide-react'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useOrderFilter } from '@/contexts/OrderFilterContext'
import dayjs from 'dayjs'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { toast } from 'react-toastify'
import {
  updatePurchaseOrderAsync,
  deletePurchaseOrderAsync
} from '@/store/modules/purchaseorder/thunks'
import MenuPopover from '../../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types'
import OrderDetailModal from '@/components/molecules/orders/OrderDetailModal'
import { Loader2 } from 'lucide-react'
import ReactCountryFlag from 'react-country-flag'
import { Button } from '@/components/ui/button'
import { MoreHorizontal } from 'lucide-react'
import { isParty } from '@/store/modules/purchaseorder/types'

interface OrderLoadingState {
  [key: string]: boolean
}
interface ProcessStatusProps {
  title: string
}
export default function ProcessStatus({ title }: ProcessStatusProps) {
  const [orderModalOpen, setOrderModalOpen] = useState(false)
  // const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder>()
  const { filteredOrders } = useOrderFilter()
  const router = useRouter()
  const User = useAppSelector(selectUser)
  const dispatch = useAppDispatch()
  // const [priorityDialogOpen, setPriorityDialogOpen] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder>()
  // const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)
  // const [menuPopoverOpen, setMenuPopoverOpen] = useState<string | null>(null)
  const [menuPopoverOpenId, setMenuPopoverOpenId] = useState<string | null>(
    null
  )
  const [loadingOrders, setLoadingOrders] = useState<OrderLoadingState>({})


  const handleOrderUpdate = async (updatedOrder: PurchaseOrder) => {
    // Check if _id exists before dispatching
    if (!updatedOrder._id) {
      toast.error('Order ID is missing', {
        autoClose: 3000,
        position: 'top-right'
      })
      return
    }

    setLoadingOrders(prev => ({ ...prev, [updatedOrder._id]: true }))
    try {
      // Dispatch the update to the store
      await dispatch(
        updatePurchaseOrderAsync({
          id: updatedOrder._id,
          updateData: {
            priority: updatedOrder.priority,
            status: updatedOrder.status
          }
        })
      ).unwrap()

      // Update the selectedOrder state to reflect the change
      setSelectedOrder(updatedOrder)

      // Show success message
      toast.success('Order updated successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
    } catch (error: unknown) {
      // Handle error
      let errorMessage = 'Failed to update order. Please try again.'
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
      // Clear loading state for this order
      setLoadingOrders(prev => ({ ...prev, [updatedOrder._id]: false }))
    }
  }

  const handleDeleteOrder = (order: PurchaseOrder) => {
    setSelectedOrder(order)
    setDeleteConfirmOpen(true)
  }

  const confirmDelete = async () => {
    if (!selectedOrder?._id) return

    setLoadingOrders(prev => ({ ...prev, [selectedOrder._id]: true }))
    setDeleting(true)
    try {
      await dispatch(deletePurchaseOrderAsync(selectedOrder._id)).unwrap()

      toast.success('Order deleted successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
      setDeleteConfirmOpen(false)
      setSelectedOrder(undefined)

      // Optionally refresh the orders list
      // You might need to dispatch getAllPurchaseOrdersAsync here if needed
    } catch (error: unknown) {
      let errorMessage = 'Failed to delete order. Please try again.'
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
      setLoadingOrders(prev => ({ ...prev, [selectedOrder._id]: false }))
      setDeleting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Issued':
        return 'bg-gray-100 text-gray-700'
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-700'
      case 'Confirmed':
        return 'bg-blue-100 text-blue-700'
      case 'Rejected':
        return 'bg-red-100 text-red-700'
      case 'Completed':
        return 'bg-green-100 text-green-700'
      case 'Cancelled':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-yellow-100 text-yellow-700'
    }
  }

  // Filter based on title (adapt as needed; example logic)
  const ordersToDisplay = filteredOrders.filter(order => {
    if (title === 'Transit') return order.logisticalStatus === 'Open'
    if (title === 'Under Production Pre booked Cargo Ready Soon')
      return order.status === 'Issued' // Example
    if (title === 'Under Production Not Shipped Yet')
      return order.logisticalStatus === 'Open' && order.status !== 'Issued' // Example
    return true // Default: all
  })

  // Country to flag map (expand as needed)

  return (
    <div className='mx-auto w-full p-1 lg:py-3'>
      <div className='my-4 flex flex-col items-center justify-between lg:-mb-6 lg:flex-row'>
        <h1 className='text-2xl font-bold text-[#012f53]'></h1>
        <Tabs
          defaultValue='process'
          className='w-[300px] rounded-full p-1 shadow-lg'
        >
          <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 p-1'>
            <TabsTrigger
              value='process'
              className='rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              PROCESS STATUS
            </TabsTrigger>
            <TabsTrigger
              value='shipment'
              className='rounded-full px-6 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              SHIPMENT STATUS
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className='element overflow-scroll rounded-xl lg:overflow-y-hidden lg:overflow-x-scroll'>
        {title && (
          <div
            className={`w-fit rounded-lg pb-5 lg:-mb-4 ${title == 'Transit' ? 'itemsPending' : title == 'Under Production Pre booked Cargo Ready Soon' ? 'itemUnderApproval' : 'itemProcessed'} px-4 py-2`}
          >
            <span className='font-medium text-white'>{title}</span>
          </div>
        )}
        <table className='w-full border border-gray-200'>
          <thead>
            <tr className='sideBar text-center text-white'>
              <th className='rounded-l-2xl p-4 text-center font-medium'>
                CREATED BY
              </th>
              <th className='whitespace-nowrap p-4 text-center font-medium'>
                ASSIGNED TO
              </th>
              <th className='whitespace-nowrap p-4 text-center font-medium'>
                REFERENCE 1
              </th>
              <th className='w-[30%] whitespace-nowrap p-4 text-center font-medium'>
                REFERENCE 2
              </th>
              <th className='p-4 text-center font-medium'>STATUS</th>
              <th className='p-4 text-center font-medium'>
                <div className='ml-4 flex items-center gap-2'>
                  RECIPIENT
                  <span className='text-red-500'>↑</span>
                </div>
              </th>
              <th className='p-4 text-center font-medium'>CARRIER</th>
              <th className='p-4 text-center font-medium'>BRAND</th>
              <th className='p-4 text-center font-medium'>PRIORITY</th>
              <th className='rounded-r-2xl p-4 text-center font-medium'>
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            {ordersToDisplay.map((order, index) => {
              // Normalize flags inside the map
              const normalizedBuyerFlag = order.buyerParty?.flag?.toUpperCase() || 'UN';
              console.log('flag: ', normalizedBuyerFlag)

              const normalizedSupplierFlag = order.supplierParty?.flag?.toUpperCase() || 'UN';

              return (
                <tr
                  key={order._id}
                  className={`${index % 2 === 0 ? 'bg-[#FDE2FD80]' : 'bg-[#00C8FF0D]'} text-center text-sm hover:cursor-pointer relative`}
                  onClick={() => !loadingOrders[order._id!] && router.push(`/orders/${order._id}`, { scroll: false })}
                >
                  {loadingOrders[order._id!] ? (
                    <td colSpan={10} className="py-4">
                      <div className="flex items-center justify-center bg-white bg-opacity-70 h-full">
                        <Loader2 className='h-6 w-6 animate-spin text-[#1B2559]' />
                      </div>
                    </td>
                  ) : (
                    <>
                      <td className='p-4'>
                        <div className='flex items-center gap-4'>
                          <SquarePen className='h-4 w-4' />
                          <div className='flex items-center gap-2'>
                            <Avatar className='h-8 w-8'>
                              <AvatarImage src='https://avatar.iran.liara.run/public/86' />
                            </Avatar>
                            <div className='flex flex-col whitespace-nowrap text-start'>
                              <span className='text-sm font-medium'>{isParty(order.createdBy) ? order.createdBy.name : order.createdBy || 'N/A'}</span>
                              <span className='text-xs text-muted-foreground'>Ocean Electronic</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className='px-4 py-1'>
                        <div className='flex items-center gap-2'>
                          <Avatar className='h-8 w-8'>
                            <AvatarImage src='https://avatar.iran.liara.run/public/68' />
                          </Avatar>
                          <div className='flex flex-col whitespace-nowrap text-start'>
                            <span className='text-sm font-medium'>{isParty(order.supplierId) ? order.supplierId.name : order.supplierId || 'N/A'}</span>
                          </div>
                        </div>
                      </td>
                      <td className='px-4 py-1'>{order.reference1}</td>
                      <td className='px-4 py-1'>
                        <div className='whitespace-nowrap'>
                          <div className='text-gray-600'>{order.reference2 || 'N/A'}</div>
                          <div className='text-sm text-gray-500'>{order.lines?.[0]?.item?.number || 'N/A'}</div>
                          <div className='text-gray-600'>{order.lines?.[0]?.item?.name || 'N/A'}</div>
                        </div>
                      </td>
                      <td className='px-4'>
                        <div className='space-y-2 whitespace-nowrap'>
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${getStatusColor(order.status)}`}
                          >
                            • {order.status}
                          </span>
                          <br />
                          <span className='text-sm text-gray-500'>{dayjs(order.createdAt).format('DD MMM YYYY')}</span>
                        </div>
                      </td>
                      <td className='px-4'>
                        <div className='flex items-center gap-2'>
                          <div className='flex items-center gap-1'>
                            <ReactCountryFlag
                              countryCode={normalizedSupplierFlag}
                              svg
                              style={{ width: '24px', height: '16px', borderRadius: '2px' }}
                              title={`${normalizedSupplierFlag} flag`}
                              aria-label={`${normalizedSupplierFlag} flag`}
                            />
                            <span className='text-gray-600'>{order.supplierParty.flag}</span>
                          </div>
                          
                          <span className='mx-2 text-gray-400'>→</span>
                          

                          <div className='flex items-center gap-1'>
                            <ReactCountryFlag
                              countryCode={normalizedBuyerFlag}
                              svg
                              style={{ width: '24px', height: '16px', borderRadius: '2px' }}
                              title={`${normalizedBuyerFlag} flag`}
                              aria-label={`${normalizedBuyerFlag} flag`}
                            />
                            <span className='text-gray-600'>{order.buyerParty?.flag}</span>
                          </div>
                        </div>
                      </td>
                      <td className='px-4'>
                        <div className='flex items-center justify-center'>
                          <span className='text-gray-600'>{order.carrier || 'N/A'}</span>
                        </div>
                      </td>
                      <td className='px-4'>{order.brand || 'N/A'}</td>
                      <td className='px-4'>
                        <Badge
                          variant='secondary'
                          className={cn(
                            'flex h-6 w-12 gap-1 rounded-sm',
                            order.priority === 'p1'
                              ? 'border-red-400 bg-red-100 text-red-700'
                              : order.priority === 'p2'
                                ? 'border-orange-400 bg-orange-100 text-orange-700'
                                : 'border-blue-400 bg-blue-100 text-blue-700'
                          )}
                        >
                          <Flag size={12} className='fill-current' />
                          {order.priority.toUpperCase()}
                        </Badge>
                      </td>
                      <td className='px-4'>
                        <MenuPopover
                          trigger={
                            <Button
                              onClick={e => {
                                e.stopPropagation();
                                setMenuPopoverOpenId(menuPopoverOpenId === order._id ? null : order._id ?? null);
                              }}
                              variant='ghost'
                              size='icon'
                              className='h-8 w-8'
                            >
                              <MoreHorizontal className='h-4 w-4' />
                            </Button>
                          }
                          open={menuPopoverOpenId === order._id}
                          onOpenChange={open => setMenuPopoverOpenId(open && order._id ? order._id : null)}
                          onEdit={() => {
                            setSelectedOrder(order);
                            setOrderModalOpen(true);
                            setMenuPopoverOpenId(null);
                          }}
                          onDelete={() => {
                            handleDeleteOrder(order);
                            setMenuPopoverOpenId(null);
                          }}
                          userRole={User?.role}
                          isConditionallyRendered={false}
                        />
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* <UpdatePriorityDialog
        open={priorityDialogOpen}
        onOpenChange={setPriorityDialogOpen}
        currentPriority={selectedOrder?.priority || 'p1'}
        onPriorityChange={handlePriorityUpdate}
        updating={updating}
      /> */}

      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deleting}
        title='Confirm Order Deletion'
        description='Are you sure you want to delete this order? This action cannot be undone.'
      />
      {selectedOrder && (
        <OrderDetailModal
          isOpen={orderModalOpen}
          onClose={() => setOrderModalOpen(false)}
          order={selectedOrder}
          onOrderUpdate={handleOrderUpdate}
        />
      )}
    </div>
  )
}
