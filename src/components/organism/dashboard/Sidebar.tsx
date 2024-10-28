// 'use client'

// import Link from 'next/link'
// import { useRouter } from 'next//navigation'
// import Image from 'next/image'
// import logo from '@/assets/logo.svg'
// import line from '@/assets/dashboard/line.svg'

// const Sidebar = () => {
//   const router = useRouter()
//   const links = [
//     { name: 'Dashboard', href: '/dashboard' },
//     { name: 'My Network', href: '/dashboard/my-network' },
//     { name: 'My Profile', href: '/dashboard/profile' },
//     { name: 'My Team', href: '/dashboard/my-team' },
//     { name: 'Metrics', href: '/dashboard/metrics' },
//     { name: 'Tasks', href: '/dashboard/tasks' },
//     { name: 'Forecasts', href: '/dashboard/forecasts' },
//     { name: 'Orders', href: '/dashboard/orders' },
//     { name: 'Shipments', href: '/dashboard/shipments' }
//   ]

//   return (
//     <aside className='lg:block hidden w-64 sideBar p-4'>
//         <Image className='mb-28 ml-10' src={logo} alt='logo' width={130}/>
//       <div className='mb-8 flex flex-col items-center text-center text-xl font-extrabold text-blue-800 gap-4'>Menu
//       <Image src={line} alt='line '/></div>
//       <nav className='mb-72 space-y-2 pl-8'>
//         {links.map(link => (
//           <Link key={link.name} href={link.href}>
//             <p className='block text-xl font-bold rounded-lg w-full mt-2'>{link.name}</p>
//           </Link>
//         ))}
//       </nav>
//       <Link href='/' className=' px-8 text-xl font-bold'>LogOut</Link>
//     </aside>
//   )
// }

// export default Sidebar

'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Image from 'next/image'
import logo from '@/assets/logo.svg'
import line from '@/assets/dashboard/line.svg'

const Sidebar = () => {
  const router = useRouter()
  const [isDashboardOpen, setIsDashboardOpen] = useState(false)

  const links = [
    { name: 'Metrics', href: '/dashboard/metrics' },
    { name: 'Tasks', href: '/dashboard/tasks' },
    { name: 'Forecasts', href: '/dashboard/forecasts' },
    { name: 'Orders', href: '/dashboard/orders' },
    { name: 'Shipments', href: '/dashboard/shipments' }
  ]

  const dashboardLinks = [
    { name: 'My Network', href: '/dashboard/my-network' },
    { name: 'My Profile', href: '/dashboard/profile' },
    { name: 'My Team', href: '/dashboard/my-team' },
    { name: 'My Company', href: '/dashboard/my-company' }
  ]

  const toggleDashboard = () => setIsDashboardOpen(!isDashboardOpen)

  return (
    <aside className='sideBar hidden w-72 p-4 text-blue-900 shadow-md lg:flex lg:flex-col lg:justify-between'>
      <div>
        <Image className='mb-20 ml-10' src={logo} alt='logo' width={130} />
        <div className='mb-4 flex flex-col items-center gap-4 text-center text-xl font-extrabold'>
          Menu
          <Image src={line} alt='line' />
        </div>

        {/* Main Navigation */}
        <nav className='space-y-2 pl-8'>
          {/* Dashboard with sub-menu */}
          <div>
            <p
              onClick={toggleDashboard}
              className={
                isDashboardOpen
                  ? `mt-2 flex w-full cursor-pointer items-center justify-between rounded-2xl bg-blue-900 p-2 text-xl font-bold text-white`
                  : 'mt-2 flex w-full cursor-pointer items-center justify-between rounded-lg text-xl font-bold'
              }
            >
              Dashboard
              <span>{isDashboardOpen ? '-' : '+'}</span>
            </p>
            {isDashboardOpen && (
              <div className='mt-2 space-y-2 pl-4'>
                {dashboardLinks.map(link => (
                  <Link className='' key={link.name} href={link.href}>
                    <p className='mt-1 rounded-xl bg-white p-2 text-lg font-medium'>
                      {link.name}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Other Links */}
          {links.map(link => (
            <Link key={link.name} href={link.href}>
              <p className='mt-4 block w-full rounded-lg text-xl font-bold'>
                {link.name}
              </p>
            </Link>
          ))}
        </nav>
      </div>
      {/* Logout Link */}
      <div className='mb-12 flex w-full flex-col items-center gap-8'>
        {' '}
        <Image src={line} alt='line' className='w-full' />
        <Link href='/' className='block px-8 text-center text-xl font-bold'>
          Log Out
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
