'use client'
import React from 'react'
import Link from 'next/link'
import ProfileSettingNav from '@/components/organism/dashboard/myProfile/ProfileSideNav'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import TeamConnectionsTable from '@/components/organism/dashboard/team/TeamConnectionsTable'

export default function MyTeam() {
  // const router = useRouter()

  const tabs = [
    { name: 'My Profile', href: '/dashboard/profile', active: false },
    { name: 'My Network', href: '/dashboard/network', active: false },
    { name: 'My Team', href: '/dashboard/my-team', active: true },
    { name: 'Activity', href: '/dashboard/activity', active: false }
  ]
  return (
    <div className='overflow-scroll rounded-3xl p-3 sm:h-screen lg:h-auto lg:overflow-hidden lg:p-3'>
      {/* Tabs */}
      <div className='mb-6 flex flex-col text-center gap-2 sm:space-x-2 lg:gap-0 lg:flex-row'>
        {tabs.map(tab => (
          <Link
            key={tab.name}
            href={tab.href}
            className={`text-md rounded-full px-8 py-2 font-semibold ${
              tab.active
                ? 'profileActivebtn text-white shadow-xl'
                : 'rounded-full border text-gray-600 hover:text-blue-900'
            }`}
          >
            {tab.name}
          </Link>
        ))}
      </div>
      <div className='grid grid-cols-12'>
        <div className='col-span-12 rounded-lg xl:col-span-9'>
          <TeamConnectionsTable />
        </div>
        <div className='col-span-3'>
          <ProfileSettingNav />
          <ProfileCompletion />
        </div>
      </div>
    </div>
  )
}
