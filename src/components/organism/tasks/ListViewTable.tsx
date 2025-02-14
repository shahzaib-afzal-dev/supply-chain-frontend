// 'use client'
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import { ChevronDown, Edit } from 'lucide-react'

// export default function TaskListViewTable() {
//   return (
//     <div className='element w-full overflow-scroll'>
//       <table className='w-full border-collapse rounded-xl'>
//         {/* Header */}
//         <thead className=''>
//           <tr className='sideBar text-sm font-normal text-white'>
//             <th className='rounded-tl-3xl px-4 py-6 text-center'>Created By</th>
//             <th className='px-4 py-6 text-left'>Assigned To</th>
//             <th className='px-4 py-6 text-left'>Order Number</th>
//             <th className='px-4 py-6 text-left'>Task Type</th>
//             <th className='px-4 py-6 text-left'>Created At</th>
//             <th className='px-4 py-6 text-left'>Supplier</th>
//             <th className='px-4 py-6 text-left'>Buyer</th>
//             <th className='rounded-tr-3xl px-4 py-6 text-left'>
//               Purchase Order
//             </th>
//           </tr>
//         </thead>

//         {/* Body */}
//         <tbody>
//           {[
//             {
//               createdBy: { name: 'Lisa Carolos', company: 'Ocean Electronic' },
//               assignedTo: 'Lisa Carolos',
//               orderNumber: 'OP-2323423423',
//               taskType: { type: 'Message:', content: 'Thank You' },
//               createdAt: '14 November',
//               supplier: { name: 'Van Egmont', id: '080385707307' },
//               buyer: 'Egmont Elektromet',
//               purchaseOrder: '980000000000002'
//             },
//             {
//               createdBy: { name: 'James Andre', company: 'Ocean Electronic' },
//               assignedTo: 'Lisa Carolos',
//               orderNumber: 'OP-232342344-4',
//               taskType: {
//                 type: 'Change Proposed:',
//                 content: 'We Only\n8 stock Left'
//               },
//               createdAt: '9 November',
//               supplier: { name: 'Van Egmont', id: '080385707307' },
//               buyer: 'Egmont Elektromet',
//               purchaseOrder: '980000000000002'
//             },
//             {
//               createdBy: { name: 'Ruther Ford', company: 'Ocean Electronic' },
//               assignedTo: 'Lisa Carolos',
//               orderNumber: 'OP-2323423423',
//               taskType: {
//                 type: 'Message:',
//                 content: 'Line 2 will\ndeliver tomorrow'
//               },
//               createdAt: '10 March',
//               supplier: { name: 'Van Egmont', id: '080385707307' },
//               buyer: 'Egmont Elektromet',
//               purchaseOrder: '980000000000002'
//             },
//             {
//               createdBy: { name: 'Kinalose', company: 'Ocean Electronic' },
//               assignedTo: 'Lisa Carolos',
//               orderNumber: 'OP-235223423',
//               taskType: {
//                 type: 'Change Proposed:',
//                 content: 'We Only\n8 stock Left'
//               },
//               createdAt: '12 April',
//               supplier: { name: 'Van Egmont', id: '080385707307' },
//               buyer: 'Egmont Elektromet',
//               purchaseOrder: '980000000000002'
//             },
//             {
//               createdBy: { name: 'Lisa Carolos', company: 'Ocean Electronic' },
//               assignedTo: 'Lisa Carolos',
//               orderNumber: 'OP-334423',
//               taskType: { type: 'Message:', content: 'Thank You' },
//               createdAt: '14 November',
//               supplier: { name: 'Van Egmont', id: '080385707307' },
//               buyer: 'Egmont Elektromet',
//               purchaseOrder: '980000000000002'
//             }
//           ].map((row, index) => (
//             <tr
//               key={index}
//               className={index % 2 === 0 ? 'bg-pink-50' : 'bg-blue-50'}
//             >
//               {/* Created By */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-center gap-5'>
//                   <Edit className='h-4 w-4 text-blue-950' />
//                   <div className='flex items-center gap-2'>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage
//                         src='https://avatar.iran.liara.run/public/10'
//                         className='h-9 w-9'
//                       />
//                     </Avatar>
//                     <div>
//                       <div className='text-sm font-medium'>
//                         {row.createdBy.name}
//                       </div>
//                       <div className='text-xs text-gray-500'>
//                         {row.createdBy.company}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </td>

//               {/* Assigned To */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-center gap-2'>
//                   {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden"> */}
//                   <Avatar className='border-2 border-white'>
//                     <AvatarImage
//                       src='https://avatar.iran.liara.run/public/12'
//                       className='h-9 w-9'
//                     />
//                   </Avatar>
//                   {/* <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" /> */}
//                   {/* </div> */}

//                   <span className='text-sm'>{row.assignedTo}</span>
//                 </div>
//               </td>

//               {/* Order Number */}
//               <td className='whitespace-nowrap px-4 py-3 text-sm'>
//                 {row.orderNumber}
//               </td>

//               {/* Task Type */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-start justify-between'>
//                   <div>
//                     <div className='text-sm font-medium'>
//                       {row.taskType.type}
//                     </div>
//                     <div className='whitespace-pre-line text-sm text-gray-500'>
//                       {row.taskType.content}
//                     </div>
//                   </div>
//                   {/* <ChevronDown className="w-4 h-4 text-gray-400" /> */}
//                 </div>
//               </td>

//               {/* Created At */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-center justify-between'>
//                   <span className='text-sm'>{row.createdAt}</span>
//                   <ChevronDown className='h-4 w-4 text-gray-400' />
//                 </div>
//               </td>

//               {/* Supplier */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-center gap-2'>
//                   {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
//                     <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" />
//                   </div> */}
//                   <div>
//                     <div className='text-sm'>{row.supplier.name}</div>
//                     <div className='text-xs text-gray-500'>
//                       {row.supplier.id}
//                     </div>
//                   </div>
//                 </div>
//               </td>

//               {/* Buyer */}
//               <td className='whitespace-nowrap px-4 py-3'>
//                 <div className='flex items-center gap-2'>
//                   {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
//                     <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" />
//                   </div> */}
//                   <span className='text-sm'>{row.buyer}</span>
//                 </div>
//               </td>

//               {/* Purchase Order */}
//               <td className='whitespace-nowrap px-4 py-3 text-sm'>
//                 {row.purchaseOrder}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }



import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { ChevronDown, Flag } from "lucide-react"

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
    status: "order" | "shipment"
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
            <TableHead className="text-white rounded-tl-xl py-5 text-center whitespace-nowrap">CREATED BY</TableHead>
            <TableHead className="text-white whitespace-nowrap">ASSIGNED TO</TableHead>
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
            <TableRow key={task.reference1} className={cn("h-[72px] hover:cursor-pointer", index % 2 === 1 ? "bg-blue-50" : "bg-pink-50 ")}>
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
                      "w-fit",
                      task.taskType.status === "order" ? "bg-[#ECFDF3] text-[#027A48]" : "bg-[#FFF6ED] text-[#B93815]",
                    )}
                  >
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
                    "w-12 flex gap-1",
                    task.priority === "P1"
                      ? "bg-red-100 text-red-700"
                      : task.priority === "P2"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-blue-100 text-blue-700",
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
