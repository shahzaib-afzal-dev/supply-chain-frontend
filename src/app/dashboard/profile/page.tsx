import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import Image from 'next/image'
import React from 'react'
import fileUploadIcon from '@/assets/dashboard/fileUpload.svg'

export default function Profile() {
  return (
    <div className='grid grid-cols-12 '>
      <div className='xl:col-span-10  col-span-12 rounded-lg p-8 childSection'>
        <h1 className='mb-2 text-2xl font-semibold'>Profile Settings</h1>
        <form className='sm:grid sm:grid-cols-2 sm:gap-2 sm:gap-x-24 sm:px-16 sm:pt-8'>
          <Input label='First Name' placeholder='Type here' />
          <Input label='Last Name' placeholder='Type here' />
          <Input label='Position' placeholder='Enter your position' />
          <Input label='Phone Number' placeholder='Enter phone number' />
          <Input label=' Linkdin Profile' placeholder='Type here' />
          <div className=''>
          <label className="block text-blue-900 text-lg font-medium mb-1">Picture</label>
          <div className='flex flex-col items-center w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400'>
          <Image src={fileUploadIcon} alt='img' width={100}/>
          {/* <input type='file' className='dis' /> */}
          </div>
          </div>
          <div className='lg:-mt-20 flex flex-col lg:gap-y-2 '>
          <label className=" block text-blue-900 text-lg font-medium ">Select Language </label>
          <Select>
              <SelectTrigger className='countryDropdown  p-4 py-6'>
                <SelectValue placeholder='Select Language' />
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
          <label className="block text-blue-900 text-lg font-medium ">Specify email notification frequency </label>
          <Select>
              <SelectTrigger className='countryDropdown p-4 py-6'>
                <SelectValue placeholder='Select email notification Time' />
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
          <label className="block text-blue-900 text-lg font-medium ">Manage your email notification subscriptions </label>
          <Select>
              <SelectTrigger className='countryDropdown  p-4 py-6'>
                <SelectValue placeholder='Select email subscription' />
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
          </div>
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
