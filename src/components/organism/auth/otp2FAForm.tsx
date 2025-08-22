'use client'

import Image from 'next/image'
import logo from '@/assets/logo.svg'
import { Button } from '@/components/ui/button'
import otp from '@/assets/auth/2FA.svg'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from '@/components/ui/InputOTP'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { verifyTwoFactorAsync } from '@/store/modules/auth/thunks';
import { RootState, AppDispatch } from '@/store';
import dynamic from 'next/dynamic'

// Lazy load heavy deps
const ToastContainer = dynamic(
  () => import('react-toastify').then(mod => mod.ToastContainer),
  { ssr: false }
)


export default function Otp2FAForm() {

    const [votp, setvOtp] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get('userId') || '';

    const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await dispatch(
      verifyTwoFactorAsync({ userId, twoFactorCode: votp })
    );

    if (verifyTwoFactorAsync.fulfilled.match(result)) {
      router.push('/dashboard');
    }
  };
  return (
    <div className='p-8 sm:mb-48 md:p-12'>
       <ToastContainer />
    {/* Logo */}
    <div className='mb-6 flex justify-center sm:mb-12'>
      <Image src={logo} alt='logo image' width={150} />
    </div>

    <div className='mb-4 flex justify-center'>
      <Image src={otp} alt='lock img ' className='w-[100px] sm:w-[150px]' />
    </div>

    {/* Title */}
    <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-900 sm:text-2xl'>
    Two-factor authentication
    </h2>
    <p className='mb-6 flex justify-center px-12 text-center text-xs text-gray-500 sm:mb-8 sm:px-20 sm:text-base'>
      Enter the 6-digit code from your Email
    </p>

    {/* Login Form */}
    <form onSubmit={handleSubmit}>
      <h6 className='sm:mb-2 mb-4 sm:pl-16 pl-5 text-xl font-bold'>Otp</h6>
      {error && <p className="text-red-500">{error}</p>}
      <div className='mb-2 flex justify-center'>
        <InputOTP maxLength={6} color='black' onChange={setvOtp} value={votp}>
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
      <div className='flex justify-around sm:px-4 mb-7'>
        <p>
          Did not receive the code?{' '}
          <span className='text-md font-bold'>Resend Code </span>
        </p>
        <p className='text-md font-bold'>00:29</p>
      </div>
      {/* Submit Button */}
      <div className='sm:px-28 mb-4' >
        <Button className='w-full rounded-full bg-primary py-6 text-white transition hover:bg-opacity-95' type="submit" disabled={loading}>
        {loading ? 'Verifying...' : 'Verify OTP'}
        </Button>
      </div>
    </form>
  </div>
  )
}
