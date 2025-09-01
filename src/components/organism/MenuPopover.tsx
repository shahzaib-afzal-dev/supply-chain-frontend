'use client'

import type React from 'react'

import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { AlertCircle, Trash2, Edit } from 'lucide-react'
import Image from 'next/image'
import FavSvg from '@/assets/fav.svg'

interface MenuTrigger {
  trigger: React.ReactNode
  align?: 'start' | 'center' | 'end'
  onDelete?: () => void
  onEdit?: () => void
  isDeleting?: boolean
  userRole?: string // Add userRole prop
  isConditionallyRendered?: boolean
}

export default function MenuPopover({
  trigger,
  align = 'center',
  onDelete,
  onEdit,
  isDeleting,
  userRole,
  isConditionallyRendered
}: MenuTrigger) {
  const allowedRoles = ['super_admin', 'company_admin']
  const canEditDelete =
    !isConditionallyRendered || (userRole && allowedRoles.includes(userRole))
  // const canEditDelete = isConditionallyRendered && userRole && allowedRoles.includes(userRole)

  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        className='productdevelopmentpopup mb-10 w-48 rounded-2xl p-1'
        align={align}
        onClick={e => e.stopPropagation()}
      >
        <div className='space-y-1'>
          {/* Add to favorites */}
          <button className='flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50'>
            <Image src={FavSvg || '/placeholder.svg'} alt='fav svg' />
            <span className='text-gray-700'>Add to favorites</span>
          </button>
          <Separator className='my-1' />
          {/* Details */}
          <button className='flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50'>
            <AlertCircle className='h-4 w-4 text-gray-600' />
            <span className='text-gray-700'>Details</span>
          </button>

          {/* Conditionally render Delete button */}
          {canEditDelete && (
            <button
              className='flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50'
              onClick={onDelete}
            >
              <Trash2 className='h-4 w-4 text-gray-600' />
              <span className='text-gray-700'>
                {isDeleting ? 'Deleting...' : 'Delete'}
              </span>
            </button>
          )}

          {/* Conditionally render Edit button */}
          {canEditDelete && (
            <button
              className='flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50'
              onClick={onEdit}
            >
              <Edit className='h-4 w-4 text-gray-600' />
              <span className='text-gray-700'>Edit</span>
            </button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
