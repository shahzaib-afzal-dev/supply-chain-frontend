"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Flag, SquarePen, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
// import { Input } from "@/components/ui/input"
import Image from "next/image"
import HorizrontalLine from "@/assets/supplier/horizontalLine.svg"

// Sample data to match the image
const initialLogs = [
  {
    id: 1,
    user: {
      name: "Lisa Carolos",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/29",
    },
    environment: "Staging",
    action: "Publish",
    type: "Webhook",
    entityId: "ck8n75de49...",
    timestamp: "APR 13, 2024",
    priority: "P1",
  },
  {
    id: 2,
    user: {
      name: "James Andre",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/22",
    },
    environment: "Staging",
    action: "Publish",
    type: "Model",
    entityId: "tj23656e45...",
    timestamp: "JAN 23, 2024",
    priority: "P1",
  },
  {
    id: 3,
    user: {
      name: "Ruther Kent",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/23",
    },
    environment: "Master",
    action: "Unpublish",
    type: "Content",
    entityId: "tj23656e45...",
    timestamp: "DEC 13, 2024",
    priority: "P2",
  },
  {
    id: 4,
    user: {
      name: "Kirabose",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/24",
    },
    environment: "Staging",
    action: "Unpublish",
    type: "Webhook",
    entityId: "ck8n75de49...",
    timestamp: "MAY 21, 2024",
    priority: "P2",
  },
  {
    id: 5,
    user: {
      name: "Lisa Carolos",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/25",
    },
    environment: "Staging",
    action: "Publish",
    type: "Model",
    entityId: "tj23656e45...",
    timestamp: "JUN 23, 2024",
    priority: "P3",
  },
  {
    id: 6,
    user: {
      name: "James Ander",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/26",
    },
    environment: "Master",
    action: "Unpublish",
    type: "Content",
    entityId: "tj23656e45...",
    timestamp: "APR 13, 2024",
    priority: "P3",
  },
  {
    id: 7,
    user: {
      name: "Sammy",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/27",
    },
    environment: "Staging",
    action: "Unpublish",
    type: "Webhook",
    entityId: "tj23656e45...",
    timestamp: "OCT 12, 2024",
    priority: "P1",
  },
  {
    id: 8,
    user: {
      name: "Lisa Carolos",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/28",
    },
    environment: "Staging",
    action: "Publish",
    type: "Model",
    entityId: "tj23656e45...",
    timestamp: "SEP 13, 2024",
    priority: "P1",
  },
  {
    id: 9,
    user: {
      name: "Sammy",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/39",
    },
    environment: "Master",
    action: "Publish",
    type: "Content",
    entityId: "tj23656e45...",
    timestamp: "OCT 12, 2024",
    priority: "P1",
  },
  {
    id: 10,
    user: {
      name: "Lisa Carolos",
      role: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/40",
    },
    environment: "Master",
    action: "Publish",
    type: "Content",
    entityId: "tj23656e45...",
    timestamp: "SEP 13, 2024",
    priority: "P1",
  },
]

export default function LogTable() {
  const [logs, setLogs] = useState(initialLogs)
  const [editingLog, setEditingLog] = useState<number | null>(null)
  const [isPopoverOpen, setIsPopoverOpen] = useState<{ [key: number]: boolean }>({})
  const [formData, setFormData] = useState({
    userName: "",
    environment: "",
    action: "",
    type: "",
    entityId: "",
    timestamp: "",
    priority: "",
  })

  const handleEditClick = (log: (typeof initialLogs)[0]) => {
    setEditingLog(log.id)
    setFormData({
      userName: log.user.name,
      environment: log.environment,
      action: log.action,
      type: log.type,
      entityId: log.entityId,
      timestamp: log.timestamp,
      priority: log.priority,
    })
    setIsPopoverOpen({ ...isPopoverOpen, [log.id]: true })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSaveAndContinue = () => {
    if (editingLog) {
      setLogs((prevLogs) =>
        prevLogs.map((log) =>
          log.id === editingLog
            ? {
                ...log,
                user: {
                  ...log.user,
                  name: formData.userName,
                },
                environment: formData.environment,
                action: formData.action,
                type: formData.type,
                entityId: formData.entityId,
                timestamp: formData.timestamp,
                priority: formData.priority,
              }
            : log,
        ),
      )

      // Close the popover
      setIsPopoverOpen({ ...isPopoverOpen, [editingLog]: false })
      setEditingLog(null)

      // Reset form data
      setFormData({
        userName: "",
        environment: "",
        action: "",
        type: "",
        entityId: "",
        timestamp: "",
        priority: "",
      })
    }
  }

  const handleClosePopover = (logId: number) => {
    setIsPopoverOpen({ ...isPopoverOpen, [logId]: false })
    setEditingLog(null)
    setFormData({
      userName: "",
      environment: "",
      action: "",
      type: "",
      entityId: "",
      timestamp: "",
      priority: "",
    })
  }

  return (
    // container
    <div className="mx-auto">
      <h1 className="mb-6 text-2xl font-bold text-blue-900">Log</h1>
      <div className="overflow-hidden rounded-lg border border-border">
        <Table>
          <TableHeader className="sideBar text-white">
            <TableRow className="rounded-tl-3xl border-none hover:cursor-pointer hover:bg-[#0a2c4e]">
              <TableHead className="w-[200px] rounded-tl-2xl py-5 font-medium text-white">USER</TableHead>
              <TableHead className="font-medium text-white">ENVIRONMENT</TableHead>
              <TableHead className="font-medium text-white">ACTION</TableHead>
              <TableHead className="font-medium text-white">TYPE</TableHead>
              <TableHead className="font-medium text-white">ENTITY ID</TableHead>
              <TableHead className="font-medium text-white">TIMESTAMP</TableHead>
              <TableHead className="w-[50px] font-medium text-white">PRIORITY</TableHead>
              <TableHead className="w-[50px] rounded-tr-2xl font-medium text-white"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log, index) => (
              <TableRow
                key={log.id}
                className={`hover:cursor-pointer hover:bg-muted/50 ${index % 2 === 0 ? "bg-[#f5f5ff]" : "bg-[#edf6ff]"}`}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 rounded-full">
                      <AvatarImage src={log.user.avatar || "/placeholder.svg"} alt={log.user.name} />
                      <AvatarFallback>{log.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{log.user.name}</span>
                      <span className="text-xs text-muted-foreground">{log.user.role}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{log.environment}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={` ${
                      log.action === "Publish"
                        ? "border-green-200 bg-green-100 text-green-700"
                        : "border-red-200 bg-red-100 text-red-700"
                    } rounded-full px-3 py-0.5 text-xs font-medium`}
                  >
                    {log.action === "Publish" ? "• Publish" : "• Unpublish"}
                  </Badge>
                </TableCell>
                <TableCell>{log.type}</TableCell>
                <TableCell>
                  <span className="rounded bg-gray-100 px-2 py-1 font-mono text-xs">{log.entityId}</span>
                </TableCell>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={` ${
                      log.priority === "P1"
                        ? "border-red-200 bg-red-100 text-red-700"
                        : log.priority === "P2"
                          ? "border-orange-200 bg-orange-100 text-orange-700"
                          : "border-blue-200 bg-blue-100 text-blue-700"
                    } flex w-fit items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium`}
                  >
                    <Flag className="h-3 w-3 fill-current" />
                    {log.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Popover
                    open={isPopoverOpen[log.id] || false}
                    onOpenChange={(open) => setIsPopoverOpen({ ...isPopoverOpen, [log.id]: open })}
                  >
                    <PopoverTrigger asChild>
                      <button className="rounded-md p-1 hover:bg-gray-100" onClick={() => handleEditClick(log)}>
                        <SquarePen className="h-4 w-4 text-gray-500" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96"
                      align="end"
                    >
                      <div className="p-4">
                        <div className="mb-6 flex items-center justify-between">
                          <h3 className="font-semibold">Edit Log</h3>
                          <Button
                            variant="link"
                            className="h-auto p-0 text-sm text-blue-950"
                            onClick={() => handleClosePopover(log.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="space-y-4">
                          {/* Filter By Name */}
                          <div>
                            <Label className="mb-2 block text-sm font-medium">User</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter User"
                              value={formData.userName}
                              onChange={(e) => handleInputChange("userName", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">Environment</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter Environment"
                              value={formData.environment}
                              onChange={(e) => handleInputChange("environment", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">Action</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter Action"
                              value={formData.action}
                              onChange={(e) => handleInputChange("action", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">Type</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter Type"
                              value={formData.type}
                              onChange={(e) => handleInputChange("type", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">Entity Id</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter Entity Id"
                              value={formData.entityId}
                              onChange={(e) => handleInputChange("entityId", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">TimeStamp</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter TimeStamp"
                              value={formData.timestamp}
                              onChange={(e) => handleInputChange("timestamp", e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="mb-2 block text-sm font-medium">Priority</Label>
                            <input
                              className="w-full rounded-lg bg-white p-2 pl-4"
                              placeholder="Enter Priority"
                              value={formData.priority}
                              onChange={(e) => handleInputChange("priority", e.target.value)}
                            />
                          </div>
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="h-1 w-full text-gray-800"
                          />
                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-0">
                            <Button
                              className="sideBar w-full rounded-lg px-6 py-2 text-white"
                              onClick={handleSaveAndContinue}
                            >
                              Save & Continue
                            </Button>
                          </div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
