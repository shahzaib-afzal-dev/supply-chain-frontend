"use client"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import { CalendarDays, CloudUpload, Ellipsis, Plus, Triangle } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"
import Image from "next/image"
import LinkSvg from "@/assets/productDevelopment/Link.svg"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
import MenuPopover from "../../MenuPopover"

// Add drag styles
const dragStyles = `
  .dragging {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    border: 2px solid #3b82f6;
    transform: scale(1.02);
    z-index: 50;
    opacity: 0.8;
  }
  
  .card-drop-indicator {
    height: 4px;
    background-color: #3b82f6;
    border-radius: 2px;
    margin: 8px 0;
    transition: all 0.2s ease;
  }
  .touch-dragging {
    position: absolute;
    z-index: 100;
    pointer-events: none;
    opacity: 0.8;
    transform: scale(0.95);
    transition: none;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
  .column-drop-target {
    background-color: rgba(59, 130, 246, 0.1);
    border-radius: 0.5rem;
    transition: all 0.2s ease;
  }
`

// Task interface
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
  image?: boolean
}

// New task form interface
interface NewTaskForm {
  title: string
  description: string
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  status: string
  reference2: string
}

// Column configuration
const COLUMN_CONFIG = [
  {
    id: "legenda" as const,
    title: "Legenda",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#CDCDFFB2]",
    footerClass: "legendaCardFooter",
  },
  {
    id: "priority1" as const,
    title: "Priority 1",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#FACDFFA6]",
    footerClass: "priority1cardFooter",
  },
  {
    id: "priority2" as const,
    title: "Priority 2",
    plusBgColor: "bg-[#eab308]",
    cardBgColor: "bg-[#FFDCCD94]",
    footerClass: "priority2CardFooter",
  },
  {
    id: "priority3" as const,
    title: "Priority 3",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#D1F0FFB2]",
    footerClass: "priority3CardFooter",
  },
  {
    id: "priority4" as const,
    title: "Priority 4",
    plusBgColor: "bg-[#4CAF50]",
    cardBgColor: "bg-[#E6FFE6B2]",
    footerClass: "priority4CardFooter",
  },
  {
    id: "workedOut" as const,
    title: "Worked out but prices",
    plusBgColor: "bg-[#3F51B5]",
    cardBgColor: "bg-[#E0E8FFB2]",
    footerClass: "workedOutCardFooter",
  },
]

// Utility functions
const getCardBgColor = (task: Task) => {
  if (task.isActive) return "bg-[#012F53] text-white"
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return `${config?.cardBgColor || "bg-[#CDCDFFB2]"} text-[#012F53]`
}

const getHeaderBgColor = (task: Task) => {
  if (task.isActive) return "bg-[#012F53]"
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.cardBgColor || "bg-[#CDCDFFB2]"
}

const getContentBgColor = (task: Task) => {
  if (task.isActive) return "bg-[#012F53]"
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.cardBgColor || "bg-[#CDCDFFB2]"
}

const getFooterClass = (task: Task) => {
  if (task.isActive) return "ledendaCard1Footer"
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.footerClass || "legendaCardFooter"
}

// Task Card Component
interface TaskCardProps {
  task: Task
  onCardClick: (task: Task) => void
  onDoubleClick: (taskId: string) => void
  onDragStart: (e: React.DragEvent, task: Task) => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, task: Task) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
  dragOverTaskId: string | null
  dragOverPosition: "top" | "bottom" | null
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onCardClick,
  onDoubleClick,
  onDragStart,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  dragOverTaskId,
  dragOverPosition,
}) => (
  <div key={task.id} id={`task-${task.id}`} className="draggable-task relative transition-all duration-200">
    {/* Top drop indicator */}
    {dragOverTaskId === task.id && dragOverPosition === "top" && (
      <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
    )}
    <Card
      className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
      onClick={() => onCardClick(task)}
      onDoubleClick={() => onDoubleClick(task.id)}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      onTouchStart={(e) => onTouchStart(e, task)}
      onTouchMove={(e) => onTouchMove(e)}
      onTouchEnd={(e) => onTouchEnd(e)}
    >
      <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
        <div className="flex items-start justify-between">
          <div className="">
            <div className="text-[12px]">Name</div>
            <span className={`text-[10px] ${task.isActive ? "text-gray-200" : "text-gray-700"}`}>
              {task.title} <br />
              USA and Canada Deadline 21-02 70
            </span>
          </div>
          <div className={`btn2 rounded-full px-2 py-2 hover:cursor-pointer ${task.isActive ? "text-white" : ""}`}>
            <Image src={LinkSvg || "/placeholder.svg"} alt="logo" className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
        <div className="flex items-start justify-between">
          <div className="">
            <div className="text-[12px]">Reference 1</div>
            <span className={`text-[10px] ${task.isActive ? "text-gray-200" : "text-gray-700"}`}>
              {task.description} <br /> 92072 XPR-0108-0063
            </span>
          </div>
        </div>
        {task.column !== "workedOut" && (
          <div className="flex items-start justify-between">
            <div className="">
              <div className="text-[12px]">Reference 2</div>
              <span className={`text-[10px] ${task.isActive ? "text-gray-200" : "text-gray-700"}`}>RHB2412NL</span>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between">
          <div className="">
            <div className="mb-1 text-[12px]">UPLOAD FILE</div>
            <div className="samplingUploadBtn flex w-fit items-center justify-start gap-2 rounded-full px-3 py-1 text-xs text-white hover:cursor-pointer">
              <CloudUpload className="h-4 w-4 text-white" />
            </div>
          </div>
          <div className="text-right">
            <div className="mb-1 text-[12px]">TYPE</div>
            <div className="flex items-center rounded-md border-2 border-[#FFA100] bg-gray-200 px-1 py-0.5 text-[10px] text-[#9F6800] hover:bg-amber-300">
              <Triangle className="mr-1 h-2 w-2 fill-current" />
              In Progress
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
        <div className="flex w-full items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8 border bg-slate-300">
              <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
              <AvatarFallback>{task.assignee.initials}</AvatarFallback>
            </Avatar>
            <div>
              <div className="text-[12px]">Lisa Carolos</div>
              <div className={`text-[10px] ${task.isActive ? "text-gray-200" : "text-gray-700"}`}>Ocean Electronic</div>
            </div>
          </div>
          <div className="rounded-full shadow-sm">
            <div className="flex items-center gap-2 text-[10px]">
              <CalendarDays className="h-4 w-4" />
              23 APR 2024
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
    {/* Bottom drop indicator */}
    {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
      <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
    )}
  </div>
)

// Add Task Form Component
interface AddTaskFormProps {
  newTask: NewTaskForm
  onInputChange: (field: string, value: string) => void
  onSave: () => void
  onCancel: () => void
  isSubmitting: boolean
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ newTask, onInputChange, onSave, onCancel, isSubmitting }) => (
  <>
    <div className="flex items-center justify-between p-1 px-4">
      <h1>Add New Task</h1>
      <X className="hover:cursor-pointer" onClick={onCancel} />
    </div>
    <div className="grid gap-4 px-4 py-4">
      <div className="space-y-1">
        <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
          Name
        </Label>
        <input
          id="title"
          type="text"
          value={newTask.title}
          onChange={(e) => onInputChange("title", e.target.value)}
          className="w-full rounded-lg border bg-white p-2"
          placeholder="Enter Name"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
          Reference 1
        </Label>
        <input
          id="description"
          type="text"
          value={newTask.description}
          onChange={(e) => onInputChange("description", e.target.value)}
          className="w-full rounded-lg border bg-white p-2"
          placeholder="Enter Reference 1"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="reference2" className="text-sm font-medium text-[#012F53]">
          Reference 2
        </Label>
        <input
          id="reference2"
          type="text"
          value={newTask.reference2}
          onChange={(e) => onInputChange("reference2", e.target.value)}
          className="w-full rounded-lg border bg-white p-2"
          placeholder="Enter Reference 2"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
          Assignee
        </Label>
        <input
          id="assignee"
          type="text"
          value={newTask.assignee.name}
          onChange={(e) => onInputChange("assignee.name", e.target.value)}
          className="w-full rounded-lg border bg-white p-2"
          placeholder="Assignee Name"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
          Status
        </Label>
        <Select defaultValue={newTask.status} onValueChange={(value) => onInputChange("status", value)}>
          <SelectTrigger className="profileSettingBtn w-full rounded-full">
            <SelectValue placeholder="Select Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="InProgress">In Progress</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <div className="flex justify-end">
      <div className="rounded-full bg-white p-1">
        <Button
          variant="outline"
          className="rounded-full border-none bg-transparent"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button className="rounded-full" disabled={isSubmitting} onClick={onSave}>
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  </>
)

// Column Component
interface ColumnProps {
  config: (typeof COLUMN_CONFIG)[0]
  tasks: Task[]
  taskCount: number
  dragOverColumn: string | null
  dragOverTaskId: string | null
  dragOverPosition: "top" | "bottom" | null
  isAddingTask: boolean
  activeColumn: Task["column"] | null
  isSubmitting: boolean
  newTask: NewTaskForm
  onDragOver: (e: React.DragEvent, column: string) => void
  onDrop: (e: React.DragEvent, targetColumn: Task["column"]) => void
  onDragOverTask: (e: React.DragEvent, taskId: string, column: string) => void
  onDragLeave: () => void
  onCardClick: (task: Task) => void
  onDoubleClick: (taskId: string) => void
  onDragStart: (e: React.DragEvent, task: Task) => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, task: Task) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
  onOpenAddTaskDialog: (column: Task["column"]) => void
  onInputChange: (field: string, value: string) => void
  onAddNewTask: () => void
  onCancelAddTask: () => void
}

const Column: React.FC<ColumnProps> = ({
  config,
  tasks,
  taskCount,
  dragOverColumn,
  dragOverTaskId,
  dragOverPosition,
  isAddingTask,
  activeColumn,
  isSubmitting,
  newTask,
  onDragOver,
  onDrop,
  onDragOverTask,
  onDragLeave,
  onCardClick,
  onDoubleClick,
  onDragStart,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onOpenAddTaskDialog,
  onInputChange,
  onAddNewTask,
  onCancelAddTask,
}) => (
  <div
    className={`${config.id === "workedOut" ? "" : "mr-4"} flex w-[300px] min-w-[300px] flex-col ${
      dragOverColumn === config.id ? "column-drop-target" : ""
    }`}
    onDragOver={(e) => onDragOver(e, config.id)}
    onDrop={(e) => onDrop(e, config.id)}
    data-column={config.id}
  >
    <div className="mb-2 flex items-center">
      <h2 className="text-sm font-medium">{config.title}</h2>
      <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{taskCount}</div>
      <div className="ml-auto flex items-center gap-1">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded ${config.plusBgColor} text-white hover:cursor-pointer`}
          onClick={() => onOpenAddTaskDialog(config.id)}
        >
          <Plus />
        </div>
        <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
          <MenuPopover trigger={<Ellipsis className="h-4 w-4" />} />
        </div>
      </div>
    </div>
    <div className="relative flex flex-1 flex-col gap-4">
      <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
        {tasks.map((task) => (
          <div key={task.id} onDragOver={(e) => onDragOverTask(e, task.id, config.id)} onDragLeave={onDragLeave}>
            <TaskCard
              task={task}
              onCardClick={onCardClick}
              onDoubleClick={onDoubleClick}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              dragOverTaskId={dragOverTaskId}
              dragOverPosition={dragOverPosition}
            />
          </div>
        ))}
        <div className="flex w-full justify-end px-1">
          <Popover
            open={isAddingTask && activeColumn === config.id}
            onOpenChange={(open) => {
              if (!open && !isSubmitting) {
                onCancelAddTask()
              }
            }}
          >
            <PopoverTrigger asChild>
              <Button
                onClick={() => onOpenAddTaskDialog(config.id)}
                className={`h-8 w-full rounded-full text-xs ${config.footerClass} text-[#012F53]`}
              >
                <Plus className="mr-1 h-4 w-4" /> Add New Line
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
              align="start"
            >
              <AddTaskForm
                newTask={newTask}
                onInputChange={onInputChange}
                onSave={onAddNewTask}
                onCancel={onCancelAddTask}
                isSubmitting={isSubmitting}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  </div>
)

export default function SamplingBoardView() {
  // Initial tasks data
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      description: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      image: true,
    },
    {
      id: "3",
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      description: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      description: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      description: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "priority3",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      number: 12,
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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
      title: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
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

  // New states for enhanced drag and drop
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const [isAddingTask, setIsAddingTask] = useState(false)
  const [activeColumn, setActiveColumn] = useState<Task["column"] | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newTask, setNewTask] = useState<NewTaskForm>({
    title: "",
    description: "",
    assignee: {
      name: "",
      avatar: "",
      initials: "",
    },
    status: "InProgress",
    reference2: "",
  })

  // Cleanup for touch dragging
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      if (touchCardClone && document.body.contains(touchCardClone)) {
        document.body.removeChild(touchCardClone)
      }
    }
  }, [touchCardClone])

  // Handle card click
  const handleCardClick = (task: Task) => {
    setSelectedTask(task)
    console.log(selectedTask)
  }

  // Handle task update
  const handleTaskUpdate = (updatedTask: Task) => {
    console.log("Updating task:", updatedTask)
    const newTasks = tasks.map((task) =>
      task.id === updatedTask.id ? { ...updatedTask, content: updatedTask.description || task.content } : task,
    )
    console.log("New tasks:", newTasks)
    setTasks(newTasks)
    if (selectedTask && selectedTask.id === updatedTask.id) {
      setSelectedTask(updatedTask)
    }
  }

  // Handle drag start
  const handleDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData("taskId", task.id)
    e.dataTransfer.setData("sourceColumn", task.column)
    e.dataTransfer.effectAllowed = "move"
    setDraggedTask(task)
    setTimeout(() => {
      const element = document.getElementById(`task-${task.id}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  // Handle drag over
  const handleDragOver = (e: React.DragEvent, column: string) => {
    e.preventDefault()
    setDragOverColumn(column)
  }

  // Handle drag over task
  const handleDragOverTask = (e: React.DragEvent, taskId: string, column: string) => {
    e.preventDefault()
    if (draggedTask?.id === taskId) return
    setDragOverTaskId(taskId)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
    const columnElement = document.querySelector(`[data-column="${column}"]`)
    if (columnElement) {
      const taskElements = columnElement.querySelectorAll(".draggable-task")
      taskElements.forEach((taskElement) => {
        const taskElementId = (taskElement as HTMLElement).id.replace("task-", "")
        if (draggedTask && taskElementId !== draggedTask.id) {
          ;(taskElement as HTMLElement).style.transform = "translateY(0)"
          if (taskElementId === dragOverTaskId) {
            if (position === "top") {
              ;(taskElement as HTMLElement).style.transform = "translateY(10px)"
            }
          }
        }
      })
    }
  }

  // Handle drag leave
  const handleDragLeave = () => {
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      ;(taskElement as HTMLElement).style.transform = "translateY(0)"
    })
  }

  // Handle drop
  const handleDrop = (
    e: React.DragEvent,
    targetColumn: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut",
  ) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("taskId")
    const updatedTasks = [...tasks]
    const taskIndex = updatedTasks.findIndex((t) => t.id === taskId)
    if (taskIndex === -1) return
    const movedTask = { ...updatedTasks[taskIndex] }
    updatedTasks.splice(taskIndex, 1)
    if (dragOverTaskId) {
      const targetTaskIndex = updatedTasks.findIndex((t) => t.id === dragOverTaskId)
      if (targetTaskIndex !== -1) {
        const insertIndex = dragOverPosition === "top" ? targetTaskIndex : targetTaskIndex + 1
        movedTask.column = targetColumn
        updatedTasks.splice(insertIndex, 0, movedTask)
      } else {
        movedTask.column = targetColumn
        updatedTasks.push(movedTask)
      }
    } else {
      movedTask.column = targetColumn
      updatedTasks.push(movedTask)
    }
    setTasks(updatedTasks)
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
  }

  // Handle drag end
  const handleDragEnd = () => {
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
  }

  // Touch handlers for mobile support
  const handleTouchStart = (e: React.TouchEvent, task: Task) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()
    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })
    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedTask(task)
      setTouchCard(card)
      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchCardClone(clone)
      card.style.opacity = "0.4"
    }, 200)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchDragging || !touchCardClone) return
    e.preventDefault()
    const touch = e.touches[0]
    setTouchPosition({
      x: touch.clientX,
      y: touch.clientY,
    })
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`
    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    let taskElement = null
    let columnElement = null
    for (const element of elementsUnderTouch) {
      if (element.classList.contains("draggable-task") && element !== touchCard) {
        taskElement = element as HTMLElement
        break
      }
      if (element.hasAttribute("data-column")) {
        columnElement = element as HTMLElement
        break
      }
    }
    setDragOverTaskId(null)
    setDragOverPosition(null)
    setDragOverColumn(null)
    if (taskElement) {
      const taskId = taskElement.id.replace("task-", "")
      const rect = taskElement.getBoundingClientRect()
      const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"
      setDragOverTaskId(taskId)
      setDragOverPosition(position)
      const column = taskElement.closest("[data-column]") as HTMLElement
      if (column) {
        setDragOverColumn(column.getAttribute("data-column"))
      }
    } else if (columnElement) {
      setDragOverColumn(columnElement.getAttribute("data-column"))
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }
    console.log(touchPosition, e)
    if (!touchDragging) return
    if (dragOverColumn) {
      const targetColumn = dragOverColumn as Task["column"]
      if (draggedTask) {
        const updatedTasks = [...tasks]
        const taskIndex = updatedTasks.findIndex((t) => t.id === draggedTask.id)
        if (taskIndex !== -1) {
          const movedTask = { ...updatedTasks[taskIndex] }
          updatedTasks.splice(taskIndex, 1)
          if (dragOverTaskId) {
            const targetTaskIndex = updatedTasks.findIndex((t) => t.id === dragOverTaskId)
            if (targetTaskIndex !== -1) {
              const insertIndex = dragOverPosition === "top" ? targetTaskIndex : targetTaskIndex + 1
              movedTask.column = targetColumn
              updatedTasks.splice(insertIndex, 0, movedTask)
            } else {
              movedTask.column = targetColumn
              updatedTasks.push(movedTask)
            }
          } else {
            movedTask.column = targetColumn
            updatedTasks.push(movedTask)
          }
          setTasks(updatedTasks)
        }
      }
    }
    if (touchCard) {
      touchCard.style.opacity = "1"
    }
    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
      setTouchCardClone(null)
    }
    setTouchDragging(false)
    setTouchCard(null)
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
  }

  // Handle double click to set active card and open modal
  const handleDoubleClick = (taskId: string) => {
    const updatedTasks = tasks.map((task) => ({
      ...task,
      isActive: task.id === taskId,
    }))
    setTasks(updatedTasks)
    const task = tasks.find((t) => t.id === taskId)
    if (task) {
      setSelectedTask(task)
      setIsModalOpen(true)
    }
  }

  // Handle input changes in the form
  const handleInputChangeAddTask = (field: string, value: string) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".")
      if (parent === "assignee" && typeof newTask.assignee === "object") {
        setNewTask({
          ...newTask,
          assignee: {
            ...newTask.assignee,
            [child]: value,
          },
        })
      }
    } else {
      setNewTask({
        ...newTask,
        [field]: value,
      })
    }
  }

  // Add new task
  const addNewTaskAction = () => {
    if (!activeColumn) return
    setIsSubmitting(true)
    const newId = `${tasks.length + 1}`
    const taskToAdd: Task = {
      id: newId,
      title: newTask.title || "New Task",
      description: newTask.description || "",
      column: activeColumn,
      content: newTask.description || "New Task Content",
      assignee: {
        avatar: newTask.assignee.avatar || "https://avatar.iran.liara.run/public/25",
        name: newTask.assignee.name || "New User",
        initials: newTask.assignee.name ? newTask.assignee.name.substring(0, 2).toUpperCase() : "NU",
      },
      commentCount: 0,
      isActive: false,
    }
    setTasks([...tasks, taskToAdd])
    setIsAddingTask(false)
    setIsSubmitting(false)
    setActiveColumn(null)
  }

  // Handle opening the add task dialog
  const openAddTaskDialog = (column: Task["column"]) => {
    setActiveColumn(column)
    setIsAddingTask(true)
    setNewTask({
      title: "",
      description: "",
      assignee: {
        name: "",
        avatar: "",
        initials: "",
      },
      status: "InProgress",
      reference2: "",
    })
  }

  // Cancel add task
  const handleCancelAddTask = () => {
    setIsAddingTask(false)
    setActiveColumn(null)
  }

  return (
    <div className="flex h-screen w-full overflow-x-auto bg-white p-4">
      <style jsx>{dragStyles}</style>
      {COLUMN_CONFIG.map((config) => {
        const columnTasks = tasks.filter((task) => task.column === config.id)
        const taskCount = columnTasks.length

        return (
          <Column
            key={config.id}
            config={config}
            tasks={columnTasks}
            taskCount={taskCount}
            dragOverColumn={dragOverColumn}
            dragOverTaskId={dragOverTaskId}
            dragOverPosition={dragOverPosition}
            isAddingTask={isAddingTask}
            activeColumn={activeColumn}
            isSubmitting={isSubmitting}
            newTask={newTask}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragOverTask={handleDragOverTask}
            onDragLeave={handleDragLeave}
            onCardClick={handleCardClick}
            onDoubleClick={handleDoubleClick}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onOpenAddTaskDialog={openAddTaskDialog}
            onInputChange={handleInputChangeAddTask}
            onAddNewTask={addNewTaskAction}
            onCancelAddTask={handleCancelAddTask}
          />
        )
      })}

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
