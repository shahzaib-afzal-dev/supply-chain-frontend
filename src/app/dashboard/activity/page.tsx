'use client'
import React from 'react'
import Link from 'next/link'
import ProfileSettingNav from '@/components/organism/dashboard/myProfile/ProfileSideNav'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import TeamConnectionsTable from '@/components/organism/dashboard/team/TeamConnectionsTable'

export default function CompanyCreate() {
  // const router = useRouter()

  const tabs = [
    { name: 'My Profile', href: '/dashboard/profile', active: false },
    { name: 'My Network', href: '/dashboard/network', active: false },
    { name: 'My Team', href: '/dashboard/my-team', active: false },
    { name: 'Activity', href: '/dashboard/activity', active: true }
  ]
  return (
    <div className='overflow-scroll rounded-3xl p-3 sm:h-screen lg:h-auto lg:overflow-hidden lg:p-3'>
      {/* Tabs */}
      <div className='mb-6 flex flex-col gap-2 text-center sm:space-x-2 lg:flex-row lg:gap-0'>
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
      {/* <div className=" border profileSettingbox shadow-xl rounded-3xl px-2 md:px-16 py-12 "> */}

      {/* <div className="overflow-x-auto">
        User Activity
      </div> */}

      {/* </div> */}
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
