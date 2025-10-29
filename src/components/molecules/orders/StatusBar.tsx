'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store'
import { sendMessageAsync, getMessagesAsync } from '@/store/modules/messages/thunks'
import { toast } from 'react-toastify' // Import if not already in the file; add where needed

interface StatusBarProps {
  currentStep: number
  entityType?: 'order' | 'shipment'
  entityId?: string
}

export default function StatusBar({ currentStep, entityId, entityType }: StatusBarProps) {
  const steps = [
    { id: 1, name: 'Issued', subtext: 'June, 2011' },
    { id: 2, name: 'In Progress', subtext: '5/2 Lines' },
    { id: 3, name: 'Shipped', subtext: '' },
    { id: 4, name: 'Delivered', subtext: '' }
  ]

  const dispatch = useDispatch<AppDispatch>()
  const [message, setMessage] = useState('') // State for message content
  const [sending, setSending] = useState(false) // Optional: Track sending state to disable button

const handleSend = async () => {
  if (!message.trim()) {
    toast.error('Message content is required')
    return
  }

  if (!entityId) {
    toast.error('Entity ID is missing')
    return
  }

  const eType = entityType || 'order'; // Default to 'order' if not provided

  setSending(true)
  try {
    await dispatch(
      sendMessageAsync({
        entityType: eType,
        entityId, // Use prop
        content: message,
        type: 'external'
      })
    ).unwrap()

    toast.success('Message sent successfully')
    dispatch(getMessagesAsync({
      entityType: eType,
      entityId,
      page: 1,
      limit: 10,
      sort: 'newest'
    }))
    setMessage('')
  } catch (error) {
    toast.error((error as string) || 'Failed to send message')
  } finally {
    setSending(false)
  }
}


  return (
    <div className='mt-4 hidden grid-cols-1 lg:grid lg:grid-cols-12 lg:gap-6'>
      <div
        className='col-span-8 mx-4 my-5 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 px-24 pt-7 shadow-sm lg:px-12'
      >
        <div className='relative flex justify-start lg:justify-between'>
          <div className='absolute left-0 top-3 hidden h-0.5 w-full bg-gray-200 lg:block' />

          {steps.map(step => (
            <div
              key={step.id}
              className='relative z-10 flex flex-col items-center'
            >
              <div className='mb-1 flex items-center'>
                <div
                  className={`mr-2 flex h-6 w-6 items-center justify-center rounded-full ${step.id < currentStep ? 'bg-green-500' : ''} ${step.id === currentStep ? 'border-2 border-blue-900 bg-white' : ''} ${step.id > currentStep ? 'border-2 bg-blue-900 text-white' : ''} `}
                >
                  {step.id < currentStep ? (
                    <Check className='h-3 w-3 text-white' />
                  ) : (
                    <span
                      className={`text-xs font-medium ${step.id === currentStep ? 'text-white' : 'text-white'} `}
                    >
                      {step.id}
                    </span>
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${step.id <= currentStep ? 'text-blue-900' : 'text-blue-900'} `}
                >
                  {step.name}
                </span>
              </div>

              {step.subtext && (
                <span className='hidden text-xs text-gray-500 lg:block lg:pl-5'>
                  {step.subtext}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className='col-span-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 p-2 shadow-sm'>
        <textarea
          placeholder='Type Your Message'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className='mb-2 h-14 w-full rounded-xl bg-white px-4 py-2 resize-none' // Added py-2 for padding, resize-none to prevent resizing
        />
        <Button 
          className='rounded-3xl bg-blue-900 text-xs text-white'
          onClick={handleSend}
          disabled={sending} // Disable while sending
        >
          {sending ? 'Sending...' : 'Send Message'}
        </Button>
      </div>
    </div>
  )
}