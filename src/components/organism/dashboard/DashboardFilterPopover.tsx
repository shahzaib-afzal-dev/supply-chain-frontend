"use client"

import { useState } from "react"
import { ChevronRight, X, Info, MapPin, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DashboardFilterPopover() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="sideBar text-white rounded-full border-none hover:shadow-xl hover:bg-blue-950 hover:text-white">
            <svg className="mr-1 h-4 w-4 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Add Filters
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[670px] overflow-scroll element p-2 dashboardFilter rounded-xl border-none shadow-lg"
          align="start"
        >
          <div className="px-6 py-2 opacity-70 bg-white rounded-xl">
            <h2 className="text-lg font-semibold text-[#001F3F]">Average Estimated D&D per container</h2>
            <p className="text-sm text-gray-600">See results in your view based on the filters you select here.</p>
          </div>

          <div className="px-6 pb-2 mt-2 flex items-center justify-between">
            <h3 className="font-medium text-[#001F3F]">Filters</h3>
            <div className="bg-[#001F3F] text-white text-xs rounded-full px-2 py-1 flex items-center gap-1">
              3 applied
              <X className="h-3 w-3 cursor-pointer ml-1" />
            </div>
          </div>

          <div className="flex">
            {/* Left sidebar */}
            <div className="w-[280px] p-2 space-y-2">
              <div className="bg-white rounded-lg p-3 flex items-center justify-between dashboardFilterButton hover:cursor-pointer">
                <div className="flex items-center gap-2">
                  <Building size={12}/>
                  <span className="text-sm text-gray-700">Container</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </div>

              <div className="dashboardFilterButton hover:cursor-pointer rounded-lg p-3 flex flex-col gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} />
                    <span className="text-sm text-gray-700">Location</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </div>
                <div className="flex gap-2">
                  <span className="bg-[#001F3F] text-white text-xs px-2 py-1 rounded-full flex items-center">
                    Berlin <X className="h-3 w-3 ml-1" />
                  </span>
                  <span className="bg-[#001F3F] text-white text-xs px-2 py-1 rounded-full flex items-center">
                    France <X className="h-3 w-3 ml-1" />
                  </span>
                </div>
              </div>

              {/* Other sidebar items */}
              {[
                { icon: "🌐", label: "To (city or country/region)" },
                { icon: "🌐", label: "From (city or country/region)" },
                { icon: "🚢", label: "Search in shipments", tag: "tmt" },
                { icon: "👥", label: "Consignees" },
                { icon: "⛟", label: "Freight forwarders" },
                { icon: "🚢", label: "OneView shipments", locations: true },
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-3 flex flex-col gap-2 dashboardFilterButton hover:cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{item.icon}</span>
                      <span className="text-sm text-gray-700">{item.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                  {item.tag && (
                    <div className="flex gap-2">
                      <span className="bg-[#001F3F] text-white text-xs px-2 py-1 rounded-full flex items-center">
                        {item.tag} <X className="h-3 w-3 ml-1" />
                      </span>
                    </div>
                  )}
                  {item.locations && (
                    <div className="flex gap-2">
                      <span className="bg-[#001F3F] text-white text-xs px-2 py-1 rounded-full flex items-center">
                        Berlin <X className="h-3 w-3 ml-1" />
                      </span>
                      <span className="bg-[#001F3F] text-white text-xs px-2 py-1 rounded-full flex items-center">
                        France <X className="h-3 w-3 ml-1" />
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right content */}
            <div className="flex-1 px-4 py-1">
              {/* Date ranges */}
              {["Departure date range", "Arrival date range"].map((label, i) => (
                <div key={i} className=" px-3 py-1 rounded-lg">
                  <label className="text-sm text-blue-950 block mb-1">{label}</label>
                  <div className="relative dashboardFilterButton hover:cursor-pointer">
                    <input placeholder="DD - MM" className="bg-transparent rounded-md pr-10 p-2 w-full" />
                    <svg
                      className="absolute right-3 top-2.5 h-5 w-5 text-blue-950"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                  </div>
                </div>
              ))}

              {/* Dropdowns grid */}
              <div className="grid grid-cols-2 gap-1">
                {[
                  [
                    { label: "Shipper", fullWidth: true },
                    { label: "Load type" },
                    { label: "Modality" },
                    { label: "OneView shipments" },
                    { label: "Watched by" },
                    { label: "Open & overdue tasks" },
                    { label: "Shippers" },
                    { label: "Port of loading (POL)" },
                    { label: "Port of discharge" },
                  ].map((item, i) => (
                    <div key={i} className={` px-3 py-1 rounded-lg ${item.fullWidth ? "col-span-2" : ""}`}>
                      <label className="text-sm text-blue-950 block mb-1">{item.label}</label>
                      <Select>
                        <SelectTrigger className="rounded-md dashboardFilterButton hover:cursor-pointer">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-50 hover:cursor-pointer">
                          <SelectItem value="option1">Option 1</SelectItem>
                          <SelectItem value="option2">Option 2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )),
                ]}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 p-4 flex items-center justify-between bg-transparent rounded-b-xl">
            <div className="flex items-center gap-1 text-gray-600">
              <span className="font-medium">Results:</span>
              <span className="text-[#001F3F]">2,240</span>
              <Info className="h-4 w-4 text-gray-400 ml-1" />
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                className="text-gray-600 rounded-full border-gray-200 bg-gray-50"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button className="bg-[#001F3F] hover:bg-[#001F3F]/90 rounded-full text-white">Apply filters</Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

