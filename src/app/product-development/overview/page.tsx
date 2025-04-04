import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import ProductDevelopmentHeader from '@/components/organism/product-development/Header'
import EditableProductListView from '@/components/organism/product-development/editable-product-list-view'

const products = [
    {
      name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02 70",
      accountable: {
        name: "Lisa Carolos",
        avatar: "https://avatar.iran.liara.run/public/86",
        department: "Ocean Electronic",
      },
      type: {
        status: "InProgress" as const,
      },
      reference1: "RHB2412NL",
      reference2: {
        etd: "30-05-2024",
        code: "92072 XPR-0108-0063",
      },
    },
    {
      name: "RFQ RHB Start 21-01-2025 K00300 Wool duvet Deadline 04-02-2025 Sha 9 O",
      accountable: {
        name: "James Andre",
        avatar: "https://avatar.iran.liara.run/public/74",
        department: "Ocean Electronic",
      },
      type: {
        status: "InProgress" as const,
      },
      reference1: "RHB2418NL",
      reference2: {
        etd: "30-05-2024",
        code: "92072 XPR-0108-0063",
      },
    },
    {
      name: "RFQ RHB Start 21-01-2025 K00300 Wool duvet Deadline 04-02-2025 Fu 12 O",
      accountable: {
        name: "Ruther Ford",
        avatar: "https://avatar.iran.liara.run/public/45",
        department: "Ocean Electronic",
      },
      type: {
        status: "InProgress" as const,
      },
      reference1: "RHB2415NL",
      reference2: {
        etd: "30-05-2024",
        code: "92072 XPR-0108-0063",
      },
    },
    {
      name: 'RFQ RHB Start 13-02-2025 PZ Mulberry Silk box packaging 1 piece set pi 4"',
      accountable: {
        name: "Kinalose",
        avatar: "https://avatar.iran.liara.run/public/32",
        department: "Ocean Electronic",
      },
      type: {
        status: "InProgress" as const,
      },
      reference1: "RHB2415NL",
      reference2: {
        etd: "30-05-2024",
        code: "92072 XPR-0108-0063",
      },
    },
  ]

export default function OverView() {
  return (
    <div>
      <div className='mb-8 flex items-center justify-between'>
        <Tabs defaultValue='List' className='w-full'>
          <div className='mb-8 flex w-full justify-end lg:-mt-16'>
            <TabsList className='grid w-full grid-cols-3 text-blue-900 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-5/12'>
              <TabsTrigger
                value='List'
                className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <List className='h-3 w-3'/>
                List View
              </TabsTrigger>
              <TabsTrigger
                value='Grid'
                className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutGrid className='h-3 w-3 fill-current'/>
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value='Board'
                className='rounded-sm px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutDashboard className='h-3 w-3 fill-current'/>
                Board View
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='List' className='flex flex-col gap-2'>
            <ProductDevelopmentHeader/>
            <EditableProductListView title='Legenda' initialProducts={products} />
            <EditableProductListView title='Priority 1' initialProducts={products} />
            <EditableProductListView title='Priority 2' initialProducts={products} />
            {/* <TaskListViewTable tasks={tasks}/>
            <TaskListViewTable title='EXCEPTIONS' tasks={tasks}/>
            <TaskListViewTable title='NOTIFICATIONS' tasks={tasks}/> */}
            {/* <div>Tasks List View Screen</div> */}
            {/* <ProcessStatus title='Process' />
            <ProcessStatus title='Production' /> */}
          </TabsContent>
          <TabsContent value='Grid'>
          <ProductDevelopmentHeader/>
          {/* <FiltersHeader /> */}
          {/* <TasksGridView/> */}
            {/* <div>Tasks Grid View </div> */}
            {/* <FiltersHeader />
            <LogisticsStatus /> */}
          </TabsContent>
          <TabsContent value='Board'>
          <ProductDevelopmentHeader/>
            {/* <FiltersHeader /> */}
            {/* <TasksBoardView /> */}
            {/* <DashboardBoardView/> */}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
