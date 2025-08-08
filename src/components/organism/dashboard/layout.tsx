"use client"
import dynamic from "next/dynamic";

const Sidebar = dynamic(() => import("./Sidebar"), { ssr: false });
import type React from "react"

import Header from "@/components/organism/dashboard/Header"
import { usePathname } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const url = pathname.replaceAll("/", " ").toString().toUpperCase().split(" ")

  return (
    <div className="grid grid-cols-12 bg-slate-50 h-screen overflow-hidden">
      <div className="xl:col-span-2 hidden xl:block">
        <Sidebar />
      </div>
      <main className="col-span-12 xl:col-span-10 flex flex-col lg:py-6 px-12 h-full overflow-y-auto">
        <div className="flex-shrink-0">
          <Header />
          <div className="px-2">
            <h4 className="text-blue-900 font-bold text-3xl mt-4">Admin Dashboard</h4>
            <p className="font-semibold">
              {url.toString() == ",DASHBOARD" ? url[1] + " > " + "Overview" : url[1] + " > " + url[2]}
            </p>
          </div>
        </div>
        {/* Scrollable content area */}
        <div className="flex-grow mt-4">{children}</div>
      </main>
      {/* Mobile sidebar overlay */}
      <div className="xl:hidden">
        <Sidebar />
      </div>
    </div>
  )
}
