'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface DeleteConfirmationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  deleting: boolean
  title?: string
  description?: string
}

export default function DeleteConfirmationDialog({
  open,
  onOpenChange,
  onConfirm,
  deleting,
  title = 'Confirm Deletion',
  description = 'Are you sure you want to delete this item? This action cannot be undone.'
}: DeleteConfirmationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='overflow-hidden border-none p-0 sm:max-w-md'>
        <div className='bg-slate-800 px-6 py-4'>
          <DialogHeader>
            <DialogTitle className='text-lg font-medium text-white'>
              {title}
            </DialogTitle>
          </DialogHeader>
        </div>
        <div className='px-6 py-4'>
          <p className='text-gray-600'>{description}</p>
        </div>
        <DialogFooter className='px-4 pb-4'>
          <Button
            variant='outline'
            onClick={() => onOpenChange(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className='bg-red-600 text-white hover:bg-red-700'
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
