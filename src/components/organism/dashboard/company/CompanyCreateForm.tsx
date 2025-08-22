'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  createCompanyAsync,
  getCompanyAsync,
  updateCompanyAsync
} from '@/store/modules/company/thunks'
import { clearError } from '@/store/modules/company/slice'
import { fetchUserProfileAsync } from '@/store/modules/user/thunks'
import { selectUser } from '@/store/modules/user/selectors'
import {
  selectCurrentCompany,
  selectCompanyLoading,
  selectCompanyError
} from '@/store/modules/company/selectors'

export default function CompanyCreateForm() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const company = useAppSelector(selectCurrentCompany)
  const loading = useAppSelector(selectCompanyLoading)
  const error = useAppSelector(selectCompanyError)

  const [email, setEmail] = useState(user?.email || '')
  const [companyName, setCompanyName] = useState('')

  const isUpdate = !!user?.companyId

  useEffect(() => {
    if (user?.companyId && !company) {
      dispatch(getCompanyAsync(user.companyId))
    }
  }, [user, company, dispatch])

  useEffect(() => {
    if (company) {
      console.log('Company data:', company)
      setCompanyName(company.name || '')
       // Will be empty since backend doesn't return email yet
    }
  }, [company])

  useEffect(() => {
    if (error) {
      toast.error(error, {
        autoClose: 3000,
        position: 'top-right'
      })
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    dispatch(clearError())

    if (isUpdate && user?.companyId) {
      const hasChanges = companyName !== (company?.name || '')
      if (!hasChanges) {
        toast.info('No changes to update', {
          autoClose: 3000,
          position: 'top-right'
        })
        return
      }

      const result = await dispatch(
        updateCompanyAsync({
          id: user.companyId,
          payload: {
            name: companyName,
            email: '' // Leave empty for now as per instructions
          }
        })
      )

      if (updateCompanyAsync.fulfilled.match(result)) {
        toast.success('Company updated successfully!', {
          autoClose: 3000,
          position: 'top-right'
        })
      } else {
        toast.error('Failed to update company', {
          autoClose: 3000,
          position: 'top-right'
        })
      }
    } else {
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

        setEmail('')
        setCompanyName('')
      } else {
        toast.error('Failed to create company', {
          autoClose: 3000,
          position: 'top-right'
        })
      }
    }
  }

  const handleCancel = () => {
    if (isUpdate && company) {
      setCompanyName(company.name || '')
      setEmail(company.email || '')
    } else {
      setCompanyName('')
      setEmail('')
    }
  }

  return (
    <div className='p-6'>
      <h2 className='mb-6 text-xl font-semibold text-[#0a3356]'>
        {isUpdate ? 'Update' : 'Create'} a company
      </h2>
      <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-6'>
        <Input
          label='Email'
          placeholder='Enter Email'
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled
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
              {loading
                ? isUpdate
                  ? 'Updating...'
                  : 'Creating...'
                : isUpdate
                  ? 'Update'
                  : 'Create'}
            </Button>
            <Button
              variant='ghost'
              className='mr-2 rounded-full bg-transparent text-blue-900 hover:bg-gray-100'
              type='button'
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
