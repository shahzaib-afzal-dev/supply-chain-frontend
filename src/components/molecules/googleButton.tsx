import React from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'
import google from '@/assets/auth/google.svg';


export default function GoogleButton() {
  return (
    <Button className='button flex items-center justify-center rounded-full bg-white p-3 text-xs text-black shadow-sm sm:text-base'>
      <Image src={google} alt='Google' className='mr-3 h-4 w-4 sm:h-6 sm:w-6' />
      Sign in with Google
    </Button>
  )
}
