'use client'
import { useState } from 'react'
import logo from '@/assets/dashboard/profileImage.svg'
import messageIcon from '@/assets/message.svg'
import notificationIcon from '@/assets/notification.svg'
import Image from 'next/image'
import searchIcon from '@/assets/search.svg'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import NotificationDropdown from './NotificationDropdown'
import ProfileSettings from './ProfileSettingsDropdown'
import { ScrollArea } from '@/components/ui/scroll-area'
import Link from 'next/link'

const Header = () => {
  const [search, setSearch] = useState('')

  return (
    <header className='flex items-center justify-between'>
      <div className='relative ml-12 sm:w-1/3'>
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
      <div className='header flex items-center justify-center space-x-8'>
      <Popover>
      <PopoverTrigger asChild>
        <Image
          src={notificationIcon}
          alt='notification'
          className='hover:cursor-pointer sm:h-[30px] sm:w-[30px]'
        />
        </PopoverTrigger>
      <PopoverContent align="end" className="w-[400px] p-0">
        <NotificationDropdown />
      </PopoverContent>
    </Popover>
        <Link href={'/messages'}>
        <Image
          src={messageIcon}
          alt='message'
          className='hover:cursor-pointer h-[30px] w-[60px] sm:h-[30px] sm:w-[30px]'
        />
        </Link>
        <Popover>
        <PopoverTrigger asChild>
        <div className='flex items-center gap-2'>
          <Image
            src={logo}
            alt='Profile'
            className='h-[40px] w-[60px] rounded-full hover:cursor-pointer sm:h-[50px] sm:w-[50px]'
          />
          <div className='hidden hover:cursor-pointer sm:block'>
            <span className='text-gray-700'>Stephan William</span>
            <p>Admin</p>
          </div>
        </div>
        </PopoverTrigger>
      <PopoverContent align="end" className="w-[400px] sm:w-[550px] p-0">
      <ScrollArea className="h-[85vh] max-h-[600px]">
          <ProfileSettings />
        </ScrollArea>
        {/* <ProfileSettings/> */}
      </PopoverContent>
    </Popover>
      </div>
    </header>
  )
}

export default Header
