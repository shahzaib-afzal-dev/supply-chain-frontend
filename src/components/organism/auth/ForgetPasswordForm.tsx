import Image from 'next/image'
import logo from '@/assets/logo.svg'
import { Button } from '@/components/ui/button'
import lock from '@/assets/auth/lock.svg'

export default function ForgetPasswordForm() {
  return (
    <div className='p-8 sm:mb-44 md:p-12'>
      {/* Logo */}
      <div className='mb-8 sm:mb-12 flex justify-center'>
        <Image src={logo} alt='logo image' width={160}  />
      </div>

      <div className='flex justify-center'>
        <Image src={lock} alt='lock img ' className='w-[150px] sm:w-[180px]' />
      </div>

      {/* Title */}
      <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-900 sm:text-2xl'>
        Forget Password
      </h2>
      <p className='sm:mb-8 mb-4 flex justify-center text-center px-12 sm:px-20 text-xs text-gray-500 sm:text-base'>
      Dont worry! it happens. Please enter the email
      associated with your account 
      </p>
     

      {/* Login Form */}
      <form>
        <div className=' '>
          <div className='mb-8 sm:px-28'>
            <label htmlFor='email' className='text-md font-bold'>
              Email
            </label>
            <input
              id='email'
              type='email'
              placeholder='Enter Your Email'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>


        </div>
        {/* Submit Button */}
        <div className='sm:px-28'>
          <Button className='w-full rounded-full bg-primary py-6  text-white transition hover:bg-opacity-95'>
            Continue
          </Button>
        </div>
      </form>
      

    </div>
  )
}
