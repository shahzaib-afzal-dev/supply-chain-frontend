'use client'
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'

function OrderWebhookSettings(props: {title:string}) {
  const [isTaskAcknoledge, setisTaskAcknoledge] = useState(false)

  return (
    <div className='network col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-12'>
      <h2 className='mb-4 p-4 text-2xl font-semibold text-blue-900'>
        {props.title}
      </h2>

      <div className='networkOuter network justify-center rounded-3xl border bg-white p-6 shadow-xl lg:flex lg:px-16 lg:py-12'>
        <div className='md:gap-8 lg:w-6/12'>
          {/* Order Documents Integration */}
          <div className='rounded-2xl sm:p-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Integration
            </label>
            <Button
              onClick={() => setisTaskAcknoledge(!isTaskAcknoledge)}
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              Set up an integration
              <span className='float-right'>
                {isTaskAcknoledge ? '▲' : '▼'}
              </span>
            </Button>
            {isTaskAcknoledge && (
              <div className='mt-4 rounded-lg bg-gray-100 p-4 shadow-md'>
                <div className='border-b-2 pb-3 text-sm text-gray-600 md:px-3'>
                  <div className='mx-2 mb-2 flex justify-center gap-16'>
                    <div className='flex gap-2'>
                      <input type='checkbox' />
                      <p>Enable</p>
                    </div>
                    <div className='flex gap-2'>
                      <input type='checkbox' />
                      <p>Disable</p>
                    </div>
                  </div>
                </div>
                <div className='mx-auto mt-2 flex justify-end rounded-2xl px-5 text-center'>
                  <Button
                    className='rounded-2xl bg-white text-blue-900'
                    type='submit'
                  >
                    Cancle
                  </Button>
                  <Button className='rounded-3xl' type='submit'>
                    Save Changes
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderWebhookSettings
