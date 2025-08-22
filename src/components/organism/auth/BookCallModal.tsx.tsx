'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DialogContent, DialogTitle } from '@/components/ui/dialog'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function BookCallModal() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [linkedin, setLinkedin] = useState('')
  const [topic, setTopic] = useState('')
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const times = ['9:00 am', '9:15 am', '9:30 am', '9:45 am', '10:00 am']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({
      fullName,
      email,
      linkedin,
      topic,
      date,
      selectedTime
    })
  }

  return (
    <DialogContent className='origin-center scale-90 overflow-hidden rounded-[40px] border-0 bg-transparent p-0 shadow-2xl sm:max-w-[1200px]'>
      <div className='h-full w-full rounded-[50px] bg-[#ebeef3] p-6'>
        {/* <DialogClose className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 z-10">
        <X size={24} />
      </DialogClose> */}

        <div className='grid min-h-[300px] grid-cols-5 rounded-2xl'>
          {/* Left Column: Form Fields */}
          <div className='col-span-2 space-y-6 border-r-2 border-gray-300 px-8 pt-8'>
            <div className='space-y-4'>
              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>
                  Full Name *
                </label>
                <input
                  type='text'
                  placeholder='Adrian Kowalski'
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  required
                  className='w-full rounded-xl border-2 border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>
                  E-mail *
                </label>
                <input
                  type='email'
                  placeholder='you@example.com'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className='w-full rounded-xl border-2 border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>
                  LinkedIn
                </label>
                <input
                  type='text'
                  placeholder='linkedin.com/adamkowalski'
                  value={linkedin}
                  onChange={e => setLinkedin(e.target.value)}
                  className='w-full rounded-xl border-2 border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div>
                <label className='mb-2 block text-sm font-medium text-gray-700'>
                  Conversation Topic
                </label>
                <input
                  type='text'
                  placeholder='Recruitment'
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  className='w-full rounded-xl border-2 border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500'
                />
              </div>
            </div>
          </div>

          {/* Right Column: Calendar and Time Selection */}
          <div className='col-span-3 px-8 pt-8'>
            <div className='mb-6'>
              <DialogTitle className='mb-2 text-2xl font-semibold text-gray-900'>
                Schedule a meeting with one of our experts
              </DialogTitle>
              <p className='text-gray-600'>
                Schedule a quick 15-min call to discuss possible work
                opportunities.
              </p>
            </div>

            <div className='mb-4'>
              <h3 className='mb-4 text-lg font-medium text-gray-900'>
                Select a Day
              </h3>

              <div className='flex gap-8'>
                {/* Calendar */}
                <div className='flex-shrink-0'>
                  <div className='mb-4 flex items-center justify-between'>
                    <h4 className='text-base font-medium text-gray-700'>
                      December 2025
                    </h4>
                    <div className='flex gap-1'>
                      <button className='rounded p-1 hover:bg-gray-100'>
                        <ChevronLeft size={16} className='text-gray-400' />
                      </button>
                      <button className='rounded p-1 hover:bg-gray-100'>
                        <ChevronRight size={16} className='text-gray-400' />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className='grid grid-cols-7 gap-1 text-center'>
                    {/* Header */}
                    {/* {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div
                      key={day}
                      className='flex h-8 w-8 items-center justify-center text-sm font-medium text-gray-500'
                    >
                      {day}
                    </div>
                  ))} */}
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                      <div
                        key={`${day}-${index}`} // Unique key like "S-0", "M-1", "T-2", etc.
                        className='flex h-8 w-8 items-center justify-center text-sm font-medium text-gray-500'
                      >
                        {day}
                      </div>
                    ))}

                    {/* Calendar Days */}
                    {[...Array(31)].map((_, i) => {
                      const day = i + 1
                      const isSelected = day === 6
                      return (
                        <button
                          key={day}
                          onClick={() => setDate(new Date(2025, 11, day))}
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors ${
                            isSelected
                              ? 'bg-[#80dafb] text-white'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          {day}
                        </button>
                      )
                    })}
                  </div>
                </div>
                {/* Time Slots */}
                <div className='w-1/3'>
                  <div className='mb-4 flex items-center justify-between'>
                    <span className='text-base font-medium text-gray-900'>
                      Tuesday, Dec 06
                    </span>
                    <span className='flex items-center gap-1 text-sm text-gray-500'>
                      <div className='h-2 w-2 rounded-full border border-gray-400'></div>
                      15 min
                    </span>
                  </div>

                  <div className='max-h-[200px] space-y-2 overflow-y-auto'>
                    {times.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`w-full rounded-xl border-2 border-gray-300 px-2 py-2 text-center transition-colors ${
                          selectedTime === time
                            ? 'font-bold text-primary'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='border-t-2 border-gray-300 px-8 py-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-start gap-3'>
              <Checkbox
                id='terms'
                checked={acceptedTerms}
                onCheckedChange={checked => setAcceptedTerms(!!checked)}
                className='mt-0.5'
              />
              <label
                htmlFor='terms'
                className='text-sm leading-relaxed text-gray-600'
              >
                I have read and accept the <br />
                <a
                  href='#'
                  className='font-semibold text-primary hover:text-blue-700'
                >
                  Terms of Service & Privacy Policy
                </a>
              </label>
            </div>

            <Button
              type='submit'
              onClick={handleSubmit}
              className='h-[28px] rounded-[21px] bg-gradient-to-b from-[#1F4C78] via-[#13395E] to-[#012F53] px-[23px] py-4 font-medium text-white shadow-[inset_-0.58px_-0.77px_1.35px_rgba(255,255,255,0.15),0px_0.8px_6.7px_rgba(0,0,0,0.31)] transition'
            >
              Schedule a call
            </Button>
          </div>

          <p className='mt-4 text-sm text-gray-500'>
            This site is protected by reCAPTCHA and the Google{' '}
            <a
              href='#'
              className='font-semibold text-primary hover:text-blue-700'
            >
              Privacy Policy
            </a>{' '}
            and
            <a
              href='#'
              className='font-semibold text-primary hover:text-blue-700'
            >
              Terms of Service{' '}
            </a>
            apply.
          </p>
        </div>
      </div>
    </DialogContent>
  )
}
