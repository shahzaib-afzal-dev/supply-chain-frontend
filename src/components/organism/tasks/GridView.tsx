// 'use client'

// import { Card } from '@/components/ui/card'
// import { ChevronDown } from 'lucide-react'
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import { useRouter } from 'next/navigation'


// export default function TasksGridView() {

//   return (
//     <div className='w-full bg-[#F8F9FE] p-6'>
//       <div className='mb-6 justify-between lg:flex lg:items-center'>
//         <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
//           Task Status
//         </h2>
//       </div>

//       <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
//         {/* Delivered Column */}
//         <div>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='delivered' />
//             </div>
//           ))}
//         </div>

//         {/* Canceled Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='canceled' />
//             </div>
//           ))}
//         </div>

//         {/* Overdue Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='overdue' />
//             </div>
//           ))}
//         </div>

//         {/* Rejected Column */}
//         <div className=' '>
//           <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
//             All Types
//           </div>
//           {[1, 2, 3].map(i => (
//             <div className='bg-blue-50 p-2' key={i}>
//               <ShippingCard key={i} variant='rejected' />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// function ShippingCard({
//   variant
// }: {
//   variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
// }) {
//   const router = useRouter();
//   const variantStyles = {
//     delivered:
//       'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',

//     canceled:
//       'border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
//     overdue:
//       'border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
//     rejected:
//       'border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]'
//   }

//   return (
//     <Card className='rounded-xl hover:cursor-pointer' onClick={() => router.push(`/tasks/1`, { scroll: false })}>
//       <div
//         className={`border-l-8 py-3 px-4 ${variantStyles[variant]} space-y-1 rounded-xl`}
//       >
//         <div className='flex items-start justify-between '>
//           <div>
//             <div className=' text-sm font-medium text-blue-950'>
//               CREATED BY
//             </div>
//             <div className="flex">
//             <Avatar className='border-2 border-white'>
//                 <AvatarImage src='https://avatar.iran.liara.run/public/12' className='h-7 w-7' />
//             </Avatar>
//             <div className='flex flex-col'>
//               <span className="text-xs text-blue-950">Lisa Carolos</span>
//               <span className="text-xs text-blue-950">Ocean Electronic</span>
//             </div>
//             </div>
//           </div>
//           <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-blue-950'>
//             1
//           </button>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             ASSIGNED TO
//           </div>
//           <div className="flex items-center">
//             <Avatar className='border-2 border-white'>
//                 <AvatarImage src='https://avatar.iran.liara.run/public/13' className='h-7 w-7' />
//             </Avatar>
//               <span className="text-xs text-blue-950">Lisa Carolos</span>
//             </div>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             Order Number
//           </div>
//           <div className='text-xs text-blue-950'>Week 2 2024</div>
//         </div>

//         <div>
//           <div className=' text-sm font-medium text-[#1B2559]'>
//             Task Type
//           </div>
//           <div className="text-xs text-blue-950">Message</div>
//           <div className="text-xs text-blue-950">Thank You</div>
//         </div>

//         <div className='flex items-center lg:gap-4 gap-12'>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             Supplier
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>Van Egmont</div>

//             <div>080380707307</div>
//           </div>
//           </div>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             Buyer
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>Egmont</div>
//             <div>Eliktmeet</div>
//           </div>
//           </div>
//         </div>

//         <div className='flex items-center lg:gap-4 gap-12'>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             CREATED AT
//           </div>
//           <div className='text-xs flex items-center gap-1 text-blue-950'>
//             <div className=''>November</div>

//             <ChevronDown size={16}/>
//           </div>
//           </div>
//           <div>
//           <div className='mb-1 text-sm font-medium text-[#1B2559]'>
//             PURCHASE ORDER
//           </div>
//           <div className='text-xs text-blue-950'>
//             <div className=''>98000000000002</div>
//           </div>
//           </div>
//         </div>
//       </div>
//     </Card>
//   )
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { useRouter } from "next/navigation"
import { useTaskFilter } from "@/contexts/TaskFilterContext"

export default function TasksGridView() {
  const { filteredTasks } = useTaskFilter()
  // const router = useRouter()

  // Group tasks by status for grid view
  const groupedTasks = {
    delivered: filteredTasks.filter((task) => task.taskType.status === "Shipment"),
    canceled: filteredTasks.filter((task) => task.taskType.status === "Order"),
    overdue: filteredTasks.filter((task) => task.priority === "P1"),
    rejected: filteredTasks.filter((task) => task.priority === "P3"),
  }

  return (
    <div className="w-full bg-[#F8F9FE] p-6">
      <div className="mb-6 justify-between lg:flex lg:items-center">
        <h2 className="mb-4 text-center text-lg font-semibold text-[#1B2559]">
          Task Status ({filteredTasks.length} tasks)
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Delivered Column */}
        <div>
          <div className="rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white">
            Shipment ({groupedTasks.delivered.length})
          </div>
          <div className="min-h-[200px] bg-blue-50">
            {groupedTasks.delivered.length > 0 ? (
              groupedTasks.delivered.map((task, i) => (
                <div className="p-2" key={task.id || i}>
                  <ShippingCard task={task} variant="delivered" />
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 text-sm">No shipment tasks</div>
            )}
          </div>
        </div>
        {/* Canceled Column */}
        <div>
          <div className="rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white">
            Order ({groupedTasks.canceled.length})
          </div>
          <div className="min-h-[200px] bg-blue-50">
            {groupedTasks.canceled.length > 0 ? (
              groupedTasks.canceled.map((task, i) => (
                <div className="p-2" key={task.id || i}>
                  <ShippingCard task={task} variant="canceled" />
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 text-sm">No order tasks</div>
            )}
          </div>
        </div>
        {/* Overdue Column */}
        <div>
          <div className="rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white">
            High Priority ({groupedTasks.overdue.length})
          </div>
          <div className="min-h-[200px] bg-blue-50">
            {groupedTasks.overdue.length > 0 ? (
              groupedTasks.overdue.map((task, i) => (
                <div className="p-2" key={task.id || i}>
                  <ShippingCard task={task} variant="overdue" />
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 text-sm">No high priority tasks</div>
            )}
          </div>
        </div>
        {/* Rejected Column */}
        <div>
          <div className="rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white">
            Low Priority ({groupedTasks.rejected.length})
          </div>
          <div className="min-h-[200px] bg-blue-50">
            {groupedTasks.rejected.length > 0 ? (
              groupedTasks.rejected.map((task, i) => (
                <div className="p-2" key={task.id || i}>
                  <ShippingCard task={task} variant="rejected" />
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 text-sm">No low priority tasks</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ShippingCard({
  task,
  variant,
}: {
  task: any
  variant: "delivered" | "canceled" | "overdue" | "rejected"
}) {
  const router = useRouter()

  const variantStyles = {
    delivered: "border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]",
    canceled: "border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]",
    overdue: "border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]",
    rejected: "border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]",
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

  return (
    <Card className="rounded-xl hover:cursor-pointer" onClick={() => router.push(`/tasks/1`, { scroll: false })}>
      <div className={`border-l-8 py-3 px-4 ${variantStyles[variant]} space-y-1 rounded-xl`}>
        <div className="flex items-start justify-between ">
          <div>
            <div className=" text-sm font-medium text-blue-950">CREATED BY</div>
            <div className="flex">
              <Avatar className="border-2 border-white">
                <AvatarImage src={task.createdBy.avatar || "/placeholder.svg"} className="h-7 w-7" />
              </Avatar>
              <div className="flex flex-col">
                <span className="text-xs text-blue-950">{task.createdBy.name}</span>
                <span className="text-xs text-blue-950">{task.createdBy.department}</span>
              </div>
            </div>
          </div>
          <div className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </div>
        </div>
        <div>
          <div className=" text-sm font-medium text-[#1B2559]">ASSIGNED TO</div>
          <div className="flex items-center">
            <Avatar className="border-2 border-white">
              <AvatarImage src={task.assignedTo.avatar || "/placeholder.svg"} className="h-7 w-7" />
            </Avatar>
            <span className="text-xs text-blue-950">{task.assignedTo.name}</span>
          </div>
        </div>
        <div>
          <div className=" text-sm font-medium text-[#1B2559]">Reference 1</div>
          <div className="text-xs text-blue-950">{task.reference1}</div>
        </div>
        <div>
          <div className=" text-sm font-medium text-[#1B2559]">Reference 2</div>
          <div className="text-xs text-blue-950">{task.reference2}</div>
        </div>
        <div>
          <div className=" text-sm font-medium text-[#1B2559]">Task Type</div>
          <div className="text-xs text-blue-950">{task.taskType.label}</div>
          <div className="text-xs text-blue-950">Status: {task.taskType.status}</div>
        </div>
        <div className="flex items-center lg:gap-4 gap-12">
          <div>
            <div className="mb-1 text-sm font-medium text-[#1B2559]">CREATED AT</div>
            <div className="text-xs flex items-center gap-1 text-blue-950">
              <div className="">{task.createdAt}</div>
              <ChevronDown size={16} />
            </div>
          </div>
          <div>
            <div className="mb-1 text-sm font-medium text-[#1B2559]">DUE DATE</div>
            <div className="text-xs text-blue-950">
              <div className="">{task.dueDate}</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
