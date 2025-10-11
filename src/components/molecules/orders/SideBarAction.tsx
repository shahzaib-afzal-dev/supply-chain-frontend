'use client'

import type React from 'react'

import { useState } from 'react'
import { MoreHorizontal, Paperclip, Repeat2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AddLable from './AddLable'
import AttachFile from '@/components/organism/orders/AttachFile'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store'
import { updateOrderStatusAsync, getPurchaseOrderByIdAsync } from '@/store/modules/purchaseorder/thunks'

interface ActionsMenuProps {
  orderId?: string;
}

export default function ActionsMenu({ orderId }: ActionsMenuProps) {
  const [showStatusOptions, setShowStatusOptions] = useState(false)
  const dispatch = useDispatch<AppDispatch>()

  // Handle resend action
  const handleResend = () => {
    toast.success('Message resent successfully')
  }

  // Status options
  const statuses = [
    { label: 'Pending', value: 'pending' },
    { label: 'In Progress', value: 'in-progress' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' }
  ]

  const updateStatus = async (value: string, label: string) => {
    if (!orderId) {
      toast.error('No order ID available')
      return
    }
    try {
      await dispatch(updateOrderStatusAsync({ id: orderId, status: value })).unwrap()

        toast.success(`Status updated to "${label}"`)
        // Refetch the order to update the Redux store and UI immediately
        await dispatch(getPurchaseOrderByIdAsync(orderId))
    } catch (error) {
      toast.error(`Failed to update status: ${error as string}`)
    }
  }

  return (
    <div className=' '>
      {/* Toast Container */}
      <ToastContainer
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='light'
      />

      <div className='flex flex-col items-center'>
        <div className='w-full text-center'>
          <h3 className='text-xl font-medium text-[#0a3a6a]'>Actions</h3>
          <p className='mt-1 text-xs text-gray-500'>No Actions Available</p>
        </div>

        <div className='flex w-full flex-col items-center space-y-4'>
          <AttachFile
            orderId={orderId}
            trigger={
              <button className='flex w-full flex-col items-center justify-center space-y-2 rounded-md py-2 transition-colors hover:bg-gray-50'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full text-[#0a3a6a]'>
                  <Paperclip className='h-5 w-5' />
                </div>
                <span className='text-xs text-[#0a3a6a]'>Attach File</span>
              </button>
            }
          />

          {/* Add Labels */}
          <div className='w-full'>
            <AddLable />
          </div>

          {/* Resend */}
          <button
            className='flex w-full flex-col items-center justify-center space-y-2 rounded-md py-2 transition-colors hover:bg-gray-50'
            onClick={handleResend}
          >
            <div className='flex h-8 w-8 items-center justify-center rounded-full text-[#0a3a6a]'>
              <Repeat2 className='h-5 w-5' />
            </div>
            <span className='text-xs text-[#0a3a6a]'>Resend</span>
          </button>

          {/* Update Status */}
          <div className='w-full'>
            <DropdownMenu
              open={showStatusOptions}
              onOpenChange={setShowStatusOptions}
            >
              <DropdownMenuTrigger asChild>
                <button className='flex w-full flex-col items-center justify-center space-y-2 rounded-md py-2 transition-colors hover:bg-gray-50'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-full text-[#0a3a6a]'>
                    <MoreHorizontal className='h-5 w-5' />
                  </div>
                  <span className='text-xs text-[#0a3a6a]'>Update Status</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='center' className='w-48'>
                {statuses.map(status => (
                  <DropdownMenuItem
                    key={status.value}
                    onClick={() => updateStatus(status.value, status.label)}
                  >
                    {status.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  )
}