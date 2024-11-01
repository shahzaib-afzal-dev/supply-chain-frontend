'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React, { useState } from 'react'
import passwordIcon from '@/assets/dashboard/profile/password.svg'

function SecuritySettings() {
  const [isPasswordDropdownOpen, setIsPasswordDropdownOpen] = useState(false)
  const [isTwoFactorDropdownOpen, setIsTwoFactorDropdownOpen] = useState(false)

  return (
    <div className='network col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-12'>
      <h2 className='mb-4 p-4 text-2xl font-semibold text-blue-900'>
        Security
      </h2>

      <div className='networkOuter network rounded-3xl border bg-white p-6 shadow-xl lg:px-16 lg:py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-8'>
          {/* Password Reset Section */}
          <div className='rounded-2xl p-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Password
            </label>
            <Button
              onClick={() => setIsPasswordDropdownOpen(!isPasswordDropdownOpen)}
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              Reset Password
              <span className='float-right'>
                {isPasswordDropdownOpen ? '▲' : '▼'}
              </span>
            </Button>
            {isPasswordDropdownOpen && (
              <div className='mt-4 rounded-lg bg-gray-100 p-4 shadow-md'>
                <Image
                  className='mx-20 mb-3 mt-1 w-12'
                  src={passwordIcon}
                  alt='password img'
                />
                <p className='border-b-2 pb-3 text-sm text-gray-600 md:px-20'>
                  You can reset your password by using the button below. You
                  will receive an email with a recovery link. Use that link to
                  create a new password.
                </p>
                <div className='flex justify-end'>
                  <Button className='mt-4 w-full rounded-md bg-blue-900 text-white shadow-sm hover:bg-blue-800 sm:w-1/3'>
                    Send Recovery Link
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Two-Factor Authentication Section */}
          <div className='rounded-2xl p-6'>
            <label className='mb-4 block text-lg font-medium text-blue-900'>
              Two-factor authentication
            </label>
            <Button
              onClick={() =>
                setIsTwoFactorDropdownOpen(!isTwoFactorDropdownOpen)
              }
              className='countryDropdown py- flex w-full items-center justify-between rounded-lg bg-gray-100 p-4 text-left text-gray-600'
            >
              Not configured
              <span className='float-right'>
                {isTwoFactorDropdownOpen ? '▲' : '▼'}
              </span>
            </Button>
            {isTwoFactorDropdownOpen && (
              <div className='mt-4 rounded-lg bg-gray-100 p-4 shadow-md'>
                <div className='flex items-center justify-center space-x-4 pt-8'>
                  <label className='flex items-center'>
                    <input type='checkbox' name='2fa' className='mr-2' />
                    Enable
                  </label>
                  <label className='flex items-center'>
                    <input type='checkbox' name='2fa' className='mr-2' />
                    Disable
                  </label>
                </div>
                <br />
                <br />
                <div className='flex justify-end space-x-2 border-t-2 pt-3'>
                  <Button className='rounded-md bg-gray-200 px-4 py-2 text-gray-600 shadow-sm hover:bg-gray-300'>
                    Cancel
                  </Button>
                  <Button className='rounded-md bg-blue-900 px-4 py-2 text-white shadow-sm hover:bg-blue-800'>
                    Setup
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

export default SecuritySettings
