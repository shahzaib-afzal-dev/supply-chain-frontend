'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  ArrowBigRight,
  ChevronRight,
  CircleCheck,
  CirclePlus,
  Eye,
  Flag,
  Kanban,
  MoreVertical,
  Pencil,
  Plane,
  RefreshCcw,
  Ship,
  TramFront,
  Trash2,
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
import DhlSvg from '@/assets/shipment/dhl.svg'
import dsvSvg from '@/assets/shipment/dsv.svg'
import UpsSvg from '@/assets/shipment/overview/forwarder/Ups.svg'
import SchSvg from '@/assets/shipment/overview/forwarder/Sch.svg'
import Image from 'next/image'
import RecipientSvg from '@/assets/shipment/overview/recipient.svg'
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import FR from '@/assets/shipment/overview/flags/FR.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import Turkishsvg from '@/assets/shipment/overview/carrier/Turkish.svg'
import EmeritsSvg from '@/assets/shipment/overview/carrier/Emerits.svg'
import QatarSvg from '@/assets/shipment/overview/carrier/Qatar.svg'
import KLMSvg from '@/assets/shipment/overview/carrier/kim.svg'
import Rail1Svg from '@/assets/shipment/overview/carrier/Rail1.svg'
import Rail2Svg from '@/assets/shipment/overview/carrier/Rail2.svg'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import SchenkerSvg from '@/assets/shipment/overview/carrier/Rail1.svg'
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
    originsvg: string
    destinationsvg: string
  }
  airWayBill: string
  carrier: string
  aircarrier:string
  railcarrier: string
  roadCarrier: string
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
      location: 'NL, Amsterdam',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'DE, Frankfurt',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'NL',
      destination: 'GR',
      originsvg: NL,
      destinationsvg: GR
    },
    carrier: ScSvg,
    aircarrier: EmeritsSvg,
    railcarrier: Rail1Svg,
    FORWARDER: DhlSvg,
    roadCarrier: DhlSvg,
    Cargo: '1 * 20 container',
    CBM: '63',
    airWayBill:'155-0796 0842'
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
      location: 'PK, Karachi',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'NL, Amsterdam',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'PK',
      destination: 'NL',
      originsvg: PK,
      destinationsvg: NL
    },
    carrier: OneSvg,
    aircarrier: QatarSvg,
    railcarrier: Rail2Svg,
    FORWARDER: UpsSvg,
    roadCarrier: dsvSvg,
    Cargo: '1 * 20 container',
    CBM: '63',
    airWayBill:'159-0755 3461'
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
      location: 'NL, Hoofddrop',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'CH',
      destination: 'NL',
      originsvg: CH,
      destinationsvg: NL
    },
    carrier: CmaSvg,
    aircarrier: EmeritsSvg,
    railcarrier: Rail1Svg,
    FORWARDER: SchSvg,
    roadCarrier: SchenkerSvg,
    Cargo: '1 * 20 container',
    CBM: '63',
    airWayBill:'155-0796 0842'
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
      location: 'NL, Amsterdam',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'FR, Paris',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'NL',
      destination: 'FR',
      originsvg: NL,
      destinationsvg: FR
    },
    carrier: MearskSvg,
    aircarrier: Turkishsvg,
    railcarrier: Rail2Svg,
    roadCarrier: DhlSvg,
    FORWARDER: dsvSvg,
    Cargo: '1 * 20 container',
    CBM: '63',
    airWayBill:'159-0755 3461'
  },
  {
    id: '5',
    reference1: 'RHB2412NM',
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
    status: 'Delivered',
    etdPol: {
      location: 'NL, Amsterdam ',
      date: 'ETD: Dec 12,2023'
    },
    etaPod: {
      location: 'PK, Karachi',
      date: 'ETA: Jan 2,2024'
    },
    recipient: {
      origin: 'NL',
      destination: 'PK',
      originsvg: NL,
      destinationsvg: PK
    },
    carrier: OneSvg,
    aircarrier: KLMSvg,
    railcarrier: Rail1Svg,
    FORWARDER: UpsSvg,
    roadCarrier: dsvSvg,
    Cargo: '1 * 20 container',
    CBM: '63',
    airWayBill:'159-0755 3461'
  },
  // Add more container data here to match the image
]
// type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road';

interface ContainerTrackingTableProps {
  type: TransportType;
}

export default function ContainerTrackingTable({type}:ContainerTrackingTableProps) {
  const router = useRouter()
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
    <div className='w-full overflow-hidden rounded-lg border h-screen md:h-full'>
      <Table>
        <TableHeader className='bg-[#002B49]'>
          <TableRow>
            <TableHead className='w-[50px]'></TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white'>
              REFERENCE 2
            </TableHead>
            <TableHead className='w-[180px] whitespace-nowrap font-medium text-white'>
              {type=='air'? 'AIR WAYBILL': 'CONTAINER Nr'}
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              {type=='air'? 'NO. OF PIECES': 'BL NUMBER'}
            </TableHead>
            <TableHead className='w-[150px] whitespace-nowrap font-medium text-white'>
              STATUS
            </TableHead>
            {/* <TableHead className="w-[150px] text-white font-medium">ETD/POL</TableHead>
            <TableHead className="w-[150px] text-white font-medium">ETA/POD</TableHead> */}
            <TableHead className='whitespace-nowrap px-6 text-white'>
              <div className='flex items-center justify-between gap-14'>
                <div className='flex items-center gap-1'>
                  {/* <Plane width={16} /> */}
                  {type=='air'?<Plane  size={16}/>:type=='ocean'?<Ship size={16}/>:type=='rail'?<TramFront size={16}/>:type=='road'?<Kanban size={16}/>:type=='all'?<CirclePlus size={16}/>:<RefreshCcw size={16}/>}
                  ATD/POL
                </div>
                <div className='flex items-center gap-1'>
                  <ArrowBigRight width={16}/>
                  ETA/POD
                </div>
              </div>
            </TableHead>
            <TableHead className='w-[200px] whitespace-nowrap font-medium text-white text-center'>
            <div className='flex  gap-2'>
              <p>RECIPIENT</p> 
              <Image src={RecipientSvg} alt='icon'/>
              </div>
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CARRIER
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              FORWARDER
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CARGO
            </TableHead>
            <TableHead className='w-[120px] whitespace-nowrap font-medium text-white'>
              CBM
            </TableHead>
            <TableHead className='w-[50px]'></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {containers.map((container, index) => (
            <TableRow
              key={container.id}
              onClick={()=>router.push('/shipments/', { scroll: false })}
              className={`hover:cursor-pointer ${index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}`}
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
                {type!=='air'?(
                  <div className='space-y-0.5'>
                  <div className='whitespace-nowrap text-sm'>
                    {container.containerNr.number}
                  </div>
                  <div className='text-xs text-gray-500'>
                    {container.containerNr.company}
                  </div>
                </div>
                ):(
                  <div>
                    {container.airWayBill}
                  </div>
                )}
                
              </TableCell>
              <TableCell className='p-2 pl-4'>
                {type!=='air'?<div className='space-y-0.5'>
                  <div className='text-sm'>{container.blNumber.id}</div>
                  <div className='text-xs text-gray-500'>
                    {container.blNumber.number}
                  </div>
                </div>:<div className='text-center'>{container.CBM}</div>}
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
                    {container.status=='Delivered'?<Progress value={100} className='h-2' />:<Progress value={80} className='h-2' />}
                    
                    <CircleCheck className='h-4' />
                  </div>
                  <div className='flex items-center justify-between text-sm text-gray-500'>
                    <span>{container.etdPol.date}</span>{' '}
                    <span>{container.etaPod.date}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className='p-2 '>
                <div className='flex items-center gap-1'>
                  <Image src={container.recipient.originsvg} alt='Nl flag' className='h-4 w-5 rounded-sm fill-current object-cover' />
                  <span className='text-sm'>{container.recipient.origin}</span>
                  <span className='text-gray-400'><ChevronRight width={16}/></span>
                  <Image src={container.recipient.destinationsvg} alt='Gr flag' className='h-4 w-5 rounded-sm fill-current object-cover' />
                  <span className='text-sm'>
                    {container.recipient.destination}
                  </span>
                </div>
              </TableCell>
              <TableCell className='whitespace-nowrap p-2 pl-7'>
                {type=='air'?(<Image
                  src={container.aircarrier}
                  alt='img'
                  className='h-8 w-12'
                />):type=='rail'?((<Image
                  src={container.railcarrier}
                  alt='img'
                  className='h-20 w-20'
                />)):type=='road'?((<Image
                  src={container.roadCarrier}
                  alt='img'
                  className='h-20 w-20'
                />)):((<Image
                  src={container.carrier}
                  alt='img'
                  className='h-8 w-12'
                />))}
                {/* <div className='flex'>
                  <Ship />
                  <span>{container.carrier}</span>
                </div> */}
              </TableCell>
              <TableCell className='whitespace-nowrap p-2 pl-6'>
                <Image src={container.FORWARDER} alt='img' className='h-6 w-14'/>
                {/* <div className='flex'>
                  <Ship />
                  <span>{container.FORWARDER}</span>
                </div> */}
              </TableCell>
              <TableCell className='whitespace-nowrap p-2 '>
                  <p>{container.Cargo}</p>
                  <p>1 * 20 Container</p>
              </TableCell>
              <TableCell className='whitespace-nowrap p-2 pl-5'>
                  <span>{container.CBM}</span>
              </TableCell>
              <TableCell className='p-2'>
                {/* <Button variant='ghost' size='icon' className='h-8 w-8'>
                  <MoreVertical className='h-4 w-4' />
                </Button> */}
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className='cursor-pointer' onClick={() => handleView(+container.id)}>
                    <Eye className="mr-2 h-4 w-4" />
                    <span>View</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className='cursor-pointer' onClick={() => handleEdit(+container.id)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className='cursor-pointer' onClick={() => handleDelete(+container.id)}>
                    <Trash2 className="mr-2 h-4 w-4" />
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
  )
}
