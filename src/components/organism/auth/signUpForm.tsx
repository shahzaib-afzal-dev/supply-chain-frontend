'use client'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import vector from '@/assets/auth/vector.svg'
import google from '@/assets/auth/google.svg'
import microsoft from '@/assets/auth/microsoft.svg'
import eye from '@/assets/auth/eye.svg'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import leftLine from '@/assets/auth/leftLine.svg'
import rightLine from '@/assets/auth/rightLine.svg'
import {
  Select,
  SelectContent,
  // SelectGroup,
  SelectItem,
  // SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { registerAsync } from '../../../store/modules/auth/thunks'
import {
  selectError,
  selectLoading
} from '../../../store/modules/auth/selectors'
import { toast } from 'react-toastify'
import {
  getCountries,
  getStates,
  getCities
} from '@/utils/locationData'

// import dynamic from 'next/dynamic'

// // Lazy load heavy deps
// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function SignUpForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useAppDispatch()
  const loading = useAppSelector(selectLoading)
  const error = useAppSelector(selectError)
  const [formData, setFormData] = useState({
  firstName: '',
  sureName: '',
  email: '',
  password: '',
  confirmPassword: '',
  country: '',
  state: '',
  city: '',
  address: '',
  postalCode: ''
});
  const [countries, setCountries] = useState<{ id: string; name: string }[]>([]);
const [states, setStates] = useState<{ id: string; name: string }[]>([]);
const [cities, setCities] = useState<{ id: string; name: string }[]>([]);
const [countryCode, setCountryCode] = useState('');
const [stateCode, setStateCode] = useState('');


useEffect(() => {
  const loadedCountries = getCountries();
  setCountries(loadedCountries);
}, []);

useEffect(() => {
  if (countryCode) {
    setStates(getStates(countryCode));
  } else {
    setStates([]);
  }
}, [countryCode]);

useEffect(() => {
  if (countryCode && stateCode) {
    setCities(getCities(countryCode, stateCode));
  } else {
    setCities([]);
  }
}, [countryCode, stateCode]);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  // const handleRegister = async (
  //   username: string,
  //   password: string,
  //   email: string
  // ) => {
  //   await dispatch(registerAsync({ username, password, email }))
  // }

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { firstName, sureName, email, password, confirmPassword } = formData

    // Client-side validation
    if (!firstName || !sureName || !email || !password || !confirmPassword) {
      toast.error('Please fill in all fields.', {
        position: 'top-left',
        autoClose: 3000
      })
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email.', {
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

    // Merge firstName and sureName into name
    const name = `${firstName} ${sureName}`.trim()

    try {
      await dispatch(registerAsync({ 
  name, 
  email, 
  password,
  country: formData.country,
  state: formData.state,
  city: formData.city,
  address: formData.address,
  postalCode: formData.postalCode
})).unwrap();
      toast.success('Registration successful!', {
        position: 'top-left',
        autoClose: 3000,
        // onClose: () => router.push('/signup-otp')
        onClose: () =>
          router.push(`/signup-otp?email=${encodeURIComponent(email)}`)
      })
      //       setTimeout(() => {
      //   router.push('/') // Redirect after toast disappears
      // }, 1000) // same as toast autoClose
      // router.push('/')
      // Redirect to login page
    } catch {
      toast.error('Registration failed. Please try again.', {
        position: 'top-left',
        autoClose: 3000
      })
    }
  }

  return (
    <div className='p-8 md:p-12'>
      {/* <ToastContainer /> */}
      {loading && <p>Loading...</p>}
      {error && <p className='text-red-500'>{error}</p>}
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
      <form onSubmit={handleRegister}>
        <div className='grid sm:grid-cols-2 sm:gap-4'>
          <div className='mb-3'>
            <label htmlFor='firstName' className='text-md font-bold'>
              First Name
            </label>
            <input
              id='firstName'
              type='text'
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder='Enter Your First Name'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>
        
          <div className='mb-3'>
            <label htmlFor='sureName' className='text-md font-bold'>
              Surname
            </label>
            <input
              id='sureName'
              type='text'
              value={formData.sureName}
              onChange={handleInputChange}
              placeholder='Enter Your Surname'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>
            <div className='mb-3'>
            <label htmlFor='email' className='text-md font-bold'>
              Email
            </label>
            <input
              id='email'
              type='email'
              value={formData.email}
              onChange={handleInputChange}
              placeholder='Enter Your Email'
              className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
            />
          </div>
          
         <div className='mb-4'>
  <label htmlFor='country' className='text-md font-bold'>
    Select Country
  </label>
  <Select value={formData.country} onValueChange={(val) => {
    setFormData(prev => ({ ...prev, country: val }));
    const found = countries.find(c => c.name === val);
    setCountryCode(found ? found.id : '');
    setFormData(prev => ({ ...prev, state: '', city: '' }));
    setStateCode('');
  }}>
    <SelectTrigger className='countryDropdown mt-2 p-4 py-6'>
      <SelectValue placeholder='Select Country' />
    </SelectTrigger>
    <SelectContent>
      {countries.map((countryItem) => (
        <SelectItem key={countryItem.id} value={countryItem.name}>
          {countryItem.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
<div className='mb-4'>
  <label htmlFor='state' className='text-md font-bold'>
    Select State
  </label>
  <Select value={formData.state} onValueChange={(val) => {
    setFormData(prev => ({ ...prev, state: val }));
    const found = states.find(s => s.name === val);
    setStateCode(found ? found.id : '');
    setFormData(prev => ({ ...prev, city: '' }));
  }}>
    <SelectTrigger className='mt-2 p-4 py-6' disabled={!states.length}>
      <SelectValue placeholder='Select State' />
    </SelectTrigger>
    <SelectContent>
      {states.map((stateItem) => (
        <SelectItem key={stateItem.id} value={stateItem.name}>
          {stateItem.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
<div className='mb-4'>
  <label htmlFor='city' className='text-md font-bold'>
    Select City
  </label>
  <Select value={formData.city} onValueChange={(val) => {
    setFormData(prev => ({ ...prev, city: val }));
  }}>
    <SelectTrigger className='mt-2 p-4 py-6' disabled={!cities.length}>
      <SelectValue placeholder='Select City' />
    </SelectTrigger>
    <SelectContent>
      {cities.map((cityItem) => (
        <SelectItem key={cityItem.id} value={cityItem.name}>
          {cityItem.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
<div className='mb-4'>
  <label htmlFor='address' className='text-md font-bold'>
    Street Address
  </label>
  <input
    id='address'
    type='text'
    value={formData.address}
    onChange={handleInputChange}
    placeholder='Enter Your Street Address'
    className='mt-2 w-full rounded-md border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary'
  />
</div>
<div className='mb-4'>
  <label htmlFor='postalCode' className='text-md font-bold'>
    Postal Code
  </label>
  <input
    id='postalCode'
    type='text'
    value={formData.postalCode}
    onChange={handleInputChange}
    placeholder='Enter Your Postal Code'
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
                value={formData.password}
                onChange={handleInputChange}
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
          <div className='mb-8'>
            <label htmlFor='confirmPassword' className='text-md font-bold'>
              Confirm Password
            </label>
            <div className='relative'>
              <input
                id='confirmPassword'
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder='Confirm Your Password'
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
        </div>
        {/* Submit Button */}
        <div className='sm:px-20'>
          <Button
            type='submit'
            className='loginButton flex w-full items-center justify-between rounded-full bg-primary px-2 py-6 pl-8 text-white transition hover:bg-opacity-95'
            disabled={loading}
          >
            <span>Let’s Get Started</span>
            <div className='icon flex h-10 w-10 items-center justify-center rounded-full'>
              <Image className='' src={vector} alt='vector' />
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
          Sign up with Google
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
          Sign up with Microsoft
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
