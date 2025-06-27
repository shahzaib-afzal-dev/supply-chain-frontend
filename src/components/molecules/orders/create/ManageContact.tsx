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
import { Label } from '@/components/ui/label'
import { X } from 'lucide-react'
import Image from 'next/image'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'

export default function ManageContactPopover() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    topic: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = () => {
    // Handle the contact form submission here
    console.log('Contact form submitted:', formData)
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
          Manage Contact
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-96 p-0 productdevelopmentpopup' align='end'>
        <div className='rounded-lg shadow-lg'>
          {/* Header */}
          <div className='flex items-start justify-between p-4'>
            <div className='flex-1 pr-4'>
              <h3 className='text-sm font-medium leading-tight text-[#003057]'>
                Need help with anything? Get in touch with us
              </h3>
            </div>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setIsOpen(false)}
              className='h-6 w-6 flex-shrink-0 p-0 hover:bg-gray-100'
            >
              <X className='h-4 w-4' />
            </Button>
          </div>

          {/* Content */}
          <div className='space-y-4 p-4'>
            {/* Name and Phone Row */}
            <div className='grid grid-cols-2 gap-3'>
              <div className='space-y-2'>
                <Label
                  htmlFor='name'
                  className='text-sm font-medium text-[#003057]'
                >
                  Name
                </Label>
                <input
                  id='name'
                  placeholder='Enter Name'
                  value={formData.name}
                  onChange={e => handleInputChange('name', e.target.value)}
                  className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                />
              </div>
              <div className='space-y-2'>
                <Label
                  htmlFor='phone'
                  className='text-sm font-medium text-[#003057]'
                >
                  Phone
                </Label>
                <input
                  id='phone'
                  placeholder='(555) 555-5555'
                  value={formData.phone}
                  onChange={e => handleInputChange('phone', e.target.value)}
                  className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                />
              </div>
            </div>

            {/* Email */}
            <div className='space-y-2'>
              <Label
                htmlFor='email'
                className='text-sm font-medium text-[#003057]'
              >
                Email
              </Label>
              <input
                id='email'
                type='email'
                placeholder='Enter Email'
                value={formData.email}
                onChange={e => handleInputChange('email', e.target.value)}
                className='w-full rounded-lg bg-gray-100 p-2 pl-4'
              />
            </div>

            {/* Discussion Topic */}
            <div className='space-y-2'>
              <Label className='text-sm font-medium text-[#003057]'>
                What do you want to discuss?
              </Label>
              <Select
                value={formData.topic}
                onValueChange={value => handleInputChange('topic', value)}
              >
                <SelectTrigger className='w-full border-gray-200 bg-gray-50'>
                  <div className='flex w-full items-center justify-between'>
                    <SelectValue placeholder='Select' />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='general'>General Inquiry</SelectItem>
                  <SelectItem value='support'>Technical Support</SelectItem>
                  <SelectItem value='billing'>Billing Questions</SelectItem>
                  <SelectItem value='partnership'>
                    Partnership Opportunities
                  </SelectItem>
                  <SelectItem value='feedback'>
                    Feedback & Suggestions
                  </SelectItem>
                  <SelectItem value='other'>Other</SelectItem>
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
              onClick={handleSubmit}
              className='bg-[#6366f1] text-white hover:bg-[#5855eb]'
              disabled={!formData.name || !formData.email}
            >
              Contact us
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
