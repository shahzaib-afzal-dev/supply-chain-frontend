'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
// import { useRouter } from 'next/navigation'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
// import editDark from '@/assets/dashboard/threeDot.svg'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Eye, MoreVertical, Pencil, Trash2 } from 'lucide-react'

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
      id: 1,
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      id: 2,
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      id: 3,
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      id: 4,
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      id: 5,
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      id: 6,
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    }
  ]

  const handleEdit = (id: number) => {
    console.log(`Edit item ${id}`)
    // Add your edit logic here
  }

  const handleDelete = (id: number) => {
    console.log(`Delete item ${id}`)
    // Add your delete logic here
  }

  const handleView = (id: number) => {
    console.log(`View item ${id}`)
    // Add your view logic here
  }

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
                    {/* <Image src={editDark} alt='edit' className=' ' />{' '} */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant='ghost' size='icon' className='h-8 w-8'>
                          <MoreVertical className='h-4 w-4' />
                          <span className='sr-only'>Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem
                          className='cursor-pointer'
                          onClick={() => handleView(+conn.id)}
                        >
                          <Eye className='mr-2 h-4 w-4' />
                          <span>View</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className='cursor-pointer'
                          onClick={() => handleEdit(+conn.id)}
                        >
                          <Pencil className='mr-2 h-4 w-4' />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className='cursor-pointer'
                          onClick={() => handleDelete(+conn.id)}
                        >
                          <Trash2 className='mr-2 h-4 w-4' />
                          <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
