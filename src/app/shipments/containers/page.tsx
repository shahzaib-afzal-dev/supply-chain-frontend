import {
  Search,
  Plus,
  MoreVertical,
  FileInput,
  Container,
  Clock,
  Ship,
  ArrowBigRight,
  Hourglass,
  CircleCheck,
  Flag,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'

interface Container {
  id: string
  number: string
  status: 'In Transit' | 'On Time' | 'Delivered'
  delay?: string
  origin: {
    port: string
    date: string
  }
  destination: {
    port: string
    date: string
  }
  lastUpdate: string
}

const containers: Container[] = [
  {
    id: '1',
    number: 'CT: CMAU4270001',
    status: 'In Transit',
    origin: {
      port: 'PK, Karachi',
      date: 'ATD: Dec 12,2023'
    },
    destination: {
      port: 'US, Los Angeles',
      date: 'ETA: Jan 2,2024'
    },
    lastUpdate: 'Jun 4, 2020'
  },
  {
    id: '2',
    number: 'CT: BMOU4420745',
    status: 'On Time',
    origin: {
      port: 'US, New York',
      date: 'ATD: Dec 12,2023'
    },
    destination: {
      port: 'IND, Mumbai',
      date: 'ETA: Jan 2,2024'
    },
    lastUpdate: 'Jun 4, 2020'
  },
  {
    id: '3',
    number: 'CT: BMOU4420745',
    status: 'In Transit',
    origin: {
      port: 'US, New York',
      date: 'ATD: Dec 12,2023'
    },
    destination: {
      port: 'IND, Mumbai',
      date: 'ETA: Jan 2,2024'
    },
    lastUpdate: 'Jun 4, 2020'
  },
  {
    id: '4',
    number: 'CT: BMOU4420745',
    status: 'In Transit',
    origin: {
      port: 'US, New York',
      date: 'ATD: Dec 12,2023'
    },
    destination: {
      port: 'IND, Mumbai',
      date: 'ETA: Jan 2,2024'
    },
    lastUpdate: 'Jun 4, 2020'
  }
  // Add more container data as needed
]

export default function ContainerTracking() {
  return (
    <div className='space-y-6 p-6'>
      <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
        <h1 className='text-2xl font-semibold text-blue-900'>Containers Item</h1>
        <Button className='rounded-full px-6'>
          <Plus className='mr-2 h-4 w-4 rounded-full border' />
          Track a container
        </Button>
      </div>

      <div className='sideBar flex flex-col gap-10 rounded-2xl p-4 md:flex-row md:items-center md:justify-between'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-500' />
          <input
            type='text'
            placeholder='Search Container'
            className='w-full rounded-full border py-2 pl-10 pr-4'
          />
        </div>
        <div className='flex flex-col gap-6 md:flex-row md:gap-10'>
          <Select>
            <SelectTrigger className='w-full md:w-[200px]'>
              <SelectValue placeholder='Filter By Carrier' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Carriers</SelectItem>
              <SelectItem value='maersk'>Maersk</SelectItem>
              <SelectItem value='msc'>MSC</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className='w-full md:w-[200px]'>
              <SelectValue placeholder='Filter By ETA' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All ETAs</SelectItem>
              <SelectItem value='week'>This Week</SelectItem>
              <SelectItem value='month'>This Month</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className='w-full md:w-[200px]'>
              <SelectValue placeholder='Filter By POD' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All PODs</SelectItem>
              <SelectItem value='la'>Los Angeles</SelectItem>
              <SelectItem value='ny'>New York</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          variant='outline'
          className='flex w-full justify-between bg-green-200 md:w-auto'
        >
          <FileInput className='h-4 w-4' />
          Export Container
        </Button>
      </div>

      <div className='rounded-lg'>
        <Table>
          <TableHeader>
            <TableRow className='sideBar hover:cursor-pointer hover:bg-slate-800'>
              <TableHead className='rounded-tl-2xl py-6 text-white'>
                <div className='flex items-center gap-2'>
                  <Container />
                  Container N
                </div>
              </TableHead>
              <TableHead className='text-white py-6'>
                  Reference 1
              </TableHead>
              <TableHead className='text-white py-6 text-center'>
                  Reference 2
              </TableHead>
              <TableHead className='text-white py-6 text-center'>
                  BL Number
              </TableHead>
              <TableHead className='text-white py-6'>
                <div className='flex items-center gap-2 justify-center'>
                  <Clock />
                  Status
                </div>
              </TableHead>
              <TableHead className='flex items-center justify-between gap-8 py-9  text-white'>
                <div className='flex items-center gap-2'>
                  <Ship />
                  ATD/POL
                </div>
                <div className='flex items-center gap-2'>
                  <ArrowBigRight />
                  ETA/POD
                </div>
              </TableHead>
              {/* <TableHead className='text-white'><div className='flex gap-2 items-center'><ArrowBigRight />ETA/POD</div></TableHead> */}
              <TableHead className='text-white'>
                <div className='flex items-center justify-center gap-2'>
                  <Hourglass className='h-5' />
                  Last Update
                </div>
              </TableHead>
              <TableHead className='w-[50px] rounded-tr-2xl'></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {containers.map(container => (
              <TableRow
                key={container.id}
                className='bg-white hover:cursor-pointer hover:bg-gray-100 text-center'
              >
                <TableCell className='font-medium'>
                  {container.number}
                </TableCell>
                <TableCell>RHB2412NL45</TableCell>
                <TableCell className='text-center '>ETD 30-05-2024 NAC 92072 XPR-0108-0063 Knee Pillow Anthra  WhiteX </TableCell>
                <TableCell>ONEYSHAE30 796600</TableCell>
                {/* <TableCell>
                    <div className='flex items-center gap-2'>
                      <div
                        className={`h-2 w-2 rounded-full ${
                          container.status === 'In Transit'
                            ? 'bg-green-500'
                            : container.status === 'On Time'
                              ? 'bg-yellow-500'
                              : 'bg-blue-500'
                        }`}
                      />
                      <span>{container.status}</span>
                      {container.delay && (
                        <span className='text-sm text-yellow-600'>
                          {container.delay}
                        </span>
                      )}
                  </div>
                </TableCell> */}
                <TableCell>
                  <div className='flex w-44  justify-between '>
                    <span className='bg-green-200 rounded-sm p-2 flex items-center gap-1'><Clock className='w-3 h-3'/>In Transit</span>
                    <span className='bg-pink-200 rounded-sm p-2'>On Time</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className='space-y-1'>
                    <div className='flex items-center justify-between font-medium'>
                      <span>{container.origin.port}</span>{' '}
                      <span>{container.destination.port}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 fill-current text-[#012F53]' />
                      <Progress value={80} className='h-2' />
                      <CircleCheck className='h-4' />
                    </div>
                    <div className='flex items-center justify-between text-sm text-gray-500'>
                      <span>{container.origin.date}</span>{' '}
                      <span>{container.destination.date}</span>
                    </div>
                  </div>
                </TableCell>
                
                {/* <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium">{container.destination.port}</div>
                    <div className="text-sm text-gray-500">{container.destination.date}</div>
                  </div>
                </TableCell> */}
                <TableCell className='flex items-center justify-center py-8'>
                  {container.lastUpdate}
                </TableCell>
                <TableCell className=''>
                  <div className='flex gap-2'>
                    <Button className='bg-blue-400'>
                      <ChevronRight className='h-4 text-black' />
                    </Button>
                    <Button variant='ghost' size='icon'>
                      <MoreVertical className='h-4 w-4' />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
