'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
// import { useRouter } from 'next/navigation'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
import { usePathname } from 'next/navigation'


export default function MyTeam() {
  const pathname = usePathname();
  const tabs = [
    { name: 'Network', href: '/dashboard/network', active: true },
    { name: 'Team', href: '/dashboard/my-team', active: false },
    { name: 'Settings', href: '/dashboard/profile', active: false },
    { name: 'Activity', href: '/dashboard/activity', active: false }
  ]
  
  const connections = [
    { company: 'Dummy supplier (Royal Home Brands)', code: '40000', contact: 'Default order contact', connected: 'July 5, 2024' },
    { company: 'Dummy supplier2 (Royal Home Brands)', code: '543433', contact: 'Default order contact', connected: 'July 5, 2024' },
    { company: 'Dummy supplier (Royal Home Brands)', code: '40000', contact: 'Default order contact', connected: 'July 5, 2024' },
    { company: 'Dummy supplier2 (Royal Home Brands)', code: '543433', contact: 'Default order contact', connected: 'July 5, 2024' },
  ]

return (
  <div className="p-8 network sm:h-screen lg:h-auto rounded-3xl">
    {/* Tabs */}
    <div className="flex  space-x-4 mb-6 ">
      {tabs.map((tab) => (
        <Link
          key={tab.name}
          href={tab.href}
          className={`px-12 py-4 rounded-2xl text-md font-semibold ${
            pathname === tab.href ? 'bg-blue-900 text-white shadow-xl' : 'text-gray-600 hover:text-blue-900'
          }`}
        >
          {tab.name}
        </Link>
      ))}
    </div>

    {/* Connections Section */}
    <div className=" border networkOuter shadow-xl rounded-3xl px-16 py-12 ">
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left border-b ">
              <th className="px-4 py-2 font-medium text-blue-900">Name</th>
              <th className="px-4 py-2 font-medium text-blue-900">Position</th>
              <th className="px-4 py-2 font-medium text-blue-900">Connected</th>
            </tr>
          </thead>
          <tbody className=''>
            {connections.map((conn, index) => (
              <tr key={index} className="border-b bg-white ">
                <td className="px-4 py-4 text-gray-800 ">{conn.company}</td>
                <td className="px-4 py-4 text-gray-800">{conn.code}</td>
                <td className="px-4 py-4 text-gray-800">{conn.connected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-10 p-4 pr-32 bg-white mb-8">
        <span className="text-gray-600">Items per page: 10</span>
        <div className="flex space-x-8 text-gray-600">
          <button className="hover:underline">❮</button>
          <button className="hover:underline">❯</button>
        </div>
      </div>
    </div>

    {/* Floating Action Button */}
    <div className='flex justify-end mr-20 -mt-6'>
    <button className=" w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center shadow-lg ">
      <Image src={userIcon} alt="User Icon" width={24} height={24} />
    </button>
    </div>
  </div>
)
}
