// 'use client'

// import { Card, CardContent } from '@/components/ui/card'
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import {
//   Calendar,
//   MoreHorizontal,
//   ChevronDown
// } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { useRouter } from 'next/navigation'
// import MenuPopover from '../MenuPopover'
// // import refreshSvg from '@/assets/refresh.svg'
// // import Image from 'next/image'

// const productions = [
//   {
//     id: 1,
//     type: 'NOOS Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 2,
//     type: 'Promotion Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 3,
//     type: 'Home Textile Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 4,
//     type: 'Airfryer Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 5,
//     type: 'Pakistan Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 6,
//     type: 'Bangladesh Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 7,
//     type: 'China Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 8,
//     type: 'Suitcases Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 9,
//     type: 'Candles Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB00000000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   }
// ]

// export default function TasksBoardView() {
//   const router = useRouter();
//   const getTypeStyles = (type: string) => {
//     switch (type) {
//       case 'NOOS Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Promotion Productions':
//         return 'bg-[#FFF8E6] text-[#B99B4B]'
//       case 'Home Textile Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       case 'Airfryer Productions':
//         return 'bg-[#E6FFF8] text-[#4BB99B]'
//       case 'Pakistan Productions':
//         return 'bg-[#F1FFE6] text-[#4BB94B]'
//       case 'Bangladesh Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'China Productions':
//         return 'bg-[#FFE6E6] text-[#B94B4B]'
//       case 'Suitcases Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Candles Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       default:
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//     }
//   }

//   return (
//     <div className='container mx-auto w-full rounded-xl bg-blue-50 p-4'>
//       <div className='mb-6'>
//         <h2 className='text-xl font-bold text-[#1B2559]'>Task Status</h2>
//       </div>

//       <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
//         {productions.map(production => (
//           <Card
//             key={production.id}
//             className='boardViewCard relative bg-white text-blue-950 shadow-sm hover:cursor-pointer'
//             onClick={() => router.push(`/tasks/1`, { scroll: false })}
//           >
//             <CardContent className='flex h-full flex-col p-6'>
//               <div className='flex h-full flex-col space-y-6'>
//                 <div className='flex items-start justify-between'>
//                   <div
//                     className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(production.type)}`}
//                   >
//                     {production.type}
//                   </div>
//                   <MenuPopover trigger={
//                     <Button variant='ghost' size='icon' className='h-8 w-8'>
//                         <MoreHorizontal className='h-4 w-4' />
//                       </Button>
//                   }/>
                 
//                 </div>

//                 <div className='flex-grow space-y-4'>
//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         CREATED BY
//                       </div>
//                       <div className='flex items-center gap-3'>
//                         <Avatar className='h-6 w-6 border border-gray-200'>
//                           <AvatarImage src={production.createdBy.avatar} />
//                         </Avatar>
//                         <div>
//                           <div className='text-xs font-medium leading-tight'>
//                             {production.createdBy.name}
//                           </div>
//                           <div className='text-xs font-medium leading-tight text-gray-500'>
//                             {production.createdBy.role}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         ASSIGNED TO
//                       </div>
//                       <div className='flex items-center gap-3'>
//                         <Avatar className='h-6 w-6 border border-gray-200'>
//                           <AvatarImage src={production.assignedTo.avatar} />
//                         </Avatar>
//                         <div className='text-xs font-medium leading-tight'>
//                           {production.assignedTo.name}
//                         </div>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         CREATED AT
//                       </div>
//                       <div className='flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-tight'>
//                         {production.createdAt}
//                         <ChevronDown className='hover:cursor-pointer' />
//                       </div>
//                     </div>
//                   </div>

//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 whitespace-nowrap text-xs font-bold uppercase'>
//                         ORDER NUMBER
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.orderNumber}
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         SUPPLIER
//                       </div>
//                       <div className='flex flex-col text-xs font-medium leading-tight'>
//                         {production.supplier}
//                         <span className='text-gray-500'>080380707307</span>
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 whitespace-nowrap text-xs font-bold uppercase'>
//                         PURCHASE ORDER
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.purchaseOrder}
//                       </div>
//                     </div>
//                   </div>

//                   <div className='grid grid-cols-3 gap-6'>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         TASK TYPE
//                       </div>
//                       <div className='text-xs font-medium leading-tight'>
//                         {production.taskType}
//                       </div>
//                       <div className='text-xs leading-tight text-gray-500'>
//                         {production.taskTypeNote}
//                       </div>
//                     </div>
//                     <div>
//                       <div className='mb-1 text-xs font-bold uppercase'>
//                         BUYER
//                       </div>
//                       <div className='flex items-center gap-1 text-xs font-medium leading-tight'>
//                         {/* <Image src={refreshSvg} alt='svg' height={14}/> */}
//                         {production.buyer.name}
//                       </div>
//                       <div className='text-xs leading-tight text-gray-500'>
//                         {production.buyer.department}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className='mt-auto flex items-center justify-between border-t pt-4'>
//                   <div className='flex -space-x-2'>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src={production.createdBy.avatar} />
//                     </Avatar>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src={production.assignedTo.avatar} />
//                     </Avatar>
//                     <Avatar className='border-2 border-white'>
//                       <AvatarImage src='https://avatar.iran.liara.run/public/22' />
//                     </Avatar>
//                   </div>
//                   <div className='flex items-center text-sm text-blue-950'>
//                     <Calendar className='mr-2 h-4 w-4' />
//                     {production.date}
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   )
// }

"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Calendar, MoreHorizontal, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import MenuPopover from "../MenuPopover"
import { useTaskFilter } from "@/contexts/TaskFilterContext"

export default function TasksBoardView() {
  const { filteredTasks } = useTaskFilter()
  const router = useRouter()

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "NOOS Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "Promotion Productions":
        return "bg-[#FFF8E6] text-[#B99B4B]"
      case "Home Textile Productions":
        return "bg-[#FFE6F7] text-[#B94B99]"
      case "Airfryer Productions":
        return "bg-[#E6FFF8] text-[#4BB99B]"
      case "Pakistan Productions":
        return "bg-[#F1FFE6] text-[#4BB94B]"
      case "Bangladesh Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "China Productions":
        return "bg-[#FFE6E6] text-[#B94B4B]"
      case "Suitcases Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "Candles Productions":
        return "bg-[#FFE6F7] text-[#B94B99]"
      default:
        return "bg-[#EEF1FF] text-[#4B57B9]"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "P1":
        return "bg-red-100 text-red-800"
      case "P2":
        return "bg-yellow-100 text-yellow-800"
      case "P3":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  // Convert filtered tasks to board format
  const boardTasks = filteredTasks.map((task, index) => ({
    id: task.id || index + 1,
    type: task.type || task.taskType.label + " Productions",
    createdBy: {
      name: task.createdBy.name,
      role: task.createdBy.department,
      avatar: task.createdBy.avatar,
    },
    assignedTo: {
      name: task.assignedTo.name,
      avatar: task.assignedTo.avatar,
    },
    createdAt: task.createdAt,
    orderNumber: task.orderNumber || task.reference1,
    supplier: task.supplier || "Van Merksteijn",
    purchaseOrder: task.purchaseOrder || task.reference2,
    taskType: task.taskType.label,
    taskTypeNote: `"${task.taskType.status}"`,
    buyer: task.buyer || {
      name: "Zigmunt",
      department: "Einkmarket",
    },
    date: task.dueDate,
    priority: task.priority,
  }))

  return (
    <div className="container mx-auto w-full rounded-xl bg-blue-50 p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#1B2559]">Task Status ({filteredTasks.length} tasks)</h2>
      </div>
      {boardTasks.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {boardTasks.map((production) => (
            <Card
              key={production.id}
              className="boardViewCard relative bg-white text-blue-950 shadow-sm hover:cursor-pointer"
              onClick={() => router.push(`/tasks/1`, { scroll: false })}
            >
              <CardContent className="flex h-full flex-col p-6">
                <div className="flex h-full flex-col space-y-6">
                  <div className="flex items-start justify-between">
                    <div className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(production.type)}`}>
                      {production.type}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(production.priority)}`}>
                        {production.priority}
                      </div>
                      <MenuPopover
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        }
                      />
                    </div>
                  </div>
                  <div className="flex-grow space-y-4">
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">CREATED BY</div>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-6 w-6 border border-gray-200">
                            <AvatarImage src={production.createdBy.avatar} />
                          </Avatar>
                          <div>
                            <div className="text-xs font-medium leading-tight">{production.createdBy.name}</div>
                            <div className="text-xs font-medium leading-tight text-gray-500">
                              {production.createdBy.role}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">ASSIGNED TO</div>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-6 w-6 border border-gray-200">
                            <AvatarImage src={production.assignedTo.avatar} />
                          </Avatar>
                          <div className="text-xs font-medium leading-tight">{production.assignedTo.name}</div>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">CREATED AT</div>
                        <div className="flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-tight">
                          {production.createdAt}
                          <ChevronDown className="hover:cursor-pointer" />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <div className="mb-1 whitespace-nowrap text-xs font-bold uppercase">ORDER NUMBER</div>
                        <div className="text-xs font-medium leading-tight">{production.orderNumber}</div>
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">SUPPLIER</div>
                        <div className="flex flex-col text-xs font-medium leading-tight">
                          {production.supplier}
                          <span className="text-gray-500">080380707307</span>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 whitespace-nowrap text-xs font-bold uppercase">PURCHASE ORDER</div>
                        <div className="text-xs font-medium leading-tight">{production.purchaseOrder}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">TASK TYPE</div>
                        <div className="text-xs font-medium leading-tight">{production.taskType}</div>
                        <div className="text-xs leading-tight text-gray-500">{production.taskTypeNote}</div>
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-bold uppercase">BUYER</div>
                        <div className="flex items-center gap-1 text-xs font-medium leading-tight">
                          {production.buyer.name}
                        </div>
                        <div className="text-xs leading-tight text-gray-500">{production.buyer.department}</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t pt-4">
                    <div className="flex -space-x-2">
                      <Avatar className="border-2 border-white">
                        <AvatarImage src="https://avatar.iran.liara.run/public/20" />
                      </Avatar>
                      <Avatar className="border-2 border-white">
                        <AvatarImage src="https://avatar.iran.liara.run/public/22" />
                      </Avatar>
                      <Avatar className="border-2 border-white">
                        <AvatarImage src="https://avatar.iran.liara.run/public/23" />
                      </Avatar>
                    </div>
                    <div className="flex items-center text-sm text-blue-950">
                      <Calendar className="mr-2 h-4 w-4" />
                      {production.date}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <p className="text-lg font-medium">No tasks found</p>
            <p className="text-sm">Try adjusting your filters or add a new task</p>
          </div>
        </div>
      )}
    </div>
  )
}
