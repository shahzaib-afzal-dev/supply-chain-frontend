'use client'

import { Search, Flag, ChevronsDown, Edit, ArrowRightLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'

interface ShipmentItem {
  referenceNumber: string
  description: string
  product: string
}

const transitItems: ShipmentItem[] = [
  {
    referenceNumber: 'RHB2412NL',
    description:
      'ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra + WhiteX',
    product: 'Fleece Plaid Sherpa'
  },
  {
    referenceNumber: 'RHB2418NL',
    description:
      'ETD 10-05-2024 NAC 92951 XWeighted Blanket V-Package week 31X',
    product: 'Weighted blanket,mattress sample'
  },
  {
    referenceNumber: 'RHB2415NL',
    description: 'ETD 04-09-2024 NAP 92951 XPrayer Mat Week 4-2025X',
    product: 'bamboo pillow'
  }
]

const productionItems: ShipmentItem[] = [
  {
    referenceNumber: 'RHB2412NL',
    description:
      'ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra + WhiteX',
    product: 'purple Mat'
  },
  {
    referenceNumber: 'RHB2415NL',
    description: 'ETD 04-09-2024 NAP 92951 XPrayer Mat Week 4-2025X',
    product: 'Bamboo plate'
  }
]

// const closedItems: ShipmentItem[] = [
//   {
//     id: "6",
//     reference: "ETD 28-02-2024 MAR NARE APM GHAR UDEA Area YD to Area ANTW x VEHICLE",
//     product: "Keep in Box",
//     status: "Closed"
//   },
//   {
//     id: "7",
//     reference: "ETD 20-04-2024 NARE MAR Bamboo Plate NgD Carb x in house by PaynX",
//     product: "Bamboo plate & dishwasher",
//     status: "Closed"
//   }
// ]

export default function ShipmentStatus() {
  return (
    <div className='mx-auto max-w-[1400px] p-4'>
      <h1 className='mb-4 text-xl font-bold text-blue-900'>Shipment Status</h1>
      <div className='sideBar mb-2 rounded-3xl py-6 md:px-8'>
        <div className='flex flex-col items-center gap-2 md:flex-row md:gap-4'>
          <div className='flex-1'>
            <div className='mb-2 text-white'>What Are You Looking For?</div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500' />
              <input
                placeholder='Search For Category'
                className='w-full rounded-full bg-white py-2 pl-10'
              />
            </div>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Category</div>
            <Select>
              <SelectTrigger className='w-[180px] bg-white'>
                <SelectValue placeholder='All' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All</SelectItem>
                <SelectItem value='electronics'>Electronics</SelectItem>
                <SelectItem value='clothing'>Clothing</SelectItem>
                <SelectItem value='books'>Books</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Status</div>
            <Select>
              <SelectTrigger className='w-[180px] bg-white'>
                <SelectValue placeholder='All' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All</SelectItem>
                <SelectItem value='transit'>Transit</SelectItem>
                <SelectItem value='production'>Under Production</SelectItem>
                <SelectItem value='closed'>Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className='space-y-2'>
            <div className='text-white'>Country</div>
            <div className='flex gap-2'>
              <Select>
                <SelectTrigger className='w-[180px] bg-white'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-5 w-5 rounded-sm object-cover' />
                    <span>United State</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-5 w-5 rounded-sm object-cover' />
                      United State
                    </div>
                  </SelectItem>
                  <SelectItem value='uk'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-5 w-5 rounded-sm object-cover' />
                      United Kingdom
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className='flex items-center justify-center rounded-lg bg-white px-2'>
                <ChevronsDown className='text-gray-500' />
              </div>
            </div>
          </div>

          <div className='md:pt-8'>
            <Button className='rounded-full bg-slate-500 bg-opacity-50 hover:bg-opacity-40 px-8 text-white '>
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className='space-y-6'>
        <ShipmentSection title='Transit' items={transitItems} />
        <ShipmentSection
          title='Under production (not shipped yet)'
          items={productionItems}
        />
        <ShipmentSection title='Closed' items={transitItems} />
      </div>
    </div>
  )
}

function ShipmentSection({ title }: { title: string; items: ShipmentItem[] }) {
  return (
    <div className=''>
      <h2 className='mb-1 mt-4 pl-4 font-bold text-blue-900'>{title}</h2>
      <div className='rounded-lg'>
        <div className='sideBar rounded-xl text-white'>
          <div className='flex items-center justify-between px-4'>
            <div className='flex items-center gap-4'>
              <Button
                variant='ghost'
                size='sm'
                className='button flex h-8 items-center gap-2 rounded-md bg-white text-blue-900'
              >
                Reference 1
                <ArrowRightLeft className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='sm'
                className='ml-3 h-8 text-white hover:bg-blue-300'
              >
                Reference 2
              </Button>
            </div>
            <div className='py-4 pr-56 text-sm font-medium'>Products</div>
          </div>
        </div>
        <div className='statusBg relative'>
          {/* //bg-gradient-to-r from-blue-50 to-purple-50 */}
          <ScrollArea className='h-[200px] border border-gray-100'>
            <div className='min-w-[800px]'>
              {transitItems.map(item => (
                <div
                  key={item.referenceNumber}
                  className='statusColor mx-3 mb-2 mt-2 flex items-center rounded-3xl text-blue-950 transition-colors hover:cursor-pointer'
                >
                  <div className='w-36 p-4 text-sm font-medium'>
                    {item.referenceNumber}
                  </div>
                  <div className='flex-1 p-4 text-sm'>{item.description}</div>
                  <div className='w-64 whitespace-nowrap p-4 text-sm'>
                    {item.product}
                  </div>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='mr-2 hover:bg-transparent'
                  >
                    <Edit className='h-4 w-4' />
                  </Button>
                </div>
              ))}
            </div>
            {/* Custom Vertical Scrollbar */}
            <div className='absolute bottom-1 left-0 top-1 w-2'>
              <div className='relative h-full w-full'>
                {/* Scrollbar Track */}
                <div className='absolute inset-0 rounded-full bg-gray-200' />
                {/* Scrollbar Thumb */}
                <div
                  className='absolute left-0 top-0 h-24 w-full rounded-full bg-gradient-to-b from-blue-400 to-blue-900'
                  style={{ top: '20%' }}
                />
                {/* End Caps */}
                <div className='absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
                <div className='absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-900' />
              </div>
            </div>
            {/* Custom Horizontal Scrollbar */}
            <div className='absolute bottom-1 left-0 right-1 h-2'>
              <div className='relative h-full w-full'>
                {/* Scrollbar Track */}
                <div className='absolute inset-0 rounded-full bg-gray-200' />
                {/* Scrollbar Thumb */}
                <div
                  className='absolute left-0 top-0 h-full w-56 rounded-full bg-gradient-to-r from-blue-400 to-blue-900'
                  style={{ left: '15%' }}
                />
                {/* End Caps */}
                <div className='absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900 text-white'/>
                <div className='absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue-900' />
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
