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
import DashboardFilterPopover from '../../dashboard/DashboardFilterPopover'

const dndData = [
  { date: 'JAN 12', value: 1000 },
  { date: 'FEB 2', value: 1800 },
  { date: 'MAR 2', value: 4200 },
  { date: 'APR 22', value: 1800 },
  { date: 'MAY 21', value: 3000 },
  { date: 'JUNE 4', value: 3800 },
  { date: 'JULY 17', value: 3200 }
]

export default function TotalChargesCard() {
  return (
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
  )
}
