'use client'
import React, { useState } from 'react'
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from '@/components/ui/button'
// import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { ThumbsUp, ThumbsDown, Trash2, X } from 'lucide-react'
import Image from 'next/image'
import profileImage from '@/assets/dashboard/tasks/avatar.svg'
import { Share2, Filter } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import SearchPopover from './popovers/SearchPopover'

interface OrderLineDetail {
  item: string
  itemNumber: string
  supplierItem: string
  quantity: string
  delivery: {
    date: string
    pieces: string
  }[]
  grossDiscount: string
  price: string
}

interface Task {
  id: string
  user: {
    name: string
    company: string
    avatar: string
  }
  changeDescription: string
  orderDetails: OrderLineDetail[]
}

export default function SingleTask() {
    // const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
    const [activeFilters, setActiveFilters] = useState([
      { id: 'SupplierItem', name: 'Supplier Item' },
      { id: 'TaskType', name: 'Task Type' },
      { id: 'Price', name: 'Price' },
      { id: 'GrossDiscount', name: 'Gross Discount' }
    ])
    const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
  }

  const tasks: Task[] = [
    {
      id: '98000000000002',
      user: {
        name: 'Van Egmont Eliktroet',
        company: 'Ocean Electronic',
        avatar: '/placeholder.svg'
      },
      changeDescription: 'Changed Proposed: "We sell this product per 5"',
      orderDetails: [
        {
          item: 'Van Egmont Eliktroet Ocean Electronic digital compass boat car',
          itemNumber: '7634-232',
          supplierItem: '23423-3333',
          quantity: '20 Piece',
          delivery: [
            { date: '12 Dec 2013', pieces: '16 Piece' },
            { date: '12 Dec 2013', pieces: '3 Piece' }
          ],
          grossDiscount:
            'Van Egmont Eliktroet Ocean Electronic digital compass boat car',
          price: ''
        }
      ]
    }
    ,
    {
      id: "98-000000-003",
      user: {
        name: "Dane Croker Mouse",
        company: "Ocean Electroniccc",
        avatar: "/placeholder.svg"
      },
      changeDescription: 'Changed Proposed: "We sell this product per 5"',
      orderDetails: [
        {
          item: "Van Egmont Eliktroet Ocean Electronic digital compass boat car",
          itemNumber: "7634-232",
          supplierItem: "23423-3333",
          quantity: "20 Piece",
          delivery: [
            { date: "12 Dec 2013", pieces: "16 Piece" },
            { date: "12 Dec 2013", pieces: "3 Piece" }
          ],
          grossDiscount: "Van Egmont Eliktroet Ocean Electronic digital compass boat car",
          price: ""
        }
      ]
    }
  ]

  return (
    <div className='tasktable rounded-lg bg-gray-50 px-2 py-4 sm:rounded-3xl sm:px-6'>
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-2xl font-semibold text-[#0A2472]'>Tasks</h1>
        {/* <div className='flex space-x-4 rounded-3xl bg-white px-4 py-1 shadow-md'>
          <Button className='bg-white px-6 py-1 rounded-full text-gray-800 hover:border'>
            Close
          </Button>
          <Button className='sideBar rounded-full px-8 py-1 text-white hover:shadow-xl  hover:bg-[#002b5c]'>
            Open
          </Button>
        </div> */}
        <Tabs defaultValue="close" className="shadow-lg rounded-full p-1 pb-2 bg-gray-50">
          <TabsList className="grid w-full grid-cols-2 bg-gray-50 px-2 rounded-full">
            <TabsTrigger
              value="close"
              className="rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
            >
              Close
            </TabsTrigger>
            <TabsTrigger
              value="open"
              className="rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
            >
              Open
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className='space-y-6'>
        {tasks.map(task => (
          <div key={task.id} className='rounded-lg shadow-sm lg:p-4'>
            <div className='mb-4 lg:flex lg:items-start lg:gap-4'>
              <Image
                src={profileImage}
                alt=''
                className='mb-4 ml-[45%] h-12 w-12 lg:mb-0 lg:ml-0'
              />
              <div className='flex-1'>
                <div className='items-center gap-x-52 text-center lg:flex'>
                  <div>
                    <h2 className='font-medium'>{task.user.name}</h2>
                    <p className='text-sm text-gray-600'>{task.user.company}</p>
                  </div>
                  <div className='text-sm text-gray-600'>{task.id}</div>
                  <p className='mt-2 text-sm'>{task.changeDescription}</p>
                </div>
              </div>
            </div>
            <div className='lg:flex justify-between'>
              <h3 className='mt-8 mb-4 lg:mb-0 text-lg font-semibold text-[#0A2472]'>
                Order Line Details
              </h3>
              <div className='flex flex-col lg:flex-row gap-3'>
                {/* <Button className='lg:flex-1 rounded-full sideBar py-6 text-white hover:bg-[#002b5c] px-6'>
                  <Search className='mr-2 h-5 w-5' />
                  Search
                </Button> */}
                <SearchPopover/>
                 <Popover>
                <PopoverTrigger asChild>
                  <Button className='lg:flex-1 rounded-full sideBar py-6 text-white hover:bg-[#002b5c] px-6'>
                  <Share2 className='mr-2 h-5 w-5 fill-white' />
                  share
                </Button> 
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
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
                
                <Popover>
                <PopoverTrigger asChild>
                  <Button className='lg:flex-1 rounded-full sideBar py-6 text-white hover:bg-[#002b5c] px-6'>
                  <Filter className='mr-2 h-5 w-5 fill-white' />
                  Filter
                </Button> 
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Advanced Filters</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-600'
                      >
                        + Add More Filters
                      </Button>
                    </div>

                    <div className='space-y-4'>
                      {/* Filter By Name */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Item
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                            {/* <ChevronDown className="h-4 w-4" /> */}
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='name1'>
                              Supplier Name 1
                            </SelectItem>
                            <SelectItem value='name2'>
                              Supplier Name 2
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Supplier Item
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Supplier Item'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Quantity
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Quantity'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Delivery
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Delivery'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Gross Discount
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Gross Discount'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Price
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Price'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Task Type
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Task Type'
                        />
                      </div>

                      {/* Active Filters */}
                      {activeFilters.length > 0 && (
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
                            {activeFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeFilter(filter.id)}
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
                          onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button className='sideBar rounded-lg px-6 py-2 text-white'>
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              </div>
            </div>
            <div className='mt-4 rounded-3xl bg-white p-2 lg:p-8'>
              <div className='mb-4'>
                <div className='sideBar bg-[#001F3F] mb-4 rounded-lg p-2 sm:rounded-full sm:p-6 sm:py-6'>
                  <nav className='element flex items-center justify-between gap-6 overflow-scroll text-sm text-white sm:gap-0'>
                    <span className='w-1/6'>Item</span>
                    <span className='w-1/6 sm:pl-12'>Supplier Item</span>
                    <span className='w-1/6'>Quantity</span>
                    <span className='w-1/6'>Delivery</span>
                    <span className='w-1/6'>Gross Discount</span>
                    <span className='w-1/6 sm:pl-20'>Price</span>
                    <span className='w-1/6 sm:pl-20'>Task Type</span>
                  </nav>
                </div>
                <div className='overflow-x-auto'>
                  <Table>
                    <TableHeader className='hidden'>
                      <TableRow className='sideBar hover:bg-[#0A2472] px-2'>
                        <TableHead className=' py-2 text-left font-medium text-white rounded-l-full'>
                          Item
                        </TableHead>
                        <TableHead className=' py-2 text-left font-medium text-white'>
                          Supplier Item
                        </TableHead>
                        <TableHead className=' py-2 text-left font-medium text-white'>
                          Quantity
                        </TableHead>
                        <TableHead className=' py-2 text-left font-medium text-white'>
                          Delivery
                        </TableHead>
                        <TableHead className=' py-2 text-left font-medium text-white'>
                          Gross Discount
                        </TableHead>
                        <TableHead className=' py-2 text-left font-medium text-white'>
                          Price
                        </TableHead>
                        <TableHead className=' py-6 text-left font-medium text-white rounded-r-full'>
                          Task Type
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {task.orderDetails.map((detail, index) => (
                        <TableRow key={index}>
                          <TableCell className='w-1/6'>
                            <div>
                              {detail.item}
                              <div className='mt-1 text-sm text-gray-500'>
                                {detail.itemNumber}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className=' w-1/7 pl-8'>
                            {detail.supplierItem}
                          </TableCell>
                          <TableCell className='w-1/7 '>
                            {detail.quantity}
                          </TableCell>
                          <TableCell className='w-1/7'>
                            {detail.delivery.map((d, i) => (
                              <div key={i}>
                                {d.date} {d.pieces}
                              </div>
                            ))}
                          </TableCell>
                          <TableCell className='w-1/6'>
                            {detail.grossDiscount}
                          </TableCell>
                          <TableCell className=''>{detail.price}</TableCell>
                          <TableCell className='w-1/7'>
                            Delivery time approval{' '}
                            {/* <span>Quantity approval</span> */}
                            <span>Loading approval</span>
                            {/* <span>Inspection approval</span> */}
                            {/* <span>Packaging approval</span>
                            <span>Proforma approval</span> */}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              {task.id!='98-000000-003'?<div className='mb-2 flex items-center gap-1 border-t-2 pt-6'>
                <Button
                  variant='ghost'
                  className='px-6 text-green-500 hover:text-green-600 rounded-full hover:bg-green-100 '
                >
                  <ThumbsUp className='mr-2 h-5 w-5' />
                  Approve
                </Button>
                <Button
                  variant='ghost'
                  className='px-6 text-red-500 hover:text-red-600 rounded-full hover:bg-red-100'
                >
                  <ThumbsDown className='mr-2 h-5 w-5' />
                  Reject
                </Button>
              </div>:
              <div>
                <div className=' mb-4'>
                <label>Type Your Message Here</label>
                <input 
                placeholder="Of Course, No Problem"
                className="mb-4  w-full text-sm border-b-2 outline-none "/>
              </div>
              <div className="flex gap-2">
                <Button className="sideBar text-white text-sm px-4 py-2 rounded-full">Save & Close</Button>
                <Button  className="sideBar text-white text-sm px-4 py-2 rounded-full">Close</Button>
              </div>
            </div>
              }
              
            </div>

            {/* <div>
              <input 
                placeholder="Type Your Message Here"
                className="mb-4 border-gray-300 text-sm"
              />
              <div className="flex gap-2">
                <Button className="bg-[#0A2472] text-white text-sm px-4 py-2">Save & Close</Button>
                <Button variant="outline" className="text-[#0A2472] border-[#0A2472] text-sm px-4 py-2">Close</Button>
              </div>
            </div> */}
          </div>
        ))}
      </div>
    </div>
  )
}
