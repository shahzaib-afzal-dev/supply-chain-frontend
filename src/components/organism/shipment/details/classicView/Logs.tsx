"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Flag, SquarePen } from "lucide-react"

// Sample data to match the image
const logs = [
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
  return (
    // container
    <div className="mx-auto ">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Log</h1>
      <div className="rounded-lg overflow-hidden border border-border">
        <Table>
          <TableHeader className="sideBar text-white">
            <TableRow className="hover:bg-[#0a2c4e] hover:cursor-pointer border-none rounded-tl-3xl">
              <TableHead className="font-medium text-white w-[200px] py-5 rounded-tl-2xl">USER</TableHead>
              <TableHead className="font-medium text-white">ENVIRONMENT</TableHead>
              <TableHead className="font-medium text-white">ACTION</TableHead>
              <TableHead className="font-medium text-white">TYPE</TableHead>
              <TableHead className="font-medium text-white">ENTITY ID</TableHead>
              <TableHead className="font-medium text-white">TIMESTAMP</TableHead>
              <TableHead className="font-medium text-white w-[50px]">PRIORITY</TableHead>
              <TableHead className="font-medium text-white w-[50px] rounded-tr-2xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log, index) => (
              <TableRow
                key={log.id}
                className={`hover:bg-muted/50 hover:cursor-pointer ${index % 2 === 0 ? "bg-[#f5f5ff]" : "bg-[#edf6ff]"}`}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 rounded-full">
                      <AvatarImage src={log.user.avatar} alt={log.user.name} />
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
                    className={`
                      ${
                        log.action === "Publish"
                          ? "bg-green-100 text-green-700 border-green-200"
                          : "bg-red-100 text-red-700 border-red-200"
                      } rounded-full px-3 py-0.5 text-xs font-medium
                    `}
                  >
                    {log.action === "Publish" ? "• Publish" : "• Unpublish"}
                  </Badge>
                </TableCell>
                <TableCell>{log.type}</TableCell>
                <TableCell>
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">{log.entityId}</span>
                </TableCell>
                <TableCell>{log.timestamp}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`
                      ${
                        log.priority === "P1"
                          ? "bg-red-100 text-red-700 border-red-200"
                          : log.priority === "P2"
                            ? "bg-orange-100 text-orange-700 border-orange-200"
                            : "bg-blue-100 text-blue-700 border-blue-200"
                      } rounded-md flex items-center gap-1 w-fit px-2 py-0.5 text-xs font-medium
                    `}
                  >
                    <Flag className="h-3 w-3 fill-current"/>
                    {log.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <button className="p-1 rounded-md hover:bg-gray-100">
                    <SquarePen className="h-4 w-4 text-gray-500" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

