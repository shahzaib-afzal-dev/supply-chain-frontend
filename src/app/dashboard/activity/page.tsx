'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'



export default function MyTeam() {
  const pathname = usePathname();
  const tabs = [
    { name: 'Network', href: '/dashboard/network', active: true },
    { name: 'Team', href: '/dashboard/my-team', active: false },
    { name: 'Settings', href: '/dashboard/profile', active: false },
    { name: 'Activity', href: '/dashboard/activity', active: false }
  ]
  
//   const connections = [
//     { company: 'Dummy supplier (Royal Home Brands)', code: '40000', contact: 'Default order contact', connected: 'July 5, 2024' },
//     { company: 'Dummy supplier2 (Royal Home Brands)', code: '543433', contact: 'Default order contact', connected: 'July 5, 2024' },
//     { company: 'Dummy supplier (Royal Home Brands)', code: '40000', contact: 'Default order contact', connected: 'July 5, 2024' },
//     { company: 'Dummy supplier2 (Royal Home Brands)', code: '543433', contact: 'Default order contact', connected: 'July 5, 2024' },
//   ]

return (
  <div className="md:p-8 network sm:h-screen lg:h-auto rounded-3xl">
    {/* Tabs */}
    <div className="md:flex hidden space-x-4 mb-6 ">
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
    <div className=" border networkOuter network shadow-xl rounded-3xl px-2 md:px-16 py-12 ">
      
      <div className="overflow-x-auto">
        User Activity
      </div>

    </div>


  </div>
)
}
