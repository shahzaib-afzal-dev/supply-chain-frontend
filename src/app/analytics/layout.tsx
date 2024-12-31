'use client'
import Dashboard from '@/components/organism/dashboard/layout'

export default function TaskLayout({
  children
}: {
  children: React.ReactNode
}) {

  return (
    <Dashboard>{children}</Dashboard>
  )
}
