'use client'

import { useState } from 'react'
import { Tabs, TabsContent, } from '@/components/ui/tabs'
import { CirclePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
import { Avatar } from '@/components/ui/avatar'
import { AvatarImage, AvatarFallback } from '@/components/ui/avatar'

type TransportType = 'Supplier' | 'Attributes' | 'Material'

export default function ItemBoardView() {
  const [activeType, setActiveType] = useState<TransportType>('Material')
  const buttons = [
    { type: 'Material', label: 'Material' },
    { type: 'Attributes', label: 'Attributes' },
    { type: 'Supplier', label: 'Supplier' }
  ] as const

  return (
    <div className='min-h-screen bg-[#f5f9fc] p-2'>
      <div className='mx-auto max-w-7xl'>
        <div className='flex flex-col items-center justify-between px-6 md:flex-row md:items-center'>
          <h2 className='mb-4 text-xl font-semibold text-[#0a4b7c]'>
            Item Management
          </h2>

          <div className='shipmentTabsContainer flex gap-1 border px-2 py-1 shadow-md rounded-full'>
            {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
            <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
            <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
            {buttons.map(({ type, label }) => (
              <div key={type} className={`flex gap-1 pt-1`}>
                <Button
                  key={type}
                  className={`rounded-full px-4 ${
                    activeType === type
                      ? 'shipmentTabsButton text-white'
                      : 'bg-transparent text-blue-900'
                  } ${type !== 'Supplier' ? 'border-r' : ''}`}
                  onClick={() => setActiveType(type)}
                >
                  {type == 'Material' ? (
                    <CirclePlus className='mr-2 h-4 w-4' />
                  ) : (
                    <></>
                  )}
                  {label}
                </Button>
                {type !== 'Supplier' ? (
                  <Image src={tabBorderSvg} alt='logo' />
                ) : (
                  ''
                )}
              </div>
            ))}
          </div>
        </div>

        <div className='mb-2 overflow-hidden border-none'>
          <Tabs defaultValue='material' className='w-full'>
            <div className='flex justify-end bg-[#f5f9fc] p-2'>
              {/* <TabsList className="flex flex-col gap-1 border shipmentTabsContainer shadow-md  px-2 py-1 md:flex-row md:rounded-full">
                <TabsTrigger
                  value="material"
                  className={`rounded-full px-4 flex text-white  ${activeTab === "material" ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"}`}
                  onClick={() => setActiveTab("material")}
                >
                <CirclePlus className='mr-2 h-4 w-4' />
                  Material
                </TabsTrigger>
                <TabsTrigger
                  value="attributes"
                  className={`rounded-full px-4 flex ${activeTab === "attributes" ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"}`}
                  onClick={() => setActiveTab("attributes")}
                >
                  Attributes
                </TabsTrigger>
                <TabsTrigger
                  value="supplier"
                  className={`rounded-full px-4 flex ${activeTab === "supplier" ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"}`}
                  onClick={() => setActiveTab("supplier")}
                >
                  Supplier
                </TabsTrigger>
              </TabsList> */}
            </div>

            <TabsContent value='material' className='p-0'>
              <div className='grid grid-cols-1 gap-6 p-1 md:p-6 md:grid-cols-3'>
                {/* Pending Column */}
                <div>
                  <div className='ml-2 w-fit rounded-t-[20px] bg-[#f25c54] px-4 py-2 font-medium text-white'>
                    Pending
                  </div>

                  {/* NOOS Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#f25c54]'
                    title='NOOS Productions'
                    date='23 APR 2024'
                    status='Completed'
                    statusColor='bg-[#71CD43]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* Airfryer Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#f25c54]'
                    title='Airfryer Productions'
                    date='23 APR 2024'
                    status='Completed'
                    statusColor='bg-[#71CD43]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* China Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#f25c54]'
                    title='China Productions'
                    date='16 AUG 2024'
                    status='Not Completed'
                    statusColor='bg-[#71CD43]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />
                </div>

                {/* Under Approval Column */}
                <div>
                  <div className='ml-2 w-fit rounded-t-[20px] bg-[#8a7fde] px-4 py-2 font-medium text-white'>
                    Under Approval
                  </div>

                  {/* Promotion Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#8a7fde]'
                    title='Promotion Productions'
                    date='14 AUG 2024'
                    status='Not Completed'
                    statusColor='bg-[#2CC1AE]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* Pakistan Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#8a7fde]'
                    title='Pakistan Productions'
                    date='14 AUG 2024'
                    status='Not Completed'
                    statusColor='bg-[#2CC1AE]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* Suitcases Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#8a7fde]'
                    title='Suitcases Productions'
                    date='23 APR 2024'
                    status='Completed'
                    statusColor='bg-[#2CC1AE]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />
                </div>

                {/* Processed Column */}
                <div>
                  <div className='ml-2 w-fit rounded-t-[20px] bg-[#ffc107] px-4 py-2 font-medium text-white'>
                    Processed
                  </div>

                  {/* Home Textile Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#ffc107]'
                    title='Home Textile Productions'
                    date='09 MAR 2024'
                    status='Completed'
                    statusColor='bg-[#C12C2C]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* Bangladesh Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#ffc107]'
                    title='Bangladesh Productions'
                    date='23 APR 2024'
                    status='Completed'
                    statusColor='bg-[#C12C2C]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />

                  {/* Candles Productions Card */}
                  <Card
                    bgColor='bg-white'
                    borderColor='border-[#ffc107]'
                    title='Candles Productions'
                    date='14 AUG 2024'
                    status='Not Completed'
                    statusColor='bg-[#C12C2C]'
                    avatar='/placeholder.svg?height=40&width=40'
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value='attributes'>
              <div className='p-6'>
                <p className='text-center text-gray-500'>Attributes content</p>
              </div>
            </TabsContent>

            <TabsContent value='supplier'>
              <div className='p-6'>
                <p className='text-center text-gray-500'>Supplier content</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

interface CardProps {
  bgColor: string
  borderColor: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
}

function Card({
  bgColor,
  borderColor,
  title,
  date,
  status,
  statusColor,
//   avatar
}: CardProps) {
  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'NOOS Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Promotion Productions':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'Home Textile Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'Airfryer Productions':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'Pakistan Productions':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'Bangladesh Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'China Productions':
        return 'bg-[#FFE6E6] text-[#B94B4B]'
      case 'Suitcases Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Candles Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      default:
        return 'bg-[#EEF1FF] text-[#4B57B9]'
    }
  }
  return (
    <div
      className={`${bgColor} border-l-[6px] ${borderColor} relative mb-4 rounded-lg px-2 py-4 md:p-4`}
    >
      <div className='absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm'>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='16'
          height='16'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='text-gray-400'
        >
          <circle cx='12' cy='12' r='1' />
          <circle cx='12' cy='5' r='1' />
          <circle cx='12' cy='19' r='1' />
        </svg>
      </div>

      <div
        className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(title)}`}
      >
        {title}
      </div>

      <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
        <div>
          <div className='font-semibold text-gray-700'>MATNE</div>
          <div className='text-gray-600'>000000000538E</div>
        </div>
        <div>
          <div className='font-semibold text-gray-700'>MTART</div>
          <div className='text-gray-600'>ZCHAD4</div>
        </div>
        <div>
          <div className='font-semibold text-gray-700'>BRGEW</div>
          <div className='text-gray-600'>0.01</div>
        </div>
      </div>

      <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
        <div>
          <div className='font-semibold text-gray-700'>LAEDA</div>
          <div className='text-gray-600'>10/09/2024</div>
        </div>
        <div>
          <div className='font-semibold text-gray-700'>MATXL</div>
          <div className='text-gray-600'>ZCHAD4</div>
        </div>
        <div>
          <div className='relative'>
            <div className='font-semibold text-gray-700'>STATUS</div>
            <div
              className={`rounded-md text-white ${status === 'Completed' ? 'productBoardCompletedstatus' : 'productBoardNotCompletedstatus'} inline-flex items-center rounded px-2 py-0.5 text-[10px]`}
            >
              {/* <div className={`w-2 h-2 ${statusColor} productBoardstatus rounded-full mr-1`}></div> */}
              {status}
            </div>
          </div>
        </div>
      </div>

      <div className='mb-4 grid grid-cols-3 gap-2 text-xs'>
        <div>
          <div className='font-semibold text-gray-700'>LVORM</div>
          <div className='text-gray-600'>FMAA</div>
        </div>
        <div className='col-span-2'>
          <div className='font-semibold text-gray-700'>MEINS</div>
          <div className='text-gray-600'>PCS</div>
        </div>
      </div>

      <div className='mt-2 flex items-center justify-between border-t pt-2'>
        <div
          className={`flex ${statusColor} items-center rounded-full px-2 py-1`}
        >
          <Avatar className='h-6 w-6 border bg-slate-300'>
            <AvatarImage src='https://avatar.iran.liara.run/public/25' />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <span className={`rounded-full px-1 md:px-2 py-0.5 text-xs text-white`}>
            95 out of 100 Completed
          </span>
        </div>
        <div className='flex items-center'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='mr-1 text-blue-500'
          >
            <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
            <line x1='16' y1='2' x2='16' y2='6' />
            <line x1='8' y1='2' x2='8' y2='6' />
            <line x1='3' y1='10' x2='21' y2='10' />
          </svg>
          <span className='text-xs font-medium'>{date}</span>
        </div>
      </div>
    </div>
  )
}
