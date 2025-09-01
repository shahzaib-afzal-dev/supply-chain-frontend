// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'

// const ProfileSettingNav = () => {
//   const pathname = usePathname()

//   const tabs = [
//     { name: 'My Profile', href: '/dashboard/profile' },
//     { name: 'My Network', href: '/dashboard/network' },
//     { name: 'My Team', href: '/dashboard/my-team' },
//     { name: 'My Company', href: '/dashboard/company' }
//   ]

//   return (
//     <aside className='profileSettingbox mb-2 ml-4 mt-1 hidden h-1/4 w-64 flex-col items-center gap-1 rounded-3xl px-4 py-1 shadow-xl xl:flex'>
//       <h2 className='mb-4 mt-3 hidden w-64 text-center text-xl font-bold text-blue-950 xl:block'>
//         Profile Settings
//       </h2>

//       <div className='flex w-full flex-col space-y-1 px-4 font-bold text-blue-950'>
//         {tabs.map(tab => {
//           // This will match both exact paths and sub-paths
//           // e.g., /dashboard/profile will match /dashboard/profile/edit
//           const isActive =
//             pathname === tab.href || pathname.startsWith(`${tab.href}/`)

//           return (
//             <Link
//               key={tab.name}
//               href={tab.href}
//               className={`rounded-full px-12 py-2 text-base font-light ${
//                 isActive
//                   ? 'profileActivebtn text-white shadow-xl'
//                   : 'text-[#012F53] hover:text-blue-900'
//               }`}
//             >
//               {tab.name}
//             </Link>
//           )
//         })}
//       </div>
//     </aside>
//   )
// }

// export default ProfileSettingNav

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'

const ProfileSettingNav = () => {
  const pathname = usePathname()
  const user = useAppSelector(selectUser)
  const allowedRoles = ['super_admin', 'company_admin']
  const canAccessCompany = user && allowedRoles.includes(user.role)

  const tabs = [
    { name: 'My Profile', href: '/dashboard/profile' },
    { name: 'My Network', href: '/dashboard/network' },
    { name: 'My Team', href: '/dashboard/my-team' },
    // { name: 'My Company', href: '/dashboard/company' }
    ...(canAccessCompany
      ? [{ name: 'My Company', href: '/dashboard/company' }]
      : [])
  ]

  return (
    <aside className='profileSettingbox mb-4 ml-4 hidden w-64 flex-col items-center rounded-3xl px-4 py-6 shadow-xl xl:flex'>
      <h2 className='mb-6 text-center text-xl font-bold text-blue-950'>
        Profile Settings
      </h2>

      <div className='flex w-full flex-col space-y-3 px-4 font-bold text-blue-950'>
        {tabs.map(tab => {
          // This will match both exact paths and sub-paths
          // e.g., /dashboard/profile will match /dashboard/profile/edit
          const isActive =
            pathname === tab.href || pathname.startsWith(`${tab.href}/`)

          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`rounded-full px-12 py-3 text-base font-light ${
                isActive
                  ? 'profileActivebtn text-white shadow-xl'
                  : 'text-[#012F53] hover:text-blue-900'
              }`}
            >
              {tab.name}
            </Link>
          )
        })}
      </div>
    </aside>
  )
}

export default ProfileSettingNav
