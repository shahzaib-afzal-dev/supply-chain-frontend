'use client'

import {
  Truck,
  Calendar,
  Package,
  TruckIcon as Truck2,
  Ship,
  Train,
  Box,
  Plane,
  Flag,
  CheckSquare,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ContainerAnalytics from '@/components/organism/shipment/DashboardChart'

interface StatusCardProps {
  icon: React.ReactNode
  title: string
  count: number
  containers: string
  variant?: 'default' | 'yellow' | 'blue' | 'green' | 'purple' | 'darkBlue'
}

function StatusCard({
  icon,
  title,
  count,
  containers,
  variant = 'default'
}: StatusCardProps) {
  const bgColor = {
    default: 'bg-blue-50',
    yellow: 'bg-amber-50',
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    darkBlue: 'bg-[012F53]'
  }[variant]

  const iconBg = {
    default: 'bg-yellow-100',
    yellow: 'bg-amber-100',
    blue: 'bg-blue-100',
    green: 'bg-green-100',
    purple: 'bg-purple-100',
    darkBlue: 'bg-[#012F53]'
  }[variant]

  return (
    <Card
      className={`${bgColor} border-none bg-gradient-to-b from-blue-50 to-pink-50`}
    >
      <CardContent className='p-4'>
        <div className='flex items-center gap-3'>
          <div
            className={`${iconBg} rounded-full p-2 ${iconBg == 'bg-[#012F53]' ? 'text-white' : ''}`}
          >
            {icon}
          </div>
          <div>
            <div className='text-sm font-semibold text-blue-900'>{title}</div>
            <div className='flex items-baseline gap-2'>
              <span className='text-2xl font-bold'>{count}</span>
              <span className='text-xs font-semibold text-gray-400'>
                {containers}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface AlarmPanelProps {
  title: string
  description: string
  items: Array<{ label: string; count: number }>
  buttonText: string
}

function AlarmPanel({
  title,
  description,
  items,
  buttonText
}: AlarmPanelProps) {
  return (
    <div className='space-y-4 rounded-lg bg-white'>
      <div className='sideBar rounded-t-xl px-4 py-2 text-white'>Alarms</div>
      <div className='px-2'>
        <div>
          <h3 className='text-base font-semibold'>{title}</h3>
          <p className='text-xs text-gray-600'>{description}</p>
        </div>
        <div className='mt-1 space-y-2'>
          {items.map(item => (
            <div
              key={item.label}
              className='flex items-center justify-between rounded-lg bg-blue-50 p-3'
            >
              <span className='text-xs'>{item.label}</span>
              <span className='rounded bg-red-100 px-2 py-1 text-xs text-red-600'>
                {item.count}
              </span>
            </div>
          ))}
        </div>
        <Button className='mt-2 w-full rounded-full text-xs'>
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

export default function ShippingDashboard() {
  return (
    <div className='space-y-4 px-1 pb-12 md:pb-4'>
      {/* Top Status Cards */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5'>
        <StatusCard
          icon={<Truck className='h-6 w-6' />}
          title='Arriving within 3 Days'
          count={6}
          containers='Containers'
        />
        <StatusCard
          icon={<Calendar className='h-6 w-6' />}
          title='Arriving within 7 Days'
          count={123}
          containers='Containers'
          variant='darkBlue'
        />
        <StatusCard
          icon={<Package className='h-6 w-6' />}
          title='Available for Pickup'
          count={56}
          containers='Containers'
          variant='blue'
        />
        <StatusCard
          icon={<Truck2 className='h-6 w-6' />}
          title='Delivery in Progress'
          count={32}
          containers='Containers'
          variant='green'
        />
        <StatusCard
          icon={<Ship className='h-6 w-6' />}
          title='Ocean Shipments'
          count={6}
          containers='Containers'
          variant='blue'
        />
      </div>

      <div className='grid gap-2 md:grid-cols-12'>
        <div className='col-span-12 md:col-span-9'>
          {/* Shipment Type Cards */}
          <div className='grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-3'>
            <StatusCard
              icon={<Train className='h-6 w-6' />}
              title='Rail Shipments'
              count={32}
              containers='Containers'
              variant='green'
            />
            <StatusCard
              icon={<Box className='h-6 w-6' />}
              title='LCL Shipment'
              count={33}
              containers='Containers'
              variant='yellow'
            />
            <StatusCard
              icon={<Plane className='h-6 w-6' />}
              title='Air Shipments'
              count={32}
              containers='Containers'
              variant='darkBlue'
            />
            <StatusCard
              icon={<Truck className='h-6 w-6' />}
              title='Road Shipments'
              count={4}
              containers='Containers'
              variant='blue'
            />
            <StatusCard
              icon={<Flag className='h-6 w-6' />}
              title='Priority'
              count={12}
              containers='Containers'
              variant='yellow'
            />
            <StatusCard
              icon={<CheckSquare className='h-6 w-6' />}
              title='Delivered'
              count={43}
              containers='Containers'
              variant='green'
            />
          </div>

          {/* Bottom Panels */}
          <div className='mt-4 grid grid-cols-1 gap-2 lg:grid-cols-4'>
            <AlarmPanel
              title='Demurrage Alarms'
              description='Minimize demurrage charges by ensuring timely pickup time from terminal'
              items={[
                { label: 'Incurring Demurrage', count: 1 },
                { label: 'Approaching Demurrage', count: 55 },
                { label: 'Arrived With Holds ', count: 45 },
                { label: 'Arrived With Holdss ', count: 42 }
              ]}
              buttonText='Go To Demurrage Alarms'
            />
            <AlarmPanel
              title='Detention Alarms'
              description='Minimize detention charges by ensuring timely returns back to the terminal'
              items={[
                { label: 'Incurring Detentions', count: 1 },
                { label: 'Approaching Detention', count: 32 },
                { label: '61+ Days Past LFD ', count: 45 },
                { label: '181+ Days Past LFD', count: 41 }
              ]}
              buttonText='Go To Detention Alarms'
            />

            {/* Shipments Panel */}
            <div className='space-y-4 rounded-lg bg-white'>
              <div className='sideBar rounded-t-xl px-4 py-2 text-white'>
                Shipments
              </div>

              <div className='px-2'>
                <div className='flex items-center justify-between'>
                  <div>
                    <h3 className='text-base font-semibold'>
                      Todays Milestones
                    </h3>
                    <p className='text-xs text-gray-600'>
                      Navigate todays shipment effectively with real time
                      tracking updates
                    </p>
                  </div>
                </div>
                <div className='space-y-2'>
                  {[
                    { label: 'Departed', count: 1 },
                    { label: 'Discharged', count: 36 },
                    { label: 'Out-Gated', count: 42 },
                    { label: 'Empty Returned', count: 36 }
                  ].map(item => (
                    <div
                      key={item.label}
                      className='flex items-center justify-between rounded-lg bg-blue-50 p-3'
                    >
                      <span className='text-xs'>{item.label}</span>
                      <span className='rounded bg-red-100 px-2 py-1 text-xs text-red-600'>
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
                <Button className='mt-3 w-full rounded-full text-xs'>
                  Go To Active Shipments
                </Button>
              </div>
            </div>

            {/* Priority Panel */}
            <div className='space-y-4 rounded-lg bg-white'>
              <div className='sideBar rounded-t-xl px-4 py-2 text-white'>
                Shipments
              </div>
              <div className='px-2'>
                <div className='flex items-center justify-between'>
                  <div>
                    <h3 className='text-base font-semibold'>
                      Priority Shipments
                    </h3>
                    <p className='text-xs text-gray-600'>
                      Ensures reliable management of delays, holds and tracking
                      issues..........
                    </p>
                  </div>
                </div>
                <div className='space-y-2'>
                  {[
                    { label: 'Delayed 10+ Days', count: 1 },
                    { label: 'Terminal Holds', count: 20 },
                    { label: 'On Water Holds', count: 7 },
                    { label: 'Not Tracking', count: 21 }
                  ].map(item => (
                    <div
                      key={item.label}
                      className='flex items-center justify-between rounded-lg bg-blue-50 p-3'
                    >
                      <span className='text-xs'>{item.label}</span>
                      <span className='rounded bg-red-100 px-2 py-1 text-xs text-red-600'>
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
                <Button className='mt-3 w-full rounded-full text-xs'>
                  Go To Active Shipments
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className='col-span-12 rounded-t-3xl bg-blue-100 md:col-span-3'>
          <div className='sideBar mb-4 flex items-center justify-between rounded-t-2xl px-2'>
            <h3 className='text-lg font-semibold text-white'>Status</h3>
            <Button>All</Button>
          </div>
          <div className='space-y-2'>
            {[
              { label: 'At Origin', count: 0 },
              { label: 'Ready To Load', count: 0 },
              { label: 'Loaded On Vessel', count: 6 },
              { label: 'On Water', count: 180 },
              { label: 'Awaiting discharge', count: 599 },
              { label: 'At Ocean Terminal', count: 23 },
              { label: 'On Rail', count: 232 },
              { label: 'At Rail Terminal', count: 433 },
              { label: 'Out For Delivery', count: 222 },
              { label: 'Empty Returned', count: 2 }
            ].map(item => (
              <div
                key={item.label}
                className='flex items-center justify-between px-3'
              >
                <span className='text-sm'>{item.label}</span>
                <span className='text-sm'>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ContainerAnalytics />
      {/* Status Panel */}
    </div>
  )
}
