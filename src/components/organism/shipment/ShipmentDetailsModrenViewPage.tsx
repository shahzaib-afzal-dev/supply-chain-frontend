'use client'
import React from 'react'
import StatusBar from '@/components/molecules/orders/StatusBar'
import Orderdetail from '@/components/organism/orders/Orderdetail'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Anchor,
  ChartNoAxesGantt,
  ChevronDown,
  List,
  MessageSquareMore,
  MoreVertical,
  Share2,
  StickyNote
} from 'lucide-react'
import ShippingTimeline from '@/components/molecules/shipments/shipping-timeline'
import PurchaseOrdersTable from '@/components/molecules/orders/Table'
import ModrenViewPlan from './MordernViewPlan'
import ModernViewSummery from './ModernViewSummery'
import ModernViewTimeline from './details/modernView/Timeline'
import FileDashboard from './details/modernView/Document'
import RequirementsFAQ from './details/modernView/Requirements'
import SharePopover from '@/components/molecules/orders/create/SharePopover'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import MenuPopover from '../MenuPopover'
import AttachFile from '../orders/AttachFile'
import ContainerTracking from '../shipment/details/classicView/Containers';
import { Shipment } from '@/store/modules/shipments/types'

export default function ShipmentDetailsModrenViewPage({ shipment }: { shipment: Shipment }) {
  // const [currentSteps, setCurrentSetp] = useState(3)
  const currentSteps = 2
  return (
    <div>
      {/* <div className='flex items-end gap-2'>
        <p className='text-lg font-semibold text-blue-900'>Order: </p>
        <span>080-807073-07</span>
      </div> */}
      <StatusBar currentStep={currentSteps} entityType="shipment" entityId={shipment._id} />
      <Orderdetail currentStep={currentSteps} order={shipment.purchaseOrder} entityType="shipment" entityId={shipment._id} />
      <div className='mx-auto'>
        <div className='sideBar mb-4 flex flex-col items-center justify-between rounded-2xl px-6 py-4 text-white md:flex-row'>
          <div className='flex flex-col items-center gap-4 md:flex-row'>
            <div>
              <div className='flex items-center gap-2'>
                <h1 className='text-lg font-semibold'>
                  Shipments DQ2390829823
                </h1>
                <span className='rounded bg-green-300 px-2 py-0.5 text-xs font-medium text-white'>
                  Open
                </span>
              </div>
            </div>
            <div className='flex -space-x-1'>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Avatar key={i} className='h-6 w-6 border-2 border-blue-900'>
                  <AvatarImage
                    src={`https://avatar.iran.liara.run/public/2${i}`}
                  />
                  <AvatarFallback>U{i}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
          <div className='flex flex-col items-center gap-2 md:flex-row'>
            <Button variant='ghost' className='bg-white text-blue-900'>
              Template
            </Button>
            <div className='flex items-center gap-1 rounded-md'>
              <Button variant='ghost' className='bg-white text-blue-900'>
                100 Per Page
                <ChevronDown className='ml-2 h-4 w-4' />
              </Button>
              <div className='h-4 w-px bg-gray-600' />
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='bg-white text-blue-900'
                  >
                    <MessageSquareMore className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-6'
                  align='end'
                >
                  <div className='flex flex-col items-center space-y-4 text-center'>
                    {/* Icon */}
                    <div className='flex h-16 w-16 items-center justify-center rounded-full bg-slate-800'>
                      <MessageSquareMore className='h-8 w-8 fill-white text-white' />
                    </div>

                    {/* Title */}
                    <h3 className='text-lg font-semibold text-gray-900'>
                      Comments
                    </h3>

                    {/* Description */}
                    <p className='text-sm leading-relaxed text-gray-500'>
                      This section includes all of your created comments.
                    </p>
                    <div className='h-px w-full bg-gray-200' />
                    {/* Add Comment Button */}
                    <Button className='w-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 py-2.5 font-medium text-white hover:from-blue-600 hover:to-purple-700'>
                      Add Comment
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='bg-white text-blue-900'
                  >
                    <List className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-6'
                  align='end'
                >
                  <div className='flex flex-col items-center space-y-4 text-center'>
                    {/* Icon */}
                    <div className='flex h-16 w-16 items-center justify-center rounded-full bg-slate-800'>
                      <List className='h-8 w-8 fill-white text-white' />
                    </div>

                    {/* Title */}
                    <h3 className='text-lg font-semibold text-gray-900'>
                      Menu
                    </h3>

                    {/* Description */}
                    <p className='text-sm leading-relaxed text-gray-500'>
                      These are some additional actions that you can perform
                      with shipments.
                    </p>
                    <div className='h-px w-full bg-gray-200' />
                    {/* Add Comment Button */}
                    <Button className='w-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 py-2.5 font-medium text-white hover:from-blue-600 hover:to-purple-700'>
                      Add Comment
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <div className='flex gap-1'>
              <SharePopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='bg-white text-blue-900'
                  >
                    <Share2 className='h-4 w-4' />
                  </Button>
                }
                align='start'
              />
              <AttachFile trigger={
                <Button
                  variant='ghost'
                  size='icon'
                  className='bg-white text-blue-900'
                >
                  <StickyNote className='h-4 w-4' />
                </Button>
              } />

              <Button
                variant='ghost'
                size='icon'
                className='bg-white text-blue-900'
              >
                <ChartNoAxesGantt className='h-4 w-4' />
              </Button>
              <MenuPopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='bg-white text-blue-900'
                  >
                    <MoreVertical className='h-4 w-4' />
                  </Button>
                }
              />
            </div>
          </div>
        </div>
        <div className='mb-4 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-4'>
          <div className='mb-4 text-sm text-gray-500'>Booking# 0523423543</div>
          <div className='mb-8 flex flex-col justify-between gap-12 md:flex-row md:gap-0'>
            <div className='flex items-center gap-4 md:gap-16'>
              <div className='flex items-center gap-0 md:gap-8'>
                {['Las Condes', 'San Antonio', 'Long Beach', 'Azusa'].map(
                  (location, i) => (
                    <div key={location} className='flex items-center'>
                      <div className='flex flex-col items-center'>
                        <Anchor className='sideBar mb-2 h-8 w-8 rounded-full p-2 text-white' />
                        <span className='text-sm'>{location}</span>
                      </div>
                      {i < 3 && <div className='mx-1 h-px w-12 bg-blue-900' />}
                    </div>
                  )
                )}
              </div>
            </div>
            <div className='flex items-start gap-16'>
              <div>
                <div className='text-center text-sm text-gray-500'>
                  Dry Containers
                </div>
                <div className='mt-4 flex flex-col gap-4 md:flex-row'>
                  <div className='text-center'>
                    <div className='flex'>
                      <div className='sideBar h-4 w-6' />
                      <div className='sideBar h-4 w-6 border-l border-white' />
                      <div className='sideBar h-4 w-6 border-l border-white' />
                    </div>
                    <span className='text-sm'>1 X 40 HC</span>
                  </div>
                  <div className='text-center'>
                    <div className='flex'>
                      <div className='sideBar h-4 w-6' />
                      <div className='sideBar h-4 w-6 border-l border-white' />
                      <div className='sideBar h-4 w-6 border-l border-white' />
                    </div>
                    <span className='text-sm'>1 X 40</span>
                  </div>
                </div>
              </div>
              <div className='text-sm text-gray-500'>
                <h1 className='text-base font-bold'>Voyage</h1> <p>Carrier</p>
                <p>Vessel Name</p>
                <p>Earliest Cutoff</p>
              </div>
              <div className='mt-1'>
                <div className='text-sm font-medium'>Sealand Americas</div>
                <div className='text-sm'>Safmarine Makutu</div>
                <div className='text-sm text-gray-500'>Dec 21, 2012</div>
                <div className='text-sm text-gray-500'>Earliest Cutoff</div>
              </div>
            </div>
          </div>
        </div>
        <Tabs defaultValue='tracking'>
          <TabsList className='sideBar h-auto w-full flex-col justify-start rounded-2xl p-4 text-white md:flex-row'>
            {[
              'Summary',
              'Requirements',
              'Containers',
              'Plan',
              'Tracking',
              'Documents',
              'Deviations',
              'Timeline'
            ].map(tab => (
              <TabsTrigger
                key={tab}
                value={tab.toLowerCase()}
                className='rounded-lg data-[state=active]:bg-white data-[state=active]:text-blue-900'
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value='tracking' className=''>
            <div className='mt-2 space-y-6 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-4 md:pb-24'>
              <div className='flex flex-col gap-4 rounded-2xl bg-white p-2 md:w-fit md:flex-row md:rounded-full'>
                <Button className='rounded-full'>Per Shipment</Button>
                <Button className='rounded-full bg-white text-blue-900'>
                  Per Container
                </Button>
                <Button className='rounded-full bg-white text-blue-900'>
                  Add Tracking Event
                </Button>
              </div>

              <div className='text-center'>
                <div className='mb-1 text-xl font-semibold'>At Sea</div>
                <div className='font-medium text-green-600'>4 Days Ahead</div>
                <div className='text-sm text-gray-600'>
                  Final Estimation: On Time
                </div>
              </div>

              <ShippingTimeline />
            </div>
            <PurchaseOrdersTable order={null} />
          </TabsContent>
          <TabsContent value='plan'>
            <ModrenViewPlan />
          </TabsContent>
          <TabsContent value='summary'>
            <ModernViewSummery shipment={shipment} />
          </TabsContent>
          <TabsContent value='timeline'>
            <ModernViewTimeline />
          </TabsContent>
          <TabsContent value='containers'>
            <ContainerTracking shipments={shipment ? [shipment] : []} />
          </TabsContent>
          <TabsContent value='documents'>
            <FileDashboard documents={shipment.documents} shipment={shipment} />
          </TabsContent>
          <TabsContent value='requirements'>
            <RequirementsFAQ />
          </TabsContent>
        </Tabs>
      </div>
      {/* {currentSteps == 2 ? <PurchaseOrdersTable /> : <div></div>} */}
    </div>
  )
}
