'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  ArrowBigRight,
  ChartNoAxesGantt,
  CircleCheck,
  CirclePlus,
  Eye,
  Flag,
  MoreVertical,
  Plane,
  RefreshCcw,
  Ship,
  Train,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'
import dsvSvg from '@/assets/shipment/dsv.svg'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface ContainerData {
  id: string
  reference1: string
  reference2: {
    etd: string
    code: string
    description: string
  }
  containerNr: {
    number: string
    company: string
  }
  blNumber: {
    id: string
    number: string
  }
  status: 'Delivered' | 'In Transit' | 'Arrived'
  etdPol: {
    location: string
    date: string
  }
  etaPod: {
    location: string
    date: string
  }
  recipient: {
    origin: string
    destination: string
  }
  carrier: string
  FORWARDER: string
  Cargo: string
  CBM: string
}

const containers: ContainerData[] = [
  {
    id: '1',
    reference1: 'RHB2412NL',
    reference2: {
      etd: 'ETD 30-05-2024 NAC',
      code: '52072 XPR-0108-0063',
      description: 'Knee Pillow Arthrs + WhiteX'
    },
    containerNr: {
      number: 'GT: CMAU4270001',
      company: 'MSC'
    },
    blNumber: {
      id: 'ONEYSHAE30',
      number: '796600'
    },
    status: 'Delivered',
    etdPol: {
      location: 'NL Rotterdam',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'DE Frankfurt',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'NL',
      destination: 'GR'
    },
    carrier: 'msc',
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '63'
  },
  {
    id: '2',
    reference1: 'RHB2412NL',
    reference2: {
      etd: 'ETD 30-05-2024 NAC',
      code: '52072 XPR-0108-0063',
      description: 'Knee Pillow Arthrs + WhiteX'
    },
    containerNr: {
      number: 'GT: BMUU420745',
      company: 'Maersk'
    },
    blNumber: {
      id: 'EGLV134520',
      number: '29539'
    },
    status: 'In Transit',
    etdPol: {
      location: 'PK Karachi',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'NL Rotterdam',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'PK',
      destination: 'NL'
    },
    carrier: 'maersk',
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '63'
  },
  {
    id: '3',
    reference1: 'RHB2412NL',
    reference2: {
      etd: 'ETD 30-05-2024 NAC',
      code: '52072 XPR-0108-0063',
      description: 'Knee Pillow Arthrs + WhiteX'
    },
    containerNr: {
      number: 'GT: BMUU420745',
      company: 'Maersk'
    },
    blNumber: {
      id: 'EGLV134520',
      number: '29539'
    },
    status: 'In Transit',
    etdPol: {
      location: 'PK Karachi',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'NL Rotterdam',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'PK',
      destination: 'NL'
    },
    carrier: 'maersk',
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '63'
  },
//   {
//     id: '4',
//     reference1: 'RHB2412NL',
//     reference2: {
//       etd: 'ETD 30-05-2024 NAC',
//       code: '52072 XPR-0108-0063',
//       description: 'Knee Pillow Arthrs + WhiteX'
//     },
//     containerNr: {
//       number: 'GT: CMAU4270001',
//       company: 'MSC'
//     },
//     blNumber: {
//       id: 'ONEYSHAE30',
//       number: '796600'
//     },
//     status: 'Delivered',
//     etdPol: {
//       location: 'NL Rotterdam',
//       date: 'ETD: Dec 12,2023'
//     },
//     etaPod: {
//       location: 'DE Frankfurt',
//       date: 'ETA: Jan 2,2024'
//     },
//     recipient: {
//       origin: 'NL',
//       destination: 'GR'
//     },
//     carrier: 'msc',
//     FORWARDER: 'DHL',
//     Cargo: '1 * 20 container',
//     CBM: '63'
//   },
  // Add more container data here to match the image
]
interface TransportButtonsProps {
    activeTransport: 'ocean' | 'rail' | 'air' | 'road'
  }

export default function ShipmentSmallTable({ activeTransport }: TransportButtonsProps) {
    const router = useRouter();

    const getButtonClass = (type: string) => {
        return type === activeTransport 
          ? 'bg-[#002B49] text-white rounded-full' 
          : 'bg-white text-blue-900 '
      }
  return (
    <div className='mb-12'>
    <div className='mb-4 items-center justify-between mt-4 md:flex'>
        <div className='flex flex-col gap-1 border bg-white px-2 md:flex-row md:rounded-full shadow-md'>
        <Button className='rounded-full  bg-[#002B49] px-6'>
            <Eye />      
          </Button>
          <Button className='bg-white px-4 text-blue-900' onClick={()=>router.push('/shipments/dashboard/details', { scroll: false })}>
            View Detail
          </Button>
        </div>
        <div className='flex flex-col gap-1 border bg-white px-2 md:flex-row md:rounded-full shadow-md'>
          <Button className=' bg-white text-blue-900 px-6'>
            <CirclePlus />
            All Types
          </Button>
          <Button className={`border-x px-8 ${getButtonClass('ocean')}`}>
            <Ship />
            Ocean
          </Button>
          <Button className={`border-r px-8 ${getButtonClass('rail')}`}>
            <Train />
            Rail
          </Button>
          <Button className={`border-r px-8 ${getButtonClass('air')}`}>
            <Plane />
            Air
          </Button>
          <Button className='border-r bg-white px-8 text-blue-900'>
            <RefreshCcw />
            LCL
          </Button>
          <Button className={` px-8 ${getButtonClass('road')}`}>
            <ChartNoAxesGantt />
            Road
          </Button>
        </div>
      </div>
      
    <div className='w-full overflow-hidden rounded-lg border'>
      <Table>
        <TableHeader className='bg-[#002B49]'>
          <TableRow>
            <TableHead className='w-[50px] h-16 rounded-l-3xl'></TableHead>
            <TableHead className='w-[110px] whitespace-nowrap font-medium text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white'>
              REFERENCE 2
            </TableHead>
            <TableHead className='w-[180px] whitespace-nowrap font-medium text-white'>
              CONTAINER Nr
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              BL NUMBER
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              STATUS
            </TableHead>
            {/* <TableHead className="w-[150px] text-white font-medium">ETD/POL</TableHead>
            <TableHead className="w-[150px] text-white font-medium">ETA/POD</TableHead> */}
            <TableHead className='whitespace-nowrap px-6 text-white'>
              <div className='flex items-center justify-between gap-6'>
                <div className='flex items-center gap-1'>
                  <Plane />
                  ATD/POL
                </div>
                <div className='flex items-center gap-1'>
                  <ArrowBigRight />
                  ETA/POD
                </div>
              </div>
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white text-center'>
              RECIPIENT ↑
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CARRIER
            </TableHead>
            <TableHead className='w-[50px] rounded-r-3xl'></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {containers.map((container, index) => (
            <TableRow
              key={container.id}
              className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
            >
              <TableCell className='p-2'>
                <Checkbox className='rounded-sm' />
              </TableCell>
              <TableCell className='p-2'>
                <div className='flex items-center'>
                  <span className='pl-2 text-sm font-medium'>
                    {container.reference1}
                  </span>
                  {/* <div className="w-1.5 h-1.5 rounded-full bg-blue-600 "></div> */}
                </div>
              </TableCell>
              <TableCell className='p-2'>
                <div className='space-y-0.5'>
                  <div className='text-sm'>{container.reference2.etd}</div>
                  <div className='text-xs text-gray-500'>
                    {container.reference2.code}
                  </div>
                  <div className='whitespace-nowrap text-xs text-gray-500'>
                    {container.reference2.description}
                  </div>
                </div>
              </TableCell>
              <TableCell className='p-2'>
                <div className='space-y-0.5'>
                  <div className='whitespace-nowrap text-sm'>
                    {container.containerNr.number}
                  </div>
                  <div className='text-xs text-gray-500'>
                    {container.containerNr.company}
                  </div>
                </div>
              </TableCell>
              <TableCell className='p-2'>
                <div className='space-y-0.5'>
                  <div className='text-sm'>{container.blNumber.id}</div>
                  <div className='text-xs text-gray-500'>
                    {container.blNumber.number}
                  </div>
                </div>
              </TableCell>
              <TableCell className='p-2'>
                <div className='space-y-1'>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      container.status === 'Delivered'
                        ? 'bg-[#E6FFF2] text-green-700'
                        : container.status === 'In Transit'
                          ? 'bg-[#FFF4E5] text-orange-700'
                          : 'bg-[#E3F2FD] text-blue-700'
                    }`}
                  >
                    • {container.status}
                  </span>
                  <div className='whitespace-nowrap text-xs text-gray-500'>
                    5 AUG-Delivered At Font
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className='space-y-1'>
                  <div className='flex items-center justify-between font-medium'>
                    <span>{container.etdPol.location}</span>{' '}
                    <span>{container.etaPod.location}</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-4 fill-current text-[#012F53]' />
                    <Progress value={80} className='h-2' />
                    <CircleCheck className='h-4' />
                  </div>
                  <div className='flex items-center justify-between text-sm text-gray-500'>
                    <span>{container.etdPol.date}</span>{' '}
                    <span>{container.etaPod.date}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className='p-2'>
                <div className='flex items-center gap-1'>
                  <Flag className='h-4 w-5 rounded-sm fill-current object-cover' />
                  <span className='text-sm'>{container.recipient.origin}</span>
                  <span className='text-gray-400'>→</span>
                  <Flag className='h-4 w-5 rounded-sm fill-current object-cover' />
                  <span className='text-sm'>
                    {container.recipient.destination}
                  </span>
                </div>
              </TableCell>
              <TableCell className='whitespace-nowrap p-2 pl-7'>
                <Image
                  src={dsvSvg}
                  alt='img'
                />
                {/* <div className='flex'>
                  <Ship />
                  <span>{container.carrier}</span>
                </div> */}
              </TableCell>
              
              <TableCell className='p-2'>
                <Button variant='ghost' size='icon' className='h-8 w-8'>
                  <MoreVertical className='h-4 w-4' />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
    </div>
  )
}
