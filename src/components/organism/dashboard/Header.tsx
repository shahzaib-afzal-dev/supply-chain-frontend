'use client'
import { useState } from 'react'
import logo from '@/assets/dashboard/profileImage.svg'
import messageIcon from '@/assets/message.svg'
import notificationIcon from '@/assets/notification.svg'
import Image from 'next/image'
import searchIcon from '@/assets/search.svg'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import dynamic from 'next/dynamic'

// Dynamically import components
const NotificationDropdown = dynamic(() => import('./NotificationDropdown'), {
  loading: () => <p className='p-4 text-center'>Loading notifications...</p>
})

const ProfileSettings = dynamic(() => import('./ProfileSettingsDropdown'), {
  loading: () => <p className='p-4 text-center'>Loading profile...</p>
})

// import NotificationDropdown from './NotificationDropdown'
// import ProfileSettings from './ProfileSettingsDropdown'
import { ScrollArea } from '@/components/ui/scroll-area'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const Header = () => {
  const user = useAppSelector(selectUser)
  const [search, setSearch] = useState('')
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <header className='flex items-center justify-between'>
      <div className='relative ml-4 sm:ml-2 xl:w-1/3'>
        <Image
          src={searchIcon}
          alt='Search Icon'
          className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform'
        />
        <input
          type='text'
          placeholder='Search'
          value={search}
          onChange={e => setSearch(e.target.value)}
          className='w-2/3 rounded-xl border px-2 py-3 pl-10 focus:outline-none'
        />
      </div>
      <div className='header flex items-center justify-center space-x-4'>
        {/* <Link href={'/messages'}>
          <Button className='headerNotificationMessages rounded-full px-1 hover:cursor-pointer sm:p-2'>
            <Image
              src={messageIcon}
              alt='message'
              className='h-[20px] w-[56px] sm:h-[20px] sm:w-[20px]'
            />
          </Button>
        </Link>
        <Popover>
          <PopoverTrigger asChild>
            <Button className='headerNotificationMessages rounded-full px-1 hover:cursor-pointer sm:p-2'>
              <Image
                src={notificationIcon}
                alt='notification'
                className='h-[20px] w-[30px] sm:h-[20px] sm:w-[20px]'
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent align='end' className='w-[400px] p-0'>
            <NotificationDropdown />
          </PopoverContent>
        </Popover> */}

        <Link href={'/messages'}>
          <Button className='headerNotificationMessages h-[30px] w-[30px] rounded-full p-2 hover:cursor-pointer sm:h-[50px] sm:w-[50px]'>
            <Image
              src={messageIcon}
              alt='message'
              className='h-[20px] w-[20px] sm:h-[24px] sm:w-[24px]'
            />
          </Button>
        </Link>
        <Popover>
          <PopoverTrigger asChild>
            <Button className='headerNotificationMessages h-[30px] w-[30px] rounded-full p-2 hover:cursor-pointer sm:h-[50px] sm:w-[50px]'>
              <Image
                src={notificationIcon}
                alt='notification'
                className='h-[20px] w-[20px] sm:h-[24px] sm:w-[24px]'
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent align='end' className='w-[400px] p-0'>
            <NotificationDropdown />
          </PopoverContent>
        </Popover>
        <Popover open={isProfileOpen} onOpenChange={setIsProfileOpen}>
          <PopoverTrigger asChild>
            <Button
              variant='ghost'
              className='flex items-center gap-2 bg-transparent shadow-none hover:bg-transparent'
            >
              {/* <Image
                src={logo}
                alt='Profile'
                className='h-[40px] w-[60px] rounded-full hover:cursor-pointer sm:h-[50px] sm:w-[50px]'
              /> */}
              <div className='relative h-[40px] w-[40px] rounded-full border-4 border-gray-300 sm:h-[50px] sm:w-[50px]'>
                <Image
                  src={user?.profileImage || logo}
                  alt='Profile'
                  fill
                  className='rounded-full object-cover hover:cursor-pointer'
                  sizes='(max-width: 640px) 40px, 50px'
                />
              </div>
              <div className='hidden text-blue-950 hover:cursor-pointer sm:block'>
                <span className='text-gray-700'>{user?.name || 'Guest'}</span>
                <p>{user?.role}</p>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent align='end' className='w-[400px] p-0 sm:w-[550px]'>
            <ScrollArea className='h-[85vh] max-h-[600px]'>
              <ProfileSettings onCloseProfile={() => setIsProfileOpen(false)} />
            </ScrollArea>
            {/* <ProfileSettings/> */}
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}

export default Header
