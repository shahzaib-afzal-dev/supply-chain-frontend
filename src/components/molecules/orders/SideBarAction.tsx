'use client'

import type React from 'react'

import { useState, useRef } from 'react'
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

export default function ActionsMenu() {
  const [showStatusOptions, setShowStatusOptions] = useState(false)
  // const [showLabelOptions, setShowLabelOptions] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle file attachment
  // const handleAttachFile = () => {
  //   fileInputRef.current?.click()
  // }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      toast.success(`File "${files[0].name}" attached successfully`)
    }
  }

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

  // // Label options
  // const labels = [
  //   { label: "Important", value: "important", color: "bg-red-500" },
  //   { label: "Personal", value: "personal", color: "bg-blue-500" },
  //   { label: "Work", value: "work", color: "bg-green-500" },
  //   { label: "Urgent", value: "urgent", color: "bg-orange-500" },
  // ]

  const updateStatus = (status: string) => {
    toast.info(`Status updated to "${status}"`)
  }

  // const addLabel = (label: string) => {
  //   setShowLabelOptions(false)
  //   toast.success(`Label "${label}" added successfully`)
  // }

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
          {/* Hidden file input */}
          <input
            type='file'
            ref={fileInputRef}
            className='hidden'
            onChange={handleFileChange}
          />

          {/* Attach File */}
          {/* <button
            className="flex flex-col items-center justify-center w-full space-y-2 hover:bg-gray-50 py-2 rounded-md transition-colors"
            onClick={handleAttachFile}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#0a3a6a]">
              <Paperclip className="w-5 h-5" />
            </div>
            <span className="text-[#0a3a6a] text-xs ">Attach File</span>
          </button> */}
          <AttachFile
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
            {/* <DropdownMenu open={showLabelOptions} onOpenChange={setShowLabelOptions}>
              <DropdownMenuTrigger asChild>
                <button className="flex flex-col items-center justify-center w-full space-y-2 hover:bg-gray-50 py-2 rounded-md transition-colors">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#0a3a6a]">
                    <HousePlus className="w-5 h-5" />
                  </div>
                  <span className="text-[#0a3a6a] text-xs">Add Labels</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                {labels.map((label) => (
                  <DropdownMenuItem
                    key={label.value}
                    onClick={() => addLabel(label.label)}
                    className="flex items-center gap-2"
                  >
                    <div className={`${label.color} w-3 h-3 rounded-full`}></div>
                    {label.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu> */}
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
                    onClick={() => updateStatus(status.label)}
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
