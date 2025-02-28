import ProcurementApproval from '@/components/organism/tasks/procurementUi'
import TasksViewShipmentTable from '@/components/organism/tasks/viewTasks/ShipmentTable'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function Home() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center px-4'>
      <div className='mb-6 flex items-center justify-between w-full px-2'>
        <h1 className='text-xl font-bold text-blue-900'>Task Overview</h1>
        <Tabs
          defaultValue='close'
          className='rounded-full bg-gray-50 p-1 pb-2 shadow-lg'
        >
          <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 px-2'>
            <TabsTrigger
              value='close'
              className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              Close
            </TabsTrigger>
            <TabsTrigger
              value='open'
              className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              Open
            </TabsTrigger>
          </TabsList>
        </Tabs>
        {/* </div> */}
      </div>
      <ProcurementApproval />
      <TasksViewShipmentTable/>
      {/* <ProcurementApproval /> */}
    </main>
  )
}
