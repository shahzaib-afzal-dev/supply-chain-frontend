'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import {
  Calendar,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import FR from '@/assets/shipment/overview/flags/FR.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import KimSvg from '@/assets/shipment/overview/carrier/Kim.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import DHLSvg from '@/assets/shipment/dhl.svg'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

type StatusType =
  | 'ISSUED'
  | 'IN PROGRESS'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'COMPLETED'
  | 'CANCELED'

const productions = [
  {
    id: 1,
    type: 'NOOS Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: ScSvg,
    date: '14 AUG 2024'
  },
  {
    id: 2,
    type: 'Promotion Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'CH',
      to: 'GR',
      fromIcon: CH,
      toIcon: GR
    },
    carrier: DHLSvg,
    date: '26 APR 2025'
  },
  {
    id: 3,
    type: 'Home Textile Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: DHLSvg,
    date: '31 MAY 2023'
  },
  {
    id: 4,
    type: 'Airfryer Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'NL',
      to: 'GR',
      fromIcon: NL,
      toIcon: GR
    },
    carrier: OneSvg,
    date: '24 APR 2025'
  },
  {
    id: 5,
    type: 'Pakistan Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'GR',
      to: 'NL',
      fromIcon: GR,
      toIcon: NL
    },
    carrier: ScSvg,
    date: '26 APR 2025'
  },
  {
    id: 6,
    type: 'Bangladesh Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'FR',
      to: 'NL',
      fromIcon: FR,
      toIcon: NL
    },
    carrier: MearskSvg,
    date: '14 JUN 2025'
  },
  {
    id: 7,
    type: 'China Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'CN',
      to: 'NL',
      fromIcon: CH,
      toIcon: NL
    },
    carrier: OneSvg,
    date: '11 APR 2022'
  },
  {
    id: 8,
    type: 'Suitcases Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'NL',
      to: 'GR',
      fromIcon: NL,
      toIcon: GR
    },
    carrier: ScSvg,
    date: '14 APR 2023'
  },
  {
    id: 9,
    type: 'Candles Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: MearskSvg,
    date: '26 APR 2025'
  }
]
const avaterData = [
  `https://avatar.iran.liara.run/public/20`,
  `https://avatar.iran.liara.run/public/13`,
  `https://avatar.iran.liara.run/public/22`
]

export default function OrdersBoardView() {
  const [activeStatus, setActiveStatus] = useState<StatusType>('ISSUED')
  const router = useRouter();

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

  const handleEdit = (id: number) => {
    console.log(`Edit item ${id}`)
    // Add your edit logic here
  }

  const handleDelete = (id: number) => {
    console.log(`Delete item ${id}`)
    // Add your delete logic here
  }

  const handleView = (id: number) => {
    console.log(`View item ${id}`)
    // Add your view logic here
  }

  return (
    <div className='container mx-auto max-w-7xl rounded-xl bg-blue-50 p-4'>
      <div className='mb-6 justify-between items-center lg:flex'>
        <h2 className='mb-4 text-lg font-semibold text-[#1B2559]'>
          Production Status
        </h2>
        <div className='shipmentTabsContainer flex rounded-xl gap-1 overflow-scroll element border px-2 shadow-md lg:flex-row lg:rounded-full'>
          {(
            [
              'ISSUED',
              'IN PROGRESS',
              'CONFIRMED',
              'REJECTED',
              'COMPLETED',
              'CANCELED'
            ] as StatusType[]
          ).map(status => (
            <div key={status} className={`flex gap-1 py-1`}>
            <button
              key={status}
              // variant={activeStatus === status ? 'default' : 'outline'}
              onClick={() => setActiveStatus(status)}
              // className={`${activeStatus === status ? 'bg-[#1B2559] text-white' : ''} rounded-full border-none`}
              className={`${
                activeStatus === status
                  ? 'shipmentTabsButton text-white'
                  : 'bg-transparent text-blue-900'
              } rounded-full px-4 text-sm `}
            >
              {status}
            </button>
            {status !== 'CANCELED' ? <Image src={tabBorderSvg} alt='logo' /> : ''}
            </div>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {productions.map((production, index) => (
          <Card key={index} className='boardViewCard relative bg-white hover:cursor-pointer' onClick={()=>router.push(`/orders`, { scroll: false })}>
            <CardContent className='p-4'>
              <div className='mb-4 flex items-start justify-between'>
                <div
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(production.type)}`}
                >
                  {production.type}
                </div>
                {/* <button className="text-gray-500 hover:text-gray-700">
                  <MoreVertical className="h-5 w-5" />
                </button> */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant='ghost' size='icon' className='h-8 w-8'>
                      <MoreHorizontal className='h-4 w-4' />
                      <span className='sr-only'>Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleView(+production.id)}
                    >
                      <Eye className='mr-2 h-4 w-4' />
                      <span>View</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleEdit(+production.id)}
                    >
                      <Pencil className='mr-2 h-4 w-4' />
                      <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleDelete(+production.id)}
                    >
                      <Trash2 className='mr-2 h-4 w-4' />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs font-medium'>REFERENCE 1</div>
                  <div className='text-xs '>
                    {production.reference1}
                  </div>
                </div>
                <div className='col-span-2'>
                  <div className='mb-1 text-xs font-medium'>REFERENCE 2</div>
                  <div className='text-xs '>
                    {production.reference2}
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs font-medium'>PROMOTION</div>
                  <div className='text-xs '>
                    {production.promotion}
                  </div>
                </div>
                <div>
                  <div className='mb-1 text-xs font-medium'>RECIPIENT</div>
                  <div className='flex items-center gap-1'>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={production.recipient.fromIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {production.recipient.from}
                    </div>
                    <span className='text-gray-400'>
                      <ChevronRight size={16} />
                    </span>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={production.recipient.toIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {production.recipient.to}
                    </div>
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs font-medium'>NOOS</div>
                  <div className='text-xs'>{production.noos}</div>
                </div>
                <div>
                  <div className='mb-1 text-xs font-medium'>CARRIER</div>
                  <div className='text-xs'>
                    <Image src={production.carrier} alt='icon' />
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-between border-t pt-4'>
                <div className='flex -space-x-2'>
                  {avaterData.map((data, index) => (
                    <Avatar key={index} className='border-2 border-white'>
                      <AvatarImage src={data} />
                    </Avatar>
                  ))}
                </div>
                <div className='flex items-center text-sm text-blue-950'>
                  <Calendar className='mr-2 h-4 w-4' />
                  {production.date}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
