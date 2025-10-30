'use client'

import {
  Search,
  MoreVertical,
  Container,
  Clock,
  Ship,
  ArrowBigRight,
  Hourglass,
  CircleCheck,
  Flag,
  ChevronRight,
  ChevronDown,
  X,
  Trash2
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
// import ExportButton from '@/components/organism/Export'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import TrackContainerPopover from '@/components/organism/items/details/TrackButtonPropover'
import MenuPopover from '@/components/organism/MenuPopover'
// import { useAppSelector } from '@/store/hooks';
// import { selectCurrentShipment } from '@/store/modules/shipments/selectors';
import { format } from 'date-fns';
import { Shipment, Container as ApiContainer } from '@/store/modules/shipments/types'
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectContainers, selectContainersLoading, selectContainersError } from '@/store/modules/shipments/selectors';
import { deleteContainerAsync } from '@/store/modules/shipments/thunks';
import { useParams } from 'next/navigation';

interface ContainerTrackingProps {
  shipments: Shipment[];
}

interface DisplayContainer {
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

export default function ContainerTracking({ shipments }: ContainerTrackingProps) {
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  // const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'one', name: OneSvg },
    { id: 'mearsk', name: MearskSvg },
    { id: 'cma', name: CmaSvg },
    { id: 'cosco', name: CoscoSvg },
    { id: 'kim', name: kimSvg }
  ])

  const dispatch = useAppDispatch();
  const { slug } = useParams();
  const removeMaturotyFilter = (filterId: string) => {
    setMaturityFilters(
      activeMaturityFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const handleDeleteContainer = async (containerId: string) => {
    console.log(shipments)
    if (slug && window.confirm('Are you sure you want to delete this container?')) {
      try {
        await dispatch(deleteContainerAsync({ 
          shipmentId: slug as string, 
          containerId 
        })).unwrap();
      } catch (error) {
        console.error('Failed to delete container:', error);
        // Error is already handled by Redux state
      }
    }
  }

  // Use Redux state for containers
  const apiContainers = useAppSelector(selectContainers);
  const containersLoading = useAppSelector(selectContainersLoading);
  const containersError = useAppSelector(selectContainersError);

  // Transform API containers to display format
  const [displayContainers, setDisplayContainers] = useState<DisplayContainer[]>([]);

  useEffect(() => {
    if (apiContainers && apiContainers.length > 0) {
      const currentDate = new Date('2025-10-06');
      
      const transformedContainers = apiContainers.map((container: ApiContainer) => {
        let status: DisplayContainer['status'] = 'On Time';
        if (container.status === 'Delivered') {
          status = 'Delivered';
        } else if (container.status === 'In Transit') {
          status = 'In Transit';
        }

        const mapped: DisplayContainer = {
          id: container._id,
          number: `CT: ${container.containerNumber}`,
          status,
          origin: {
            port: container.pol || 'N/A',
            date: container.atd ? `ATD: ${format(new Date(container.atd), 'MMM dd, yyyy')}` : 'N/A'
          },
          destination: {
            port: container.pod || 'N/A',
            date: container.eta ? `ETA: ${format(new Date(container.eta), 'MMM dd, yyyy')}` : 'N/A'
          },
          lastUpdate: container.lastUpdate ? format(new Date(container.lastUpdate), 'MMM d, yyyy') : 'N/A'
        };

        // Check for delay if not delivered
        if (status !== 'Delivered' && container.eta) {
          const eta = new Date(container.eta);
          if (eta < currentDate) {
            const daysDelayed = Math.floor((currentDate.getTime() - eta.getTime()) / (1000 * 3600 * 24));
            mapped.delay = `Delayed ${daysDelayed} Days`;
          }
        }
        return mapped;
      });

      setDisplayContainers(transformedContainers);
    }
  }, [apiContainers]);

  return (
    <div className='space-y-6 p-6'>
      <div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
        <h1 className='text-2xl font-semibold text-blue-900'>
          Containers View
        </h1>
        <TrackContainerPopover/>
        {/* <Button className='rounded-full px-6'>
          <Plus className='mr-2 h-4 w-4 rounded-full border' />
          Track a container
        </Button> */}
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
          <Popover
            open={isCarrierPopoverOpen}
            onOpenChange={setIsCarrierPopoverOpen}
          >
            <PopoverTrigger asChild>
              <Button variant='outline'>
                {/* <Filter className="mr-2 h-4 w-4" /> */}
                Filter By Carrier
                <ChevronDown className='h-4 w-4' />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
              align='center'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Filter By Carrier</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-950'
                    onClick={() => setIsCarrierPopoverOpen(false)}
                  >
                    <X />
                  </Button>
                </div>

                <div className='space-y-4'>
                  {/* Filter By Name */}
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      Select CARRIER
                    </Label>
                    <Select>
                      <SelectTrigger className='rounded-lg bg-white'>
                        <SelectValue placeholder='Select' />
                        {/* <ChevronDown className="h-4 w-4" /> */}
                      </SelectTrigger>
                      <SelectContent>
                        {activeMaturityFilters.map((item, index) => (
                          <SelectItem key={index} value={item.id}>
                            <Image src={item.name} alt='img' />
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Active Filters */}
                  {activeMaturityFilters.length > 0 && (
                    <div className='border-t border-gray-300 pt-1'>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mb-4 h-1 w-full text-gray-800'
                      />
                      <Label className='mb-3 block text-sm font-medium'>
                        Active Filters
                      </Label>
                      <div className='flex flex-wrap gap-2'>
                        {activeMaturityFilters.map(filter => (
                          <div
                            key={filter.id}
                            className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                          >
                            <span>
                              <Image src={filter.name} alt='' />
                            </span>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-4 w-4 rounded-full hover:bg-blue-200'
                              onClick={() => removeMaturotyFilter(filter.id)}
                            >
                              <X className='h-3 w-3' />
                            </Button>
                          </div>
                        ))}
                      </div>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mt-4 h-1 w-full text-gray-800'
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className='flex items-center justify-between pt-6'>
                    <Button
                      variant='link'
                      className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                      onClick={clearAllMaturityFilters}
                    >
                      <Trash2 className='h-4 w-4' />
                      Clear All Filters
                    </Button>
                    <Button
                      className='sideBar rounded-lg px-6 py-2 text-white'
                      onClick={() => setIsCarrierPopoverOpen(false)}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Popover open={isETAPopoverOpen} onOpenChange={setIsETAPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant='outline'>
                {/* <Filter className="mr-2 h-4 w-4" /> */}
                Filter by ETA
                <ChevronDown className='h-4 w-4' />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
              align='center'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Filter by ETA</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-950'
                    onClick={() => setIsETAPopoverOpen(false)}
                  >
                    <X />
                  </Button>
                </div>

                <div className='space-y-4'>
                  <div className='flex justify-between'>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Sender
                      </Label>
                      <Select defaultValue='us'>
                        <SelectTrigger className='rounded-lg bg-white'>
                          <SelectValue></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='us'>
                            <div className='flex items-center gap-2'>
                              DE, Frankfurt
                            </div>
                          </SelectItem>
                          <SelectItem value='uk'>
                            <div className='flex items-center gap-2'>
                              NL, Rotterdam
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Recipient
                      </Label>
                      <Select defaultValue='us'>
                        <SelectTrigger className='rounded-lg bg-white'>
                          <SelectValue></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='us'>
                            <div className='flex items-center gap-2'>
                              NL, Rotterdam
                            </div>
                          </SelectItem>
                          <SelectItem value='ch'>
                            <div className='flex items-center gap-2'>
                              DE, Frankfurt
                            </div>
                          </SelectItem>
                          <SelectItem value='uk'>
                            <div className='flex items-center gap-2'>
                              United Kingdom
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Active Filters */}
                  {activeMaturityFilters.length > 0 && (
                    <div className='border-t border-gray-300 pt-1'>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mt-4 h-1 w-full text-gray-800'
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className='flex items-center justify-between pt-6'>
                    <Button
                      variant='link'
                      className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                      onClick={clearAllMaturityFilters}
                    >
                      <Trash2 className='h-4 w-4' />
                      Clear All Filters
                    </Button>
                    <Button
                      className='sideBar rounded-lg px-6 py-2 text-white'
                      onClick={() => setIsETAPopoverOpen(false)}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Popover open={isPODPopoverOpen} onOpenChange={setIsPODPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant='outline' className=''>
                {/* <Filter className="mr-2 h-4 w-4" /> */}
                Filter by POD
                <ChevronDown className='h-4 w-4' />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
              align='center'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Filter by POD</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-950'
                    onClick={() => setIsPODPopoverOpen(false)}
                  >
                    <X />
                  </Button>
                </div>

                <div className='space-y-4'>
                  <div className='flex justify-between'>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Sender
                      </Label>
                      <Select defaultValue='us'>
                        <SelectTrigger className='rounded-lg bg-white'>
                          <SelectValue></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='us'>
                            <div className='flex items-center gap-2'>
                              DE, Frankfurt
                            </div>
                          </SelectItem>
                          <SelectItem value='uk'>
                            <div className='flex items-center gap-2'>
                              NL, Rotterdam
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Recipient
                      </Label>
                      <Select defaultValue='us'>
                        <SelectTrigger className='rounded-lg bg-white'>
                          <SelectValue></SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='us'>
                            <div className='flex items-center gap-2'>
                              NL, Rotterdam
                            </div>
                          </SelectItem>
                          <SelectItem value='ch'>
                            <div className='flex items-center gap-2'>
                              DE, Frankfurt
                            </div>
                          </SelectItem>
                          <SelectItem value='uk'>
                            <div className='flex items-center gap-2'>
                              United Kingdom
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Active Filters */}
                  {activeMaturityFilters.length > 0 && (
                    <div className='border-t border-gray-300 pt-1'>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mt-4 h-1 w-full text-gray-800'
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className='flex items-center justify-between pt-6'>
                    <Button
                      variant='link'
                      className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                      onClick={clearAllMaturityFilters}
                    >
                      <Trash2 className='h-4 w-4' />
                      Clear All Filters
                    </Button>
                    <Button
                      className='sideBar rounded-lg px-6 py-2 text-white'
                      onClick={() => setIsPODPopoverOpen(false)}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          {/* <Select>
              <SelectTrigger className='w-full md:w-[200px]'>
                <SelectValue placeholder='Filter By POD' /> 
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All PODs</SelectItem>
                <SelectItem value='la'>Los Angeles</SelectItem>
                <SelectItem value='ny'>New York</SelectItem>
              </SelectContent>
            </Select> */}
        </div>
        {/* <ExportButton /> */}
        {/* <Button
          variant='outline'
          className='flex w-full justify-between bg-green-200 hover:bg-green-300 active:scale-95 md:w-auto'
        >
          <FileInput className='h-4 w-4' />
          Export Container
        </Button> */}
      </div>

      <div className='rounded-lg'>
        <Table>
          <TableHeader>
            <TableRow className='sideBar h-16 text-center hover:cursor-pointer hover:bg-slate-800'>
              <TableHead className='rounded-tl-2xl p-1 text-white'>
                <div className='flex items-center gap-2 pl-4'>
                  <Container className='h-5 w-5' />
                  Container NR
                </div>
              </TableHead>
              {/* <TableHead className='p-1 text-center text-white whitespace-nowrap'>
                  Reference 1
                </TableHead>
                <TableHead className='p-1 text-center text-white whitespace-nowrap'>
                  Reference 2
                </TableHead>
                <TableHead className='p-1 text-center text-white'>
                  BL Number
                </TableHead> */}
              <TableHead className='p-1 text-white'>
                <div className='mr-14 flex items-center justify-center gap-2'>
                  <Clock />
                  Status
                </div>
              </TableHead>
              <TableHead className='px-6 text-white'>
                <div className='flex items-center justify-between gap-8'>
                  <div className='flex items-center gap-1'>
                    <Ship />
                    ATD/POL
                  </div>
                  <div className='flex items-center gap-1'>
                    <ArrowBigRight />
                    ETA/POD
                  </div>
                </div>
              </TableHead>
              <TableHead className='whitespace-nowrap px-1 text-white'>
                <div className='flex items-center justify-center gap-1'>
                  <Hourglass className='h-4' />
                  Last Update
                </div>
              </TableHead>
              <TableHead className='w-[50px] rounded-tr-2xl'></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {containersLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  Loading containers...
                </TableCell>
              </TableRow>
            ) : containersError ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-red-500">
                  Error loading containers: {containersError}
                </TableCell>
              </TableRow>
            ) : displayContainers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  No containers found
                </TableCell>
              </TableRow>
            ) : (
              displayContainers.map((container, index) => (
              <TableRow
                key={container.id}
                className={`hover:cursor-pointer hover:bg-muted/50 ${index % 2 === 0 ? 'bg-[#f5f5ff]' : 'bg-[#edf6ff]'}`}
              >
                <TableCell className='font-medium'>
                  {container.number}
                </TableCell>
                {/* <TableCell>RHB2412NL45</TableCell>
                  <TableCell className='text-center'>ETD 30</TableCell>
                  <TableCell>ONEYSHAE30 796600</TableCell> */}
                <TableCell>
                  <div className='flex w-5/6 justify-between'>
                    <span className='flex items-center gap-1 rounded-sm bg-green-200 p-2'>
                      <Clock className='h-3 w-3' />
                      {container.status}
                    </span>
                    {container.delay ? (
                      <span className='rounded-sm bg-red-200 p-2'>{container.delay}</span>
                    ) : (
                      <span className='rounded-sm bg-pink-200 p-2'>On Time</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className=''>
                    <div className='flex items-center justify-between text-xs font-medium'>
                      <span>{container.origin.port}</span>{' '}
                      <span>{container.destination.port}</span>
                    </div>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-4 fill-current text-[#012F53]' />
                      <Progress value={80} className='h-2' />
                      <CircleCheck className='h-4' />
                    </div>
                    <div className='flex items-center justify-between text-xs text-gray-500'>
                      <span>{container.origin.date}</span>{' '}
                      <span>{container.destination.date}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className='flex items-center justify-center py-8'>
                  {container.lastUpdate}
                </TableCell>
                <TableCell className=''>
                  <div className='flex items-center gap-2'>
                    {/* <Button className='h-8 w-8 bg-blue-400'>
                      <ChevronRight className='h-4 text-black' />
                    </Button> */}
                    <Popover
                      // open={isSharePopoverOpen}
                      // onOpenChange={setIsSharePopoverOpen}
                    >
                      <PopoverTrigger asChild>
                        <Button className='h-8 w-8 bg-blue-400'>
                          <ChevronRight className='h-4 text-black' />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                        align='end'
                      >
                        <div className='p-4'>
                          <div className='mb-6 flex items-center justify-between'>
                            <h3 className='font-semibold'>Share Drive Links</h3>
                            <Button
                              variant='link'
                              className='h-auto p-0 text-sm text-blue-950'
                              // onClick={() => setIsSharePopoverOpen(false)}
                            >
                              <X />
                            </Button>
                          </div>

                          <div className='space-y-4'>
                            {/* Filter By Name */}
                            <div>
                              <Label className='mb-2 block text-sm font-medium'>
                                Select Drive
                              </Label>
                              <Select defaultValue='google'>
                                <SelectTrigger className='rounded-lg bg-white'>
                                  <SelectValue>
                                    {/* <div className='flex items-center gap-2'>
                                                    <Flag className='h-4 w-4 fill-current' />
                                                    United State
                                                  </div> */}
                                  </SelectValue>
                                  {/* <ChevronDown className="h-4 w-4" /> */}
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value='google'>
                                    <div className='flex items-center gap-2'>
                                      {/* <Flag className='h-4 w-4 fill-current' /> */}
                                      <Image
                                        src={googlesvg}
                                        alt=''
                                        className='h-4 w-4'
                                      />
                                      Google Drive
                                    </div>
                                  </SelectItem>
                                  <SelectItem value='one'>
                                    <div className='flex items-center gap-2'>
                                      <Image
                                        src={onesvg}
                                        alt=''
                                        className='h-4 w-4'
                                      />
                                      One Drive
                                    </div>
                                  </SelectItem>
                                  <SelectItem value='drop'>
                                    <div className='flex items-center gap-2'>
                                      <Image
                                        src={dropboxsvg}
                                        alt=''
                                        className='h-4 w-4'
                                      />
                                      Dropbox
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <Image
                              src={HorizrontalLine}
                              alt=''
                              className='h-1 w-full text-gray-800'
                            />

                            {/* Action Buttons */}
                            <div
                              className='flex items-center justify-end gap-2 pt-2'
                              // onClick={() => setIsSharePopoverOpen(false)}
                            >
                              <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                                Save & Continue
                              </Button>
                            </div>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                    <MenuPopover trigger={
                      <Button variant='ghost' size='icon'>
                      <MoreVertical className='h-4 w-4' />
                    </Button>
                    } 
                    onDelete={() => handleDeleteContainer(container.id)}
                    isDeleting={containersLoading}
                    />
                  </div>
                </TableCell>
              </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}