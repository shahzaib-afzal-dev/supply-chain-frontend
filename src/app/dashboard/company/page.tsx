'use client'
import React from 'react'
import Link from 'next/link'
import ProfileSettingNav from '@/components/organism/dashboard/myProfile/ProfileSideNav'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
import CompanyCreateForm from '@/components/organism/dashboard/company/CompanyCreateForm'

export default function Company() {
  const tabs = [
    { name: 'My Profile', href: '/dashboard/profile', active: false },
    { name: 'My Network', href: '/dashboard/network', active: false },
    { name: 'My Team', href: '/dashboard/my-team', active: false },
    { name: 'My Company', href: '/dashboard/company', active: true }
  ]

  return (
    <div className="overflow-scroll rounded-3xl p-3 sm:h-screen lg:h-auto lg:overflow-hidden lg:p-3">
      <div className="grid grid-cols-12 gap-4">
        
        {/* LEFT SIDE (Tabs + Form) */}
        <div className="col-span-12 xl:col-span-9">
          {/* Tabs */}
          <div className="mb-6 flex flex-col gap-2 text-center sm:flex-row sm:space-x-2 lg:gap-0 rounded-lg p-2">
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

          {/* Main Content */}
          <div className="rounded-lg">
            <CompanyCreateForm />
          </div>
        </div>

        {/* RIGHT SIDE (Profile Nav + Completion) */}
        <div className="col-span-12 xl:col-span-3 space-y-4">
          <ProfileSettingNav />
          <ProfileCompletion />
        </div>
      </div>
    </div>
  )
}
