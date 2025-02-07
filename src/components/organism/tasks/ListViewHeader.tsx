'use client'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Bell,
  FileDown,
  FileUp,
  Filter,
  MoreHorizontal,
  Search,
  Share2
} from 'lucide-react'

export default function TaskListViewHeader() {
  return (
    <div className='sideBar space-y-4 rounded-xl p-5'>
      {/* Top Navigation Bar */}
      <div className='flex flex-col md:flex-row items-center justify-between'>
        <div className='flex flex-col md:flex-row gap-2 items-center space-x-4'>
          <h2 className='text-[15px] font-semibold tracking-tight text-white'>
            Company Task
          </h2>

          <div className='flex items-center space-x-2 rounded-lg border border-white border-opacity-10 bg-white px-3 py-1.5'>
            <svg
              width='18'
              height='18'
              viewBox='0 0 24 24'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M3 3h3v18H3V3zm5 0h3v18H8V3zm5 0h3v18h-3V3zm5 0h3v18h-3V3z'
                fill='currentColor'
                className='text-gray-500'
              />
            </svg>
            <span className='text-[13px] text-gray-400'>Task - Dashboard</span>
          </div>

          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
            <input
              placeholder='Search by keyword'
              className='h-9 w-[280px] rounded-lg border-0 bg-white pl-9 text-sm text-gray-900 placeholder-gray-400 focus:outline-none'
            />
          </div>
        </div>

        <div className='flex overflow-scroll element mt-2 md:mt-0 items-center space-x-1 md:space-x-2'>
          <button className='flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 transition-colors hover:bg-opacity-10 hover:text-white'>
            <Bell className='h-[18px] w-[18px]' />
          </button>

          {/* <button className="h-9 bg-white text-gray-700 hover:bg-gray-100 rounded-lg text-sm font-medium px-3 flex items-center space-x-1 transition-colors">
            <span>100 Per Page</span>
            <ChevronDown className="h-4 w-4" />
          </button> */}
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

          {/* <button className="h-9 bg-white text-gray-700 hover:bg-gray-100 rounded-lg text-sm font-medium px-3 flex items-center space-x-1 transition-colors">
            <span>1 Page</span>
            <ChevronDown className="h-4 w-4" />
          </button> */}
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

          <button className='flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 transition-colors hover:bg-gray-100'>
            <Filter className='h-[18px] w-[18px]' />
          </button>

          <button className='flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 transition-colors hover:bg-gray-100'>
            <Share2 className='h-[18px] w-[18px]' />
          </button>

          <button className='flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-700 transition-colors hover:bg-gray-100'>
            <MoreHorizontal className='h-[18px] w-[18px]' />
          </button>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className='flex flex-col md:flex-row gap-1 overflow-scroll element items-center justify-between'>
        <div className='flex flex-col md:flex-row items-center gap-2'>
          <div className='flex items-center rounded-lg border border-white border-opacity-10 bg-white bg-opacity-5'>
            <div className='flex items-center space-x-2 px-4 py-2'>
              <svg
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z'
                  fill='currentColor'
                  className='text-white text-opacity-60'
                />
              </svg>
              <span className='text-[13px] text-white text-opacity-60'>
                Select Columns
              </span>
            </div>
            {/* <div className='flex border-l border-white border-opacity-10'>
              <button className='px-4 py-2 text-[13px] text-white text-opacity-60 transition-colors hover:bg-white hover:bg-opacity-10'>
                Close
              </button>
              <button className='bg-white bg-opacity-10 px-4 py-2 text-[13px] text-white text-opacity-60 transition-colors hover:bg-opacity-20'>
                Open
              </button>
            </div> */}
          </div>
          <Tabs
            defaultValue='close'
            className='rounded-full bg-gray-50 pb-1 shadow-lg'
          >
            <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 px-2'>
              <TabsTrigger
                value='close'
                className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Close
              </TabsTrigger>
              <TabsTrigger
                value='open'
                className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Open
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className='flex items-center space-x-2'>
          {/* <button className='h-9 rounded-lg border border-[#10B981] border-opacity-20 bg-[#10B981] bg-opacity-10 px-5 text-sm font-medium text-[#10B981] transition-colors hover:bg-opacity-20'>
            Import
          </button>
          <button className='h-9 rounded-lg border border-[#10B981] border-opacity-20 bg-[#10B981] bg-opacity-10 px-5 text-sm font-medium text-[#10B981] transition-colors hover:bg-opacity-20'>
            Export
          </button> */}
          <Button className='bg-[#e3f5e4] text-blue-900 hover:bg-[#E8F5E9]/90'>
            <FileDown className='mr-2 h-4 w-4' />
            Import
          </Button>
          <Button className='bg-[#e3f5e4] text-blue-900 hover:bg-[#E8F5E9]/90'>
            <FileUp className='mr-2 h-4 w-4' />
            Export
          </Button>
        </div>
      </div>
    </div>
  )
}
