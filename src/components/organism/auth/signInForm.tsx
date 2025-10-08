'use client'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import vector from '@/assets/auth/vector.svg'
import google from '@/assets/auth/google.svg'
import microsoft from '@/assets/auth/microsoft.svg'
import eye from '@/assets/auth/eye.svg'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
// import { loginAsync } from '@/store/modules/auth/thunks'
import {
  // selectError,
  selectLoading,
  selectIsAuthenticated
} from '@/store/modules/auth/selectors'
// import { BounceLoader } from 'react-spinners'
import { loginAsync, googleAuthAsync } from '@/store/modules/auth/thunks'

import dynamic from 'next/dynamic'

// // Lazy load heavy deps
// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

const BounceLoader = dynamic(
  () => import('react-spinners').then(mod => mod.BounceLoader),
  { ssr: false }
)

export default function SignInForm() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  // const loading = useAppSelector(state => state.auth.loading)
  const loading = useAppSelector(selectLoading)
  // const error = useAppSelector(selectError)

  // const user = useAppSelector(selectUser)
  // const [error, setError] = useState('');

  // const handleLogin = () => {
  //   if (username === 'demo' && password === 'demo') {
  //     router.push('/dashboard', { scroll: false });
  //   } else {
  //     setError('Invalid username or password');
  //   }
  // };

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  // const handleLogin = async () => {
  //   try {
  //     const result = await dispatch(loginAsync({ username, password })).unwrap();

  //     if (!result) throw new Error("Invalid login response");

  //     // Store token or any other session data if needed
  //     localStorage.setItem("token", "authenticated");

  //     toast.success(`Welcome, ${result}!`, {
  //       position: "top-left",
  //       autoClose: 3000,
  //     });

  //     // Redirect after short delay
  //     setTimeout(() => {
  //       router.push("/dashboard", { scroll: false });
  //     }, 1500);
  //   } catch{
  //     // console.error("Login failed:", error);
  //     toast.error("Invalid username or password!", {
  //       position: "top-left",
  //       autoClose: 3000,
  //     });
  //   }
  // };

  const handleLogin = async () => {
    try {
      const result = await dispatch(loginAsync({ email, password })).unwrap()

      if (result.twoFactorEnabled) {
        toast.info(result.message || '2FA required. Please check your email.', {
          position: 'top-left',
          autoClose: 1500
        })
        router.push(`/otp-2fa?userId=${result.userId}`)
        return;
      }

      toast.success(`Welcome, ${result.user?.name || 'User'}!`, {
        position: 'top-left',
        autoClose: 1500
      })
      router.push('/dashboard')
    } catch (error){
       toast.error(String(error), {
              autoClose: 3000,
              position: 'top-right'
            })
      // toast.error(error || 'Invalid email or password!', {
      //   position: 'top-left',
      //   autoClose: 1500
      // })
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  // Add this function to your SignInForm component
 const handleGoogleSignIn = async () => {
    try {
      await dispatch(googleAuthAsync()).unwrap();
      // The actual redirect happens in the thunk, so no further action needed here
          } catch (error) {
              const errorMessage =
                typeof error === 'object' && error !== null && 'message' in error
                  ? (error as { message?: string }).message
                  : undefined;
             toast.error(errorMessage || 'Google Sign-In failed. Please try again.', {
        position: 'top-left',
        autoClose: 3000
      });
            }
    // } catch (error) {
    //   toast.error('Google Sign-In failed. Please try again.', {
    //     position: 'top-left',
    //     autoClose: 3000
    //   });
    // }
  }
  //   if (username === 'demo' && password === 'demo') {
  //     localStorage.setItem("token", "authenticated");
  //     toast.success('Login successful! Redirecting...', { position: 'top-left' })
  //     setTimeout(() => {
  //       router.push('/dashboard', { scroll: false })
  //     }, 3000)
  //   } else {
  //     // setError('Invalid username or password');
  //     toast.error('Invalid username or password!', { position: 'top-left' })
  //   }
  // }

  // const togglePasswordVisibility = () => {
  //   setShowPassword(!showPassword);
  // };
  return (
    <div className='p-8 md:p-12 lg:px-32'>
      {/* <ToastContainer /> */}
      {/* Logo */}
      <div className='mb-4 flex justify-center'>
        <Image src={logo} alt='logo image' width={160} height={100} />
      </div>

      {/* Title */}
      <h2 className='mb-4 flex justify-center whitespace-nowrap text-sm font-semibold text-gray-700 sm:text-2xl'>
        Welcome to the Supply Chain Portal
      </h2>
      <p className='mb-7 flex justify-center text-sm text-gray-500 sm:text-base'>
        Optimize Your Supply Chain Efficiency
      </p>

      {/* Social Sign-In */}
      <div className='mb-4 flex flex-col gap-4'>
        <Button
          onClick={handleGoogleSignIn}
          size={'md'}
          className='button flex items-center justify-center rounded-full bg-white p-3 text-xs text-black shadow-sm hover:bg-gray-200 sm:text-base'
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
          size={'md'}
          className='button flex items-center justify-center rounded-full bg-white p-3 text-xs text-black shadow-sm hover:bg-gray-200 sm:text-base'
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

      <p className='mb-2 text-center text-gray-400'>or login with email</p>

      {/* Login Form */}
      <form>
        <div className='mb-3'>
          <label htmlFor='email' className='text-md font-bold'>
            Email
          </label>
          <input
            id='email'
            type='email'
            placeholder='Enter Username Or Email'
            onChange={e => setEmail(e.target.value)}
            className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
          />
        </div>

        <div className='mb-4'>
          <label htmlFor='password' className='text-md font-bold'>
            Password
          </label>
          <div className='relative'>
            <input
              id='password'
              type={showPassword ? 'text' : 'password'}
              placeholder='Enter Your Password'
              onChange={e => setPassword(e.target.value)}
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
          <Link
            href='/forget-password'
            className='mt-2 flex justify-end text-sm text-primary'
          >
            Forgot Password?
          </Link>
        </div>

        <div className='mb-6 flex items-center justify-between'>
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
        </div>
        {/* {error && <p className='mb-4 text-center text-red-500'>{error}</p>} */}

        {/* Submit Button */}
        <Button
          type='button'
          onClick={handleLogin}
          disabled={loading}
          className='loginButton flex w-full items-center justify-between rounded-full bg-primary px-2 py-6 pl-8 text-white transition hover:bg-opacity-95'
        >
          {loading ? (
            <div className='mx-auto'>
              <BounceLoader size={24} color='#3D6583' />
            </div>
          ) : (
            <>
              <span>Let’s Get Started</span>
              <div className='icon flex h-10 w-10 items-center justify-center rounded-full'>
                <Image src={vector} alt='vector' />
              </div>
            </>
          )}
        </Button>
      </form>
      <div className='mt-6 text-center text-sm'>
        <p className='font-medium'>
          Don’t have an account?{' '}
          <Link href='/sign-up' className='font-extrabold'>
            Register
          </Link>
        </p>
        <p className='mt-4'>
          By signing up, you agree to SellerMargins.io{' '}
          <a href='#' className='font-semibold'>
            Terms of Service
          </a>{' '}
          and{' '}
          <a href='#' className='font-semibold'>
            Privacy Policy.
          </a>
        </p>
      </div>
    </div>
  )
}
