// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
// import FiltersHeader from '@/components/organism/tasks/FilterHeader'
// import TasksBoardView from '@/components/organism/tasks/BoardView'
// import TasksGridView from '@/components/organism/tasks/GridView'
// import TaskListViewHeader from '@/components/organism/tasks/ListViewHeader'
// import TaskListViewTable from '@/components/organism/tasks/ListViewTable'
// import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'

// const tasks = [
//   {
//     createdBy: {
//       name: "Lisa Carolos",
//       avatar: "/placeholder.svg",
//       department: "Ocean Electronic",
//     },
//     assignedTo: {
//       name: "Lisa Carolos",
//       avatar: "/placeholder.svg",
//     },
//     reference1: "RHB2412NL",
//     reference2: "ETD 30-05-2024 NAC",
//     taskType: {
//       label: "Quantity approval",
//       status: "Shipment" as const,
//     },
//     createdAt: "14 November",
//     dueDate: "APR 13, 2024",
//     priority: "P1" as const,
//   },
//   {
//     createdBy: {
//       name: "James Andre",
//       avatar: "/placeholder.svg",
//       department: "Ocean Electronic",
//     },
//     assignedTo: {
//       name: "Lisa Carolos",
//       avatar: "/placeholder.svg",
//     },
//     reference1: "RHB2418NL",
//     reference2: "ETD 30-05-2024 NAC",
//     taskType: {
//       label: "Landing approval",
//       status: "Order" as const,
//     },
//     createdAt: "9 November",
//     dueDate: "JAN 23, 2024",
//     priority: "P2" as const,
//   },
//   {
//     createdBy: {
//       name: "Ruther Ford",
//       avatar: "/placeholder.svg",
//       department: "Ocean Electronic",
//     },
//     assignedTo: {
//       name: "Lisa Carolos",
//       avatar: "/placeholder.svg",
//     },
//     reference1: "RHB2415NL",
//     reference2: "ETD 30-05-2024 NAC",
//     taskType: {
//       label: "Inspection approval",
//       status: "Shipment" as const,
//     },
//     createdAt: "14 November",
//     dueDate: "DEC 13, 2024",
//     priority: "P3" as const,
//   },
//   {
//     createdBy: {
//       name: "James Andre",
//       avatar: "/placeholder.svg",
//       department: "Ocean Electronic",
//     },
//     assignedTo: {
//       name: "Lisa Carolos",
//       avatar: "/placeholder.svg",
//     },
//     reference1: "RHB2418NM",
//     reference2: "ETD 30-05-2024 NAC",
//     taskType: {
//       label: "Delivery approval",
//       status: "Order" as const,
//     },
//     createdAt: "9 November",
//     dueDate: "May 21, 2024",
//     priority: "P1" as const,
//   },
// ]

// export default function OverView() {
//   return (
//     <div>
//       <div className='mb-8 flex items-center justify-between'>
//         <Tabs defaultValue='List' className='w-full'>
//           <div className='mb-8 flex w-full justify-end lg:-mt-16'>
//             <TabsList className='grid w-full grid-cols-3 text-blue-900 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-5/12'>
//               <TabsTrigger
//                 value='List'
//                 className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <List className='h-3 w-3'/>
//                 List View
//               </TabsTrigger>
//               <TabsTrigger
//                 value='Grid'
//                 className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <LayoutGrid className='h-3 w-3 fill-current'/>
//                 Grid View
//               </TabsTrigger>
//               <TabsTrigger
//                 value='Board'
//                 className='rounded-sm px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
//               >
//                 <LayoutDashboard className='h-3 w-3 fill-current'/>
//                 Board View
//               </TabsTrigger>
//             </TabsList>
//           </div>
//           <TabsContent value='List' className='flex flex-col gap-2'>
//             <TaskListViewHeader/>
//             <TaskListViewTable tasks={tasks}/>
//             <TaskListViewTable title='EXCEPTIONS' tasks={tasks}/>
//             <TaskListViewTable title='NOTIFICATIONS' tasks={tasks}/>
//           </TabsContent>
//           <TabsContent value='Grid'>
//           <FiltersHeader />
//           <TasksGridView/>
//           </TabsContent>
//           <TabsContent value='Board'>
//             <FiltersHeader />
//             <TasksBoardView />
//           </TabsContent>
//         </Tabs>
//       </div>
//     </div>
//   )
// }


import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import FiltersHeader from "@/components/organism/tasks/FilterHeader"
import TasksBoardView from "@/components/organism/tasks/BoardView"
import TasksGridView from "@/components/organism/tasks/GridView"
import TaskListViewHeader from "@/components/organism/tasks/ListViewHeader"
import TaskListViewTable from "@/components/organism/tasks/ListViewTable"
import { LayoutDashboard, LayoutGrid, List } from "lucide-react"
import { TaskFilterProvider } from "@/contexts/TaskFilterContext"
import TaskDataInitializer from "@/components/organism/TaskDataInitializer"

const tasks = [
  {
    createdBy: {
      name: "saad Carolos",
      avatar: "https://avatar.iran.liara.run/public/20",
      department: "Ocean Electronic",
    },
    assignedTo: {
      name: "ali Carolos",
      avatar: "https://avatar.iran.liara.run/public/21",
    },
    reference1: "RHB2412NL",
    reference2: "ETD 30-05-2024 NAC",
    taskType: {
      label: "Quantity approval",
      status: "Shipment" as const,
    },
    createdAt: "14 November",
    dueDate: "APR 13, 2024",
    priority: "P1" as const,
  },
  {
    createdBy: {
      name: "James Andre",
      avatar: "https://avatar.iran.liara.run/public/22",
      department: "Ocean Electronic",
    },
    assignedTo: {
      name: "Lisa Carolos",
      avatar: "https://avatar.iran.liara.run/public/23",
    },
    reference1: "RHB2418NL",
    reference2: "ETD 30-05-2024 NAC",
    taskType: {
      label: "Landing approval",
      status: "Order" as const,
    },
    createdAt: "9 November",
    dueDate: "JAN 23, 2024",
    priority: "P2" as const,
  },
  {
    createdBy: {
      name: "Ruther Ford",
      avatar: "https://avatar.iran.liara.run/public/24",
      department: "Ocean Electronic",
    },
    assignedTo: {
      name: "Lisa Carolos",
      avatar: "https://avatar.iran.liara.run/public/25",
    },
    reference1: "RHB2415NL",
    reference2: "ETD 30-05-2024 NAC",
    taskType: {
      label: "Inspection approval",
      status: "Shipment" as const,
    },
    createdAt: "14 November",
    dueDate: "DEC 13, 2024",
    priority: "P3" as const,
  },
  {
    createdBy: {
      name: "James Andre",
      avatar: "https://avatar.iran.liara.run/public/20",
      department: "Ocean Electronic",
    },
    assignedTo: {
      name: "Lisa Carolos",
      avatar: "https://avatar.iran.liara.run/public/26",
    },
    reference1: "RHB2418NM",
    reference2: "ETD 30-05-2024 NAC",
    taskType: {
      label: "Delivery approval",
      status: "Order" as const,
    },
    createdAt: "9 November",
    dueDate: "May 21, 2024",
    priority: "P1" as const,
  },
]

export default function OverView() {
  return (
    <TaskFilterProvider>
      <TaskDataInitializer initialTasks={tasks} />
      <div>
        <div className="mb-8 flex items-center justify-between">
          <Tabs defaultValue="List" className="w-full">
            <div className="mb-8 flex w-full justify-end lg:-mt-16">
              <TabsList className="grid w-full grid-cols-3 text-blue-900 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-5/12">
                <TabsTrigger
                  value="List"
                  className="rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
                >
                  <List className="h-3 w-3" />
                  List View
                </TabsTrigger>
                <TabsTrigger
                  value="Grid"
                  className="rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
                >
                  <LayoutGrid className="h-3 w-3 fill-current" />
                  Grid View
                </TabsTrigger>
                <TabsTrigger
                  value="Board"
                  className="rounded-sm px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
                >
                  <LayoutDashboard className="h-3 w-3 fill-current" />
                  Board View
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="List" className="flex flex-col gap-2">
              <TaskListViewHeader />
              <TaskListViewTable tasks={tasks} />
              <TaskListViewTable title="EXCEPTIONS" tasks={tasks} />
              <TaskListViewTable title="NOTIFICATIONS" tasks={tasks} />
            </TabsContent>
            <TabsContent value="Grid">
              <FiltersHeader />
              <TasksGridView />
            </TabsContent>
            <TabsContent value="Board">
              <FiltersHeader />
              <TasksBoardView />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TaskFilterProvider>
  )
}
