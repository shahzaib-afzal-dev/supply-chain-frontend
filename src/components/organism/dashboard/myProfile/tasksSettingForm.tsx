'use client'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import React, { useState } from 'react'

function TaskSettings() {
  const [isTaskAcknoledge, setisTaskAcknoledge] = useState(false)
  const [isTaskReminder, setIsTaskReminder] = useState(false)
  const [isOverDueTask, setIsOverDueTask] = useState(false)

  return (
    <div className='network col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-12'>
      <h2 className='mb-4 p-4 text-2xl font-semibold text-blue-900'>Task</h2>

      <div className='networkOuter network rounded-3xl border bg-white p-6 shadow-xl lg:px-16 lg:py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-8'>
          {/* Password Reset Section */}
          <div className='rounded-2xl sm:p-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Acknowledge tasks
            </label>
            <Button
              onClick={() => setisTaskAcknoledge(!isTaskAcknoledge)}
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              When do you want to be notified?
              <span className='float-right'>
                {isTaskAcknoledge ? '▲' : '▼'}
              </span>
            </Button>
            {isTaskAcknoledge && (
              <div className='mt-4 rounded-lg bg-gray-100 p-4 shadow-md'>
                <div className='border-b-2 pb-3 text-sm text-gray-600 md:px-3'>
                  <p className='mb-3 mt-1 text-base text-black'>
                    {' '}
                    Order Event{' '}
                  </p>
                  <div className='mx-2'>
                    <div className='flex gap-2'>
                      <input type='checkbox' />
                      <p>Order lines are rejected by the supplier</p>
                    </div>
                    <div className='flex gap-2'>
                      <input type='checkbox' />
                      <p>Reopen request rejected by the supplier</p>
                    </div>
                    <div className='flex gap-2'>
                      <input type='checkbox' />
                      <p>Item details updated by the supplier</p>
                    </div>
                  </div>
                  <p className='mb-3 mt-1 text-base text-black'>
                    {' '}
                    Document events{' '}
                  </p>
                  <div className='mx-2 flex gap-2'>
                    <input type='checkbox' />
                    <p>Item details updated by the supplier</p>
                  </div>
                </div>
                <div className='mx-auto mt-2 flex justify-end rounded-2xl bg-white p-1 text-center'>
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

          {/* Task Reminder */}
          <div className='rounded-2xl sm:p-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Tasks reminder
            </label>
            <Button
              onClick={() => setIsTaskReminder(!isTaskReminder)}
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              Email reminders for suppliers
              <span className='float-right'>{isTaskReminder ? '▲' : '▼'}</span>
            </Button>
            {isTaskReminder && (
              <div className='mt-4 rounded-lg bg-gray-100 p-4 shadow-md'>
                <div className='px-16'>
                  <p className='text-sm font-light'>
                    After how many days should the supplier be reminded to act
                    on issued order lines?
                  </p>
                  <div className='mt-2 flex justify-center gap-2'>
                    <input type='checkbox' />
                    <p>Never</p>
                  </div>
                  <div className='mt-2 w-3/12'>
                    <p>Days</p>
                    <Select>
                      <SelectTrigger className='countryDropdown mt-2 p-4 py-2'>
                        <SelectValue placeholder='7' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel defaultValue={7}>Days</SelectLabel>
                          <SelectItem value='1'>1</SelectItem>
                          <SelectItem value='7'>7</SelectItem>
                          <SelectItem value='14'>14</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <br />
                <div className='mx-auto flex justify-end rounded-2xl border-t-2 px-4 py-2 text-center'>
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

          {/* Task Reminder */}
          <div className='rounded-2xl sm:px-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Overdue tasks
            </label>
            <Button
              onClick={() => setIsOverDueTask(!isOverDueTask)}
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              2 days after the confirmed delivery date
              <span className='float-right'>{isOverDueTask ? '▲' : '▼'}</span>
            </Button>
            {isOverDueTask && (
              <div className='mt-4 rounded-lg bg-gray-100 p-3 shadow-md'>
                <div className='px-8'>
                  <p className='text-sm font-light'>
                    How many days after the confirmed delivery date should the
                    supplier be notified about overdue lines?
                  </p>
                  <div className='mt-2 flex justify-center gap-2'>
                    <input type='checkbox' />
                    <p>Never</p>
                  </div>
                  <div className='mt-2 w-3/12'>
                    <p>Days</p>
                    <Select>
                      <SelectTrigger className='countryDropdown mt-2 p-4 py-2'>
                        <SelectValue placeholder='7' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel defaultValue={7}>Days</SelectLabel>
                          <SelectItem value='1'>1</SelectItem>
                          <SelectItem value='7'>7</SelectItem>
                          <SelectItem value='14'>14</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className='mt-3 text-sm font-light'>
                    Are goods receipts booked during the weekend?notified about
                    overdue lines?
                  </p>
                  <div className='mt-2 flex justify-center gap-8'>
                    <div className='flex items-center justify-center gap-2'>
                      <input type='radio' id='receipts' />
                      <p>Yes</p>
                    </div>
                    <div className='flex items-center justify-center gap-2'>
                      <input type='radio' id='receipts' />
                      <p>No</p>
                    </div>
                  </div>
                </div>
                <br />
                <div className='mx-auto flex justify-end rounded-2xl border-t-2 px-4 py-2 text-center'>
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

export default TaskSettings
