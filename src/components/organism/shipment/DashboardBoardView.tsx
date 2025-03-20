'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import {
  Calendar,
  Ship,
  Train,
  Plane,
  Truck,
  Package2,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  MoreHorizontal,
  CirclePlus,
  RefreshCcw,
  ChartNoAxesGantt
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import KimSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

type ShipmentType = 'ALL' | 'OCEAN' | 'RAIL' | 'AIR' | 'LCL' | 'ROAD'

const avaterData = [
  `https://avatar.iran.liara.run/public/20`,
  `https://avatar.iran.liara.run/public/13`,
  `https://avatar.iran.liara.run/public/22`
]

const buttons = [
  { type: 'ALL', label: 'All Types', icon: CirclePlus },
  { type: 'OCEAN', label: 'OCEAN', icon: Ship },
  { type: 'RAIL', label: 'RAIL', icon: Train },
  { type: 'AIR', label: 'AIR', icon: Plane },
  { type: 'LCL', label: 'LCL', icon: RefreshCcw },
  { type: 'ROAD', label: 'ROAD', icon: ChartNoAxesGantt }
] as const
// type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

const shipments = [
  {
    id: 1,
    type: 'ALL',
    icon: Package2,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'In Transit',
    containerNr: 'CT-CMAU4270001',
    blNumber: 'DNB704430',
    recipient: {
      from: 'NL',
      to: 'GR',
      fromIcon: NL,
      toIcon: GR
    },
    carrier: OneSvg,
    date: '14 AUG 2024'
  },
  {
    id: 2,
    type: 'OCEAN',
    icon: Ship,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'Delivered',
    containerNr: 'CT-CMAU4270001',
    blNumber: 'DNB704430',
    recipient: {
      from: 'CH',
      to: 'NL',
      fromIcon: CH,
      toIcon: NL
    },
    carrier: ScSvg,
    date: '26 APR 2025'
  },
  {
    id: 3,
    type: 'RAIL',
    icon: Train,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'Delivered',
    containerNr: 'CT-CMAU4270001',
    blNumber: 'DNB704430',
    recipient: {
      from: 'GR',
      to: 'NL',
      fromIcon: GR,
      toIcon: NL
    },
    carrier: KimSvg,
    date: '31 MAY 2023'
  },
  {
    id: 4,
    type: 'AIR',
    icon: Plane,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'Delivered',
    containerNr: 'CMAU4270001',
    pieces: '235',
    recipient: {
      from: 'NL',
      to: 'PK',
      fromIcon: NL,
      toIcon: PK
    },
    carrier: QatarSvg,
    date: '14 AUG 2024'
  },
  {
    id: 5,
    type: 'LCL',
    icon: Package2,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'In Transit',
    containerNr: 'CT-CMAU4270001',
    blNumber: 'DNB704430',
    recipient: {
      from: 'PK',
      to: 'GR',
      fromIcon: PK,
      toIcon: GR
    },
    carrier: ScSvg,
    date: '26 APR 2025'
  },
  {
    id: 6,
    type: 'ROAD',
    icon: Truck,
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC',
    reference3: 'D2072 XPR-0108-0063',
    status: 'Delivered',
    containerNr: 'CT-CMAU4270001',
    blNumber: 'DNB704430',
    recipient: {
      from: 'CH',
      to: 'GR',
      fromIcon: CH,
      toIcon: GR
    },
    carrier: OneSvg,
    date: '31 MAY 2023'
  }
]

export default function DashboardBoardView() {
  const router = useRouter()
  const [activeType, setActiveType] = useState<ShipmentType>('ALL')

  const filteredShipments =
    activeType === 'ALL'
      ? shipments
      : shipments.filter(shipment => shipment.type === activeType)

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'ALL':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'OCEAN':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'RAIL':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'AIR':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'LCL':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'ROAD':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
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
      <div className='mb-6 justify-between items-center rounded-full lg:flex'>
        <h2 className='mb-4 text-lg font-semibold text-[#1B2559]'>
          Shipment Status
        </h2>
        {/* <div className='flex flex-wrap gap-2 rounded-lg bg-white p-1 shadow-lg md:rounded-full'>
          <Button
            variant={activeType === 'ALL' ? 'default' : 'outline'}
            onClick={() => setActiveType('ALL')}
            className='flex items-center gap-2 rounded-full border-r border-none'
          >
            <Package2 className='h-4 w-4' />
            ALL TYPES
          </Button>
          <Button
            variant={activeType === 'OCEAN' ? 'default' : 'outline'}
            onClick={() => setActiveType('OCEAN')}
            className='flex items-center gap-2 rounded-full border-none'
          >
            <Ship className='h-4 w-4' />
            OCEAN
          </Button>
          <Button
            variant={activeType === 'RAIL' ? 'default' : 'outline'}
            onClick={() => setActiveType('RAIL')}
            className='flex items-center gap-2 rounded-full border-none'
          >
            <Train className='h-4 w-4' />
            RAIL
          </Button>
          <Button
            variant={activeType === 'AIR' ? 'default' : 'outline'}
            onClick={() => setActiveType('AIR')}
            className='flex items-center gap-2 rounded-full border-none'
          >
            <Plane className='h-4 w-4' />
            AIR
          </Button>
          <Button
            variant={activeType === 'LCL' ? 'default' : 'outline'}
            onClick={() => setActiveType('LCL')}
            className='flex items-center gap-2 rounded-full border-none'
          >
            <Package2 className='h-4 w-4' />
            LCL
          </Button>
          <Button
            variant={activeType === 'ROAD' ? 'default' : 'outline'}
            onClick={() => setActiveType('ROAD')}
            className='flex items-center gap-2 rounded-full border-none'
          >
            <Truck className='h-4 w-4' />
            ROAD
          </Button>
        </div> */}
        <div className='element shipmentTabsContainer mb-4 rounded-xl flex gap-1 overflow-scroll border px-2 shadow-md lg:flex-row lg:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${
                  activeType === type
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                } ${type !== 'ROAD' ? 'border-r' : ''}`}
                onClick={() => setActiveType(type)}
              >
                <Icon className='mr-2 h-4 w-4' />
                {label}
              </Button>
              {type !== 'ROAD' ? <Image src={tabBorderSvg} alt='logo' /> : ''}
            </div>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {filteredShipments.map((shipment, index) => (
          <Card
            key={index}
            className='boardViewCard relative bg-white hover:cursor-pointer'
            onClick={() => router.push('/shipments/', { scroll: false })}
          >
            <CardContent className='p-4'>
              <div className='mb-4 flex items-start justify-between'>
                <div
                  className={`flex gap-2 rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(shipment.type)}`}
                >
                  <shipment.icon className='h-4 w-4' />
                  {shipment.type === 'ALL' ? 'ALL Types' : shipment.type}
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
                      onClick={() => handleView(+shipment.id)}
                    >
                      <Eye className='mr-2 h-4 w-4' />
                      <span>View</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleEdit(+shipment.id)}
                    >
                      <Pencil className='mr-2 h-4 w-4' />
                      <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleDelete(+shipment.id)}
                    >
                      <Trash2 className='mr-2 h-4 w-4' />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs font-semibold'>REFERENCE 1</div>
                  <div className='text-xs'>{shipment.reference1}</div>
                </div>
                <div>
                  <div className='mb-1 text-xs font-semibold'>REFERENCE 2</div>
                  <div className='text-xs'>{shipment.reference2}</div>
                </div>
                <div>
                  <div className='mb-1 text-xs font-semibold'>STATUS</div>
                  <div className='flex flex-col text-xs'>
                    <span
                      className={`w-fit whitespace-nowrap rounded-full px-2 py-1 text-xs ${
                        shipment.status === 'In Transit'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-green-100 text-green-600'
                      }`}
                    >
                      • {shipment.status}
                    </span>
                    <div className='text-center text-xs'>Delivered At Font</div>
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                {/* <div className="col-span-2">
                  <div className="text-xs text-gray-500 mb-1">REFERENCE 3</div>
                  <div className="text-sm font-medium">{shipment.reference3}</div>
                </div> */}
                <div>
                  <div className='mb-1 text-xs font-semibold'>
                    {shipment.type === 'AIR' ? 'AIR WAYBILL' : 'CONTAINER Nr'}
                  </div>
                  <div className='text-xs'>{shipment.containerNr}</div>
                </div>
                <div className='col-span-2'>
                  <div className='mb-1 text-xs font-semibold'>RECIPIENT</div>
                  <div className='flex items-center gap-1'>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={shipment.recipient.fromIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {shipment.recipient.from}
                    </div>
                    <span className='text-gray-400'>
                      <ChevronRight size={16} />
                    </span>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={shipment.recipient.toIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {shipment.recipient.to}
                    </div>
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs font-semibold'>
                    {shipment.type === 'AIR' ? 'NO. OF PIECES' : 'BL NUMBER'}
                  </div>
                  <div className='text-xs'>
                    {shipment.blNumber || shipment.pieces}
                  </div>
                </div>
                <div className='mb-4 grid grid-cols-3 gap-2'>
                  <div>
                    <div className='mb-1 text-xs font-semibold'>CARRIER</div>
                    <div className='text-xs'>
                      <Image
                        src={shipment.carrier}
                        className='w-12'
                        alt='carrier'
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-between border-t pt-4'>
                <div className='flex -space-x-2'>
                  {avaterData.map((data, index) => (
                    <Avatar key={index} className='border-2 border-white'>
                      <AvatarImage src={data} />
                      {/* <Image src={data} alt="s"/> */}
                    </Avatar>
                  ))}
                </div>
                <div className='flex items-center text-sm text-[#4B57B9]'>
                  <Calendar className='mr-2 h-4 w-4' />
                  {shipment.date}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
