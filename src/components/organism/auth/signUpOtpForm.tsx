import Image from 'next/image'
import logo from '@/assets/logo.svg'
import { Button } from '@/components/ui/button'
import otp from '@/assets/auth/otp.svg'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot
} from '@/components/ui/InputOTP'
import google from '@/assets/auth/google.svg'
import microsoft from '@/assets/auth/microsoft.svg'
import Link from 'next/link'

export default function SignUpOtpForm() {
  return (
    <div className='p-8 sm:mb-32 md:p-12'>
      {/* Logo */}
      <div className='mb-6 flex justify-center sm:mb-12'>
        <Image src={logo} alt='logo image' width={150} />
      </div>

      <div className='mb-5 flex justify-center'>
        <Image src={otp} alt='lock img ' className='w-[100px] sm:w-[100px]' />
      </div>

      {/* Title */}
      <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-900 sm:text-2xl'>
        OTP Verification
      </h2>
      <p className='mb-1 flex justify-center px-12 text-center text-xs text-gray-500 sm:mb-8 sm:px-20 sm:text-base'>
        A 6-digit otp is sent to your email address
      </p>

      {/* Login Form */}
      <form>
        <h6 className='mb-2 pl-16 text-xl font-bold'>Otp</h6>
        <div className='mb-1 flex justify-center'>
          <InputOTP maxLength={6} color='black'>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={1} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={3} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={4} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <div className='flex justify-around px-4 mb-7'>
          <p>
            Didn't receive the code?{' '}
            <span className='text-md font-bold'>Resend Code </span>
          </p>
          <p className='text-md font-bold'>00:29</p>
        </div>
        {/* Submit Button */}
        <div className='sm:px-28 mb-4'>
          <Button className='w-full rounded-full bg-primary py-6 text-white transition hover:bg-opacity-95'>
            Continue
          </Button>
        </div>
        <div className='text-center '>
            <p className='mb-4' > <span className='font-bold cursor-pointer'><Link href='/'> Login</Link></span> with another account</p>
            <p className='mb-4'>Or</p>
            <div className=' flex justify-center gap-4'>
                <Image className='cursor-pointer' src={google} alt='google ' width={30}/>
                <Image className='cursor-pointer' src={microsoft} alt='microsoft' width={30}/>
            </div>
        </div>
      </form>
    </div>
  )
}
