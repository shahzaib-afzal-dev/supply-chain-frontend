'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useState } from 'react'
import userIcon from '@/assets/dashboard/network/userIcon.svg'

// Individual webhook box component
function WebhookBox({ title }: { title: string }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className='profileSettingbox rounded-3xl p-4 shadow-lg'>
      <h3 className='mb-2 text-lg font-semibold text-[#012F53]'>{title}</h3>

      <div className='mb-2'>
        <label className='mb-2 block text-sm font-medium text-[#012F53]'>
          Integration
        </label>
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          className='profileSettingBtn flex w-full items-center justify-between rounded-full p-3 text-left text-[#62686E]'
        >
          Set up an integration
          <span className='float-right'>{isExpanded ? '▲' : '▼'}</span>
        </Button>

        {isExpanded && (
          <div className='mt-0 rounded-lg border bg-transparent p-4 shadow-sm'>
            <div className='mb-3 border-b pb-3'>
              <div className='mb-2 flex gap-8'>
                <div className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    id={`enable-${title}`}
                    className='h-4 w-4'
                  />
                  <label htmlFor={`enable-${title}`} className='text-sm'>
                    Enable
                  </label>
                </div>
                <div className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    id={`disable-${title}`}
                    className='h-4 w-4'
                  />
                  <label htmlFor={`disable-${title}`} className='text-sm'>
                    Disable
                  </label>
                </div>
              </div>
            </div>

            <div className='flex justify-end gap-2'>
              <Button
                className='rounded-lg bg-transparent text-[#012F53]'
                type='button'
              >
                Cancel
              </Button>
              <Button
                className='rounded-full bg-[#012F53] px-8 text-white'
                type='button'
              >
                Save
              </Button>
            </div>
          </div>
        )}
        
      </div>
      {/* Floating Action Button */}
          <div className='absolute left-4 -bottom-5'>
          <button className=" w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center shadow-lg ">
            <Image src={userIcon} alt="User Icon" width={16} height={16} />
          </button>
          </div>
    </div>
  )
}

function OrderWebhookSettings() {
  return (
    <div className='col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-12'>
      <h2 className='mb-6 p-4 text-2xl font-semibold text-[#012F53]'>
        Webhook Settings
      </h2>
      
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
        <div>
          <WebhookBox title='Orders Webhook Integration' />
          {/* Pagination */}
          <div className='mb-8 flex items-center justify-end gap-10 text-nowrap rounded-b-3xl bg-white p-4 '>
            <span className='text-gray-600'>Items per page: 10</span>
            <div className='flex space-x-8 text-gray-600'>
              <button className='hover:underline'>❮</button>
              <button className='hover:underline'>❯</button>
            </div>
          </div>
        </div>
        <div>
          <WebhookBox title='Order Documents Integration' />
          {/* Pagination */}
          <div className='mb-8 flex items-center justify-end gap-10 text-nowrap rounded-b-3xl bg-white p-4 '>
            <span className='text-gray-600'>Items per page: 10</span>
            <div className='flex space-x-8 text-gray-600'>
              <button className='hover:underline'>❮</button>
              <button className='hover:underline'>❯</button>
            </div>
          </div>
        </div>
        <div>
          <WebhookBox title='Order Documents Webhook...' />
          {/* Pagination */}
          <div className='mb-8 flex items-center justify-end gap-10 text-nowrap rounded-b-3xl bg-white p-4 '>
            <span className='text-gray-600'>Items per page: 10</span>
            <div className='flex space-x-8 text-gray-600'>
              <button className='hover:underline'>❮</button>
              <button className='hover:underline'>❯</button>
            </div>
          </div>
        </div>

        {/* <WebhookBox title="Order Documents Integration" />
        <WebhookBox title="Order Documents Webhook..." /> */}
      </div>
    </div>
  )
}

export default OrderWebhookSettings
