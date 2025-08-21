'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { toast } from 'react-toastify'
// import dynamic from 'next/dynamic'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { createCompanyAsync } from '@/store/modules/company/thunks'
import { clearError } from '@/store/modules/company/slice'
import { fetchUserProfileAsync } from '@/store/modules/user/thunks'
import { selectUser } from '@/store/modules/user/selectors'

// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function CompanyCreateForm() {
  const dispatch = useAppDispatch()
  const { loading } = useAppSelector(state => state.company)
  const user = useAppSelector(selectUser)

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [companyName, setCompanyName] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Clear previous errors
    dispatch(clearError())

    const result = await dispatch(
      createCompanyAsync({
        name: companyName,
        email: email
      })
    )

    if (createCompanyAsync.fulfilled.match(result)) {
      toast.success('Company created successfully!', {
        autoClose: 3000,
        position: 'top-right'
      })

      if (user?.id) {
        dispatch(fetchUserProfileAsync(user.id))
      }

      // Reset form
      setFirstName('')
      setLastName('')
      setEmail('')
      setCompanyName('')
    } else {
      toast.error('Failed to create company', {
        autoClose: 3000,
        position: 'top-right'
      })
    }
  }

  // Show error toast if there's an error
  //   useEffect(() => {
  //     if (error) {
  //       toast.error(error, {
  //         autoClose: 3000,
  //         position: 'top-right'
  //       })
  //     }
  //   }, [error])

  return (
    <>
      {/* <ToastContainer /> */}
      <div className='p-6'>
        <h2 className='mb-6 text-xl font-semibold text-[#0a3356]'>
          Create a company
        </h2>
        <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-6'>
          <Input
            label='First Name'
            placeholder='Enter first name'
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
          />
          <Input
            label='Last Name'
            placeholder='Enter last name'
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
          <Input
            label='Email'
            placeholder='Enter Email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <Input
            label='Company name'
            placeholder='Enter Company name'
            value={companyName}
            onChange={e => setCompanyName(e.target.value)}
          />

          <div className='col-span-2 mt-6 flex justify-start'>
            <div className='flex items-center rounded-full bg-white px-4 py-2'>
              <Button
                className='rounded-full bg-[#012F53] px-6 py-2 text-white hover:bg-[#0a3356]'
                type='submit'
              >
                {loading ? 'Creating...' : 'Save creates'}
              </Button>
              <Button
                variant='ghost'
                className='mr-2 rounded-full bg-transparent text-blue-900 hover:bg-gray-100'
                type='button'
                onClick={() => {
                  setFirstName('')
                  setLastName('')
                  setEmail('')
                  setCompanyName('')
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
