'use client'
import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
import { useOrderFilter } from '@/contexts/OrderFilterContext'
import { PurchaseOrder } from '@/store/modules/purchaseorder/types'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { toast } from 'react-toastify'
import {
  updatePurchaseOrderAsync,
  deletePurchaseOrderAsync,
  updateOrderStatusAsync,
  getAllPurchaseOrdersAsync
} from '@/store/modules/purchaseorder/thunks'
import MenuPopover from '../../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { Button } from '@/components/ui/button'
import { MoreHorizontal } from 'lucide-react'
import OrderDetailModal from '@/components/molecules/orders/OrderDetailModal'
import { Loader2 } from 'lucide-react'
import ReactCountryFlag from 'react-country-flag'

interface ColumnLoadingState {
  [key: string]: boolean
}

const dragStyles = `
.dragging {
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
  transform: rotate(5deg);
  opacity: 1 !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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
  transform: scale(1.08) rotate(8deg);
  transition: transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
  border-radius: 12px;
  border: 3px solid rgba(0, 0, 0, 0.1);
  background-color: white !important;
}

.drag-placeholder {
  background-color: rgba(128, 128, 128, 0.2);
  border-radius: 12px;
  opacity: 1 !important;
  transition: opacity 0.3s ease;
  pointer-events: none;
  height: 0;
  overflow: hidden;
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
    transform: translateY(-20px) scale(1.08);
  }
  70% {
    transform: translateY(10px) scale(1.0);
  }
  100% {
    transform: translateY(0) scale(1.0);
  }
}

.draggable-order {
  transition: all 0.3s ease;
}
`

type ColumnType = {
  id: string
  title: string
  orders: PurchaseOrder[]
}

type DraggedOrder = {
  orderId: string
  columnId: string
  index: number
} | null

const buttonLabels = [
  'ISSUED',
  'IN PROGRESS',
  'CONFIRMED',
  'REJECTED',
  'COMPLETED',
  'CANCELED'
]

const statusMapping: { [key: string]: string } = {
  ISSUED: 'Issued',
  'IN PROGRESS': 'In Progress',
  CONFIRMED: 'Confirmed',
  REJECTED: 'Rejected',
  COMPLETED: 'Completed',
  CANCELED: 'Cancelled',
  OPEN: 'Open',
  PRODUCED: 'Produced',
  'READY TO SHIP': 'Ready to Ship',
  SHIPPED: 'Shipped'
}

const columnStatusMap: { [key: string]: string[] } = {
  ISSUED: ['Issued', 'In Progress', 'Confirmed', 'Rejected'],
  'IN PROGRESS': ['In Progress', 'Completed', 'Confirmed', 'Rejected'],
  CONFIRMED: ['Open', 'Produced', 'Ready to Ship', 'Shipped'],
  REJECTED: ['Issued', 'In Progress', 'Confirmed', 'Rejected'],
  COMPLETED: ['Issued', 'In Progress', 'Confirmed', 'Completed'],
  CANCELED: ['Issued', 'In Progress', 'Confirmed', 'Cancelled']
}

export default function LogisticsStatus() {
  const [selected, setSelected] = useState('ISSUED')
  const { filteredOrders } = useOrderFilter()
  const [displayedOrders, setDisplayedOrders] = useState<PurchaseOrder[]>([])
  const User = useAppSelector(selectUser)
  const dispatch = useAppDispatch()
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder>()
  const [deleting, setDeleting] = useState(false)
  const [orderModalOpen, setOrderModalOpen] = useState(false)

  const [columns, setColumns] = useState<ColumnType[]>([])
  const [draggedOrder, setDraggedOrder] = useState<DraggedOrder>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverOrderId, setDragOverOrderId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<
    'top' | 'bottom' | null
  >(null)
  const revertSnapshotRef = useRef<ColumnType[] | null>(null)

  const [columnLoading, setColumnLoading] = useState<ColumnLoadingState>({})

  useEffect(() => {
  const validOrders = filteredOrders.filter(order => order && order._id);
  console.log('Invalid orders filtered out:', filteredOrders.length - validOrders.length);
  console.log('Sample filteredOrders:', filteredOrders.slice(0, 2)); // Log first few for inspection
  setDisplayedOrders(validOrders);
}, [filteredOrders])

  useEffect(() => {
    const currentStatuses = getColumnHeaders(selected)
    const groupedOrders = currentStatuses.map(status => ({
      id: status.toLowerCase().replace(/\s+/g, '-'),
      title: status,
    orders: displayedOrders.filter(
  order =>
    order &&
    order._id &&
    (order.status === statusMapping[status.toUpperCase()] ||
    order.status === status)
)
    }))

    setColumns(groupedOrders)
  }, [selected, displayedOrders])

  const handleDragStart = (
    e: React.DragEvent,
    orderId: string,
    columnId: string,
    index: number
  ) => {
    e.stopPropagation()
    e.dataTransfer.setData('orderId', orderId)
    e.dataTransfer.setData('sourceColumnId', columnId)
    e.dataTransfer.setData('sourceIndex', index.toString())
    e.dataTransfer.effectAllowed = 'move'

    setDraggedOrder({ orderId, columnId, index })

    const orderElement = document.getElementById(`order-${orderId}`)
    if (orderElement) {
      orderElement.classList.add('dragging')
    }
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

 const handleDragOverOrder = (e: React.DragEvent, orderId: string) => {
  e.preventDefault()
  if (!orderId || draggedOrder?.orderId === orderId) return

  setDragOverOrderId(orderId)
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const y = e.clientY - rect.top
  const position = y < rect.height / 2 ? 'top' : 'bottom'
  setDragOverPosition(position)
}

  const handleDragLeave = () => {
    setDragOverOrderId(null)
    setDragOverPosition(null)
  }

  const handleDrop = async (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()
    const orderId = e.dataTransfer.getData('orderId')
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId')

    if (sourceColumnId === targetColumnId) return


if (!orderId || !sourceColumnId) {
  console.warn('Invalid drag data'); // For debugging
  return; // Exit early without changes
}

    setColumnLoading(prev => ({ ...prev, [targetColumnId]: true }))

    // Take snapshot for revert
    revertSnapshotRef.current = JSON.parse(
      JSON.stringify(columns)
    ) as ColumnType[]

    // Optimistic UI update
    setColumns(prevColumns => {
  const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]
  const sourceIndex = newColumns.findIndex(col => col.id === sourceColumnId)
  const targetIndex = newColumns.findIndex(col => col.id === targetColumnId)
  if (sourceIndex === -1 || targetIndex === -1) return prevColumns

  const orderIdx = newColumns[sourceIndex].orders.findIndex(
    o => o?._id === orderId
  )
  if (orderIdx === -1) return prevColumns

  const [movedOrder] = newColumns[sourceIndex].orders.splice(orderIdx, 1)

  let insertIndex = newColumns[targetIndex].orders.length
  if (dragOverOrderId) {
    const targetOrderIdx = newColumns[targetIndex].orders.findIndex(
      o => o?._id === dragOverOrderId
    )
    if (targetOrderIdx !== -1) {
      insertIndex =
        dragOverPosition === 'top' ? targetOrderIdx : targetOrderIdx + 1
    }
  }
  newColumns[targetIndex].orders.splice(insertIndex, 0, movedOrder)

  return newColumns
})

    // Get new status from target column
    const targetColumn = columns.find(col => col.id === targetColumnId)
    if (!targetColumn) {
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }))
      return
    }

    const newStatus = columnTitleToStatus[targetColumn.title]
    if (!newStatus) {
      toast.error('Invalid status mapping')
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }))
      return
    }

    // API update
    try {
      await dispatch(
        updateOrderStatusAsync({
          id: orderId,
          status: newStatus
        })
      ).unwrap()
      toast.success('Order status updated!')
      dispatch(
    getAllPurchaseOrdersAsync({
      page: 1,
      limit: 100,
      status: '',
      orderType: ''
    })
  );
    } catch (error) {
      if (revertSnapshotRef.current) {
        setColumns(revertSnapshotRef.current)
      }
      const errorMessage =
        typeof error === 'object' && error !== null && 'message' in error
          ? (error as { message?: string }).message
          : undefined
      toast.error(errorMessage || 'Failed to update status. Reverted.', {
        position: 'top-left',
        autoClose: 3000
      })
    } finally {
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }))
      revertSnapshotRef.current = null
    }

    // Reset drag states
    setDraggedOrder(null)
    setDragOverColumn(null)
    setDragOverOrderId(null)
    setDragOverPosition(null)
  }

  const handleDragEnd = () => {
    const orders = document.querySelectorAll('.draggable-order')
    orders.forEach(elem => {
      const el = elem as HTMLElement
      el.classList.remove('dragging')
    })
    setDraggedOrder(null)
    setDragOverColumn(null)
    setDragOverOrderId(null)
    setDragOverPosition(null)
  }

  const handleClick = (label: string) => {
    setSelected(label)
  }

  const getColumnHeaders = (selectedTab: string) => {
    return (
      columnStatusMap[selectedTab] || [
        'Issued',
        'In Progress',
        'Confirmed',
        'Rejected'
      ]
    )
  }

  const handleOrderUpdate = async (updatedOrder: PurchaseOrder) => {
    try {
      if (!updatedOrder._id) {
        toast.error('Order ID is missing', {
          autoClose: 3000,
          position: 'top-right'
        })
        return
      }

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
    }
  }

  const handleDeleteOrder = (order: PurchaseOrder) => {
    setSelectedOrder(order)
    setDeleteConfirmOpen(true)
  }

  const confirmDelete = async () => {
    if (!selectedOrder?._id) return
    setDeleting(true)
    try {
      await dispatch(deletePurchaseOrderAsync(selectedOrder._id)).unwrap()

      toast.success('Order deleted successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })
      setDeleteConfirmOpen(false)
      setSelectedOrder(undefined)

      setDisplayedOrders(
        filteredOrders.filter(o => o._id !== selectedOrder._id)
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
      setDeleting(false)
    }
  }

  // Add this mapping function
  const columnTitleToStatus: { [key: string]: PurchaseOrder['status'] } = {
    Issued: 'Issued',
    'In Progress': 'In Progress',
    Confirmed: 'Confirmed',
    Rejected: 'Rejected',
    Completed: 'Completed',
    Cancelled: 'Cancelled'
  }

  return (
    <>
      <style jsx>{dragStyles}</style>
      <div className='w-full bg-[#F8F9FE] p-6'>
        <div className='mb-6 justify-between lg:flex lg:items-center'>
          <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
            Logistical Status
          </h2>

          <div className='element shipmentTabsContainer mb-4 flex gap-1 overflow-scroll rounded-xl border px-2 shadow-md lg:flex-row lg:rounded-full'>
            {buttonLabels.map((label, index) => (
              <div key={index} className={`flex gap-1 py-1`}>
                <button
                  onClick={() => handleClick(label)}
                  className={`${selected === label
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                    } rounded-full px-4 text-sm ${index !== buttonLabels.length - 1 ? 'border-r' : ''}`}
                >
                  {label}
                </button>
                {label !== 'CANCELED' ? (
                  <Image src={tabBorderSvg} alt='logo' />
                ) : (
                  ''
                )}
              </div>
            ))}
          </div>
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
                {column.title} ({column.orders.length})
              </div>
              <div className='min-h-[200px] bg-blue-50'>
                {columnLoading[column.id] && (
                  <div className='absolute inset-0 z-10 flex items-center justify-center bg-blue-50 bg-opacity-70'>
                    <Loader2 className='h-6 w-6 animate-spin text-[#1B2559]' />
                  </div>
                )}
                {column.orders.length > 0 ? (
                  column.orders.map((order, index) => (
                    <div
                      key={order._id || `invalid-order-${index}`}
                      id={`order-${order._id}`}
                      className='draggable-order relative cursor-pointer p-2 transition-all duration-300 ease-in-out'
                      draggable={!!order._id}
                      onDragStart={e => {
    e.stopPropagation()
    if (order._id) {
      handleDragStart(e, order._id, column.id, index)
    } else {
      e.preventDefault(); 
    }
  }}
                      onDragOver={e => handleDragOverOrder(e, order._id)}
                      onDragLeave={handleDragLeave}
                      onDragEnd={handleDragEnd}
                    >
                      {dragOverOrderId === order._id &&
                        dragOverPosition === 'top' && (
                          <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
                        )}
                      <ShippingCard
                        order={order}
                        variant={
                          column.title === 'Issued'
                            ? 'delivered'
                            : column.title === 'In Progress'
                              ? 'canceled'
                              : column.title === 'Confirmed'
                                ? 'overdue'
                                : 'rejected'
                        }
                        onEditPriority={() => {
                          setSelectedOrder(order)
                          setOrderModalOpen(true)
                        }}
                        onDelete={() => handleDeleteOrder(order)}
                        userRole={User?.role}
                      />
                      {dragOverOrderId === order._id &&
                        dragOverPosition === 'bottom' && (
                          <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
                        )}
                    </div>
                  ))
                ) : (
                  <div className='p-4 text-center text-sm text-gray-500'>
                    No {column.title.toLowerCase()} orders
                  </div>
                )}
              </div>
            </div>
          ))}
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
    </>
  )
}

function ShippingCard({
  order,
  variant,
  onEditPriority,
  onDelete,
  userRole
}: {
  order: PurchaseOrder
  variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
  onEditPriority: () => void
  onDelete: () => void
  userRole: string | undefined
}) {
  const router = useRouter()
  const [menuPopoverOpen, setMenuPopoverOpen] = useState(false)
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

  const normalizedBuyerFlag = order.buyerParty?.flag?.toUpperCase() || 'UN'
  const normalizedSupplierFlag =
    order.supplierParty?.flag?.toUpperCase() || 'UN'

  return (
    <Card
      className='rounded-xl hover:cursor-pointer'
      onClick={() => router.push(`/orders/${order._id}`, { scroll: false })}
    >
      <div
        className={`border-l-8 p-4 ${variantStyles[variant]} space-y-3 rounded-xl`}
      >
        <div className='flex items-start justify-between'>
          <div>
            <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
              REFERENCE 1
            </div>
            <div className='text-xs text-[#A3AED0]'>
              {order.reference1 || 'N/A'}
            </div>
          </div>
          <div className='flex items-start gap-2'>
            <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-[#A3AED0]'>
              1
            </button>
            <MenuPopover
              trigger={
                <Button
                  onClick={e => {
                    e.stopPropagation()
                    setMenuPopoverOpen(!menuPopoverOpen)
                  }}
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8'
                >
                  <MoreHorizontal className='h-4 w-4' />
                </Button>
              }
              open={menuPopoverOpen}
              onOpenChange={setMenuPopoverOpen}
              onEdit={onEditPriority}
              onDelete={onDelete}
              userRole={userRole}
              isConditionallyRendered={false}
            />
          </div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            REFERENCE 2
          </div>
          <div className='text-xs text-[#A3AED0]'>
            {order.reference2 || 'N/A'}
          </div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            PROMOTION
          </div>
          <div className='text-xs text-[#A3AED0]'>{order.promotion}</div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>NOOS</div>
          <div className='text-xs text-[#A3AED0]'>{order.noos}</div>
        </div>

        <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            RECIPIENT
          </div>

          <div className='flex items-center gap-1'>
            <div className='flex gap-1'>
              <ReactCountryFlag
                countryCode={normalizedBuyerFlag} // Use normalized code
                svg // Use SVG for better quality (or remove for emoji)
                style={{ width: '24px', height: '16px', borderRadius: '2px' }} // Match your current sizing and rounding
                title={`${normalizedBuyerFlag} flag`} // Tooltip for accessibility
                aria-label={`${normalizedBuyerFlag} flag`} // Screen reader
              />
              {order.buyerParty?.flag || 'N/A'}
            </div>
            <div>
              <ChevronRight size={16} />
            </div>
            <div className='flex gap-1'>
              <ReactCountryFlag
                countryCode={normalizedSupplierFlag}
                svg
                style={{ width: '24px', height: '16px', borderRadius: '2px' }}
                title={`${normalizedSupplierFlag} flag`}
                aria-label={`${normalizedSupplierFlag} flag`}
              />
              {order.supplierParty?.flag || 'N/A'}
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <div className='text-sm font-medium text-[#1B2559]'>CARRIER</div>
          <div className='text-xs text-[#A3AED0]'>{order.carrier}</div>
        </div>
      </div>
    </Card>
  )
}
