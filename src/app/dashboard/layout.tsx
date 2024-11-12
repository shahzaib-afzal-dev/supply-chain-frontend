'use client'
import Sidebar from '@/components/organism/dashboard/Sidebar'
import Header from '@/components/organism/dashboard/Header'
import { usePathname } from 'next/navigation' 
import Dashboard from '@/components/organism/dashboard/layout'

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
    const pathname = usePathname();
    const url = pathname.replaceAll('/',' ').toString().toUpperCase().split(' ');
  return (
    <Dashboard>{children}</Dashboard>
  )
}
