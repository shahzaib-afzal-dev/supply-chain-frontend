'use client'
import Dashboard from '@/components/organism/dashboard/layout'

export default function ItemManagementLayout({
  children
}: {
  children: React.ReactNode
}) {

  return (
    <Dashboard>{children}</Dashboard>
  )
}
