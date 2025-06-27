'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { X } from 'lucide-react'
import Image from 'next/image'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'

export default function StatusPopover() {
  const [status, setStatus] = useState<string>('')
  const [isOpen, setIsOpen] = useState(false)

  const handleApply = () => {
    // Handle the apply logic here
    console.log('Applied status:', status)
    setIsOpen(false)
  }

  const handleCancel = () => {
    setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          className='rounded-md bg-white text-[#003057] hover:bg-gray-100'
        >
          Change Status
        </Button>
      </PopoverTrigger>
      <PopoverContent className='productdevelopmentpopup w-80 p-0' align='end'>
        <div className='rounded-lg shadow-lg'>
          {/* Header */}
          <div className='flex items-center justify-between p-4'>
            <h3 className='text-lg font-semibold text-[#003057]'>
              Change Status
            </h3>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setIsOpen(false)}
              className='h-6 w-6 p-0 hover:bg-gray-100'
            >
              <X className='h-4 w-4' />
            </Button>
          </div>

          {/* Content */}
          <div className='space-y-4 p-4'>
            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700'>
                Select
              </label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className='w-full border-gray-200 bg-gray-50'>
                  <div className='flex w-full items-center justify-between'>
                    <SelectValue placeholder='Shipment Status' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='active'>Active</SelectItem>
                  <SelectItem value='pending'>Pending</SelectItem>
                  <SelectItem value='completed'>Completed</SelectItem>
                  <SelectItem value='cancelled'>Cancelled</SelectItem>
                  <SelectItem value='shipped'>Shipped</SelectItem>
                  <SelectItem value='delivered'>Delivered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Image
            src={HorizrontalLine}
            alt=''
            className='h-1 w-full text-gray-800'
          />

          {/* Footer */}
          <div className='flex items-center justify-end gap-2 p-4'>
            <Button
              variant='outline'
              onClick={handleCancel}
              className='bg-white hover:bg-gray-100'
            >
              Cancel
            </Button>
            <Button
              onClick={handleApply}
              className='bg-[#6366f1] text-white hover:bg-[#5855eb]'
              disabled={!status}
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
