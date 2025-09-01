'use client'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
// import { X } from 'lucide-react'
import { DialogTitle } from '@/components/ui/dialog' // Adjust path if dialog components are elsewhere
import dayjs from 'dayjs'
import { TaskSummary } from '@/store/modules/task/types' // Adjust import if needed
import React from 'react'

interface EditTaskFormProps {
  formData: TaskSummary | null
  setFormData: React.Dispatch<React.SetStateAction<TaskSummary | null>>
  handleSaveChanges: () => void
  updating: boolean
  setIsEditOpen: (open: boolean) => void
  showTitle?: boolean
  showDescription?: boolean
  showStatus?: boolean
  reference1Label?: string // Customizable labels for references (e.g., 'Reference 1' or 'Order Number')
  reference2Label?: string
  reference1Key?: keyof TaskSummary // Key for reference1 (e.g., 'reference1' or 'orderNumber')
  reference2Key?: keyof TaskSummary // Key for reference2
}

export default function EditTaskForm({
  formData,
  setFormData,
  handleSaveChanges,
  updating,
  //   setIsEditOpen,
  showTitle = false,
  showDescription = false,
  showStatus = false,
  reference1Label = 'Reference 1',
  reference2Label = 'Reference 2',
  reference1Key = 'reference1',
  reference2Key = 'reference2'
}: EditTaskFormProps) {
  return (
    <div className='p-4'>
      <div className='mb-6 flex items-center justify-between'>
        <DialogTitle className='font-semibold'>Edit Task</DialogTitle>
        {/* <Button
          variant='link'
          className='h-auto p-0 text-sm text-blue-950'
          onClick={() => setIsEditOpen(false)}
        >
          <X className='h-4 w-4' />
        </Button> */}
      </div>
      <div className='space-y-4'>
        {showTitle && (
          <div>
            <Label className='mb-2 block text-sm font-medium'>Title</Label>
            <input
              className='w-full rounded-lg bg-white p-2 pl-4'
              placeholder='Enter Title'
              value={formData?.title || ''}
              onChange={e =>
                setFormData(prev =>
                  prev ? { ...prev, title: e.target.value } : null
                )
              }
            />
          </div>
        )}
        <div>
          <Label className='mb-2 block text-sm font-medium'>Created By</Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder='Enter Created By'
            value={formData?.assignedBy?.name || ''}
            disabled
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>Assigned To</Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder='Enter Assigned To'
            value={formData?.assignedTo?.name || ''}
            disabled
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>
            {reference1Label}
          </Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder={`Enter ${reference1Label}`}
            value={(formData?.[reference1Key] as string) || ''}
            onChange={e =>
              setFormData(prev =>
                prev ? { ...prev, [reference1Key]: e.target.value } : null
              )
            }
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>
            {reference2Label}
          </Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder={`Enter ${reference2Label}`}
            value={(formData?.[reference2Key] as string) || ''}
            onChange={e =>
              setFormData(prev =>
                prev ? { ...prev, [reference2Key]: e.target.value } : null
              )
            }
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>Task Type</Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder='Enter Task Type'
            value={formData?.type || ''}
            onChange={e =>
              setFormData(prev =>
                prev ? { ...prev, type: e.target.value } : null
              )
            }
          />
        </div>
        {showDescription && (
          <div>
            <Label className='mb-2 block text-sm font-medium'>
              Description
            </Label>
            <textarea
              className='w-full rounded-lg bg-white p-2 pl-4'
              placeholder='Enter Description'
              value={formData?.description || ''}
              onChange={e =>
                setFormData(prev =>
                  prev ? { ...prev, description: e.target.value } : null
                )
              }
            />
          </div>
        )}
        <div>
          <Label className='mb-2 block text-sm font-medium'>Created At</Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder='Enter Created At'
            value={
              formData?.createdAt
                ? dayjs(formData.createdAt).format('YYYY-MM-DD')
                : ''
            }
            disabled
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>Due Date</Label>
          <input
            className='w-full rounded-lg bg-white p-2 pl-4'
            placeholder='Enter Due Date'
            type='date'
            value={formData?.dueDate || ''}
            onChange={e =>
              setFormData(prev =>
                prev ? { ...prev, dueDate: e.target.value || undefined } : null
              )
            }
          />
        </div>
        <div>
          <Label className='mb-2 block text-sm font-medium'>Priority</Label>
          <Select
            value={formData?.priority}
            onValueChange={value =>
              setFormData(prev =>
                prev ? { ...prev, priority: value as 'p1' | 'p2' | 'p3' } : null
              )
            }
          >
            <SelectTrigger className='w-full rounded-lg bg-white'>
              <SelectValue placeholder='Select Priority' />
            </SelectTrigger>
            <SelectContent className='productdevelopmentpopup'>
              <SelectItem value='p1'>P1 (High)</SelectItem>
              <SelectItem value='p2'>P2 (Medium)</SelectItem>
              <SelectItem value='p3'>P3 (Low)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {showStatus && (
          <div>
            <Label className='mb-2 block text-sm font-medium'>Status</Label>
            <Select
              value={formData?.status}
              onValueChange={value =>
                setFormData(prev =>
                  prev
                    ? {
                        ...prev,
                        status: value as
                          | 'Open'
                          | 'In Progress'
                          | 'Completed'
                          | 'Rejected'
                      }
                    : null
                )
              }
            >
              <SelectTrigger className='w-full rounded-lg bg-white'>
                <SelectValue placeholder='Select Status' />
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup'>
                <SelectItem value='Open'>Open</SelectItem>
                <SelectItem value='In Progress'>In Progress</SelectItem>
                <SelectItem value='Completed'>Completed</SelectItem>
                <SelectItem value='Rejected'>Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
        <div className='h-1 w-full rounded bg-gray-300'></div>
        <div className='flex items-center justify-between pt-0'>
          <Button
            className='sideBar w-full rounded-lg px-6 py-2 text-white'
            onClick={handleSaveChanges}
            disabled={updating}
          >
            {updating ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  )
}
