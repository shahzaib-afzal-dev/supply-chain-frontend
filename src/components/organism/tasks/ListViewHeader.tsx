'use client'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ArrowLeftRight,
  ArrowUpDown,
  AudioLines,
  FileDown,
  FileUp,
  Filter,
  Flag,
  Grid,
  MoreHorizontal,
  PenSquare,
  Search,
  Share2
} from 'lucide-react'

export default function TaskListViewHeader() {
  return (
    <div className='sideBar space-y-4 rounded-xl p-5'>
      {/* Top Navigation Bar */}
      <div className='flex flex-col items-center justify-between gap-1 md:flex-row overflow-x-scroll element'>
        <div className='flex flex-col gap-2 md:flex-row'>
          <div className='flex flex-col md:flex-row gap-2'>
            <Button
              variant='outline'
              className='h-10 gap-2 bg-white text-sm font-medium hover:bg-gray-50'
            >
              {/* <SplitSquareHorizontal className="h-4 w-4" /> */}
              <AudioLines />
              Task - Dashboard
            </Button>

            <Button
              variant='outline'
              className='h-10 gap-2 md:w-[170px] bg-white text-sm font-medium hover:bg-gray-50'
            >
              <Grid className='h-4 w-4' />
              Select Columns
            </Button>
          </div>
          <div className='flex gap-1 md:gap-2'>
            <Button
              variant='outline'
              className='h-10 gap-2 md:w-[160px] bg-white text-sm font-medium hover:bg-gray-50'
            >
              <PenSquare className='h-4 w-4' />
              Add Task
            </Button>

            <Select defaultValue='priority'>
              <SelectTrigger className='h-10 md:w-[140px] bg-white text-sm font-medium'>
                <div className='flex w-full items-center justify-between'>
                  By Priority
                  <ArrowUpDown className='h-3.5 w-3.5 opacity-50' />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='priority'>By Priority</SelectItem>
                <SelectItem value='date'>By Date</SelectItem>
                <SelectItem value='status'>By Status</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='ml-auto flex element items-center gap-1 mt-1 md:mt-0 md:gap-4'>
          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 bg-white hover:bg-gray-50'
          >
            <Search className='h-4 w-4' />
          </Button>

          <Select defaultValue='100'>
            <SelectTrigger className='h-10 w-[140px] bg-white text-sm font-medium'>
              <div className='flex w-full items-center justify-between'>
                100 Per Page
                {/* <ChevronDown className="h-3.5 w-3.5 opacity-50" /> */}
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='50'>50 Per Page</SelectItem>
              <SelectItem value='100'>100 Per Page</SelectItem>
              <SelectItem value='200'>200 Per Page</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 bg-white hover:bg-gray-50'
          >
            <Filter className='h-4 w-4' />
          </Button>

          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 bg-white hover:bg-gray-50'
          >
            <Share2 className='h-4 w-4' />
          </Button>

          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 bg-white hover:bg-gray-50'
          >
            <MoreHorizontal className='h-4 w-4' />
          </Button>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className='element flex flex-col items-center justify-between gap-1 overflow-scroll md:flex-row'>
        <div className='flex flex-col items-center gap-2 md:flex-row'>   
          
          <Tabs
            defaultValue='close'
            className='w-[170px] rounded-full bg-gray-50 pb-1 shadow-lg'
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
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <input
              placeholder='Search by keyword'
              className='h-10 w-[170px] rounded-3xl bg-white pl-9 text-sm'
            />
          </div>

          <Select defaultValue='us'>
            <SelectTrigger className='h-10 w-[160px] rounded-3xl bg-white text-sm font-medium'>
              <div className='flex items-center gap-1'>
                <Flag size={14} className='fill-black' />
                United State
                {/* <ChevronDown className="h-3.5 w-3.5 opacity-50 ml-auto" /> */}
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='us'>🇺🇸 United State</SelectItem>
              <SelectItem value='uk'>🇬🇧 United Kingdom</SelectItem>
              <SelectItem value='ca'>🇨🇦 Canada</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant='outline'
            className='h-10 gap-2 bg-white text-sm font-medium hover:bg-gray-50'
          >
            Promotion/NOOS
            <ArrowLeftRight className='h-3.5 w-3.5' />
          </Button>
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
