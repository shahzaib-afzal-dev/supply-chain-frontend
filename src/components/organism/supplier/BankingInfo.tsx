import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import React from 'react'

export default function BankingInfo() {
  return (
    <div>
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Bank Name
          </label>
          <input
            type='text'
            placeholder='Enter Bank Name'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            Account Holder Name
          </label>
          <input
            type='text'
            placeholder='Enter Account Holder Name'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            SWIFT/BIC Code
          </label>
          <input
            type='email'
            placeholder='Enter SWIFT/BIC Code'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
            IBAN or Account Number
          </label>
          <input
            type='tel'
            placeholder='Enter IBAN or Account Number'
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
            Currency
          </label>
          <Select>
            <SelectTrigger className='supplierSelectionBox w-full rounded-full'>
              <SelectValue placeholder='Select Currency' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='usd'>USD - US Dollar</SelectItem>
              <SelectItem value='eur'>EUR - Euro</SelectItem>
              <SelectItem value='gbp'>GBP - British Pound</SelectItem>
              <SelectItem value='jpy'>JPY - Japanese Yen</SelectItem>
              <SelectItem value='aed'>AED - UAE Dirham</SelectItem>
              <SelectItem value='inr'>INR - Indian Rupee</SelectItem>
              <SelectItem value='cny'>CNY - Chinese Yuan</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className='mt-6 flex w-fit gap-2 rounded-full bg-white px-3 py-2'>
        <Button className='rounded-full bg-white text-black'>Cancel</Button>
        <Button className='rounded-full bg-[#0a2e52]'>Save Changes</Button>
      </div>
    </div>
  )
}
