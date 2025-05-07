// 'use client'

// import Link from 'next/link'
// import { useState } from 'react'
// import Image from 'next/image'
// import logo from '@/assets/logoLight.svg'
// import line from '@/assets/dashboard/line.svg'
// import dashboardicon from '@/assets/dashboard/dashboard.svg'
// import networkicon from '@/assets/dashboard/network.svg'
// import profileicon from '@/assets/dashboard/profile.svg'
// import teamicon from '@/assets/dashboard/team.svg'
// import metricsicon from '@/assets/dashboard/metrics.svg'
// import taskicon from '@/assets/dashboard/tasks.svg'
// // import forecastsicon from '@/assets/dashboard/forecasts.svg'
// import ordersicon from '@/assets/dashboard/orders.svg'
// import shipmentsicon from '@/assets/dashboard/shipments.svg'
// import downArrowIcon from '@/assets/dashboard/downArrow.svg'
// import upArrowIcon from '@/assets/dashboard/upArrow.svg'
// import logout from '@/assets/dashboard/logout.svg'
// import arrow from '@/assets/dashboard/arrowIcon.svg'
// import verticalLine from '@/assets/dashboard/verticalLine.svg'
// // import scrollLine from '@/assets/dashboard/lineScroll.svg'
// import overviewIcon from '@/assets/dashboard/overview.svg'

// import { usePathname } from 'next/navigation'
// import { Settings } from 'lucide-react'

// const Sidebar = () => {
//   const [isDashboardOpen, setIsDashboardOpen] = useState(false)
//   const [isOrdersOpen, setIsOrdersOpen] = useState(false)
//   const [isShipmentOpen, setIsShipmentOpen] = useState(false)
//   const [isSettingsOpen, setIsSettingsOpen] = useState(false)
//   const [isTasksOpen, setIsTasksOpen] = useState(false)
//   const pathName = usePathname()

//   const links = [
//     // { name: 'Analytics', href: '/analytics', src: metricsicon },
//     // { name: 'Tasks', href: '/tasks', src: taskicon },
//     // { name: 'Forecasts', href: '/forecasts', src: forecastsicon },
//     // { name: 'Orders', href: '/orders', src: ordersicon },
//     {name:'Items', href:'/item-management', src: metricsicon},
//     // { name: 'Shipments', href: '/shipments', src: shipmentsicon }
//   ]
//   const ordersLinks = [
//     { name: 'Orders OverView', href: '/orders/overView', src: ordersicon },
//     { name: 'Orders Detail', href: '/orders', src: ordersicon },
//     { name: 'Status', href: '/orders/productionStatus', src: ordersicon },
//   ]

//   const dashboardLinks = [
//     { name: 'Overview', href: '/dashboard', src: overviewIcon },
//     // { name: 'My Network', href: '/dashboard/network', src: networkicon },
//     // { name: 'My Profile', href: '/dashboard/profile', src: profileicon },
//     // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
//     // { name: 'My Company', href: '/dashboard/company', src: companyicon }
//   ]

//   const settingsLinks = [
//     { name: 'My Network', href: '/dashboard/network', src: networkicon },
//     { name: 'My Profile', href: '/dashboard/profile', src: profileicon },
//     { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
//     { name: 'Activity', href: '/dashboard/activity', src: teamicon },
//   ]

//   const ShipmentLinks = [
//     { name: 'OverView', href: '/shipments/dashboard', src: teamicon },
//     { name: 'Details', href: '/shipments', src: overviewIcon },
//     // { name: 'Containers', href: '/shipments/containers', src: networkicon },
//     { name: 'Status', href: '/shipments/status', src: profileicon },
//     // { name: 'My Company', href: '/dashboard/company', src: companyicon }
//   ]
//   const TaskLinks = [
//     { name: 'view Tasks', href: '/tasks', src: overviewIcon },
//     { name: 'Company Tasks', href: '/tasks/companyTasks', src: networkicon },
//     // { name: 'Status', href: '/shipments/status', src: profileicon },
//     // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
//     // { name: 'My Company', href: '/dashboard/company', src: companyicon }
//   ]

//   const toggleDashboard = () => setIsDashboardOpen(!isDashboardOpen)

//   return (
//     <aside className='sideBar hidden h-screen w-72 rounded-r-3xl pl-4 text-white shadow-md xl:flex xl:flex-col xl:justify-between'>
//       <Image
//         className='absolute hidden cursor-pointer lg:left-[247px] lg:top-[30%] lg:block xl:top-[50%]'
//         src={arrow}
//         alt=''
//         width={80}
//       />
//       <div className='element h-full overflow-y-auto'>
//         <div className='mb-4  flex flex-col items-center gap-4 text-center'>
//           <Link href='/dashboard'>
//             <Image
//               className='mb-24 mt-12 flex'
//               src={logo}
//               alt='logo'
//               width={130}
//             />
//           </Link>
//           {/* <p>Menu</p>
//           <Image src={line} alt='line' /> */}
//         </div>

//         {/* Main Navigation */}
//         <nav className='space-y-2 pl-8 pr-4'>
//           {/* Dashboard with sub-menu */}
//           <div className='mb-5'>
//             <p
//               onClick={toggleDashboard}
//               className={
//                 isDashboardOpen
//                   ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
//                   : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
//               }
//             >
//               {/* <div className='flex w-full items-center justify-between px-2'> */}

//               <span className='flex gap-2 px-2'>
//                 <Image src={dashboardicon} alt='icon' width={15} />
//                 Dashboard
//               </span>
//               <span>
//                 {isDashboardOpen ? (
//                   <Image src={downArrowIcon} alt='icon' width={15} />
//                 ) : (
//                   <Image src={upArrowIcon} alt='img' width={15} />
//                 )}
//               </span>
//               {/* </div> */}
//             </p>
//             {isDashboardOpen && (
//               <div className='mt-2 flex gap-5 space-y-2 pl-4'>
//                 <div className='flex flex-col items-center justify-center pt-3'>
//                   {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
//                   <Image className='' width={1} src={verticalLine} alt='icon' />
//                 </div>
//                 <div>
//                   {dashboardLinks.map(link => (
//                     <Link
//                       className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
//                       key={link.name}
//                       href={link.href}
//                     >
//                       <Image src={link.src} alt='img' width={15} />
//                       <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Task with sub-menu */}
//           <div >
//             <p
//               onClick={() => setIsTasksOpen(!isTasksOpen)}
//               className={
//                 isTasksOpen
//                   ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
//                   : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
//               }
//             >
//               {/* <div className='flex w-full items-center justify-between px-2'> */}

//               <span className='flex gap-2 px-2'>
//                 <Image src={taskicon} alt='icon' width={15} />
//                 Tasks
//               </span>
//               <span>
//                 {isTasksOpen ? (
//                   <Image src={downArrowIcon} alt='icon' width={15} />
//                 ) : (
//                   <Image src={upArrowIcon} alt='img' width={15} />
//                 )}
//               </span>
//               {/* </div> */}
//             </p>
//             {isTasksOpen && (
//               <div className='mt-2 flex gap-5 space-y-2 pl-4'>
//                 <div className='flex flex-col items-center justify-center pt-3'>
//                   {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
//                   <Image className='' width={2} src={verticalLine} alt='icon' />
//                 </div>
//                 <div>
//                   {TaskLinks.map(link => (
//                     <Link
//                       className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
//                       key={link.name}
//                       href={link.href}
//                     >
//                       <Image src={link.src} alt='img' width={15} />
//                       <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Oders with sub-menu */}
//           <div className='mb-5 pt-4'>
//             <p
//               onClick={() => setIsOrdersOpen(!isOrdersOpen)}
//               className={
//                 isOrdersOpen
//                   ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
//                   : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
//               }
//             >
//               {/* <div className='flex w-full items-center justify-between px-2'> */}

//               <span className='flex gap-2 px-2'>
//                 <Image src={ordersicon} alt='icon' width={15} />
//                 Orders
//               </span>
//               <span>
//                 {isOrdersOpen ? (
//                   <Image src={downArrowIcon} alt='icon' width={15} />
//                 ) : (
//                   <Image src={upArrowIcon} alt='img' width={15} />
//                 )}
//               </span>
//               {/* </div> */}
//             </p>
//             {isOrdersOpen && (
//               <div className='mt-2 flex gap-5 space-y-2 pl-4'>
//                 <div className='flex flex-col items-center justify-center pt-3'>
//                   {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
//                   <Image className='' width={4} src={verticalLine} alt='icon' />
//                 </div>
//                 <div>
//                   {ordersLinks.map(link => (
//                     <Link
//                       className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
//                       key={link.name}
//                       href={link.href}
//                     >
//                       <Image src={link.src} alt='img' width={15} />
//                       <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className='pt-3'>
//             <p
//               onClick={() => setIsShipmentOpen(!isShipmentOpen)}
//               className={
//                 isShipmentOpen
//                   ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
//                   : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
//               }
//             >
//               {/* <div className='flex w-full items-center justify-between px-2'> */}

//               <span className='flex gap-2 px-2'>
//                 <Image src={shipmentsicon} alt='icon' width={15} />
//                 Shipments
//               </span>
//               <span>
//                 {isShipmentOpen ? (
//                   <Image src={downArrowIcon} alt='icon' width={15} />
//                 ) : (
//                   <Image src={upArrowIcon} alt='img' width={15} />
//                 )}
//               </span>
//               {/* </div> */}
//             </p>
//             {isShipmentOpen && (
//               <div className='mt-2 flex gap-5 space-y-2 pl-4'>
//                 <div className='flex flex-col items-center justify-center pt-3'>
//                   {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
//                   <Image className='' width={4} src={verticalLine} alt='icon' />
//                 </div>
//                 <div>
//                   {ShipmentLinks.map(link => (
//                     <Link
//                       className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
//                       key={link.name}
//                       href={link.href}
//                     >
//                       <Image src={link.src} alt='img' width={15} />
//                       <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Other Links */}
//           {links.map(link => (
//             <Link
//               className='flex items-center justify-center gap-2 px-2'
//               key={link.name}
//               href={link.href}
//             >
//               <Image className='mt-3' src={link.src} alt='icon' width={15} />
//               <p className='mt-3 block w-full rounded-lg text-lg'>
//                 {link.name}
//               </p>
//             </Link>
//           ))}
//           {/* Shipment with sub-menu */}
          

//           {/* Settings with sub-menu */}
//           <div className='pt-3'>
//             <p
//               onClick={() => setIsSettingsOpen(!isSettingsOpen)}
//               className={
//                 isSettingsOpen
//                   ? 'sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg'
//                   : 'flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg'
//               }
//             >
//               {/* <div className='flex w-full items-center justify-between px-2'> */}

//               <span className='flex items-center gap-2 px-2'>
//                 {/* <Image src={shipmentsicon} alt='icon' width={15} /> */}
//                 <Settings className='h-5 w-5'/>
//                 Settings
//               </span>
//               <span>
//                 {isSettingsOpen ? (
//                   <Image src={downArrowIcon} alt='icon' width={15} />
//                 ) : (
//                   <Image src={upArrowIcon} alt='img' width={15} />
//                 )}
//               </span>
//               {/* </div> */}
//             </p>
//             {isSettingsOpen && (
//               <div className='mt-2 flex gap-5 space-y-2 pl-4'>
//                 <div className='flex flex-col items-center justify-center pt-3'>
//                   {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine} alt='icon' /> */}
//                   <Image className='' width={5} src={verticalLine} alt='icon' />
//                 </div>
//                 <div>
//                   {settingsLinks.map(link => (
//                     <Link
//                       className={`flex items-center rounded-xl px-5 ${pathName === link.href ? 'sideBarButtons' : ''}`}
//                       key={link.name}
//                       href={link.href}
//                     >
//                       <Image src={link.src} alt='img' width={15} />
//                       <p className='mt-1 rounded-xl p-2 text-sm'>{link.name}</p>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </nav>
//       </div>
//       {/* Logout Link */}
//       <div className='mb-12 mt-8 flex w-full flex-col items-center gap-8'>
//         {' '}
//         <Image src={line} alt='line' className='w-full pl-10' />
//         <Link
//           href='/'
//           className='flex gap-2 px-8 text-center text-lg font-semibold'
//         >
//           <Image src={logout} alt='icon' width={15} />
//           Log Out
//         </Link>
//       </div>
//     </aside>
//   )
// }

// export default Sidebar


"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import logo from "@/assets/logoLight.svg"
import line from "@/assets/dashboard/line.svg"
import dashboardicon from "@/assets/dashboard/dashboard.svg"
// import networkicon from "@/assets/dashboard/network.svg"
import profileicon from "@/assets/dashboard/profile.svg"
import teamicon from "@/assets/dashboard/team.svg"
import metricsicon from "@/assets/dashboard/metrics.svg"
import taskicon from "@/assets/dashboard/tasks.svg"
// import forecastsicon from '@/assets/dashboard/forecasts.svg'
import ordersicon from "@/assets/dashboard/orders.svg"
import shipmentsicon from "@/assets/dashboard/shipments.svg"
import downArrowIcon from "@/assets/dashboard/downArrow.svg"
import upArrowIcon from "@/assets/dashboard/upArrow.svg"
// import logoutSvg from "@/assets/dashboard/logout.svg"
// import arrow from "@/assets/dashboard/arrowIcon.svg"
import verticalLine from "@/assets/dashboard/verticalLine.svg"
// import scrollLine from '@/assets/dashboard/lineScroll.svg'
// import overviewIcon from "@/assets/dashboard/overview.svg"
import { Menu } from "lucide-react"

import { usePathname } from "next/navigation"
import { Settings } from "lucide-react"
// import useAuth from "@/lib/useAuth";
// import { Button } from "@/components/ui/button"

const Sidebar = () => {
  // const {logout} = useAuth();
  const [isDashboardOpen, setIsDashboardOpen] = useState(false)
  const [isOrdersOpen, setIsOrdersOpen] = useState(false)
  const [isProductOpen, setIsProductOpen] = useState(false)
  const [isFinancialOpen, setIsFinancialOpen] = useState(false)
  const [isSupplierOpen, setIsSupplierOpen] = useState(false)
  const [isShipmentOpen, setIsShipmentOpen] = useState(false)
  // const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isTasksOpen, setIsTasksOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const sidebarRef = useRef<HTMLDivElement | null>(null)
  const pathName = usePathname()
  

  const links = [
    // { name: 'Analytics', href: '/analytics', src: metricsicon },
    // { name: 'Tasks', href: '/tasks', src: taskicon },
    // { name: 'Forecasts', href: '/forecasts', src: forecastsicon },
    // { name: 'Orders', href: '/orders', src: ordersicon },
    { name: "Items", href: "/item-management", src: metricsicon },
    // { name: 'Shipments', href: '/shipments', src: shipmentsicon }
  ]
  const ordersLinks = [
    // { name: "Orders OverView", href: "/orders/overView", src: ordersicon },
    { name: "Overview", href: "/orders/overView", src: ordersicon },
    { name: "Create", href: "/orders/create", src: ordersicon },
    
  ]
  const productLinks = [
    // { name: "Orders OverView", href: "/orders/overView", src: ordersicon },
    { name: "Overview", href: "/product-development/overview", src: ordersicon },
    { name: "R&D Sampling", href: "/product-development/sampling", src: ordersicon },
    // { name: "Create", href: "/orders/create", src: ordersicon },
    
  ]
  const financialLinks = [
    // { name: "Orders OverView", href: "/orders/overView", src: ordersicon },
    { name: "Overview", href: "/financial/overview", src: ordersicon },
    
  ]
  const supplierLinks = [
    // { name: "Orders OverView", href: "/orders/overView", src: ordersicon },
    { name: "Overview", href: "/supplier/overview", src: ordersicon },
    // { name: "Create", href: "/orders/create", src: ordersicon },
    
  ]

  // const dashboardLinks = [
  //   { name: "Overview", href: "/dashboard", src: overviewIcon },
  //   // { name: 'My Network', href: '/dashboard/network', src: networkicon },
  //   // { name: 'My Profile', href: '/dashboard/profile', src: profileicon },
  //   // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
  //   // { name: 'My Company', href: '/dashboard/company', src: companyicon }
  // ]

  // const settingsLinks = [
  //   { name: "My Network", href: "/dashboard/network", src: networkicon },
  //   { name: "My Profile", href: "/dashboard/profile", src: profileicon },
  //   { name: "My Team", href: "/dashboard/my-team", src: teamicon },
  //   { name: "Activity", href: "/dashboard/activity", src: teamicon },
  // ]

  const ShipmentLinks = [
    { name: "Overview", href: "/shipments/dashboard", src: teamicon },
    // { name: "Details", href: "/shipments", src: overviewIcon },
    // { name: 'Containers', href: '/shipments/containers', src: networkicon },
    { name: "Status", href: "/shipments/status", src: profileicon },
    // { name: 'My Company', href: '/dashboard/company', src: companyicon }
  ]
  // const TaskLinks = [
  //   { name: "Overview", href: "/tasks/overview", src: overviewIcon },
  //   // { name: "View Task", href: "/tasks", src: overviewIcon },
  //   // { name: "Company Task", href: "/tasks/companyTasks", src: networkicon },
  //   // { name: 'Status', href: '/shipments/status', src: profileicon },
  //   // { name: 'My Team', href: '/dashboard/my-team', src: teamicon },
  //   // { name: 'My Company', href: '/dashboard/company', src: companyicon }
  // ]

  const toggleDashboard = () => setIsDashboardOpen(!isDashboardOpen)

  useEffect(() => {
    const handleClickOutside = (event:MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setIsSidebarOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)
  

  return (
    <div className="overflow-scroll element h-full overflow-y-auto">
      <button
        onClick={toggleSidebar}
        className="fixed left-4 top-4 z-50 rounded-md bg-primary p-2 text-white xl:hidden"
        aria-label="Toggle Sidebar"
      >
        <Menu className="h-6 w-6" />
      </button>
      <aside
        ref={sidebarRef}
        className={`fixed left-0 top-0 z-40 h-screen w-72 transform overflow-y-scroll element rounded-r-3xl bg-primary pl-4 text-white shadow-md transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } xl:translate-x-0`}
      >
        {/* <Image
          className="absolute hidden cursor-pointer xl:left-[247px] xl:block xl:top-[50%]"
          src={arrow || "/placeholder.svg"}
          alt=""
          width={80}
        /> */}
        <div className="element h-full overflow-y-auto">
          <div className="mb-4  flex flex-col items-center gap-4 text-center overflow-y-scroll element">
            <Link href={"/dashboard"}>
              <Image className="mb-24 mt-12 flex" src={logo || "/placeholder.svg"} alt="logo" width={130} />
            </Link>
            {/* <p>Menu</p>
            <Image src={line || "/placeholder.svg"} alt='line' /> */}
          </div>

          {/* Main Navigation */}
          <nav className="space-y-2 pl-8 pr-4 overflow-y-scroll element">
            {/* Dashboard with sub-menu */}
            <div className="mb-5">
              <p
                onClick={toggleDashboard}
                className={
                  isDashboardOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex  cursor-pointer items-center  justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <Link href={'/dashboard'} className="flex gap-2 px-2 ">
                  <Image src={dashboardicon || "/placeholder.svg"} alt="icon" width={15} />
                  Dashboard
                </Link>
                {/* <span>
                  {isDashboardOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span> */}
                {/* </div> */}
              </p>
              {/* {isDashboardOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    <Image className="" width={1} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {dashboardLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )} */}
            </div>

            {/* Task with sub-menu */}
            <div>
              <p
                onClick={() => setIsTasksOpen(!isTasksOpen)}
                className={
                  isTasksOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <Link href={'/tasks/overview'} className="flex gap-2 px-2">
                  <Image src={taskicon || "/placeholder.svg"} alt="icon" width={15} />
                  Tasks
                </Link>
                {/* <span>
                  {isTasksOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span> */}
                {/* </div> */}
              </p>
              {/* {isTasksOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4 overflow-y-scroll element">
                  <div className="flex flex-col items-center justify-center pt-3">
                    <Image className="" width={1} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {TaskLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )} */}
            </div>

            {/* Oders with sub-menu */}
            <div className="mb-5 pt-4">
              <p
                onClick={() => setIsOrdersOpen(!isOrdersOpen)}
                className={
                  isOrdersOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <span className="flex gap-2 px-2">
                  <Image src={ordersicon || "/placeholder.svg"} alt="icon" width={15} />
                  Orders
                </span>
                <span>
                  {isOrdersOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
                {/* </div> */}
              </p>
              {isOrdersOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine || "/placeholder.svg"} alt='icon' /> */}
                    <Image className="" width={2} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {ordersLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3">
              <p
                onClick={() => setIsShipmentOpen(!isShipmentOpen)}
                className={
                  isShipmentOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <span className="flex gap-2 px-2">
                  <Image src={shipmentsicon || "/placeholder.svg"} alt="icon" width={15} />
                  Shipments
                </span>
                <span>
                  {isShipmentOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
                {/* </div> */}
              </p>
              {isShipmentOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine || "/placeholder.svg"} alt='icon' /> */}
                    <Image className="" width={2} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {ShipmentLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other Links */}
            {links.map((link) => (
              <Link className="flex items-center justify-center gap-2 px-2" key={link.name} href={link.href}>
                <Image className="mt-3" src={link.src || "/placeholder.svg"} alt="icon" width={15} />
                <p className="mt-3 block w-full rounded-lg text-lg">{link.name}</p>
              </Link>
            ))}
            {/* Shipment with sub-menu */}

            {/* Product Development with sub-menu */}
            <div className="mb-5 pt-4">
              <p
                onClick={() => setIsProductOpen(!isProductOpen)}
                className={
                  isProductOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <span className="flex gap-2 px-2">
                  <Image src={ordersicon || "/placeholder.svg"} alt="icon" width={15} />
                  Product Dev...
                </span>
                <span>
                  {isProductOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
                {/* </div> */}
              </p>
              {isProductOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine || "/placeholder.svg"} alt='icon' /> */}
                    <Image className="" width={2} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {productLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Financial with sub-menu */}
            <div className="mb-5 pt-4">
              <p
                onClick={() => setIsFinancialOpen(!isFinancialOpen)}
                className={
                  isFinancialOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <span className="flex gap-2 px-2">
                  <Image src={ordersicon || "/placeholder.svg"} alt="icon" width={15} />
                  Financial
                </span>
                <span>
                  {isFinancialOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
                {/* </div> */}
              </p>
              {isFinancialOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine || "/placeholder.svg"} alt='icon' /> */}
                    <Image className="" width={1} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {financialLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Supplier onBoarding with sub-menu */}
            <div className="mb-5 pt-4">
              <p
                onClick={() => setIsSupplierOpen(!isSupplierOpen)}
                className={
                  isSupplierOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >
                {/* <div className='flex w-full items-center justify-between px-2'> */}

                <span className="flex gap-2 px-2">
                  <Image src={ordersicon || "/placeholder.svg"} alt="icon" width={15} />
                  Supplier 
                </span>
                <span>
                  {isSupplierOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
                {/* </div> */}
              </p>
              {isSupplierOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    {/* <Image className='sideBarButtons absolute hidden sm:block xl:left-[60px] xl:top-[32%]' src={scrollLine || "/placeholder.svg"} alt='icon' /> */}
                    <Image className="" width={1} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {supplierLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings with sub-menu */}
            {/* <div className="pt-3">
              <p
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={
                  isSettingsOpen
                    ? "sideBarButtons flex cursor-pointer items-center justify-between rounded-2xl px-3 py-3 text-lg"
                    : "flex cursor-pointer items-center justify-between rounded-lg pr-3 text-lg"
                }
              >

                <span className="flex items-center gap-2 px-2">
                  <Settings className="h-5 w-5" />
                  Settings
                </span>
                <span>
                  {isSettingsOpen ? (
                    <Image src={downArrowIcon || "/placeholder.svg"} alt="icon" width={15} />
                  ) : (
                    <Image src={upArrowIcon || "/placeholder.svg"} alt="img" width={15} />
                  )}
                </span>
              </p>
              {isSettingsOpen && (
                <div className="mt-2 flex gap-5 space-y-2 pl-4">
                  <div className="flex flex-col items-center justify-center pt-3">
                    <Image className="" width={5} src={verticalLine || "/placeholder.svg"} alt="icon" />
                  </div>
                  <div>
                    {settingsLinks.map((link) => (
                      <Link
                        className={`flex items-center rounded-xl px-5 ${pathName === link.href ? "sideBarButtons" : ""}`}
                        key={link.name}
                        href={link.href}
                      >
                        <Image src={link.src || "/placeholder.svg"} alt="img" width={15} />
                        <p className="mt-1 rounded-xl p-2 text-sm">{link.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div> */}
          </nav>
          <div className="xl:mt-28 mt-12 xl:mb-12 mb-80 flex w-full flex-col  gap-8">
          {" "}
          <Image src={line || "/placeholder.svg"} alt="line" className="w-full pl-10" />
          {/* <Button onClick={logout} className="flex gap-2 px-8 text-center text-lg font-semibold hover:shadow-none">
            <Image src={logoutSvg || "/placeholder.svg"} alt="icon" width={15} />
            Log Out
          </Button> */}
          <Link href='/dashboard/network' className="flex items-center pl-10 gap-2 px-2">
                  {/* <Image src={shipmentsicon || "/placeholder.svg"} alt='icon' width={15} /> */}
                  <Settings className="h-5 w-5" />
                  Settings
                </Link>
        </div>
        </div>
        {/* Logout Link */}
        
      </aside>
    </div>
  )
}

export default Sidebar
