import { Search, Plus, MoreVertical,FileInput, Container, Clock, Ship, ArrowBigRight, Hourglass, CircleCheck, Flag   } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from '@/components/ui/progress'

interface Container {
  id: string
  number: string
  status: "In Transit" | "On Time" | "Delivered"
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
    id: "1",
    number: "CT: CMAU4270001",
    status: "In Transit",
    origin: {
      port: "PK, Karachi",
      date: "ATD: Dec 12,2023"
    },
    destination: {
      port: "US, Los Angeles",
      date: "ETA: Jan 2,2024"
    },
    lastUpdate: "Jun 4, 2020"
  },
  {
    id: "2",
    number: "CT: BMOU4420745",
    status: "On Time",
    origin: {
      port: "US, New York",
      date: "ATD: Dec 12,2023"
    },
    destination: {
      port: "IND, Mumbai",
      date: "ETA: Jan 2,2024"
    },
    lastUpdate: "Jun 4, 2020"
  },
  {
    id: "3",
    number: "CT: BMOU4420745",
    status: "In Transit",
    origin: {
      port: "US, New York",
      date: "ATD: Dec 12,2023"
    },
    destination: {
      port: "IND, Mumbai",
      date: "ETA: Jan 2,2024"
    },
    lastUpdate: "Jun 4, 2020"
  },
  {
    id: "4",
    number: "CT: BMOU4420745",
    status: "In Transit",
    origin: {
      port: "US, New York",
      date: "ATD: Dec 12,2023"
    },
    destination: {
      port: "IND, Mumbai",
      date: "ETA: Jan 2,2024"
    },
    lastUpdate: "Jun 4, 2020"
  },
  // Add more container data as needed
]

export default function ContainerTracking() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4  md:flex-row items-center justify-between">
        <h1 className="text-2xl font-semibold">Containers Item</h1>
        <Button className='rounded-full px-6 '>
          <Plus className="w-4 h-4 mr-2 border rounded-full " />
          Track a container
        </Button>
      </div>
      
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between sideBar p-4 rounded-2xl">
        <div className="relative ">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Container"
            className="w-full pl-10 pr-4 py-2 border rounded-full"
          />
        </div>
        <div className='flex flex-col gap-6 md:flex-row md:gap-10'>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter By Carrier" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Carriers</SelectItem>
            <SelectItem value="maersk">Maersk</SelectItem>
            <SelectItem value="msc">MSC</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter By ETA" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All ETAs</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter By POD" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All PODs</SelectItem>
            <SelectItem value="la">Los Angeles</SelectItem>
            <SelectItem value="ny">New York</SelectItem>
          </SelectContent>
        </Select>
        </div>
        <Button variant="outline" className="w-full md:w-auto bg-green-200 flex justify-between">
            <FileInput className='w-4 h-4'/>
          Export Container
        </Button>
      </div>

      <div className=" rounded-lg ">
        <Table>
          <TableHeader>
            <TableRow className='sideBar hover:bg-slate-800 hover:cursor-pointer'>
              <TableHead className=' py-6 text-white rounded-tl-2xl'><div className='flex gap-2 items-center'><Container />Container N</div></TableHead>
              <TableHead className='text-white'><div className='flex gap-2 items-center'><Clock />Status</div></TableHead>
              <TableHead className='text-white flex justify-between items-center py-9 gap-8'><div className='flex gap-2 items-center'><Ship />ATD/POL</div><div className='flex gap-2 items-center'><ArrowBigRight />ETA/POD</div></TableHead>
              {/* <TableHead className='text-white'><div className='flex gap-2 items-center'><ArrowBigRight />ETA/POD</div></TableHead> */}
              <TableHead className='text-white '><div className='flex gap-2 items-center justify-center'><Hourglass className='h-5'/>Last Update</div></TableHead>
              <TableHead className="w-[50px] rounded-tr-2xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {containers.map((container) => (
              <TableRow key={container.id} className="bg-white hover:bg-gray-100 hover:cursor-pointer">
                <TableCell className="font-medium">{container.number}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      container.status === "In Transit" ? "bg-green-500" :
                      container.status === "On Time" ? "bg-yellow-500" :
                      "bg-blue-500"
                    }`} />
                    <span>{container.status}</span>
                    {container.delay && (
                      <span className="text-yellow-600 text-sm">{container.delay}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium flex justify-between items-center"><span>{container.origin.port}</span> <span>{container.destination.port}</span></div>
                    <div className='flex items-center gap-2'><Flag className='h-4' /><Progress value={80} className='h-2'/><CircleCheck className='h-4' /></div>
                    <div className="text-sm text-gray-500 flex justify-between items-center"><span>{container.origin.date}</span> <span>{container.destination.date}</span></div>
                  </div>
                </TableCell>
                {/* <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium">{container.destination.port}</div>
                    <div className="text-sm text-gray-500">{container.destination.date}</div>
                  </div>
                </TableCell> */}
                <TableCell className='flex justify-center items-center  py-8'>{container.lastUpdate}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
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

