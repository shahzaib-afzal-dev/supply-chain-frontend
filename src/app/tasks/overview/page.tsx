import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import FiltersHeader from '@/components/organism/orders/FiltersHeader'
import TasksBoardView from '@/components/organism/tasks/BoardView'
import TasksGridView from '@/components/organism/tasks/GridView'
import TaskListViewHeader from '@/components/organism/tasks/ListViewHeader'
import TaskListViewTable from '@/components/organism/tasks/ListViewTable'

export default function OverView() {
  return (
    <div>
      <div className='mb-8 flex items-center justify-between'>
        <Tabs defaultValue='List' className='w-full'>
          <div className='mb-8 flex w-full justify-end lg:-mt-16'>
            <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-5/12'>
              <TabsTrigger
                value='List'
                className='rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                List View
              </TabsTrigger>
              <TabsTrigger
                value='Grid'
                className='rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value='Board'
                className='rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Board View
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='List' className='flex flex-col gap-2'>
            <TaskListViewHeader/>
            <TaskListViewTable/>
            {/* <div>Tasks List View Screen</div> */}
            {/* <ProcessStatus title='Process' />
            <ProcessStatus title='Production' /> */}
          </TabsContent>
          <TabsContent value='Grid'>
          <FiltersHeader />
          <TasksGridView/>
            {/* <div>Tasks Grid View </div> */}
            {/* <FiltersHeader />
            <LogisticsStatus /> */}
          </TabsContent>
          <TabsContent value='Board'>
            <FiltersHeader />
            <TasksBoardView />
            {/* <DashboardBoardView/> */}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
