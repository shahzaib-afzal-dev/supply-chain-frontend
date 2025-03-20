'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  ArrowBigRight,
  ChartNoAxesGantt,
  ChevronRight,
  CircleCheck,
  CirclePlus,
  Eye,
  Flag,
  MoreVertical,
  Plane,
  RefreshCcw,
  Ship,
  Train,
  Pencil,
  Trash2,
  TramFront,
  Kanban,
  Container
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
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import RecipientSvg from '@/assets/shipment/overview/recipient.svg'
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import HapagSvg from '@/assets/shipment/overview/carrier/Hapag.svg'
import Turkishsvg from '@/assets/shipment/overview/carrier/Turkish.svg'
import EmeritsSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Qatar.svg'
import KLMSvg from '@/assets/shipment/overview/carrier/kim.svg'
import Rail1Svg from '@/assets/shipment/overview/carrier/Rail1.svg'
import Rail2Svg from '@/assets/shipment/overview/carrier/Rail2.svg'
import DHLSvg from '@/assets/shipment/dhl.svg'
import dsvSvg from '@/assets/shipment/dsv.svg'
import SchenkerSvg from '@/assets/shipment/overview/carrier/Rail1.svg'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

import { useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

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
    originsvg: string
    destinationsvg: string
  }
  carrier: string
  aircarrier: string
  railcarrier: string
  roadcarrier: string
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
      number: 'CT: CMAU4270001',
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
      destination: 'GR',
      originsvg: NL,
      destinationsvg: GR
    },
    carrier: ScSvg,
    aircarrier: Turkishsvg,
    railcarrier: Rail1Svg,
    roadcarrier:DHLSvg,
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '280'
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
      number: 'CT: BMUU420745',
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
      origin: 'Pk',
      destination: 'NL',
      originsvg: PK,
      destinationsvg: NL
    },
    carrier: OneSvg,
    aircarrier: EmeritsSvg,
    railcarrier: Rail2Svg,
    roadcarrier:dsvSvg,
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '356'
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
      number: 'CT: BMUU420745',
      company: 'Maersk'
    },
    blNumber: {
      id: 'EGLV134520',
      number: '29539'
    },
    status: 'In Transit',
    etdPol: {
      location: 'CN, Shanghai',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'NL Rotterdam',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'CH',
      destination: 'NL',
      originsvg: CH,
      destinationsvg: NL
    },
    carrier: CmaSvg,
    aircarrier: QatarSvg,
    railcarrier: Rail1Svg,
    roadcarrier:SchenkerSvg,
    FORWARDER: 'DHL',
    Cargo: '1 * 20 container',
    CBM: '243'
  },
  {
    id: '4',
    reference1: 'RHB2412NL',
    reference2: {
      etd: 'ETD 30-05-2024 NAC',
      code: '52072 XPR-0108-0063',
      description: 'Knee Pillow Arthrs + WhiteX'
    },
    containerNr: {
      number: 'CT: CMAU4270001',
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
      destination: 'GR',
      originsvg: NL,
      destinationsvg: GR
    },
    carrier: HapagSvg,
    railcarrier: Rail2Svg,
    roadcarrier:DHLSvg,
    FORWARDER: 'DHL',
    aircarrier: KLMSvg,
    Cargo: '1 * 20 container',
    CBM: '243'
  }
  // Add more container data here to match the image
]
interface TransportButtonsProps {
  activeTransport: 'all' | 'ocean' | 'rail' | 'air' | 'road'
}
type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentSmallTable({
  activeTransport
}: TransportButtonsProps) {
  const router = useRouter()

  const getButtonClass = (type: string) => {
    return type === activeTransport
      ? 'bg-[#002B49] text-white rounded-full'
      : 'bg-white text-blue-900 '
  }
  console.log(getButtonClass)
  const [activeType, setActiveType] = useState<TransportType>(activeTransport)
  const [isClicked, setIsClicked] = useState(false)

  const handleViewDetail = () => {
    setIsClicked(true)
    router.push('/shipments/dashboard/details', { scroll: false })
  }

  const getButtonClass2 = (isEyeButton: boolean) => {
    if (isClicked) {
      return isEyeButton ? 'bg-white text-[#1a4971]' : 'bg-[#1a4971] text-white'
    }
    return isEyeButton ? 'bg-[#002B49] text-white' : 'bg-white text-blue-900'
  }

  const buttons = [
    { type: 'all', label: 'All Types', icon: CirclePlus },
    { type: 'ocean', label: 'Ocean', icon: Ship },
    { type: 'rail', label: 'Rail', icon: Train },
    { type: 'air', label: 'Air', icon: Plane },
    { type: 'lcl', label: 'LCL', icon: RefreshCcw },
    { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
  ] as const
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
    <div className='mb-12'>
      <div className='mb-4 mt-4 items-center justify-between md:flex'>
        <div className='flex flex-col gap-1 border bg-white px-2 shadow-md md:flex-row md:rounded-full'>
          <Button className={`rounded-full ${getButtonClass2(true)} px-6`}>
            <Eye />
          </Button>
          <Button
            className={`rounded-full ${getButtonClass2(false)} px-4`}
            onClick={handleViewDetail}
          >
            View Detail
          </Button>
        </div>
        <div className='element flex gap-1 overflow-scroll border shipmentTabsContainer px-2 shadow-md md:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}> {/*px-1 py-1 ${type !== 'road' ? 'border-r border-gray-400' : ''} */}
            <Button
              key={type}
              className={`rounded-full px-4 ${
                activeType === type
                  ? 'shipmentTabsButton text-white'
                  : 'bg-transparent text-blue-900'
              }  `}
              onClick={() => setActiveType(type)}
            >
              <Icon className='mr-2 h-4 w-4' />
              {label}
            </Button>
            {
              type !=='road'? <Image src={tabBorderSvg} alt='logo'/>: ''
            }
            </div>
          ))}
        </div>
      </div>

      <div className='w-full overflow-hidden rounded-lg border'>
        <Table>
          <TableHeader className='bg-[#002B49]'>
            <TableRow>
              <TableHead className='h-16 w-[50px] rounded-l-3xl'></TableHead>
              <TableHead className='w-[110px] whitespace-nowrap font-medium text-white'>
                REFERENCE 1
              </TableHead>
              <TableHead className='w-[200px] whitespace-nowrap font-medium text-white'>
                REFERENCE 2
              </TableHead>
              <TableHead className='w-[180px] whitespace-nowrap font-medium text-white'>
                {activeType == 'air' ? (
                  'AIR WAYBILL'
                ) : (
                  <div className='-ml-3 flex items-center gap-1'>
                    <Container size={16} /> CONTAINER Nr{' '}
                  </div>
                )}
              </TableHead>
              <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
                {activeType == 'air' ? 'NO. OF PIECES' : 'BL NUMBER'}
              </TableHead>
              <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
                STATUS
              </TableHead>
              {/* <TableHead className="w-[150px] text-white font-medium">ETD/POL</TableHead>
            <TableHead className="w-[150px] text-white font-medium">ETA/POD</TableHead> */}
              <TableHead className='whitespace-nowrap px-6 text-white'>
                <div className='flex items-center justify-between gap-6'>
                  <div className='flex items-center gap-1'>
                    {activeType == 'air' ? (
                      <Plane />
                    ) : activeType == 'ocean' ? (
                      <Ship />
                    ) : activeType == 'rail' ? (
                      <TramFront />
                    ) : activeType == 'road' ? (
                      <Kanban />
                    ) : (
                      <CirclePlus />
                    )}
                    ATD/POL
                  </div>
                  <div className='flex items-center gap-1'>
                    <ArrowBigRight />
                    ETA/POD
                  </div>
                </div>
              </TableHead>
              <TableHead className='w-[200px] whitespace-nowrap text-center font-medium text-white'>
                <div className='flex gap-2'>
                  <p>RECIPIENT</p>
                  <Image src={RecipientSvg} alt='icon' />
                </div>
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
                className={index % 2 === 0 ? 'bg-[#fff1f6] hover:cursor-pointer' : 'bg-[#f0f7ff] hover:cursor-pointer'}
                onClick={() =>
                  router.push(`/shipments`, { scroll: false }) }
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
                  {activeType!=='air'?(
                    <div className='space-y-0.5'>
                    <div className='whitespace-nowrap text-sm'>
                      {container.containerNr.number}
                    </div>
                    <div className='text-xs text-gray-500'>
                      {container.containerNr.company}
                    </div>
                  </div>
                  ):(
                    <div>155-0796 0842</div>
                  )}
                  
                </TableCell>
                <TableCell className='p-2'>
                  {/* <div className='space-y-0.5'>
                  <div className='text-sm'>{container.blNumber.id}</div>
                  <div className='text-xs text-gray-500'>
                    {container.blNumber.number}
                  </div>
                </div> */}
                  {activeType !== 'air' ? (
                    <div className='space-y-0.5'>
                      <div className='text-sm'>{container.blNumber.id}</div>
                      <div className='text-xs text-gray-500'>
                        {container.blNumber.number}
                      </div>
                    </div>
                  ) : (
                    <div className='text-center'>{container.CBM}</div>
                  )}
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
                      <Progress
                        value={container.status == 'Delivered' ? 100 : 80}
                        className='h-2'
                      />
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
                    <Image
                      src={container.recipient.originsvg}
                      alt='Nl flag'
                      className='h-4 w-5 rounded-sm fill-current object-cover'
                    />
                    <span className='text-sm'>
                      {container.recipient.origin}
                    </span>
                    <span className='text-gray-400'>
                      <ChevronRight width={16} />
                    </span>
                    <Image
                      src={container.recipient.destinationsvg}
                      alt='Gr flag'
                      className='h-4 w-5 rounded-sm fill-current object-cover'
                    />
                    <span className='text-sm'>
                      {container.recipient.destination}
                    </span>
                  </div>
                </TableCell>
                <TableCell className='whitespace-nowrap p-2 pl-7'>
                  {activeType == 'air' ? (
                    <Image
                      src={container.aircarrier}
                      alt='img'
                      className='h-8 w-12'
                    />
                  ) : activeType == 'rail' ? (
                    <Image
                      src={container.railcarrier}
                      alt='img'
                      className='h-20 w-20'
                    />
                  ) : activeType=='road'?(
                    <Image
                      src={container.roadcarrier}
                      alt='img'
                      className='h-20 w-20'
                    />
                  ):(
                    <Image
                      src={container.carrier}
                      alt='img'
                      className='h-8 w-12'
                    />
                  )}
                  {/* <div className='flex'>
                  <Ship />
                  <span>{container.carrier}</span>
                </div> */}
                </TableCell>

                <TableCell className='p-2'>
                  {/* <Button variant='ghost' size='icon' className='h-8 w-8'>
                  <MoreVertical className='h-4 w-4' />
                </Button> */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon' className='h-8 w-8'>
                        <MoreVertical className='h-4 w-4' />
                        <span className='sr-only'>Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleView(+container.id)}
                      >
                        <Eye className='mr-2 h-4 w-4' />
                        <span>View</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleEdit(+container.id)}
                      >
                        <Pencil className='mr-2 h-4 w-4' />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleDelete(+container.id)}
                      >
                        <Trash2 className='mr-2 h-4 w-4' />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
