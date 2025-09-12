'use client'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Flag } from 'lucide-react'
import { useState } from 'react'

interface UpdatePriorityDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentPriority: string
  onPriorityChange: (priority: 'p1' | 'p2' | 'p3') => void
  updating: boolean
}

export default function UpdatePriorityDialog({
  open,
  onOpenChange,
  currentPriority,
  onPriorityChange,
  updating
}: UpdatePriorityDialogProps) {
  const [selectedPriority, setSelectedPriority] = useState<'p1' | 'p2' | 'p3'>(
    currentPriority as 'p1' | 'p2' | 'p3'
  )

  const priorityOptions = [
    {
      value: 'p1',
      label: 'P1 - High',
      color: 'bg-red-100 text-red-700 border-red-400'
    },
    {
      value: 'p2',
      label: 'P2 - Medium',
      color: 'bg-orange-100 text-orange-700 border-orange-400'
    },
    {
      value: 'p3',
      label: 'P3 - Low',
      color: 'bg-blue-100 text-blue-700 border-blue-400'
    }
  ]

  const handlePriorityChange = (priority: 'p1' | 'p2' | 'p3') => {
    onPriorityChange(priority)
    // Don't close the dialog automatically - let the parent handle it
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-md' onClick={e => e.stopPropagation()}>
        <DialogHeader>
          <DialogTitle>Update Priority</DialogTitle>
        </DialogHeader>
        <div className='space-y-4'>
          {priorityOptions.map(option => (
            <Button
              key={option.value}
              variant='outline'
              className={`w-full justify-start ${option.color} ${selectedPriority === option.value ? 'ring-2 ring-offset-2' : ''}`}
              onClick={() =>
                setSelectedPriority(option.value as 'p1' | 'p2' | 'p3')
              }
            >
              <Flag size={14} className='mr-2' />
              {option.label}
            </Button>
          ))}
          <Button
            className='w-full'
            onClick={() => handlePriorityChange(selectedPriority)}
            disabled={updating}
          >
            {updating ? 'Updating...' : 'Update Priority'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
