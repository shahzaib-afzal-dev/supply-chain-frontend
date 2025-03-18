'use client'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { ChevronDown, Clock3, Flag } from "lucide-react"
import { useRouter } from "next/navigation"

export interface TaskItem {
  createdBy: {
    name: string
    avatar: string
    department: string
  }
  assignedTo: {
    name: string
    avatar: string
  }
  reference1: string
  reference2: string
  taskType: {
    label: string
    status: "Order" | "Shipment"
  }
  createdAt: string
  dueDate: string
  priority: "P1" | "P2" | "P3"  
}

interface TaskTableProps {
  tasks: TaskItem[]
  title?: string
}

export default function TaskListViewTable({ tasks, title = "CONVERSATION" }: TaskTableProps) {
  const router = useRouter();
  return (
    <div className="-space-y-4 mt-2">
      {title && (
        <div className={`w-fit rounded-lg pb-5 ${title=='CONVERSATION'? 'bg-[#FF5C5C]':title=='EXCEPTIONS'?'bg-[#7874FF]': 'bg-[#FFA646]'} px-4 py-2`}>
          <span className="font-medium text-white">{title}</span>
        </div>
      )}
      <Table>
        <TableHeader className="sideBar text-white">
          <TableRow>
            <TableHead className="text-white rounded-tl-xl py-5 pl-8 whitespace-nowrap">CREATED BY</TableHead>
            <TableHead className="text-white whitespace-nowrap pl-8">ASSIGNED TO</TableHead>
            <TableHead className="text-white whitespace-nowrap">REFERENCE 1</TableHead>
            <TableHead className="text-white whitespace-nowrap">REFERENCE 2</TableHead>
            <TableHead className="text-white whitespace-nowrap">TASK TYPE</TableHead>
            <TableHead className="text-white whitespace-nowrap">CREATED AT</TableHead>
            <TableHead className="text-white whitespace-nowrap">DUE DATE</TableHead>
            <TableHead className="text-white whitespace-nowrap rounded-tr-xl">PRIORITY</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task, index) => (
            <TableRow key={task.reference1} className={cn("h-[72px] hover:cursor-pointer", index % 2 === 1 ? "bg-blue-50" : "bg-pink-50 ")} 
            onClick={() => router.push(`/tasks/1`, { scroll: false })}
            >
              <TableCell>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src='https://avatar.iran.liara.run/public/86' />
                    <AvatarFallback>{task.createdBy.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{task.createdBy.name}</span>
                    <span className="text-xs text-muted-foreground">{task.createdBy.department}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <Avatar className="h-8 w-8">
                  <AvatarImage src='https://avatar.iran.liara.run/public/74' />
                  <AvatarFallback>{task.assignedTo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="text-sm font-medium">{task.createdBy.name}</span>
                    {/* <span className="text-xs text-muted-foreground">{task.createdBy.department}</span> */}
                  </div>
                  </div>
              </TableCell>
              <TableCell>{task.reference1}</TableCell>
              <TableCell>
                <div className="flex flex-col whitespace-nowrap">
                  <span>{task.reference2}</span>
                  <span className="text-xs text-muted-foreground">92072 XPR-0108-0083</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1 whitespace-nowrap">
                  <span>{task.taskType.label}</span>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "w-20 text-center",
                      task.taskType.status === "Order" ? "bg-[#BDFFB77A] text-blue-950 flex gap-1 justify-center" : "bg-[#FFB7B77D] text-center text-blue-950",
                    )}
                  >
                    {task.taskType.status=='Order'? <Clock3 size={12} className=""/>:''}
                    {task.taskType.status}
                  </Badge>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1 whitespace-nowrap">
                  {task.createdAt}
                  <ChevronDown className="h-4 w-4" />
                </div>
              </TableCell>
              <TableCell><div className="whitespace-nowrap"> {task.dueDate} </div></TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={cn(
                    "w-12 h-6 rounded-sm flex gap-1",
                    task.priority === "P1"
                      ? "bg-red-100 text-red-700 border-red-400"
                      : task.priority === "P2"
                        ? "bg-orange-100 text-orange-700 border-orange-400"
                        : "bg-blue-100 text-blue-700 border-blue-400",
                  )}
                >
                  <Flag size={12} className="fill-current"/>
                  {task.priority}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
