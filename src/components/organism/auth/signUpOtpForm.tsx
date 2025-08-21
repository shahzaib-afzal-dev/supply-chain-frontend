'use client'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import { Button } from '@/components/ui/button'
import votp from '@/assets/auth/otp.svg'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from '@/components/ui/InputOTP'
import google from '@/assets/auth/google.svg'
import microsoft from '@/assets/auth/microsoft.svg'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { verifyRegistrationOTPAsync, resendRegistrationOTPAsync } from '../../../store/modules/auth/thunks'
import { selectLoading, selectError } from '../../../store/modules/auth/selectors'
import { toast } from 'react-toastify'
// import dynamic from 'next/dynamic'

// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function SignUpOtpForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || '' // Get email from query param
  const dispatch = useAppDispatch()
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)
  const [otp, setotp] = useState('')
  const [countdown, setCountdown] = useState(29) // 29 seconds countdown
  const [canResend, setCanResend] = useState(false)

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  useEffect(() => {
    if (error) {
      toast.error(error, { position: 'top-left', autoClose: 3000 })
    }
  }, [error])

  const handleOtpChange = (value: string) => {
    setotp(value)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP.', { position: 'top-left', autoClose: 3000 })
      return
    }
    if (!email) {
      toast.error('Email not found. Please sign up again.', { position: 'top-left', autoClose: 3000 })
      return
    }
    try {
      await dispatch(verifyRegistrationOTPAsync({ email, otp })).unwrap()
      toast.success('OTP verified successfully!', {
        position: 'top-left',
        autoClose: 1000,
        onClose: () => router.push('/')
      })
    } catch {
      // Error handled via Redux and toast in useEffect
    }
  }

  const handleResend = async () => {
    if (!canResend || !email) return
    try {
      await dispatch(resendRegistrationOTPAsync({ email })).unwrap()
      toast.success('OTP resent!', { position: 'top-left', autoClose: 3000 })
      setCountdown(29)
      setCanResend(false)
    } catch {
      // Error handled via Redux and toast
    }
  }

  const formatCountdown = () => `00:${countdown < 10 ? '0' : ''}${countdown}`

  return (
    <div className='p-8 sm:mb-32 md:p-12'>
      {/* <ToastContainer /> */}
      {loading && <p>Loading...</p>}
      {/* Logo and title unchanged */}
      <div className='mb-6 flex justify-center sm:mb-12'>
        <Image src={logo} alt='logo image' width={150} />
      </div>
      <div className='mb-5 flex justify-center'>
        <Image src={votp} alt='lock img ' className='w-[100px] sm:w-[100px]' />
      </div>
      <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-900 sm:text-2xl'>
        OTP Verification
      </h2>
      <p className='mb-1 flex justify-center px-12 text-center text-xs text-gray-500 sm:mb-8 sm:px-20 sm:text-base'>
        A 6-digit otp is sent to your email address
      </p>
      {/* Form */}
      <form onSubmit={handleSubmit}>
        <h6 className='mb-2 sm:pl-16 pl-6 text-xl font-bold'>Otp</h6>
        <div className='mb-2 flex justify-center'>
          <InputOTP maxLength={6} value={otp} onChange={handleOtpChange} color='black'>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <div className='flex justify-around px-4 mb-7'>
          <p>
            Did not receive the code?{' '}
            <span
              className={`text-md font-bold ${canResend ? 'cursor-pointer text-blue-600' : 'text-gray-400'}`}
              onClick={handleResend}
            >
              Resend Code
            </span>
          </p>
          <p className='text-md font-bold'>{formatCountdown()}</p>
        </div>
        <div className='sm:px-28 mb-4'>
          <Button
            type='submit'
            className='w-full rounded-full bg-primary py-6 text-white transition hover:bg-opacity-95'
            disabled={loading}
          >
            Continue
          </Button>
        </div>
        {/* Rest of the component (login link, social icons) unchanged */}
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
