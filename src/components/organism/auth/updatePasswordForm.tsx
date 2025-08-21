'use client'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import { Button } from '@/components/ui/button'
import girl from '@/assets/auth/girl.svg'
import eye from '@/assets/auth/eye.svg'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch } from '@/store'
import { updatePasswordAsync } from '@/store/modules/auth/thunks'
import { toast } from 'react-toastify'
import { useParams, useRouter } from 'next/navigation'
import { selectLoading } from '@/store/modules/auth/selectors'
// import dynamic from 'next/dynamic'

// Lazy load heavy deps
// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function UpdatePasswordForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const togglePasswordVisibility = () => setShowPassword(!showPassword)

  const dispatch = useDispatch<AppDispatch>()
  const loading = useSelector(selectLoading)
  const params = useParams()
  console.log(params); 
  const router = useRouter()

  // Extract token from URL
  const token = params?.slug as string

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!password || !confirmPassword) {
      toast.error('Please fill in all fields.', {
        position: 'top-left',
        autoClose: 3000
      })
      return
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters.', {
        position: 'top-left',
        autoClose: 3000
      })
      return
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match.', {
        position: 'top-left',
        autoClose: 3000
      })
      return
    }

    try {
      await dispatch(
        updatePasswordAsync({ token, password: password })
      ).unwrap()
      toast.success('Password updated successfully!', {
        position: 'top-left',
        autoClose: 3000,
        onClose: () => router.push('/passwordChanged') // Redirect after toast closes
      })
      setPassword('')
      setConfirmPassword('')
    } catch (err: unknown) {
      toast.error(
        typeof err === 'string'
          ? err
          : err instanceof Error
            ? err.message
            : 'Request failed',
        { autoClose: 3000, position: 'top-left' }
      )
    }
  }

  return (
    <div className='p-8 sm:mb-28 md:p-12'>
      {/* <ToastContainer /> */}
      {/* Logo */}
      <div className='mb-8 flex justify-center sm:mb-8'>
        <Image src={logo} alt='logo image' width={160} />
      </div>

      {/* Title */}
      <h2 className='flex justify-center whitespace-nowrap text-xl font-extrabold text-gray-900 sm:text-2xl'>
        Add New Password
      </h2>
      <p className='mb-7 flex justify-center px-12 text-center text-xs text-gray-500 sm:px-20 sm:text-base'>
        Type New Password, that contains min 8 letters
      </p>

      <div className='flex justify-center'>
        <Image src={girl} alt='girl img' className='w-[80px] sm:w-[100px]' />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className='mb-3 sm:px-28'>
          <label htmlFor='password' className='text-md font-bold'>
            Password
          </label>
          <div className='relative'>
            <input
              id='password'
              type={showPassword ? 'text' : 'password'}
              placeholder='Enter Your Password'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
              value={password}
              onChange={e => setPassword(e.target.value)}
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

        <div className='mb-6 sm:px-28'>
          <label htmlFor='Confirmpassword' className='text-md font-bold'>
            Confirm Password
          </label>
          <div className='relative'>
            <input
              id='Confirmpassword'
              type={showPassword ? 'text' : 'password'}
              placeholder='Confirm Your Password'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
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

        {/* Submit Button */}
        <div className='sm:px-28'>
          <Button
            type='submit'
            disabled={loading}
            className='w-full rounded-full bg-primary py-6 text-lg text-white transition hover:bg-opacity-95'
          >
            {loading ? 'Updating...' : 'Continue'}
          </Button>
        </div>
      </form>
    </div>
  )
}
