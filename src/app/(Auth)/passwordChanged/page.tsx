import ThemeComponent from '@/components/organism/auth/themeComponent'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import logo from '@/assets/logo.svg'
import verified from '@/assets/auth/verified.svg'
import Link from 'next/link'

export default function PasswordChanged() {
  return (
    <div className='flex min-h-screen element items-center justify-center overflow-auto bg-[linear-gradient(to_top_right,_#E5D9F2_20%,_white_60%,_white_60%,_#E5D9F2_100%)]'>
      <div className='grid w-full max-w-full grid-cols-1 rounded-xl lg:max-w-7xl xl:grid-cols-2'>
        {/* Left Section (Form Section) */}
        <div className='p-8 sm:mb-56 md:p-12'>
          {/* Logo */}
          <div className='mb-8 flex justify-center sm:mb-12'>
            <Image src={logo} alt='logo image' width={160} />
          </div>

          <div className='mb-16 flex justify-center'>
            <Image
              src={verified}
              alt='lock img '
              className='w-[150px] sm:w-[200px]'
            />
          </div>

          {/* Title */}
          <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-900 sm:text-2xl'>
            Password Changed
          </h2>
          <p className='mb-4 flex justify-center px-12 text-center text-xs text-gray-500 sm:mb-8 sm:px-20 sm:text-base'>
            Password successfully changed. Please continue to log in with your
            new password.
          </p>

          {/* Submit Button */}
          <div className='sm:px-28'>
            <Link href='/'>
              <Button className='w-full rounded-full bg-primary py-6 text-white transition hover:bg-opacity-95'>
                Continue
              </Button>
            </Link>
          </div>
          {/* </form> */}
        </div>

        {/*Right Section */}
        <ThemeComponent />
      </div>
    </div>
  )
}
