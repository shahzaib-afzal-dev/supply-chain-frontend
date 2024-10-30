'use client'
import Sidebar from '@/components/organism/dashboard/Sidebar'
import Header from '@/components/organism/dashboard/Header'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
    const pathname = usePathname();
    const url = pathname.replaceAll('/',' ').toString().split(' ');
  return (
    <div className='flex bg-slate-50 overflow-auto'>
      <Sidebar />
      <main className='flex flex-1 py-6 px-12'>
        <div className='flex-1 '>
          <Header />
          <div className='px-2'>
          <h4 className='text-blue-900 font-bold text-3xl mt-4'>Admin Dashboard</h4>
          <p className='font-semibold'>{url[1] + ' > ' + url[2]}</p>
          </div>
          <div className='mt-6'>{children}</div>
        </div>
      </main>
    </div>
  )
}
