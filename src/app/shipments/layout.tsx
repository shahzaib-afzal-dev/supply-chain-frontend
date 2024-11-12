'use client'
import { usePathname } from 'next/navigation' 
import Dashboard from '@/components/organism/dashboard/layout'

export default function TaskLayout({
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
