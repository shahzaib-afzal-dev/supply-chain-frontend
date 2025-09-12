'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import type { StaticImageData } from 'next/image'
import { Calendar, ChevronRight, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
// import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
// import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
// import DHLSvg from '@/assets/shipment/dhl.svg'
// import Image from 'next/image'
import { useRouter } from 'next/navigation'
import MenuPopover from '../../MenuPopover'
import { useEffect } from 'react' // Add this if not already there (for useEffect)
import { useOrderFilter } from '@/contexts/OrderFilterContext'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { toast } from 'react-toastify'
import {
  updatePurchaseOrderAsync,
  deletePurchaseOrderAsync
} from '@/store/modules/purchaseorder/thunks'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog' // Adjust path
import dayjs from 'dayjs'
import OrderDetailModal from '@/components/molecules/orders/OrderDetailModal'
import { Loader2 } from 'lucide-react'
import ReactCountryFlag from 'react-country-flag'
import CarrierLogo from '@/components/molecules/CarrierLogo'
// Add this interface for loading states
interface OrderLoadingState {
  [key: string]: boolean
}

const avaterData = [
  `https://avatar.iran.liara.run/public/20`,
  `https://avatar.iran.liara.run/public/13`,
  `https://avatar.iran.liara.run/public/22`
]

export default function OrdersBoardView() {
  // const [activeStatus, setActiveStatus] = useState<StatusType>('ISSUED')
  const { filteredOrders } = useOrderFilter()
  const [displayedOrders, setDisplayedOrders] = useState<PurchaseOrder[]>([])
  const User = useAppSelector(selectUser)
  const dispatch = useAppDispatch()
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder>()
  const [deleting, setDeleting] = useState(false)
  const router = useRouter()
  const [orderModalOpen, setOrderModalOpen] = useState(false)
  const [loadingOrders, setLoadingOrders] = useState<OrderLoadingState>({})

  useEffect(() => {
    setDisplayedOrders(filteredOrders)
  }, [filteredOrders])

  const handleOrderUpdate = async (updatedOrder: PurchaseOrder) => {
    try {
      if (!updatedOrder._id) {
        toast.error('Order ID is missing', {
          autoClose: 3000,
          position: 'top-right'
        })
        return
      }

      setLoadingOrders(prev => ({ ...prev, [updatedOrder._id!]: true }))

      await dispatch(
        updatePurchaseOrderAsync({
          id: updatedOrder._id,
          updateData: { priority: updatedOrder.priority }
        })
      ).unwrap()

      setSelectedOrder(updatedOrder)

      toast.success('Order updated successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
    } catch (error: unknown) {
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
      setLoadingOrders(prev => ({ ...prev, [updatedOrder._id!]: false }))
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

      // Refresh displayedOrders after delete
      setDisplayedOrders(
        displayedOrders.filter(o => o._id !== selectedOrder._id)
      )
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

  const ordersToDisplay = displayedOrders
  const getTypeStyles = (status: string) => {
    switch (status) {
      case 'Issued':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'In Progress':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'Confirmed':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'Rejected':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'Completed':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'Cancelled':
        return 'bg-[#FFE6E6] text-[#B94B4B]'
      default:
        return 'bg-[#EEF1FF] text-[#4B57B9]'
    }
  }
  // const carrierToSvg: { [key: string]: StaticImageData } = {
  //   SC: ScSvg,
  //   One: OneSvg,
  //   Mearsk: MearskSvg,
  //   DHL: DHLSvg
  // }

  //   const carrierToSvg: Record<string, StaticImageData> = {
  //   SC: ScSvg,
  //   ONE: OneSvg,
  //   MAERSK: MearskSvg,
  //   DHL: DHLSvg,
  // };


  return (
    <div className='container mx-auto rounded-xl bg-blue-50 p-4'>
      <h2 className='mb-6 text-lg font-semibold text-[#1B2559]'>
        Production Status
      </h2>
      {/* <div className='mb-6 items-center justify-between lg:flex'>
        <h2 className='mb-4 text-lg font-semibold text-[#1B2559]'>
          Production Status
        </h2>
        <div className='shipmentTabsContainer element flex gap-1 overflow-scroll rounded-xl border px-2 shadow-md lg:flex-row lg:rounded-full'>
          {(
            [
              'ISSUED',
              'IN PROGRESS',
              'CONFIRMED',
              'REJECTED',
              'COMPLETED',
              'CANCELED'
            ] as StatusType[]
          ).map(status => (
            <div key={status} className={`flex gap-1 py-1`}>
              <button
                key={status}
                // variant={activeStatus === status ? 'default' : 'outline'}
                onClick={() => setActiveStatus(status)}
                // className={`${activeStatus === status ? 'bg-[#1B2559] text-white' : ''} rounded-full border-none`}
                className={`${
                  activeStatus === status
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                } rounded-full px-4 text-sm`}
              >
                {status}
              </button>
              {status !== 'CANCELED' ? (
                <Image src={tabBorderSvg} alt='logo' />
              ) : (
                ''
              )}
            </div>
          ))}
        </div>
      </div> */}

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {ordersToDisplay.map((order, index) => {
          // Normalize flags inside the loop
          const normalizedBuyerFlag =
            order.buyerParty?.flag?.toUpperCase() || 'UN'
          const normalizedSupplierFlag =
            order.supplierParty?.flag?.toUpperCase() || 'UN'

          return (
            <Card
              key={order._id || index}
              className='boardViewCard relative bg-white hover:cursor-pointer'
              onClick={() =>
                router.push(`/orders/${order._id}`, { scroll: false })
              }
            >
              {loadingOrders[order._id!] && (
                <div className='absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white bg-opacity-70'>
                  <Loader2 className='h-6 w-6 animate-spin text-[#1B2559]' />
                </div>
              )}
              <CardContent className='p-4'>
                <div className='mb-4 flex items-start justify-between'>
                  <div
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(order.status)}`}
                  >
                    {order.status.toUpperCase()}
                  </div>
                  <MenuPopover
                    trigger={
                      <Button
                        variant='ghost'
                        size='icon'
                        className='h-8 w-8'
                        onClick={e => e.stopPropagation()} // Prevent card click
                      >
                        <MoreHorizontal className='h-4 w-4' />
                        <span className='sr-only'>Open menu</span>
                      </Button>
                    }
                    onEdit={() => {
                      setSelectedOrder(order)
                      setOrderModalOpen(true)
                    }}
                    onDelete={() => handleDeleteOrder(order)}
                    userRole={User?.role}
                    isConditionallyRendered={false}
                  />
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-medium'>REFERENCE 1</div>
                    <div className='text-xs'>{order.reference1 || 'N/A'}</div>
                  </div>
                  <div className='col-span-2'>
                    <div className='mb-1 text-xs font-medium'>REFERENCE 2</div>
                    <div className='text-xs'>{order.reference2 || 'N/A'}</div>
                  </div>
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-medium'>PROMOTION</div>
                    <div className='text-xs'>{order.promotion || 'N/A'}</div>
                  </div>
                  <div>
                    <div className='mb-1 text-xs font-medium'>RECIPIENT</div>
                    <div className='flex items-center gap-1'>
                      <div className='flex items-center gap-1'>
                        <ReactCountryFlag
                          countryCode={normalizedBuyerFlag}
                          svg
                          style={{
                            width: '24px',
                            height: '16px',
                            borderRadius: '2px'
                          }}
                          title={`${normalizedBuyerFlag} flag`}
                          aria-label={`${normalizedBuyerFlag} flag`}
                        />
                        {order.buyerParty?.flag || 'N/A'}
                      </div>
                      <span className='text-gray-400'>
                        <ChevronRight size={16} />
                      </span>
                      <div className='flex items-center gap-1'>
                        <ReactCountryFlag
                          countryCode={normalizedSupplierFlag}
                          svg
                          style={{
                            width: '24px',
                            height: '16px',
                            borderRadius: '2px'
                          }}
                          title={`${normalizedSupplierFlag} flag`}
                          aria-label={`${normalizedSupplierFlag} flag`}
                        />
                        {order.supplierParty?.flag || 'N/A'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-medium'>NOOS</div>
                    <div className='text-xs'>{order.noos || 'N/A'}</div>
                  </div>
                  <div>
                    <div className='mb-1 text-xs font-medium'>CARRIER</div>
                    <div className='text-xs'>
                      <CarrierLogo name={order.carrier} size={64} />
                    </div>
                  </div>
                </div>

                <div className='flex items-center justify-between border-t pt-4'>
                  <div className='flex -space-x-2'>
                    {avaterData.map((data, index) => (
                      <Avatar key={index} className='border-2 border-white'>
                        <AvatarImage src={data} />
                      </Avatar>
                    ))}
                  </div>
                  <div className='flex items-center text-sm text-blue-950'>
                    <Calendar className='mr-2 h-4 w-4' />
                    {dayjs(order.createdAt).format('DD MMM YYYY')}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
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
