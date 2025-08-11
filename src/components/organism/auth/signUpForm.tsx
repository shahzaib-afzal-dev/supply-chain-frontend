'use client'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import vector from '@/assets/auth/vector.svg'
import google from '@/assets/auth/google.svg'
import microsoft from '@/assets/auth/microsoft.svg'
import eye from '@/assets/auth/eye.svg'
import { Button } from '@/components/ui/button'
import leftLine from '@/assets/auth/leftLine.svg'
import rightLine from '@/assets/auth/rightLine.svg'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import Link from 'next/link'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { registerAsync } from '../../../store/modules/auth/thunks'
import {
  selectError,
  selectLoading
} from '../../../store/modules/auth/selectors'

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useAppDispatch()
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const handleRegister = async (
    username: string,
    password: string,
    email: string
  ) => {
    await dispatch(registerAsync({ username, password, email }))
  }

  return (
    <div className='p-8 md:p-12'>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {/* Logo */}
      <div className='mb-4 flex justify-center'>
        <Image src={logo} alt='logo image' width={160} height={120} />
      </div>

      {/* Title */}
      <h2 className='mb-1 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-700 sm:text-2xl'>
        Welcome to the Supply Chain Portal
      </h2>
      <p className='mb-8 flex justify-center text-sm text-gray-500 sm:text-base'>
        Optimize Your Supply Chain Efficiency
      </p>

      {/* Login Form */}
      <form>
        <div className='grid sm:grid-cols-2 sm:gap-4'>
          <div className='mb-3'>
            <label htmlFor='email' className='text-md font-bold'>
              First Name
            </label>
            <input
              id='firstname'
              type='text'
              placeholder='Enter Your First Name'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>
          <div className='mb-3'>
            <label htmlFor='name' className='text-md font-bold'>
              Email
            </label>
            <input
              id='email'
              type='email'
              placeholder='Enter Your Email'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>
          <div className='mb-3'>
            <label htmlFor='sureName' className='text-md font-bold'>
              Sure Name
            </label>
            <input
              id='sureName'
              type='text'
              placeholder='Enter Your Sure Name'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>

          <div className='mb-3'>
            <label htmlFor='password' className='text-md font-bold'>
              Password
            </label>
            <div className='relative'>
              <input
                id='password'
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter Your Password'
                className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
              />
              <Image
                src={eye}
                className='absolute right-5 top-5 cursor-pointer'
                alt='eye img'
                width={25}
                height={25}
                onClick={togglePasswordVisibility}
              />
            </div>
          </div>
          <div className='mb-4'>
            <label htmlFor='password' className='text-md font-bold'>
              Select Country
            </label>
            <Select>
              <SelectTrigger className='countryDropdown mt-2 p-4 py-6'>
                <SelectValue placeholder='Select Country' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value='est'>
                    Eastern Standard Time (EST)
                  </SelectItem>
                  <SelectItem value='cst'>
                    Central Standard Time (CST)
                  </SelectItem>
                  <SelectItem value='mst'>
                    Mountain Standard Time (MST)
                  </SelectItem>
                  <SelectItem value='pst'>
                    Pacific Standard Time (PST)
                  </SelectItem>
                  <SelectItem value='akst'>
                    Alaska Standard Time (AKST)
                  </SelectItem>
                  <SelectItem value='hst'>
                    Hawaii Standard Time (HST)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div className='mb-8'>
            <label htmlFor='Confirm Password' className='text-md font-bold'>
              Confirm Password
            </label>
            <div className='relative'>
              <input
                id='Confirm Password'
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter Your Password'
                className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
              />
              <Image
                src={eye}
                className='absolute right-5 top-5 cursor-pointer'
                alt='eye img'
                width={25}
                height={25}
              />
            </div>
          </div>

          {/* <div className='mb-6 flex items-center justify-between'>
          <div className='flex items-center'>
            <input
              id='remember'
              type='checkbox'
              className='h-4 w-4 text-primary focus:ring-primary'
            />
            <label htmlFor='remember' className='ml-2 text-sm text-gray-600'>
              Yes, I want personalized insights and workflow recommendations, we
              promise no spamming. (Optional)
            </label>
          </div>
        </div> */}
        </div>
        {/* Submit Button */}
        <div className='sm:px-20'>
          <Button 
          onClick={() => handleRegister('username', 'password', 'email')}
          className='loginButton flex w-full items-center justify-between rounded-full bg-primary px-2 py-6 pl-8 text-white transition hover:bg-opacity-95'>
            <span className=''>Let’s Get Started</span>
            <div className='icon flex h-10 w-10 items-center justify-center rounded-full'>
              <Image className=' ' src={vector} alt='vector' />
            </div>
          </Button>
        </div>
      </form>
      <div className='px-22 mt-4 flex justify-center sm:gap-3'>
        <Image src={leftLine} alt='line img' />
        <p className='text-center text-xs text-gray-500 sm:text-balance'>
          or signUp with email
        </p>
        <Image src={rightLine} alt='line img' />
      </div>
      {/* Social Sign-In */}
      <div className='mt-6 flex flex-col gap-4 lg:px-20'>
        <Button
          className='button flex items-center justify-center rounded-full bg-white p-6 text-xs text-black shadow-sm sm:text-base'
          size={'md'}
        >
          <Image
            src={google}
            alt='Google'
            className='mr-3 h-4 w-4 sm:h-6 sm:w-6'
          />
          Sign in with Google
        </Button>
        {/* <GoogleButton/> */}
        <Button
          className='button flex items-center justify-center rounded-full bg-white p-6 text-xs text-black shadow-sm sm:text-base'
          size={'md'}
        >
          <Image
            src={microsoft}
            alt='Microsoft'
            className='mr-3 h-4 w-4 sm:h-5 sm:w-5'
          />
          Sign in with Microsoft
        </Button>
        {/* <MicrosoftButton/> */}
      </div>
      <div className='mt-6 text-center text-sm'>
        <p className='mt-4'>
          Already Have an account?{' '}
          <Link href='/' className='font-extrabold'>
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
