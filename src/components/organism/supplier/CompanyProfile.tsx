import React from 'react'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CalendarIcon } from 'lucide-react'

export default function CompanyProfile() {
  return (
    <>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Legal Company Name
          </label>
          <input
            type='text'
            placeholder='Enter Company Name'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Trade/Brand Name
          </label>
          <input
            type='text'
            placeholder='Enter Brand Name'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Business Type
          </label>
          <input
            type='text'
            placeholder='Business Type'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Country of Registration
          </label>
          <Select defaultValue='us'>
            <SelectTrigger className='supplierSelectionBox w-full rounded-full'>
              <div className='flex items-center gap-2'>
                {/* <span className='flex h-6 w-6 items-center justify-center overflow-hidden rounded-full'>
                  🇺🇸
                </span> */}
                <SelectValue placeholder='Select Country' />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='us'>
                <div className='flex items-center gap-2'>
                  <span>🇺🇸</span>
                  <span>United State</span>
                </div>
              </SelectItem>
              <SelectItem value='ca'>
                <div className='flex items-center gap-2'>
                  <span>🇨🇦</span>
                  <span>Canada</span>
                </div>
              </SelectItem>
              <SelectItem value='uk'>
                <div className='flex items-center gap-2'>
                  <span>🇬🇧</span>
                  <span>United Kingdom</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Year Founded
          </label>
          <div className='relative'>
            <input
              type='text'
              placeholder='Select year'
              className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            <CalendarIcon className='absolute right-3 top-2.5 h-5 w-5 text-gray-400' />
          </div>
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Industry Category
          </label>
          <Select>
            <SelectTrigger className='supplierSelectionBox w-full rounded-full'>
              <SelectValue placeholder='Select Category' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='tech'>Technology</SelectItem>
              <SelectItem value='finance'>Finance</SelectItem>
              <SelectItem value='healthcare'>Healthcare</SelectItem>
              <SelectItem value='retail'>Retail</SelectItem>
              <SelectItem value='manufacturing'>Manufacturing</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Number of Employees
          </label>
          <input
            type='text'
            placeholder='Enter Numbers'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Company Registration Number
          </label>
          <input
            type='text'
            placeholder='Enter registration number'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Tax/VAT ID Number
          </label>
          <input
            type='text'
            placeholder='Enter ID number'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Website
          </label>
          <div className='flex'>
            <div className='supplierSelectionBox rounded-l-md border border-r-0 border-gray-300 bg-gray-100 px-3 py-2 text-gray-500'>
              http://
            </div>
            <input
              type='text'
              placeholder='example.com'
              className='supplierInput w-full rounded-r-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            DUNS Number (optional)
          </label>
          <input
            type='text'
            placeholder='Enter DUNS number'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Primary Contact Name
          </label>
          <input
            type='text'
            placeholder='Enter Contact Name'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div className='md:col-span-2'>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Company Description
          </label>
          <textarea
            placeholder='Enter company description'
            rows={4}
            className='supplierInput w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
      </div>
      <div className='mt-6 flex w-fit gap-2 rounded-full bg-white px-3 py-2'>
        <Button className='rounded-full bg-white text-black'>Cancel</Button>
        <Button className='rounded-full bg-[#0a2e52]'>Save Changes</Button>
      </div>
    </>
  )
}
