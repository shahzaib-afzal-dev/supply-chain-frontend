'use client'

import Dashboard from '@/components/organism/dashboard/layout'

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {

  return (
    <Dashboard>{children}</Dashboard>
  )
}
