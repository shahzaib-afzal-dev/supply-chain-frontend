import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
// import { useRouter } from 'next/navigation'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
import editDark from '@/assets/dashboard/threeDot.svg'

export default function Network() {
  // const router = useRouter()

  const tabs = [
    { name: 'Network', href: '/dashboard/network', active: true },
    { name: 'Team', href: '/dashboard/my-team', active: false },
    { name: 'Settings', href: '/dashboard/profile', active: false },
    { name: 'Activity', href: '/dashboard/activity', active: false }
  ]

  const connections = [
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    }
  ]

  return (
    <div className='network overflow-scroll rounded-3xl p-3 sm:h-screen lg:h-auto lg:overflow-hidden lg:p-8'>
      {/* Tabs */}
      <div className='mb-6 hidden sm:space-x-4 lg:flex'>
        {tabs.map(tab => (
          <Link
            key={tab.name}
            href={tab.href}
            className={`text-md rounded-2xl px-12 py-4 font-semibold ${
              tab.active
                ? 'bg-blue-900 text-white shadow-xl'
                : 'text-gray-600 hover:text-blue-900'
            }`}
          >
            {tab.name}
          </Link>
        ))}
      </div>
      <div className='flex items-center justify-between'>
        <h2 className='mb-4 p-4 text-2xl font-semibold text-blue-900'>
          Connections
        </h2>
        {/* Floating Action Button */}
        <div className='mr-20 flex justify-end'>
          <button className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-900 shadow-lg'>
            <Image src={userIcon} alt='User Icon' width={24} height={24} />
          </button>
        </div>
      </div>

      {/* Connections Section */}
      <div className='networkOuter network rounded-3xl px-2 py-6 shadow-xl lg:px-16 lg:py-12'>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse'>
            <thead>
              <tr className='border-b text-left'>
                <th className='px-4 py-2 font-medium text-blue-900'>Company</th>
                <th className='px-4 py-2 font-medium text-blue-900'>
                  Account code
                </th>
                <th className='px-4 py-2 font-medium text-blue-900'>
                  Default order contact
                </th>
                <th className='px-4 py-2 font-medium text-blue-900'>
                  Connected
                </th>
              </tr>
            </thead>
            <tbody className=''>
              {connections.map((conn, index) => (
                <tr
                  key={index}
                  className='border-b bg-white text-gray-800 hover:bg-blue-900 hover:text-white'
                >
                  <td className='px-4 py-4'>{conn.company}</td>
                  <td className='px-4 py-4'>{conn.code}</td>
                  <td className='px-4 py-4'>{conn.contact}</td>
                  <td className='flex gap-6 px-4 py-4 hover:cursor-pointer'>
                    {conn.connected}{' '}
                    <Image src={editDark} alt='edit' className=' ' />{' '}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className='mb-8 flex items-center justify-end gap-10 rounded-b-3xl bg-white px-1 lg:p-4 lg:pr-32'>
          <span className='text-gray-600'>Items per page: 10</span>
          <div className='flex space-x-4 text-gray-600'>
            <button className='hover:underline'>❮</button>
            <span>1</span>
            <button className='hover:underline'>❯</button>
          </div>
        </div>
      </div>
    </div>
  )
}
