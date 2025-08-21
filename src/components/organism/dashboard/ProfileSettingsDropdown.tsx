'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import {
  CirclePlus,
  EyeIcon,
  EyeOffIcon,
  LogOutIcon,
  SearchIcon,
  Signal,
  TrashIcon,
  UploadIcon
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import logo from '@/assets/dashboard/profileImage.svg'
import supplierOnboardingSvg from '@/assets/supplierOnboarding.svg'
import useAuth from '@/lib/useAuth'
import Link from 'next/link'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { useRouter } from 'next/navigation'
interface ProfileSettingsProps {
  onCloseProfile?: () => void
}

export default function ProfileSettings({
  onCloseProfile
}: ProfileSettingsProps) {
  const router = useRouter()
  const user = useAppSelector(selectUser)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [firstName, lastName] = user?.name ? user.name.split(' ') : ['', '']
  const { logout } = useAuth()

  const handleUpdateProfile = () => {
    if (onCloseProfile) onCloseProfile()
    router.push('/dashboard/profile')
  }

  return (
    <Card className='w-full max-w-2xl bg-gray-50 text-blue-950'>
      <CardContent className='p-6'>
        <div className='relative mb-6'>
          <SearchIcon className='absolute left-3 top-2.5 h-4 w-4 text-muted-foreground' />
          <input
            placeholder='Search'
            className='profileInput flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
          />
        </div>

        <div className='space-y-6'>
          {/* Account Section */}
          <div className=''>
            <h2 className='text-lg font-semibold'>Account</h2>
            <p className='text-sm text-muted-foreground'>
              Real-time information and activities of your property
            </p>
          </div>

          {/* Profile Picture */}
          <div className='flex items-center gap-4'>
            {/* <div className='relative'>
              <Image
                src={logo}
                alt='Profile'
                className='h-[40px] w-[40px] rounded-full hover:cursor-pointer sm:h-[90px] sm:w-[90px]'
              />
            </div> */}
              <div className='relative h-[40px] w-[40px] rounded-full border-4 border-gray-300 sm:h-[50px] sm:w-[50px]'>
                            <Image
                              src={user?.profileImage || logo}
                              alt='Profile'
                              fill
                              className='rounded-full object-cover hover:cursor-pointer'
                              sizes='(max-width: 640px) 40px, 50px'
                            />
                          </div>
            <div className='flex w-full flex-col items-center justify-between sm:flex-row'>
              <div className='space-y-1'>
                <h3 className='font-medium'>Profile Picture</h3>
                <p className='text-sm text-muted-foreground'>
                  PNG, JPEG under 15MB
                </p>
              </div>
              <div className='flex gap-2'>
                <Button
                  variant='default'
                  size='sm'
                  onClick={handleUpdateProfile}
                >
                  <UploadIcon className='mr-2 h-4 w-4' />
                  Upload New Picture
                </Button>
                <Button variant='outline' size='sm'>
                  Delete
                </Button>
              </div>
            </div>
          </div>

          {/* Name Fields */}
          <div className='grid gap-6 sm:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='firstName'>First name</Label>
              <input
                id='firstName'
                disabled
                defaultValue={firstName || ''}
                // defaultValue='Stephan'
                className='profileInput flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='lastName'>Last name</Label>
              <input
                id='lastName'
                disabled
                defaultValue={lastName || ''}
                // defaultValue='William'
                className='profileInput flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
              />
            </div>
          </div>

          {/* Email Section */}
          <div className='space-y-4'>
            <div>
              <h2 className='text-lg font-semibold'>Account</h2>
              <p className='text-sm text-muted-foreground'>
                Manage your accounts email address for the invoices.
              </p>
            </div>
            <div className='flex items-end gap-4'>
              <div className='flex-1 space-y-2'>
                <Label htmlFor='email'>Email</Label>
                <input
                  id='email'
                  type='email'
                  disabled
                  defaultValue={user?.email || ''}
                  // defaultValue='bryan.cranston@gmail.com'
                  className='profileInput flex h-10 w-3/4 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
                />
              </div>
              <Button className='flex gap-1'>
                {' '}
                <CirclePlus /> Add Another Email
              </Button>
            </div>
          </div>

          {/* Password Section */}
          <div className='space-y-4'>
            <div>
              <h2 className='text-lg font-semibold'>Password</h2>
              <p className='text-sm text-muted-foreground'>
                Modify your current password
              </p>
            </div>
            <div className='grid gap-6 sm:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='currentPassword'>Current password</Label>
                <div className='relative'>
                  <input
                    id='currentPassword'
                    type={showCurrentPassword ? 'text' : 'password'}
                    defaultValue='abcdefgh'
                    className='profileInput flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
                  />
                  <Button
                    variant='ghost'
                    size='sm'
                    className='absolute right-0 top-0 h-full px-3 hover:bg-transparent'
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  >
                    {showCurrentPassword ? (
                      <EyeOffIcon className='h-4 w-4' />
                    ) : (
                      <EyeIcon className='h-4 w-4' />
                    )}
                  </Button>
                </div>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='newPassword'>New password</Label>
                <div className='relative'>
                  <input
                    id='newPassword'
                    type={showNewPassword ? 'text' : 'password'}
                    defaultValue='abcdefghig'
                    className='profileInput flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
                  />
                  <Button
                    variant='ghost'
                    size='sm'
                    className='absolute right-0 top-0 h-full px-3 hover:bg-transparent'
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <EyeOffIcon className='h-4 w-4' />
                    ) : (
                      <EyeIcon className='h-4 w-4' />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Accounts */}
          <div className='space-y-4'>
            <div>
              <h2 className='text-lg font-semibold'>Integrated account</h2>
              <p className='text-sm text-muted-foreground'>
                Manage your current integrated accounts
              </p>
            </div>
            <div className='space-y-4'>
              <div className='flex items-center justify-between rounded-lg border p-4 hover:cursor-pointer'>
                <div className='flex items-center gap-4'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-lg border'>
                    <Signal className='text-orange-400' />
                  </div>
                  <div>
                    <h3 className='font-medium'>Google analytics</h3>
                    <p className='text-sm text-muted-foreground'>
                      See your Google Analytics interface and reports
                    </p>
                  </div>
                </div>
                <span className='rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-medium text-green-600'>
                  Connected
                </span>
              </div>
              <div className='flex items-center justify-between rounded-lg border p-4 hover:cursor-pointer'>
                <div className='flex items-center gap-4'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-lg border'>
                    <svg className='h-5 w-5' viewBox='0 0 24 24'>
                      <path
                        d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                        fill='#4285F4'
                      />
                      <path
                        d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                        fill='#34A853'
                      />
                      <path
                        d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                        fill='#FBBC05'
                      />
                      <path
                        d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                        fill='#EA4335'
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className='font-medium'>Google</h3>
                    <p className='text-sm text-muted-foreground'>
                      Use Google for the faster login methods in your account
                    </p>
                  </div>
                </div>
                <span className='rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-medium text-green-600'>
                  Connected
                </span>
              </div>
            </div>
          </div>

          {/* Supplier onboarding */}
          <div className='space-y-4'>
            <div>
              <h2 className='text-lg font-semibold'>Supplier onboarding</h2>
              <p className='text-sm text-muted-foreground'>
                Manage your current Supplier onboarding accounts
              </p>
            </div>
            <div className='space-y-4'>
              <Link href={'/supplier/overview'}>
                <div className='flex items-center justify-between rounded-lg border p-4 hover:cursor-pointer'>
                  <div className='flex items-center gap-4'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-lg border'>
                      {/* <Signal className='text-orange-400'/> */}
                      <Image
                        src={supplierOnboardingSvg}
                        alt='supplier'
                        className=''
                      />
                    </div>
                    <div>
                      <h3 className='font-medium'>Supplier onboarding</h3>
                      <p className='text-sm text-muted-foreground'>
                        Navigate the Supplier onboarding
                      </p>
                    </div>
                  </div>
                  <span className='rounded-full bg-green-100 px-2.5 py-0.5 text-sm font-medium text-green-600'>
                    Connected
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Account Security */}
          <div className='space-y-4'>
            <div>
              <h2 className='text-lg font-semibold'>Account security</h2>
              <p className='text-sm text-muted-foreground'>
                Manage your account security
              </p>
            </div>
            <div className='flex gap-4'>
              {/* <Link href={'/'}> */}
              <Button onClick={logout} className='w-24'>
                <LogOutIcon className='mr-2 h-4 w-4' />
                Log out
              </Button>
              {/* </Link> */}
              <Button variant='outline' className='w-fit text-red-500'>
                <TrashIcon className='mr-2 h-4 w-4' />
                Delete my account
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
