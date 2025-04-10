"use client"

import type React from "react"

import { useState } from "react"
import { Ellipsis, HandHelping, MessageCircleMore, MoreVertical, Plus, Triangle } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import Image from "next/image"
import Productsvg from '@/assets/productDevelopment/productImage.svg'
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"

// Update the Task interface to include the new column types
interface Task {
    id: string
    title: string
    description?: string
    column: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut"
    content: string
    number?: number
    badge?: {
      text: string
      color: string
      bgColor: string
    }
    assignee: {
      avatar: string
      name: string
      initials: string
    }
    commentCount: number
    filters?: string[]
    projects?: string[]
    status?: string
    comments?: string[]
    isActive?: boolean
    image?: boolean // Add this property
  }
  
  export default function ProductBoardView() {
    // Add new tasks for the new columns
    const [tasks, setTasks] = useState<Task[]>([
      {
        id: "1",
        title: "RFQ RHB Start 19-01-2025 XPZ Flannel Sheet sets 150 gsm Deadline 24-01-2025Xx",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "legenda",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        badge: {
          text: "Average/Not so simple",
          color: "white",
          bgColor: "green-600",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/25",
          name: "Stephan Pieters",
          initials: "SA",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        projects: ["Product development Prio 2"],
        isActive: true,
      },
      {
        id: "2",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "legenda",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/25",
          name: "User 2",
          initials: "U2",
        },
        commentCount: 5,
        isActive: false,
        image: true, // Add this property
      },
      {
        id: "3",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "legenda",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/25",
          name: "User 3",
          initials: "U3",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "4",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority1",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#AF008F]",
          bgColor: "bg-[#53014933]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/17",
          name: "User 4",
          initials: "U4",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "5",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority1",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#AF008F]",
          bgColor: "bg-[#53014933]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/17",
          name: "User 5",
          initials: "U5",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "6",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority1",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/21",
          name: "User 6",
          initials: "U6",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "7",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority1",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/20",
          name: "User 7",
          initials: "U7",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "8",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority2",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/17",
          name: "User 8",
          initials: "U8",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "9",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority2",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#5E4C2D]",
          bgColor: "bg-[#E9D1BC]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/13",
          name: "User 9",
          initials: "U9",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "10",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority2",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#5E4C2D]",
          bgColor: "bg-[#E9D1BC]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/18",
          name: "User 10",
          initials: "U10",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "11",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "priority2",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/19",
          name: "User 11",
          initials: "U11",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "12",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "priority3",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/25",
          name: "User 12",
          initials: "U12",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "13",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "priority3",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        number: 12,
        // badge: {
        //   text: "Aanvragen met inquiry",
        //   color: "text-[#AF008F]",
        //   bgColor: "bg-[#53014933]",
        // },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/17",
          name: "User 13",
          initials: "U13",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "14",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "priority4",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#4B7100]",
          bgColor: "bg-[#DDFF9D]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/17",
          name: "User 14",
          initials: "U14",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
      {
        id: "15",
        title: "RFQ RHB Start 18-03-2025 Pom",
        description: "Pom Rabbit Fur Blankets with Display packaging",
        column: "priority4",
        content: "Pom Rabbit Fur Blankets with Display packaging",
        number: 12,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/21",
          name: "User 15",
          initials: "U15",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "16",
        title: "RFQ RHB Start 19-03-2025 HR",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "workedOut",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        number: 23,
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/20",
          name: "User 16",
          initials: "U16",
        },
        commentCount: 5,
        isActive: false,
      },
      {
        id: "17",
        title: "RFQ RHB Start 19-03-2025 HR",
        description: "Work Wear Clothes Deadline 04-04-packaging",
        column: "workedOut",
        content: "Work Wear Clothes Deadline 04-04-packaging",
        badge: {
          text: "Aanvragen met inquiry",
          color: "text-[#012F53]",
          bgColor: "bg-[#008D9F33]",
        },
        assignee: {
          avatar: "https://avatar.iran.liara.run/public/13",
          name: "User 17",
          initials: "U17",
        },
        commentCount: 5,
        filters: ["Requests with Inquiry"],
        isActive: false,
      },
    ])
  
    // State for modal
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedTask, setSelectedTask] = useState<Task | null>(null)
    // const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  
    // Handle card click
    const handleCardClick = (task: Task) => {
      setSelectedTask(task)
      setIsModalOpen(true)
      const updatedTasks = tasks.map((t) => ({
        ...t,
        isActive: t.id === task.id,
      }))
      setTasks(updatedTasks)
      // console.log(isModalOpen,draggedTask, selectedTask)
    }
  
    // Handle task update
    const handleTaskUpdate = (updatedTask: Task) => {
      console.log("Updating task:", updatedTask)
  
      // Update the tasks array with the updated task
      const newTasks = tasks.map((task) =>
        task.id === updatedTask.id ? { ...updatedTask, content: updatedTask.description || task.content } : task,
      )
  
      console.log("New tasks:", newTasks)
      setTasks(newTasks)
  
      // Also update the selected task to reflect changes in the modal
      if (selectedTask && selectedTask.id === updatedTask.id) {
        setSelectedTask(updatedTask)
      }
    }
  
    // Handle drag start
    const handleDragStart = (e: React.DragEvent, task: Task) => {
      e.dataTransfer.setData("taskId", task.id)
      // setDraggedTask(task)
    }
  
    // Handle drag over
    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault()
    }
  
    // Update the handleDrop function to include the new column types
    const handleDrop = (
      e: React.DragEvent,
      column: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut",
    ) => {
      e.preventDefault()
      const taskId = e.dataTransfer.getData("taskId")
  
      // Update the task's column
      const updatedTasks = tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, column: column, isActive: task.isActive }
        }
        return task
      })
  
      setTasks(updatedTasks)
      // setDraggedTask(null)
    }
  
    // Handle double click to set active card
    const handleDoubleClick = (taskId: string) => {
      const updatedTasks = tasks.map((task) => ({
        ...task,
        isActive: task.id === taskId,
      }))
      setTasks(updatedTasks)
    }
  
    // Update the getCardBgColor function to include the new column types
    const getCardBgColor = (task: Task) => {
      if (task.isActive) return "bg-[#012F53] text-white"
  
      switch (task.column) {
        case "legenda":
          return "bg-[#CDCDFFB2] text-[#012F53]"
        case "priority1":
          return "bg-[#FACDFFA6] text-[#012F53]"
        case "priority2":
          return "bg-[#FFDCCD94] text-[#012F53]"
        case "priority3":
          return "bg-[#D1F0FFB2] text-[#012F53]"
        case "priority4":
          return "bg-[#E6FFE6B2] text-[#012F53]"
        case "workedOut":
          return "bg-[#E0E8FFB2] text-[#012F53]"
        default:
          return "bg-[#CDCDFFB2] text-[#012F53]"
      }
    }
  
    // Update the getHeaderBgColor function to include the new column types
    const getHeaderBgColor = (task: Task) => {
      if (task.isActive) return "bg-[#012F53]"
  
      switch (task.column) {
        case "legenda":
          return "bg-[#CDCDFFB2]"
        case "priority1":
          return "bg-[#FACDFFA6]"
        case "priority2":
          return "bg-[#FFDCCD94]"
        case "priority3":
          return "bg-[#D1F0FFB2]"
        case "priority4":
          return "bg-[#E6FFE6B2]"
        case "workedOut":
          return "bg-[#E0E8FFB2]"
        default:
          return "bg-[#CDCDFFB2]"
      }
    }
  
    // Update the getContentBgColor function to include the new column types
    const getContentBgColor = (task: Task) => {
      if (task.isActive) return "bg-[#012F53]"
  
      switch (task.column) {
        case "legenda":
          return "bg-[#CDCDFFB2]"
        case "priority1":
          return "bg-[#FACDFFA6]"
        case "priority2":
          return "bg-[#FFDCCD94]"
        case "priority3":
          return "bg-[#D1F0FFB2]"
        case "priority4":
          return "bg-[#E6FFE6B2]"
        case "workedOut":
          return "bg-[#E0E8FFB2]"
        default:
          return "bg-[#CDCDFFB2]"
      }
    }
  
    // Update the getFooterClass function to include the new column types
    const getFooterClass = (task: Task) => {
      if (task.isActive) return "ledendaCard1Footer"
  
      switch (task.column) {
        case "legenda":
          return "legendaCardFooter"
        case "priority1":
          return "priority1cardFooter"
        case "priority2":
          return "priority2CardFooter"
        case "priority3":
          return "priority3CardFooter"
        case "priority4":
          return "priority4CardFooter"
        case "workedOut":
          return "workedOutCardFooter"
        default:
          return "legendaCardFooter"
      }
    }
  
    // Count tasks by column
    const legendaCount = tasks.filter((task) => task.column === "legenda").length
    const priority1Count = tasks.filter((task) => task.column === "priority1").length
    const priority2Count = tasks.filter((task) => task.column === "priority2").length
  
    // Add count variables for the new columns
    const priority3Count = tasks.filter((task) => task.column === "priority3").length
    const priority4Count = tasks.filter((task) => task.column === "priority4").length
    const workedOutCount = tasks.filter((task) => task.column === "workedOut").length
  
    // Add the new columns to the return statement after the Priority 2 column
    return (
      <div className="flex h-screen w-full bg-white p-4 overflow-x-auto">
        {/* Legenda Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px] mr-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "legenda")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Legenda</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{legendaCount}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "legenda")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-2 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`w-fit rounded-md my-8 bg-${task.badge.bgColor} px-2 py-1 text-xs ${task.badge.color}`}
                        >
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Priority 1 Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px] mr-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "priority1")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Priority 1</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority1Count}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "priority1")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`flex my-6 w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Priority 2 Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px] mr-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "priority2")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Priority 2</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority2Count}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#eab308] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "priority2")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`flex w-fit my-6 items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Priority 3 Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px] mr-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "priority3")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Priority 3</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority3Count}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "priority3")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`flex my-6 w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Priority 4 Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px] mr-4"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "priority4")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Priority 4</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority4Count}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#4CAF50] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "priority4")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`flex my-6 w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Worked out but prices Column */}
        <div
          className="flex flex-col min-w-[300px] w-[300px]"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, "workedOut")}
        >
          <div className="mb-2 flex items-center">
            <h2 className="text-sm font-medium">Worked out but prices</h2>
            <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{workedOutCount}</div>
            <div className="ml-auto flex items-center gap-1">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-[#3F51B5] text-white">
                <Plus />
              </div>
              <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                <Ellipsis className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="relative flex flex-1 flex-col gap-4">
            <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
              {tasks
                .filter((task) => task.column === "workedOut")
                .map((task) => (
                  <Card
                    key={task.id}
                    className={`border-0 rounded-[28px] ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-6 w-6 ${task.isActive ? "text-white" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            // Handle more button click
                          }}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`flex my-6 w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center pt-1 px-1 justify-between">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute right-4 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </div>
  
        {/* Task Detail Modal */}
        {selectedTask && (
          <TaskDetailModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            task={selectedTask}
            onTaskUpdate={handleTaskUpdate}
          />
        )}
      </div>
    )
  }
  

