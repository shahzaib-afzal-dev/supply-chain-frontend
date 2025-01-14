'use client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import {
  AudioLines,
  Bell,
  ChartNoAxesGantt,
  ChevronRight,
  CirclePlus,
  Edit,
  FileDown,
  FileUp,
  Filter,
  Flag,
  MoreHorizontal,
  Plane,
  RefreshCcw,
  Search,
  Share2,
  Ship,
  Table2,
  Train
} from 'lucide-react'
import ContainerTrackingTable from './ContainerTrackingTable'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import { useState } from 'react'

type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentDashboard() {
  const [activeType, setActiveType] = useState<TransportType>('all')

  const buttons = [
    { type: 'all', label: 'All Types', icon: CirclePlus },
    { type: 'ocean', label: 'Ocean', icon: Ship },
    { type: 'rail', label: 'Rail', icon: Train },
    { type: 'air', label: 'Air', icon: Plane },
    { type: 'lcl', label: 'LCL', icon: RefreshCcw },
    { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
  ] as const
  return (
    <div>
      <Image src={MapImage3} alt='Map' className='w-full rounded-3xl'/>
      <div className='mb-4 mt-4 items-center justify-end md:flex'>
        <div className='flex flex-col gap-1 border bg-white px-2 shadow-md md:flex-row md:rounded-full'>
          {/* <Button className='rounded-full border-r bg-[#002B49] px-6'>
            <CirclePlus />
            All Types
          </Button>
          <Button className='border-x bg-white px-8 text-blue-900'>
            <Ship />
            Ocean
          </Button>
          <Button className='border-r bg-white px-8 text-blue-900'>
            <Train />
            Rail
          </Button>
          <Button className='border-r bg-white px-8 text-blue-900'>
            <Plane />
            Air
          </Button>
          <Button className='border-r bg-white px-8 text-blue-900'>
            <RefreshCcw />
            LCL
          </Button>
          <Button className='bg-white px-8 text-blue-900'>
            <ChartNoAxesGantt />
            Road
          </Button> */}
          {buttons.map(({ type, label, icon: Icon }) => (
            <Button
              key={type}
              className={`rounded-full px-6 ${
                activeType === type
                  ? 'bg-[#002B49] text-white'
                  : 'bg-white text-blue-900'
              } ${type !== 'road' ? 'border-r' : ''}`}
              onClick={() => setActiveType(type)}
            >
              <Icon className='mr-2 h-4 w-4' />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className='w-full rounded-xl bg-blue-50'>
        {/* Header */}
        <header className='flex flex-col items-center justify-between gap-1 border-b p-4 md:flex-row'>
          <div className='flex flex-col items-center gap-4 md:flex-row'>
            <div className='flex items-center gap-2'>
              <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
              <ChevronRight className='h-4 w-4 text-muted-foreground' />
            </div>
            <div className='relative flex items-center gap-2 rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='pl-5'>In Shipment - Dashboard</span>
            </div>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <input
                className='rounded-full p-2 pl-9'
                placeholder='Search by keyword'
                type='search'
              />
            </div>
          </div>
          <div className='flex flex-col items-center gap-1 md:flex-row'>
            <div className='flex gap-1'>
              <Button size='icon' variant='outline'>
                <Bell className='h-5 w-5' />
              </Button>
              <Select defaultValue='100'>
                <SelectTrigger className='w-[130px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1'>
                <SelectTrigger className='w-[100px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>1 Page</SelectItem>
                  <SelectItem value='2'>2 Page</SelectItem>
                  <SelectItem value='3'>3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-1'>
              <Button variant='outline'>
                <Filter className='mr-2 h-4 w-4' />
                Filter
              </Button>
              <Button variant='outline'>
                <Share2 className='mr-2 h-4 w-4' />
                Share
              </Button>
              <Button size='icon' variant='outline'>
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </header>

        {/* Toolbar */}
        <div className='flex flex-col items-center justify-between border-b p-4 sm:flex-row'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            <Button className='gap-2'>
              <Table2 className='h-4 w-4' />
              Select Columns
            </Button>
            {/* <div className='relative'>
            <Search className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              MultiSearch
            </Button>
          </div> */}

            <div className='flex flex-col gap-1 md:flex-row'>
              <div className='relative'>
                <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <Button variant='outline' className='pl-8'>
                  Add Shipments
                </Button>
              </div>
              <Select>
                <SelectTrigger className='w-[150px] bg-white'>
                  <SelectValue placeholder='Filter By Carrier' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Category 1</SelectItem>
                  <SelectItem value='cat2'>Category 2</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By ETA' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='brand1'>Brand 1</SelectItem>
                  <SelectItem value='brand2'>Brand 2</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By POD' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Category 1</SelectItem>
                  <SelectItem value='cat2'>Category 2</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue='us'>
                <SelectTrigger className='w-[150px] bg-white'>
                  <SelectValue>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className='flex gap-2 md:ml-auto'>
              <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
                <FileDown className='mr-2 h-4 w-4' />
                Import
              </Button>
              <Button className='bg-[#E8F5E9] text-blue-900 hover:bg-[#E8F5E9]/90'>
                <FileUp className='mr-2 h-4 w-4' />
                Export
              </Button>
            </div>
            {/* <div className='relative'>
            <FileSymlink className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-950 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              Add Shipments
            </Button>
          </div> */}
          </div>
        </div>

        <ContainerTrackingTable type={activeType}/>
      </div>
    </div>
  )
}
