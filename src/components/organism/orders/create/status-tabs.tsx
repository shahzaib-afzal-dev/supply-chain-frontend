"use client"

import { cn } from "@/lib/utils"

interface StatusTab {
  label: string
  count: string
  isActive?: boolean
  onClick?: () => void
}

interface StatusTabsProps {
  tabs: StatusTab[]
}

export function StatusTabs({ tabs }: StatusTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 my-4 px-2">
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={tab.onClick}
          className={cn(
            "inline-flex items-center px-3 py-1 rounded-full text-sm",
            tab.isActive ? "bg-[#003057] text-white" : " text-gray-600 ",
          )}
        >
          {tab.label}
          <span className="ml-2  px-1.5 py-0.5 rounded-sm border border-[#B1B1B1] text-xs">{tab.count}</span>
        </button>
      ))}
    </div>
  )
}

