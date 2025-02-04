'use client'
import { useState } from 'react'
import logo from '@/assets/logo.svg'
import messageIcon from '@/assets/message.svg'
import notificationIcon from '@/assets/notification.svg'
import Image from 'next/image'
import searchIcon from '@/assets/search.svg'

const Header = () => {
  const [search, setSearch] = useState('')

  return (
    <header className='flex items-center justify-between'>
      <div className='relative sm:w-1/3 ml-12'>
        <Image
          src={searchIcon}
          alt='Search Icon'
          className='absolute left-3 top-1/2 h-5 w-5  -translate-y-1/2 transform'
        />
        <input
          type='text'
          placeholder='Search'
          value={search}
          onChange={e => setSearch(e.target.value)}
          className='w-2/3 rounded-xl py-3 border px-2 pl-10 focus:outline-none'
        />
      </div>
      <div className='header flex items-center justify-center space-x-8'>
        <Image
          src={notificationIcon}
          alt='notification'
          className='sm:h-[30px] sm:w-[30px] hover:cursor-pointer'
        />
        <Image
          src={messageIcon}
          alt='message'
          className='sm:h-[30px] sm:w-[30px] hover:cursor-pointer'
        />
        <Image
          src={logo}
          alt='Profile'
          className='h-[40px] w-[40px] rounded-full sm:h-[80px] hover:cursor-pointer sm:w-[80px]'
        />
        <div className='hidden sm:block hover:cursor-pointer'>
          <span className='text-gray-700'>Stephan William</span>
          <p>Admin</p>
        </div>
      </div>
    </header>
  )
}

export default Header
