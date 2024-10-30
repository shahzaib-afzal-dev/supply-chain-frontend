import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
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
import fileUploadIcon from '@/assets/dashboard/fileUpload.svg'

export default function ProfileSettingForm() {
  return (
    <form className='sm:grid sm:grid-cols-2 sm:gap-2 sm:gap-x-24 sm:px-16 sm:pt-8'>
          <Input label='First Name' placeholder='Type here' />
          <Input label='Last Name' placeholder='Type here' />
          <Input label='Position' placeholder='Enter your position' />
          <Input label='Phone Number' placeholder='Enter phone number' />
          <Input label=' Linkdin Profile' placeholder='Type here' />
          <div className=''>
            <label className='mb-1 block text-lg font-medium text-blue-900'>
              Picture
            </label>
            <div className='flex w-full flex-col items-center rounded-md border border-dashed border-gray-600 p-5 focus:ring-2 focus:ring-blue-400'>
              <Image src={fileUploadIcon} alt='img' width={100} />
              {/* <input type='file' className='dis' /> */}
            </div>
          </div>
          <div className='flex flex-col lg:-mt-20 lg:gap-y-2'>
            <label className='block text-lg font-medium text-blue-900'>
              Select Language{' '}
            </label>
            <Select>
              <SelectTrigger className='countryDropdown p-4 py-6'>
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
            <label className='block text-lg font-medium text-blue-900'>
              Specify email notification frequency{' '}
            </label>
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
            <label className='block text-lg font-medium text-blue-900'>
              Manage your email notification subscriptions{' '}
            </label>
            <Select>
              <SelectTrigger className='countryDropdown p-4 py-6'>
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
          <div className='mx-auto mt-4 rounded-2xl bg-white p-1 px-8 text-center sm:col-span-2 sm:rounded-full sm:p-3'>
            <Button
              className='rounded-2xl bg-white text-lg text-blue-900 sm:mr-12'
              type='submit'
            >
              Cancle
            </Button>
            <Button
              className='rounded-3xl text-lg xl:px-8 xl:py-8'
              type='submit'
            >
              Save Changes
            </Button>
          </div>
        </form>
  )
}
