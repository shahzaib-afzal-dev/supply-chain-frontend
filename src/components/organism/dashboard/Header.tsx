'use client'
import { useState } from 'react'
import logo from '@/assets/logo.svg'
import messageIcon from '@/assets/message.svg'
import notificationIcon from '@/assets/notification.svg'
import Image from 'next/image'

const Header = () => {
  const [search, setSearch] = useState('')

  return (
    <header className='flex items-center justify-between '>
      <input
        type='text'
        placeholder='Search'
        value={search}
        onChange={e => setSearch(e.target.value)}
        className='w-1/3 rounded-md border p-2 focus:outline-none'
      />
      <div className='header flex items-center space-x-8 justify-center'>
        <Image
          src={notificationIcon}
          alt='notification'
            // width={200}
          className='sm:h-[30px] sm:w-[30px] '
        />
        <Image
          src={messageIcon}
          alt='message'
          //   width={200}
          className='sm:h-[30px] sm:w-[30px] '
        />
        <Image
          src={logo}
          alt='Profile'
          //   width={200}
          className='h-[40px] w-[40px] sm:h-[80px] sm:w-[80px] rounded-full'
        />
        <div className='sm:block hidden'>
          <span className=' text-gray-700'>Sammer Ahmed</span>
          <p>Admin</p>
        </div>
      </div>
    </header>
  )
}

export default Header
