import ProcessStatus from '@/components/organism/orders/productionStatus/ProcessStatusTable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import LogisticsStatus from '@/components/organism/orders/productionStatus/LogisticalStatusGridView'
import FiltersHeader from '@/components/organism/orders/FiltersHeader'

export default function ProductionStatus() {
  return (
    <div>
      <div className='mb-8 flex items-center justify-between'>
        <Tabs defaultValue='List' className='w-full'>
          <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-3/12'>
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
          <TabsContent value='List' className=''>
            <ProcessStatus title='Process' />
            <ProcessStatus title='Production' />
          </TabsContent>
          <TabsContent value='Grid'>
            <FiltersHeader />
            <LogisticsStatus />
          </TabsContent>
          <TabsContent value='Board'>
            <FiltersHeader />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
