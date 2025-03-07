"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function ModernViewTimeline() {
  // State for calendar functionality
  const [currentDate, setCurrentDate] = useState(new Date(2025, 1, 24)) // Feb 24, 2025
  const [selectedDay, setSelectedDay] = useState(24)

  // Function to navigate months
  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (direction === "prev") {
      newDate.setMonth(newDate.getMonth() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  // Format month display
  const formatMonth = (date: Date) => {
    return date.toLocaleString("en-US", { month: "short" }).toUpperCase() + " " + date.getFullYear()
  }

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    // Get first day of month and last day of month
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)

    // Get day of week for first day (0 = Sunday, 1 = Monday, etc.)
    // Adjust for Monday as first day of week
    let firstDayOfWeek = firstDay.getDay() - 1
    if (firstDayOfWeek < 0) firstDayOfWeek = 6 // Sunday becomes last day

    // Get days from previous month
    // const daysFromPrevMonth = firstDayOfWeek
    const prevMonth = new Date(year, month, 0)
    const prevMonthDays = prevMonth.getDate()

    // Calendar rows (6 weeks)
    const calendarDays = []
    let currentDay = 1
    let nextMonthDay = 1

    for (let week = 0; week < 6; week++) {
      const weekDays = []

      for (let day = 0; day < 7; day++) {
        if (week === 0 && day < firstDayOfWeek) {
          // Previous month days
          weekDays.push({
            day: prevMonthDays - (firstDayOfWeek - day - 1),
            month: "prev",
            isHighlighted: false,
            isSelected: false,
          })
        } else if (currentDay <= lastDay.getDate()) {
          // Current month days
          const isHighlighted =
            (month === 1 && currentDay === 15) ||
            (month === 1 && currentDay === 16) ||
            (month === 1 && currentDay === 22) ||
            (month === 1 && currentDay === 23)
          weekDays.push({
            day: currentDay,
            month: "current",
            isHighlighted,
            isSelected: currentDay === selectedDay,
          })
          currentDay++
        } else {
          // Next month days
          weekDays.push({
            day: nextMonthDay,
            month: "next",
            isHighlighted: false,
            isSelected: false,
          })
          nextMonthDay++
        }
      }

      calendarDays.push(weekDays)
    }

    return calendarDays
  }

  const calendarDays = generateCalendarDays()
  const daysOfWeek = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

  // Timeline columns (9-18)
  const timelineColumns = Array.from({ length: 10 }, (_, i) => i + 9)

  // Timeline data
  const timelineItems = [
    {
      id: 1,
      title: "Supplier Premises",
      dateRange: "January 2025 till December 2026",
      color: "red",
      left: "5%",
      top: "100px",
      avatar: "https://avatar.iran.liara.run/public/34",
    },
    {
      id: 2,
      title: "Knitting Stage",
      dateRange: "January 2025 till December 2026",
      color: "purple",
      left: "60%",
      top: "100px",
      avatar: "https://avatar.iran.liara.run/public/35",
    },
    {
      id: 3,
      title: "Nightcare The Netherlands",
      dateRange: "January 2025 till December 2026",
      color: "indigo",
      left: "35%",
      top: "190px",
      avatar: "https://avatar.iran.liara.run/public/36",
    },
    {
      id: 4,
      title: "Netherlands Shipment",
      dateRange: "January 2025 till December 2026",
      color: "yellow",
      left: "15%",
      top: "280px",
      avatar: "https://avatar.iran.liara.run/public/37",
      multipleAvatars: true,
    },
    {
      id: 5,
      title: "Shipment to be reviewed",
      dateRange: "January 2025 till December 2026",
      color: "green",
      left: "60%",
      top: "380px",
      avatar: "https://avatar.iran.liara.run/public/38",
    },
    {
      id: 6,
      title: "Supplier Premises",
      dateRange: "January 2025 till December 2026",
      color: "cyan",
      left: "10%",
      top: "440px",
      avatar: "https://avatar.iran.liara.run/public/39",
    },
    {
      id: 7,
      title: "Nightcare The Netherlands",
      dateRange: "January 2025 till December 2026",
      color: "indigo",
      left: "30%",
      top: "560px",
      avatar: "https://avatar.iran.liara.run/public/40",
    },
  ]

  // Task cards data
  const taskCards = [
    { id: 1, title: "Shipment Info", tasks: 12, color: "red" },
    { id: 2, title: "Shipment Status", tasks: 12, color: "yellow" },
    { id: 3, title: "Shipment Completed", tasks: 12, color: "purple" },
    { id: 4, title: "Shipment Canceled", tasks: 12, color: "green" },
  ]

  // Handle day selection
  const handleDaySelect = (day: number, monthType: string) => {
    if (monthType === "current") {
      setSelectedDay(day)
    } else if (monthType === "prev") {
      navigateMonth("prev")
      setSelectedDay(day)
    } else if (monthType === "next") {
      navigateMonth("next")
      setSelectedDay(day)
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-fit md:h-screen w-full  ">
      {/* Timeline section with gradient background */}
      <div className="relative flex-1 overflow-x-scroll element bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Column headers */}
        <div className="sticky top-0 z-10  flex border-b border-gray-200 bg-white/80 text-xs text-gray-500 backdrop-blur-sm">
          {timelineColumns.map((col) => (
            <div key={col} className="flex-1 border-r border-gray-200 p-2 text-center">
              {col}
            </div>
          ))}
        </div>

        {/* Timeline grid with vertical lines */}
        <div className="relative h-[800px]">
          {/* Vertical grid lines */}
          <div className="absolute inset-0 flex pointer-events-none">
            {timelineColumns.map((col) => (
              <div key={col} className="flex-1 border-r border-gray-200"></div>
            ))}
          </div>

          {/* Timeline items */}
          {timelineItems.map((item) => (
            <TooltipProvider key={item.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className="absolute w-[280px] cursor-pointer rounded-lg bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
                    style={{ left: item.left, top: item.top }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-[42px] w-1 rounded-sm `}
                        style={{
                          backgroundColor:
                            item.color === "red"
                              ? "#f43f5e"
                              : item.color === "purple"
                                ? "#d946ef"
                                : item.color === "indigo"
                                  ? "#6366f1"
                                  : item.color === "yellow"
                                    ? "#eab308"
                                    : item.color === "green"
                                      ? "#22c55e"
                                      : item.color === "cyan"
                                        ? "#06b6d4"
                                        : "#3b82f6",
                        }}
                      />
                        {/* <div className="w-1 h-full rounded-full bg-red-500"/> */}

                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-gray-500">{item.dateRange}</div>
                      </div>
                      {item.multipleAvatars ? (
                        <div className="flex -space-x-2">
                          <Avatar className="h-8 w-8 border-2 border-white">
                            <AvatarImage src={item.avatar || "https://avatar.iran.liara.run/public/42"} alt="User" />
                            <AvatarFallback>U1</AvatarFallback>
                          </Avatar>
                          <Avatar className="h-8 w-8 border-2 border-white">
                            <AvatarImage src={ "https://avatar.iran.liara.run/public/42"} alt="User" />
                            <AvatarFallback>U2</AvatarFallback>
                          </Avatar>
                        </div>
                      ) : (
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={item.avatar || "https://avatar.iran.liara.run/public/36"} alt="User" />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Click to view details</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </div>

      {/* Right sidebar */}
      <div className="md:w-[320px] w-full space-y-4  bg-white p-4">
        {/* Calendar card */}
        <Card className="overflow-hidden border-0 bg-[#0a3256] text-white">
          <CardHeader className="flex flex-row items-center justify-between p-4 pb-0">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-[#0a3256]/80"
              onClick={() => navigateMonth("prev")}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="font-medium">{formatMonth(currentDate)}</div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-[#0a3256]/80"
              onClick={() => navigateMonth("next")}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="p-4">
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs bg-white rounded-md px-2 py-1">
              {/* Days of week */}
              {daysOfWeek.map((day, i) => (
                <div key={day} className={`p-1 ${i >= 5 ? "text-blue-950" : "text-blue-950"}`}>
                  {day}
                </div>
              ))}

              {/* Calendar days */}
              {calendarDays.flat().map((day, i) => (
                <button
                  key={i}
                  onClick={() => handleDaySelect(day.day, day.month)}
                  className={`flex h-7 w-7 text-blue-950 items-center justify-center rounded-full text-xs transition-colors
                    ${day.month === "prev" || day.month === "next" ? "text-blue-950 hover:bg-blue-900/30" : "hover:bg-blue-900/30"}
                    ${day.isHighlighted ? "bg-blue-950 text-white hover:bg-blue-600" : ""}
                    ${day.isSelected ? "bg-red-500 text-blue-950 hover:bg-red-600" : ""}
                  `}
                >
                  {day.day}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Task cards */}
        <div className="space-y-3">
          {taskCards.map((card) => (
            <Card key={card.id} className="cursor-pointer shipmentSummaryTab">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-3 w-3 rounded-full`}
                      style={{
                        backgroundColor:
                          card.color === "red"
                            ? "#f43f5e"
                            : card.color === "yellow"
                              ? "#eab308"
                              : card.color === "purple"
                                ? "#d946ef"
                                : card.color === "green"
                                  ? "#22c55e"
                                  : "#3b82f6",
                      }}
                    />
                    <div>
                      <div className="font-medium">{card.title}</div>
                      <div className="text-xs text-gray-500">{card.tasks} Task</div>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-5 w-5" />
                        {/* <span className="sr-only">More options</span> */}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit tasks</DropdownMenuItem>
                      <DropdownMenuItem>Share</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
            // <div className="cursor-pointer shipmentSummaryTab">
            //   <div className="flex p-4 items-center gap-3">
            //         <div
            //           className={`h-3 w-3 rounded-full`}
            //           style={{
            //             backgroundColor:
            //               card.color === "red"
            //                 ? "#f43f5e"
            //                 : card.color === "yellow"
            //                   ? "#eab308"
            //                   : card.color === "purple"
            //                     ? "#d946ef"
            //                     : card.color === "green"
            //                       ? "#22c55e"
            //                       : "#3b82f6",
            //           }}
            //         />
            //     <div>

            //     </div>
            //     <div>
            //     <div className="font-medium">{card.title}</div>
            //     <div className="text-xs text-gray-500">{card.tasks} Task</div>
            //     </div>
                
            //   </div>
            // </div>
          ))}
        </div>
      </div>
    </div>
  )
}

