'use client'

import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'
import logo from '@/assets/logoLight.svg'
import line from '@/assets/dashboard/line.svg'
import dashboardicon from '@/assets/dashboard/dashboard.svg'
import networkicon from '@/assets/dashboard/network.svg'
import profileicon from '@/assets/dashboard/profile.svg'
import teamicon from '@/assets/dashboard/team.svg'
import companyicon from '@/assets/dashboard/company.svg'
import metricsicon from '@/assets/dashboard/metrics.svg'
import taskicon from '@/assets/dashboard/tasks.svg'
import forecastsicon from '@/assets/dashboard/forecasts.svg'
import ordersicon from '@/assets/dashboard/orders.svg'
import shipmentsicon from '@/assets/dashboard/shipments.svg'
import downArrowIcon from '@/assets/dashboard/downArrow.svg'
import upArrowIcon from '@/assets/dashboard/upArrow.svg'
import logout from '@/assets/dashboard/logout.svg'
import arrow from '@/assets/dashboard/arrowIcon.svg'
import verticalLine from '@/assets/dashboard/verticalLine.svg'
// import scrollLine from '@/assets/dashboard/lineScroll.svg'
import overviewIcon from '@/assets/dashboard/overview.svg'

import { usePathname } from 'next/navigation'

const Sidebar = () => {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false)
  const [isShipmentOpen, setIsShipmentOpen] = useState(false)
  const [isTasksOpen, setIsTasksOpen] = useState(false)
  const pathName = usePathname()

  const links = [
    { name: 'Metrics', href: '/metrics', src: metricsicon },
    // { name: 'Tasks', href: '/tasks', src: taskicon },
    { name: 'Forecasts', href: '/forecasts', src: forecastsicon },
    { name: 'Orders', href: '/orders', src: ordersicon },
    // { name: 'Shipments', href: '/shipments', src: shipmentsicon }
  ]

  const dashboardLinks = [
    { name: 'Overview', href: '/dashboard', src: overviewIcon },
    { name: 'My Network', href: '/dashboard/network', src: networkicon },
    { name: 'My Profile', href: '/dashboard/profile', src: profileicon },
    { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
    { name: 'My Company', href: '/dashboard/company', src: companyicon }
  ]

  const ShipmentLinks = [
    { name: 'Overview', href: '/shipments', src: overviewIcon },
    { name: 'Containers', href: '/shipments/containers', src: networkicon },
    { name: 'Status', href: '/shipments/status', src: profileicon },
    // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
    // { name: 'My Company', href: '/dashboard/company', src: companyicon }
  ]
  const TaskLinks = [
    { name: 'view Tasks', href: '/tasks', src: overviewIcon },
    { name: 'Company Tasks', href: '/tasks/companyTasks', src: networkicon },
    // { name: 'Status', href: '/shipments/status', src: profileicon },
    // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
    // { name: 'My Company', href: '/dashboard/company', src: companyicon }
  ]

  const toggleDashboard = () => setIsDashboardOpen(!isDashboardOpen)

  return (
    <aside className='sideBar hidden h-screen w-72 rounded-r-3xl pl-4 text-white shadow-md xl:flex xl:flex-col xl:justify-between'>
      <Image
        className='absolute hidden cursor-pointer lg:left-[247px] lg:top-[30%] lg:block xl:top-[50%]'
        src={arrow}
        alt=''
        width={80}
      />
      <div className='element h-full overflow-y-auto'>
        <div className='mb-4  flex flex-col items-center gap-4 text-center'>
          <Link href='/dashboard'>
            <Image
              className='mb-24 mt-12 flex'
              src={logo}
              alt='logo'
              width={130}
            />
          </Link>
          {/* <p>Menu</p>
          <Image src={line} alt='line' /> */}
        </div>

        {/* Main Navigation */}
        <nav className='space-y-2 pl-8 pr-4'>
          {/* Dashboard with sub-menu */}
          <div className='mb-5'>
            <p
              onClick={toggleDashboard}
              className={
                isDashboardOpen
                  ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
                  : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
              }
            >
              {/* <div className='flex w-full items-center justify-between px-2'> */}

              <span className='flex gap-2 px-2'>
                <Image src={dashboardicon} alt='icon' width={15} />
                Dashboard
              </span>
              <span>
                {isDashboardOpen ? (
                  <Image src={downArrowIcon} alt='icon' width={15} />
                ) : (
                  <Image src={upArrowIcon} alt='img' width={15} />
                )}
              </span>
              {/* </div> */}
            </p>
            {isDashboardOpen && (
              <div className='mt-2 flex gap-5 space-y-2 pl-4'>
                <div className='flex flex-col items-center justify-center pt-3'>
                  {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
                  <Image className='' width={7} src={verticalLine} alt='icon' />
                </div>
                <div>
                  {dashboardLinks.map(link => (
                    <Link
                      className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
                      key={link.name}
                      href={link.href}
                    >
                      <Image src={link.src} alt='img' width={15} />
                      <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Task with sub-menu */}
          <div>
            <p
              onClick={() => setIsTasksOpen(!isTasksOpen)}
              className={
                isTasksOpen
                  ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
                  : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
              }
            >
              {/* <div className='flex w-full items-center justify-between px-2'> */}

              <span className='flex gap-2 px-2'>
                <Image src={taskicon} alt='icon' width={15} />
                Tasks
              </span>
              <span>
                {isTasksOpen ? (
                  <Image src={downArrowIcon} alt='icon' width={15} />
                ) : (
                  <Image src={upArrowIcon} alt='img' width={15} />
                )}
              </span>
              {/* </div> */}
            </p>
            {isTasksOpen && (
              <div className='mt-2 flex gap-5 space-y-2 pl-4'>
                <div className='flex flex-col items-center justify-center pt-3'>
                  {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
                  <Image className='' width={3} src={verticalLine} alt='icon' />
                </div>
                <div>
                  {TaskLinks.map(link => (
                    <Link
                      className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
                      key={link.name}
                      href={link.href}
                    >
                      <Image src={link.src} alt='img' width={15} />
                      <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Other Links */}
          {links.map(link => (
            <Link
              className='flex items-center justify-center gap-2 px-2'
              key={link.name}
              href={link.href}
            >
              <Image className='mt-4' src={link.src} alt='icon' width={15} />
              <p className='mt-4 block w-full rounded-lg text-lg'>
                {link.name}
              </p>
            </Link>
          ))}
          {/* Shipment with sub-menu */}
          <div className='pt-3'>
            <p
              onClick={() => setIsShipmentOpen(!isShipmentOpen)}
              className={
                isShipmentOpen
                  ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
                  : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
              }
            >
              {/* <div className='flex w-full items-center justify-between px-2'> */}

              <span className='flex gap-2 px-2'>
                <Image src={shipmentsicon} alt='icon' width={15} />
                Shipments
              </span>
              <span>
                {isShipmentOpen ? (
                  <Image src={downArrowIcon} alt='icon' width={15} />
                ) : (
                  <Image src={upArrowIcon} alt='img' width={15} />
                )}
              </span>
              {/* </div> */}
            </p>
            {isShipmentOpen && (
              <div className='mt-2 flex gap-5 space-y-2 pl-4'>
                <div className='flex flex-col items-center justify-center pt-3'>
                  {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
                  <Image className='' width={4} src={verticalLine} alt='icon' />
                </div>
                <div>
                  {ShipmentLinks.map(link => (
                    <Link
                      className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
                      key={link.name}
                      href={link.href}
                    >
                      <Image src={link.src} alt='img' width={15} />
                      <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
      {/* Logout Link */}
      <div className='mb-12 mt-8 flex w-full flex-col items-center gap-8'>
        {' '}
        <Image src={line} alt='line' className='w-full pl-10' />
        <Link
          href='/'
          className='flex gap-2 px-8 text-center text-lg font-semibold'
        >
          <Image src={logout} alt='icon' width={15} />
          Log Out
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
