import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import React from 'react'

export default function Profile() {
  return (
    <div className='grid grid-cols-12 '>
      <div className='xl:col-span-10  col-span-12 rounded-lg p-8 childSection'>
        <h1 className='mb-6 text-2xl font-semibold'>Profile Settings</h1>
        <form className='sm:grid sm:grid-cols-2 sm:gap-6 sm:px-16 sm:pt-8'>
          <Input label='First Name' placeholder='Type here' />
          <Input label='Last Name' placeholder='Type here' />
          <Input label='Position' placeholder='Enter your position' />
          <Input label='Phone Number' placeholder='Enter phone number' />
          <Input label='Linkdin Profile' placeholder='Type here' />
          <input type='file' className='flex flex-col  pt-8 justify-center items-center' />
          <Select>
              <SelectTrigger className='countryDropdown mt-2 p-4 py-6'>
                <SelectValue placeholder='Select Country' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value='est'>
                    Eastern Standard Time (EST)
                  </SelectItem>
                  <SelectItem value='cst'>
                    Central Standard Time (CST)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
          </Select>
          <Select>
              <SelectTrigger className='countryDropdown mt-2 p-4 py-6'>
                <SelectValue placeholder='Select Country' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value='est'>
                    Eastern Standard Time (EST)
                  </SelectItem>
                  <SelectItem value='cst'>
                    Central Standard Time (CST)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
          </Select>
          <Select>
              <SelectTrigger className='countryDropdown mt-2 p-4 py-6'>
                <SelectValue placeholder='Select Country' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value='est'>
                    Eastern Standard Time (EST)
                  </SelectItem>
                  <SelectItem value='cst'>
                    Central Standard Time (CST)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
          </Select>
          <div className='bg-white sm:col-span-2 mx-auto sm:p-3 p-1 sm:rounded-full rounded-2xl text-center mt-4 px-8'>
          <Button className='rounded-2xl bg-white text-lg sm:mr-12 text-blue-900' type='submit'>
            Cancle
          </Button>
          <Button className='rounded-2xl text-lg' type='submit'>
            Save Changes
          </Button>
          </div>
        </form>
      </div>
      <div className='col-span-2'>
      <h2 className='hidden xl:block text-center text-xl font-extrabold text-blue-900'>
        Profile Completed
      </h2>
        <ProfileCompletion />
      </div>
    </div>
  )
}
