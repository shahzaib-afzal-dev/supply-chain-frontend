'use client'
import React from 'react'
import Link from 'next/link'
import ProfileSettingNav from '@/components/organism/dashboard/myProfile/ProfileSideNav'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import TeamConnectionsTable from '@/components/organism/dashboard/team/TeamConnectionsTable'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'

export default function MyTeam() {
  const user = useAppSelector(selectUser)
  const allowedRoles = ['super_admin', 'company_admin']
  const canAccessCompany = user && allowedRoles.includes(user.role)
  const tabs = [
    { name: 'My Profile', href: '/dashboard/profile', active: false },
    { name: 'My Network', href: '/dashboard/network', active: false },
    { name: 'My Team', href: '/dashboard/my-team', active: true },
    // { name: 'My Company', href: '/dashboard/company', active: false }
    ...(canAccessCompany
      ? [{ name: 'My Company', href: '/dashboard/company', active: true }]
      : [])
  ]

  return (
    <div className='overflow-scroll rounded-3xl p-3 sm:h-screen lg:h-auto lg:overflow-hidden lg:p-3'>
      <div className='grid grid-cols-12 gap-4'>
        {/* LEFT SIDE (Tabs + Team Table) */}
        <div className='col-span-12 xl:col-span-9'>
          {/* Tabs */}
          <div className='mb-6 flex flex-col gap-2 rounded-lg p-2 text-center sm:flex-row sm:space-x-2 lg:gap-0'>
            {tabs.map(tab => (
              <Link
                key={tab.name}
                href={tab.href}
                className={`text-md rounded-full px-8 py-2 font-semibold ${
                  tab.active
                    ? 'profileActivebtn text-white shadow-xl'
                    : 'border text-gray-600 hover:text-blue-900'
                }`}
              >
                {tab.name}
              </Link>
            ))}
          </div>

          {/* Team Connections Table */}
          <TeamConnectionsTable />
        </div>

        {/* RIGHT SIDE (Profile Nav + Completion) */}
        <div className='col-span-12 space-y-4 xl:col-span-3'>
          <ProfileSettingNav />
          <ProfileCompletion />
        </div>
      </div>
    </div>
  )
}
