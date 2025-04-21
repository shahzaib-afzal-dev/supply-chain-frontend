import { Button } from '@/components/ui/button'
import React from 'react'

export default function BusinessForm() {
  return (
    <div>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Products/Services Offered
          </label>
          <input
            type='text'
            placeholder='Enter Services Offered'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Product Categories / Keywords
          </label>
          <input
            type='text'
            placeholder='Enter Product Categories'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Certifications
          </label>
          <input
            type='email'
            placeholder='Enter Certifications'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Countries Operated In
          </label>
          <input
            type='tel'
            placeholder='Enter Countries Operated In'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
      </div>
      <div className='mt-6 flex w-fit gap-2 rounded-full bg-white px-3 py-2'>
        <Button className='rounded-full bg-white text-black'>Cancel</Button>
        <Button className='rounded-full bg-[#0a2e52]'>Save Changes</Button>
      </div>
    </div>
  )
}
