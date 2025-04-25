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
  Edit,
  FileDown,
  FileUp,
  Filter,
  Flag,
  LayoutDashboard,
  LayoutGrid,
  List,
  MoreHorizontal,
  Search,
  Share2,
  Table2,
} from 'lucide-react'
// import ContainerTrackingTable from './ContainerTrackingTable'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import ShipmentSmallTable from '@/components/organism/shipment/ShipmentSmallTable'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ShipmentDashboardGridView from '@/components/organism/shipment/ShipmentDashboardGridView'
import DashboardBoardView from '@/components/organism/shipment/DashboardBoardView'

export default function ShipmentDashboard() {
  return (
    <div>
      <Tabs defaultValue='List' className='w-full'>
      <div className="flex justify-end w-full mb-8 lg:-mt-16">
      <TabsList className='grid w-full grid-cols-3 text-blue-900 rounded-sm border bg-gray-50 p-1 shadow-lg lg:w-5/12'>
            <TabsTrigger
              value='List'
              className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <List className='h-3 w-3'/>
              List View
            </TabsTrigger>
            <TabsTrigger
              value='Grid'
              className='rounded-sm border-r px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <LayoutGrid className='h-3 w-3 fill-current'/>
              Grid View
            </TabsTrigger>
            <TabsTrigger
              value='Board'
              className='rounded-sm px-6 flex items-center gap-1 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
            >
              <LayoutDashboard className='h-3 w-3 fill-current'/>
              Board View
            </TabsTrigger>
          </TabsList>
          </div>
      <Image src={MapImage3} alt='Map' className='w-full rounded-3xl'/>
      
      <div className='w-full mt-4 mb-8 rounded-xl sideBar'>
        {/* Header */}
        <header className='flex flex-col sm:flex-row gap-2 items-center justify-between p-4 overflow-scroll element'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            {/* <div className='flex items-center gap-2'>
              <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
              <ChevronRight className='h-4 w-4 text-muted-foreground' />
            </div> */}
            <div className='relative flex items-center gap-2 whitespace-nowrap rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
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
          <div className='flex flex-col items-center gap-1 sm:flex-row'>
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
        <div className='flex flex-col items-center justify-between border-b p-4 sm:flex-row overflow-scroll element'>
          <div className='flex flex-col items-center w-full gap-4 sm:flex-row'>
            <Button variant='outline' className='gap-2'>
              <Table2 className='h-4 w-4' />
              Select Columns
            </Button>
            {/* <div className='relative'>
            <Search className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
            <Button variant='outline' className='pl-8'>
              MultiSearch
            </Button>
          </div> */}

            <div className='flex flex-col gap-1 sm:flex-row'>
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
              <Button className=' importExportBtn text-blue-900 hover:bg-[#E8F5E9]/90'>
                <FileDown className='mr-2 h-4 w-4' />
                Import
              </Button>
              <Button className='importExportBtn text-blue-900 hover:bg-[#E8F5E9]/90'>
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

        {/* <ContainerTrackingTable /> */}
      </div>
      
      <TabsContent value='List'>
      <ShipmentSmallTable activeTransport='all'/>
      <ShipmentSmallTable activeTransport='ocean'/>
      <ShipmentSmallTable activeTransport='rail'/>
      <ShipmentSmallTable activeTransport='air'/>
      </TabsContent>
      <TabsContent value='Grid'>
        <ShipmentDashboardGridView/>
      </TabsContent>
      <TabsContent value='Board'>
        <DashboardBoardView/>
      </TabsContent>
      </Tabs>
    </div>
  )
}
