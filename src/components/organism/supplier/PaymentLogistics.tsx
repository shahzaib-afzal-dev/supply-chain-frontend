import { Button } from '@/components/ui/button'
import React from 'react'

export default function PaymentLogistics() {
  return (
    <div>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Payment Terms
          </label>
          <input
            type='text'
            placeholder='Enter Payment Terms'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Delivery Lead Time
          </label>
          <input
            type='text'
            placeholder='Enter Delivery Lead Time'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Minimum Order Quantity
          </label>
          <input
            type='email'
            placeholder='Enter Minimum Order Quantity'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Incoterms
          </label>
          <input
            type='tel'
            placeholder='Enter Incoterms'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Port of Discharge
          </label>
          <input
            type='tel'
            placeholder='Enter Port of Discharge'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Shipping Methods Supported
          </label>
          <input
            type='tel'
            placeholder='Enter Shipping Methods Supported'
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
