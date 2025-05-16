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
import Image from 'next/image'
import React, { useState } from 'react'
import userIcon from '@/assets/dashboard/network/userIcon.svg'

function TaskSettings() {
  const [isTaskAcknoledge, setisTaskAcknoledge] = useState(false)
  const [isTaskReminder, setIsTaskReminder] = useState(false)
  const [isOverDueTask, setIsOverDueTask] = useState(false)

  return (
    <div className=' col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-0'>
      <h2 className='mb-4 p-4 text-2xl font-semibold text-[#012F53]'>Task</h2>

      <div className='profileSettingbox rounded-3xl border bg-white p-6 shadow-xl lg:px-16 lg:py-12 lg:pb-20'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-8'>
          {/* Password Reset Section */}
          <div className='rounded-2xl sm:p-6'>
            <label className='mb-4 block text-lg font-medium text-[#012F53]'>
              Acknowledge tasks
            </label>
            <Button
              onClick={() => setisTaskAcknoledge(!isTaskAcknoledge)}
              className='flex w-full items-center justify-between rounded-full profileSettingBtn p-6 text-left text-[#62686E]'
            >
              When do you want to be notified?
              <span className='float-right'>
                {isTaskAcknoledge ? '▲' : '▼'}
              </span>
            </Button>
            {isTaskAcknoledge && (
              <div className='pt-6 rounded-b-3xl bg-transparent p-4 shadow-md'>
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
                <div className='mx-auto mt-2 flex justify-end rounded-2xl  p-1 text-center'>
                  <Button
                    className='rounded-2xl bg-transparent text-[#012F53]'
                    type='submit'
                  >
                    Cancel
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
            <label className='mb-4 block text-lg font-medium text-[#012F53]'>
              Tasks reminder
            </label>
            <Button
              onClick={() => setIsTaskReminder(!isTaskReminder)}
              className='flex w-full items-center justify-between profileSettingBtn p-6 text-left text-[#62686E] rounded-full'
            >
              Email reminders for suppliers
              <span className='float-right'>{isTaskReminder ? '▲' : '▼'}</span>
            </Button>
            {isTaskReminder && (
              <div className='pt-6 rounded-b-3xl bg-transparent p-4 shadow-md'>
                <div className='px-16'>
                  <p className='text-sm font-light'>
                    After how many days should the supplier be reminded to act
                    on issued order lines?
                  </p>
                  <div className='mt-2 flex justify-left gap-2'>
                    <input type='checkbox' />
                    <p>Never</p>
                  </div>
                  <div className='mt-2 w-3/12'>
                    <p className='text-gray-500 text-sm'>Day(s)*</p>
                    <Select>
                      <SelectTrigger className='bg-transparent border-l-0 border-r-0 border-t-0 border-b-2 border-[#64748B] mt-2 rounded-none'>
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
                    className='rounded-2xl bg-transparent text-[#012F53]'
                    type='submit'
                  >
                    Cancel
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
            <label className='mb-4 block text-lg font-medium text-[#012F53]'>
              Overdue tasks
            </label>
            <Button
              onClick={() => setIsOverDueTask(!isOverDueTask)}
              className=' flex w-full items-center justify-between profileSettingBtn p-6 text-left text-[#62686E] rounded-full'
            >
              2 days after the confirmed delivery date
              <span className='float-right'>{isOverDueTask ? '▲' : '▼'}</span>
            </Button>
            {isOverDueTask && (
              <div className='pt-6 rounded-b-3xl bg-transparent p-3 shadow-md'>
                <div className='px-8'>
                  <p className='text-sm font-light'>
                    How many days after the confirmed delivery date should the
                    supplier be notified about overdue lines?
                  </p>
                  <div className='mt-2 flex justify-left gap-2'>
                    <input type='checkbox' />
                    <p>Never</p>
                  </div>
                  <div className='mt-2 w-3/12'>
                  <p className='text-gray-500 text-sm'>Day(s)*</p>
                    <Select>
                      <SelectTrigger className='bg-transparent w-2/3 border-l-0 border-r-0 border-t-0 border-b-2 border-[#64748B] mt-2 rounded-none'>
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
                  Are goods receipts booked during the weekend?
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
                    className='rounded-2xl bg-transparent text-blue-900'
                    type='submit'
                  >
                    Cancel
                  </Button>
                  <Button className='rounded-3xl' type='submit'>
                    Save Changes
                  </Button>
                </div>
              </div>
            )}
          </div>
          
        </div>
        {/* Floating Action Button */}
          <div className='absolute -bottom-8 left-8 flex justify-end mr-20 mb-2 md:mb-4'>
          <button className=" w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center shadow-lg ">
            <Image src={userIcon} alt="User Icon" width={16} height={16} />
          </button>
          </div>
      </div>
      {/* Pagination */}
          <div className='mb-8 flex items-center justify-end gap-10 text-nowrap rounded-b-3xl bg-white p-4 '>
            <span className='text-gray-600'>Items per page: 10</span>
            <div className='flex space-x-8 text-gray-600'>
              <button className='hover:underline'>❮</button>
              <button className='hover:underline'>❯</button>
            </div>
          </div>
    </div>
  )
}

export default TaskSettings
