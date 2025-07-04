"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Search, ArrowRight, Calendar, Building2, Plus, MapPinned } from "lucide-react"

export default function TrackContainerPopover() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [activeTab, setActiveTab] = useState("tracking")

  const handleSearch = () => {
    if (searchValue.trim()) {
      console.log("Searching for:", searchValue)
      setIsOpen(false)
    }
  }

  const handleTabClick = (tab: string) => {
    setActiveTab(tab)
    console.log("Selected tab:", tab)
  }

  return (
    // <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button className='rounded-full px-6'>
          <Plus className='mr-2 h-4 w-4 rounded-full border' />
          Track a container
        </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto md:w-[800px] p-0 sideBar border-none rounded-lg" align="end">
          <div className="sideBar text-white rounded-lg">
            {/* Tab Navigation */}
            <div className="flex p-4 pb-2">
              <button
                onClick={() => handleTabClick("tracking")}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium mr-2 transition-colors ${
                  activeTab === "tracking" ? "bg-white text-slate-700" : "text-white hover:bg-slate-600"
                }`}
              >
                <MapPinned className="w-4 h-4 mr-2" />
                Tracking
              </button>
              <button
                onClick={() => handleTabClick("schedules")}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium mr-2 transition-colors ${
                  activeTab === "schedules" ? "bg-white text-slate-700" : "text-white hover:bg-slate-600"
                }`}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedules
              </button>
              <button
                onClick={() => handleTabClick("offices")}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "offices" ? "bg-white text-slate-700" : "text-white hover:bg-slate-600"
                }`}
              >
                <Building2 className="w-4 h-4 mr-2" />
                Offices
              </button>
            </div>

            {/* Search Section */}
            <div className="p-4 pt-2">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    placeholder="Search"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="pl-10 py-2 w-full rounded-lg bg-[#FFFFFF69] border-slate-500 text-white placeholder:text-slate-300 focus:border-slate-400"
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button
                  onClick={handleSearch}
                  className="bg-[#FFFFFF69] text-white px-4"
                  disabled={!searchValue.trim()}
                >
                  Track
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    // </div>
  )
}
