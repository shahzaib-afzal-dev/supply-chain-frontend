import FinancialFilterHeader from '@/components/organism/financial/FilterHeader'
import FinancialBoardView from '@/components/organism/financial/FinancialBaordView'
import FinancialGridView from '@/components/organism/financial/FinancialGridView'
import FinancialTable from '@/components/organism/financial/FinancialTable'
import FinancialHeaderCards from '@/components/organism/financial/HeaderCards'
import { OpenAmountChart } from '@/components/organism/financial/OpenAmountChart'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import React from 'react'

export default function FinancialManagement() {
  return (
    <div>
      <div className='mb-8 flex items-center justify-between'>
        <Tabs defaultValue='List' className='w-full'>
          <div className='mb-8 flex w-full justify-end lg:-mt-16'>
            <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
              <TabsTrigger
                value='List'
                className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <List className='h-3 w-3' />
                List View
              </TabsTrigger>
              <TabsTrigger
                value='Grid'
                className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutGrid className='h-3 w-3 fill-current' />
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value='Board'
                className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutDashboard className='h-3 w-3 fill-current' />
                Board View
              </TabsTrigger>
            </TabsList>
          </div>
          {/* <Image src={MapImage3} alt='Map' className='w-full rounded-3xl'/> */}
          <FinancialHeaderCards />
          <OpenAmountChart />
          <FinancialFilterHeader />
          <TabsContent value='List' className=''>
            <FinancialTable />
          </TabsContent>
          <TabsContent value='Grid'>
            <FinancialGridView/>
          </TabsContent>
          <TabsContent value='Board'>
            <FinancialBoardView/>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    // <div>
    //     <FinancialHeaderCards/>
    //     <OpenAmountChart/>
    //     <FinancialFilterHeader/>
    //     <FinancialTable/>
    // </div>
  )
}
