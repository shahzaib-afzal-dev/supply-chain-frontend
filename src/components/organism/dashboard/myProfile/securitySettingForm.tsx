'use client'
import { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { resetPasswordRequestAsync } from '@/store/modules/auth/thunks'
import { updateProfileAsync } from '@/store/modules/user/thunks'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import passwordIcon from '@/assets/dashboard/profile/password.svg'
// import dynamic from 'next/dynamic'

// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function SecuritySettings() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const [isPasswordDropdownOpen, setIsPasswordDropdownOpen] = useState(false)
  const [isTwoFactorDropdownOpen, setIsTwoFactorDropdownOpen] = useState(false)
  const [twoFactor, setTwoFactor] = useState(user?.twoFactorEnabled ?? false)

  // Sync twoFactor state with Redux user
  useEffect(() => {
    setTwoFactor(user?.twoFactorEnabled ?? false)
  }, [user])

  // Function to handle sending password reset email
  const handleSendResetLink = async () => {
    if (!user?.email) {
      toast.error('No email found')
      return
    }
    try {
      await dispatch(resetPasswordRequestAsync({ email: user.email })).unwrap()
      toast.success('Recovery link sent!')
      setIsPasswordDropdownOpen(false)
    } catch {
      toast.error('Failed to send recovery link')
    }
  }

  // Function to handle 2FA settings update
  const handleUpdateTwoFactor = async () => {
    if (!user?.id) {
      toast.error('User not found2')
      return
    }
    const formData = new FormData()
    formData.append('twoFactorEnabled', twoFactor.toString())
    try {
      await dispatch(updateProfileAsync({ id: user.id, formData })).unwrap()
      toast.success('2FA settings updated!')
      setIsTwoFactorDropdownOpen(false)
    } catch {
      toast.error('Failed to update 2FA settings')
    }
  }

  // Function to handle 2FA radio button change
  const handleTwoFactorChange = (value: string) => {
    setTwoFactor(value === 'enable')
  }

  // Function to toggle password dropdown
  const togglePasswordDropdown = () => {
    setIsPasswordDropdownOpen(prev => !prev)
  }

  // Function to toggle 2FA dropdown
  const toggleTwoFactorDropdown = () => {
    setIsTwoFactorDropdownOpen(prev => !prev)
  }

  // Function to cancel 2FA changes
  const cancelTwoFactorChanges = () => {
    setTwoFactor(user?.twoFactorEnabled ?? false)
    setIsTwoFactorDropdownOpen(false)
  }

  return (
    <div className='col-span-12 rounded-3xl sm:mt-12 sm:px-8 sm:py-4 sm:pb-12'>
      {/* <ToastContainer /> */}
      <h2 className='mb-2 p-4 text-2xl font-semibold text-[#012F53]'>
        Security
      </h2>

      <div className='profileSettingbox rounded-3xl border bg-white p-6 shadow-xl lg:px-16 lg:py-14 lg:pb-20'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-8'>
          {/* Password Reset Section */}
          <div className='rounded-2xl px-6'>
            <label className='mb-4 block text-lg font-medium text-[#012F53]'>
              Password
            </label>
            <Button
              onClick={togglePasswordDropdown}
              className='profileSettingBtn flex w-full items-center justify-between rounded-full p-6 text-left text-[#62686E]'
            >
              Reset Password
              <span className='float-right'>
                {isPasswordDropdownOpen ? '▲' : '▼'}
              </span>
            </Button>
            {isPasswordDropdownOpen && (
              <div className='rounded-b-3xl bg-transparent p-4 pt-6 shadow-md'>
                <Image
                  className='mx-20 mb-3 mt-1 w-12'
                  src={passwordIcon}
                  alt='password img'
                />
                <p className='border-b-2 pb-3 text-sm text-gray-600 md:px-20'>
                  You can reset your password by using the button below. You
                  will receive an email with a recovery link. Use that link to
                  create a new password.
                </p>
                <div className='flex justify-end'>
                  <Button
                    className='mt-4 w-full rounded-full bg-[#01233E] text-white shadow-sm hover:bg-blue-950 sm:w-2/5'
                    onClick={handleSendResetLink}
                  >
                    Send Recovery Link
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Two-Factor Authentication Section */}
          <div className='rounded-2xl px-6'>
            <label className='mb-4 block text-lg font-medium text-[#012F53]'>
              Two-factor authentication
            </label>
            <Button
              onClick={toggleTwoFactorDropdown}
              className='profileSettingBtn flex w-full items-center justify-between rounded-full p-6 text-left text-[#62686E]'
            >
              {twoFactor ? 'Enabled' : 'Not configured'}
              <span className='float-right'>
                {isTwoFactorDropdownOpen ? '▲' : '▼'}
              </span>
            </Button>
            {isTwoFactorDropdownOpen && (
              <div className='rounded-b-3xl bg-transparent p-4 pt-6 shadow-md'>
                <div className='flex items-center justify-center space-x-4 pt-8 text-[#012F53]'>
                  <label className='flex items-center'>
                    <input
                      type='radio'
                      name='2fa'
                      value='enable'
                      checked={twoFactor}
                      onChange={e => handleTwoFactorChange(e.target.value)}
                      className='mr-2'
                    />
                    Enable
                  </label>
                  <label className='flex items-center'>
                    <input
                      type='radio'
                      name='2fa'
                      value='disable'
                      checked={!twoFactor}
                      onChange={e => handleTwoFactorChange(e.target.value)}
                      className='mr-2'
                    />
                    Disable
                  </label>
                </div>
                <br />
                <br />
                <div className='flex justify-end space-x-2 border-t-2 pt-3'>
                  <Button
                    className='rounded-full bg-transparent px-4 py-2 text-gray-600 shadow-sm hover:bg-gray-300'
                    onClick={cancelTwoFactorChanges}
                  >
                    Cancel
                  </Button>
                  <Button
                    className='rounded-full bg-[#01233E] px-4 py-2 text-white shadow-sm hover:bg-blue-950'
                    onClick={handleUpdateTwoFactor}
                  >
                    Setup
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
