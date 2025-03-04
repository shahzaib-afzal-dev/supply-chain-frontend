'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Mail,
  Plus,
  Target,
  X,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ModrenViewPlan() {
  const [selectedEvent, setSelectedEvent] = useState(
    '24 hours to delivery date'
  )
  const [isEventDropdownOpen, setIsEventDropdownOpen] = useState(false)

  return (
    <div className='relative min-h-screen overflow-scroll element'>
      <div className='flex items-center bg-gradient-to-r from-sky-50/70 to-pink-50/70 py-4 hover:cursor-pointer'>
        <Button variant='ghost' className='mr-2 p-0'>
          <ArrowLeft className='h-5 w-5 text-gray-700' />
        </Button>
        <h1 className='text-lg font-medium text-gray-800'>
          Delivery date warning
        </h1>
      </div>
      <div className='relative grid grid-cols-12'>
        {/* Left side - Workflow builder */}
        <div className='col-span-12 bg-gradient-to-r from-sky-50/70 to-pink-50/70 p-4 md:col-span-8'>
          <div className='relative flex flex-col items-center'>
            <div className='pointer-events-none absolute inset-1 grid grid-cols-12 gap-4 opacity-20'>
              {Array.from({ length: 12 }).map((_, colIndex) => (
                <div key={colIndex} className='col-span-1'>
                  {Array.from({ length: 20 }).map((_, rowIndex) => (
                    <div
                      key={rowIndex}
                      className='flex h-8 items-center justify-center'
                    >
                      <div className='h-1 w-1 rounded-full bg-slate-400'></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className='flex flex-col justify-center'>
              {/* Trigger label */}
              <div className='flex justify-center'>
                <div className='rounded bg-[#0a2540] px-3 py-1 text-xs font-medium text-white'>
                  Trigger
                </div>
              </div>

              <div className='relative'>
                <div className='absolute bottom-10 left-[200px] top-[10px] w-[1px] bg-blue-900/80 md:left-[200px]'></div>

                {/* Order step */}
                <div className='relative mb-12'>
                  <div className='relative z-10 flex rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(0,0,0,0.02)]'>
                    <div className='mr-4 flex items-center justify-center rounded-md bg-gray-100 p-3'>
                      <Zap className='h-5 w-5 text-gray-700' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-medium text-gray-800'>Order</h3>
                      <p className='text-sm text-gray-500'>
                        24 hours to delivery date
                      </p>
                    </div>
                    <button className='text-gray-400 hover:text-gray-600'>
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <circle cx='12' cy='6' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='12' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='18' r='1.5' fill='currentColor' />
                      </svg>
                    </button>
                  </div>
                  {/* <div className='absolute left-[50px] top-[60px] z-0 h-[40px] w-[1px] bg-gray-200/80'></div> */}
                  <div className='absolute left-[197px] top-[70px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                  <div className='absolute left-[197px] top-[120px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                </div>

                {/* Send notification step */}
                <div className='relative mb-12'>
                  <div className='relative z-10 flex rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(0,0,0,0.02)]'>
                    <div className='mr-4 rounded-md bg-gray-100 p-3'>
                      <Target className='h-5 w-5 text-gray-700' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-medium text-gray-800'>
                        Send notification
                      </h3>
                      <p className='text-sm text-gray-500'>To Martin Colan</p>
                    </div>
                    <button className='text-gray-400 hover:text-gray-600'>
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <circle cx='12' cy='6' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='12' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='18' r='1.5' fill='currentColor' />
                      </svg>
                    </button>
                  </div>
                  <div className='absolute left-[197px] top-[70px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                  <div className='absolute left-[197px] top-[120px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                </div>

                {/* Delay step */}
                <div className='relative mb-12'>
                  <div className='relative z-10 flex rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(0,0,0,0.02)]'>
                    <div className='mr-4 rounded-md bg-gray-100 p-3'>
                      <Clock className='h-5 w-5 text-red-500' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-medium text-gray-800'>Delay</h3>
                      <p className='text-sm text-gray-500'>Wait for 12 hours</p>
                    </div>
                    <button className='text-gray-400 hover:text-gray-600'>
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <circle cx='12' cy='6' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='12' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='18' r='1.5' fill='currentColor' />
                      </svg>
                    </button>
                  </div>
                  <div className='absolute left-[197px] top-[70px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                  <div className='absolute left-[197px] top-[120px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                </div>

                {/* Send email step */}
                <div className='relative mb-12'>
                  <div className='relative z-10 flex rounded-xl bg-white p-4 shadow-[0_2px_4px_rgba(0,0,0,0.02)]'>
                    <div className='mr-4 rounded-md bg-gray-100 p-3'>
                      <Mail className='h-5 w-5 text-gray-700' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-medium text-gray-800'>Send email</h3>
                      <p className='text-sm text-gray-500'>
                        To martin.colan@xnames.com
                      </p>
                    </div>
                    <button className='text-gray-400 hover:text-gray-600'>
                      <svg
                        width='20'
                        height='20'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <circle cx='12' cy='6' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='12' r='1.5' fill='currentColor' />
                        <circle cx='12' cy='18' r='1.5' fill='currentColor' />
                      </svg>
                    </button>
                  </div>
                  <div className='absolute left-[197px] top-[70px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540] md:left-[197px]'></div>
                  {/* <div className='absolute left-[197px] md:left-[197px] top-[120px] z-20 h-[8px] w-[8px] rounded-full bg-[#0a2540]'></div> */}
                </div>

                {/* Add step button */}
                <div className='flex justify-center'>
                  <Button
                    variant='ghost'
                    className='flex h-8 w-8 items-center justify-center rounded-full border-[#0a2540] bg-[#0a2540] p-0 hover:bg-[#0a2540]'
                  >
                    <Plus className='h-5 w-5 text-white' />
                  </Button>
                </div>
              </div>

              {/* Bottom action bar */}
              <div className='relative left-4 right-4 mt-2 rounded-full bg-white p-2 shadow-lg md:left-auto md:right-auto md:w-[400px]'>
                <div className='flex overflow-hidden rounded-full border border-gray-300 bg-white shadow-sm'>
                  <Button
                    variant='ghost'
                    className='flex flex-col items-center justify-center gap-2 rounded-l-full border-r border-gray-300 px-10 py-8'
                  >
                    <Target className='h-5 w-5 text-gray-700' />
                    <span className='text-gray-700'>Action</span>
                  </Button>
                  <Button
                    variant='ghost'
                    className='flex flex-col items-center justify-center gap-2 rounded-none border-r border-gray-300 px-10 py-8'
                  >
                    <Zap className='h-5 w-5 text-gray-700' />
                    <span className='text-gray-700'>Condition</span>
                  </Button>
                  <Button
                    variant='ghost'
                    className='flex flex-col items-center justify-center gap-2 rounded-r-full px-10 py-8'
                  >
                    <Clock className='h-5 w-5 text-gray-700' />
                    <span className='text-gray-700'>Delay</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right side - Trigger configuration */}
        <div className='col-span-12 ml-4 mt-4 rounded-md bg-[#F6FBFF] p-1 shadow-sm md:col-span-4 md:p-4'>
          <div className='mb-8 flex items-center justify-between'>
            <h2 className='text-lg font-medium text-gray-800'>Trigger</h2>
            <Button variant='ghost' className='h-auto p-1'>
              <X className='h-5 w-5 text-gray-500' />
            </Button>
          </div>

          <div className='mb-6'>
            <h3 className='mb-2 text-sm font-medium text-gray-700'>Trigger</h3>
            <div className='button flex cursor-pointer items-center justify-between rounded-lg border p-3'>
              <span className='text-gray-800'>Orders</span>
              <ChevronDown className='h-5 w-5 text-gray-500' />
            </div>
          </div>

          <div className='mb-6'>
            <h3 className='mb-2 text-sm font-medium text-gray-700'>Event</h3>
            <div
              className='button mb-2 flex cursor-pointer items-center justify-between rounded-lg border p-3'
              onClick={() => setIsEventDropdownOpen(!isEventDropdownOpen)}
            >
              <span className='text-gray-800'>{selectedEvent}</span>
              <ChevronUp className='h-5 w-5 text-gray-500' />
            </div>

            {isEventDropdownOpen && (
              <div className='dropDownModrenView overflow-hidden rounded-lg border'>
                <div
                className='cursor-pointer border-b p-3'
                onClick={() => {
                  setSelectedEvent('24 hours to delivery date')
                  setIsEventDropdownOpen(false)
                }}
              >
                <p className='text-gray-800'>24 hours to delivery date</p>
              </div>
                <div
                  className='cursor-pointer border-b p-3'
                  onClick={() => {
                    setSelectedEvent('New order group')
                    setIsEventDropdownOpen(false)
                  }}
                >
                  <p className='text-gray-800'>New order group</p>
                  <p className='text-xs text-gray-500'>
                    Triggers when customer create a new group
                  </p>
                </div>
                <div
                  className='cursor-pointer border-b p-3'
                  onClick={() => {
                    setSelectedEvent('New price')
                    setIsEventDropdownOpen(false)
                  }}
                >
                  <p className='text-gray-800'>New price</p>
                  <p className='text-xs text-gray-500'>
                    Triggers when the price has changed
                  </p>
                </div>
                <div
                  className='cursor-pointer p-3'
                  onClick={() => {
                    setSelectedEvent('Order status')
                    setIsEventDropdownOpen(false)
                  }}
                >
                  <p className='text-gray-800'>Order status</p>
                  <p className='text-xs text-gray-500'>
                    Triggers when a status has changed
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className='bottom-10 flex w-[320px] gap-2 border-t-2 pt-6 md:absolute'>
            <Button
              variant='ghost'
              className='flex-1 border border-gray-200 text-gray-700'
            >
              Dismiss
            </Button>
            <Button className='flex-1 bg-[#0a2540] text-white hover:bg-[#0a2540]/90'>
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
