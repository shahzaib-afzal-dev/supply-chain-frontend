'use client'

import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Line, LineChart, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart'
import DashboardFilterPopover from '../dashboard/DashboardFilterPopover'

const dndData = [
  { date: 'JAN 12', value: 1000 },
  { date: 'FEB 2', value: 1800 },
  { date: 'MAR 2', value: 4200 },
  { date: 'APR 22', value: 1800 },
  { date: 'MAY 21', value: 3000 },
  { date: 'JUNE 4', value: 3800 },
  { date: 'JULY 17', value: 3200 }
]

const statusData = [
  { status: 'At Rail Terminal', count: 250 },
  { status: 'At Terminal', count: 230 },
  { status: 'Awaiting Discharge', count: 210 },
  { status: 'Empty Returned', count: 240 },
  { status: 'Loaded Vessel', count: 245 },
  { status: 'On Rail', count: 220 },
  { status: 'On Water', count: 235 },
  // { status: 'Out Of Delivery', count: 180 }
]

export default function ContainerAnalytics() {
  return (
    <div className='grid grid-cols-1 gap-4 p-4 md:grid-cols-2'>
      <Card className='bg-gradient-to-br from-blue-50 to-purple-50 px-4 rounded-3xl'>
        <CardHeader className='flex flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <CardTitle className='text-sm font-medium'>
              Average Estimated D&D Per Container
            </CardTitle>
            <div className='flex gap-2'>
              <Button variant='ghost' size='icon'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
          {/* <Button className='md:w-1/4 rounded-full' size='sm'>
            <Filter className='mr-1 h-4 w-4 fill-current' />
            Add Filters
          </Button> */}
          <DashboardFilterPopover />
        </CardHeader>

        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: 'Value',
                color: 'hsl(var(--chart-3))'
              }
            }}
            className='md:h-[250px] h-[140px]'
          >
            <LineChart data={dndData}>
              <XAxis dataKey='date' />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type='monotone'
                dataKey='value'
                stroke='var(--color-value)'
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
          <p className='text-center text-xs mt-4'>Average Demurrage $ Per Container</p>
        </CardContent>
      </Card>

      <Card className='bg-gradient-to-br from-blue-50 to-purple-50 px-4 rounded-3xl'>
        <CardHeader className='flex flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <CardTitle className='text-sm font-medium'>
              Container Count by Status
            </CardTitle>
            <div className='flex gap-2'>
              <Button variant='ghost' size='icon'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
          {/* <Button className='md:w-1/4 rounded-full' size='sm'>
            <Filter className='mr-1 h-4 w-4 fill-current' />
            Add Filters
          </Button> */}
          <DashboardFilterPopover />
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {statusData.map(item => (
              <div key={item.status} className='flex items-center'>
                <span className='w-32 text-sm'>{item.status}</span>
                <div className='h-2 flex-1 overflow-hidden rounded-full bg-gray-200'>
                  <div
                    className='h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-400'
                    style={{
                      width: `${(item.count / Math.max(...statusData.map(d => d.count))) * 100}%`
                    }}
                  />
                </div>
                <span className='ml-2 text-sm font-medium'>{item.count}</span>
              </div>
            ))}
          </div>
          <p className='text-center text-xs mt-6'>Total Number Of Containers</p>
        </CardContent>
      </Card>

      <Card className='bg-gradient-to-br from-blue-50 to-purple-50 px-4 rounded-3xl'>
        <CardHeader className='flex flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <CardTitle className='text-sm font-medium'>
              Volume By Vessel by ETA
            </CardTitle>
            <div className='flex gap-2'>
              <Button variant='ghost' size='icon'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
          {/* <Button className='md:w-1/4 rounded-full' size='sm'>
            <Filter className='mr-1 h-4 w-4 fill-current' />
            Add Filters
          </Button> */}
          <DashboardFilterPopover />
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {statusData.map(item => (
              <div key={item.status} className='flex items-center'>
                <span className='w-32 text-sm'>{item.status}</span>
                <div className='h-2 flex-1 overflow-hidden rounded-full bg-gray-200'>
                  <div
                    className='h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-400'
                    style={{
                      width: `${(item.count / Math.max(...statusData.map(d => d.count))) * 100}%`
                    }}
                  />
                </div>
                <span className='ml-2 text-sm font-medium'>{item.count}</span>
              </div>
            ))}
          </div>
          <p className='text-center text-xs mt-4'>Average Demurrage $ Per Container</p>
        </CardContent>
      </Card>

      <Card className='bg-gradient-to-br from-blue-50 to-purple-50 px-4 rounded-3xl'>
        <CardHeader className='flex flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <CardTitle className='text-sm font-medium'>
              Total Estimated Demurrage & Detention Charges
            </CardTitle>
            <div className='flex gap-2'>
              <Button variant='ghost' size='icon'>
                <Download className='h-4 w-4' />
              </Button>
            </div>
          </div>
          {/* <Button className='md:w-1/4 rounded-full' size='sm'>
            <Filter className='mr-1 h-4 w-4 fill-current' />
            Add Filters
          </Button> */}
          <DashboardFilterPopover />
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: 'Value',
                color: 'hsl(var(--chart-3))'
              }
            }}
            className='md:h-[250px] h-[140px]'
          >
            <LineChart data={dndData}>
              <XAxis dataKey='date' />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type='monotone'
                dataKey='value'
                stroke='var(--color-value)'
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
          <p className='text-center text-xs '>Average Demurrage $ Per Container</p>
        </CardContent>
      </Card>
    </div>
  )
}
