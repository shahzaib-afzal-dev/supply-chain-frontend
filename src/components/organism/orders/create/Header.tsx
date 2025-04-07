import React from 'react'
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
  Download,
  Filter,
  Flag,
  MoreHorizontal,
  Search,
  Share2,
  SquarePen,
  Upload
} from 'lucide-react'

export default function CreateOrdersHeader() {
  return (
    <div>
      {/* <Image src={MapImage3} alt='Map' className='w-full rounded-3xl' /> */}

      <div className='sideBar mb-8 mt-4 w-full rounded-xl'>
        {/* Header */}
        <header className='element flex flex-col items-center justify-between gap-2 overflow-x-scroll p-4 sm:flex-row'>
          <div className='flex flex-col items-center gap-4 sm:flex-row'>
            <div className='relative flex items-center gap-2 rounded-md whitespace-nowrap bg-white p-2 px-3 text-sm text-muted-foreground'>
              <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
              <span className='pl-5'>Purchase Order Detail</span>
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
        <div className='element flex flex-col items-center justify-between overflow-x-scroll border-b p-4 sm:flex-row'>
          <div className='flex flex-col items-center gap-4 w-full sm:flex-row'>
            <Button variant='outline' className='gap-2'>
              <SquarePen className='h-4 w-4' />
              Purchase New Order
            </Button>
            <div className='flex flex-col gap-3 sm:flex-row'>
              {/* <div className='relative'> */}
                {/* <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' /> */}
                <Button variant='outline'>
                  Delete
                </Button>
              {/* </div> */}
              <Select>
                <SelectTrigger className='w-[90px] bg-white'>
                  <SelectValue placeholder='Home' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Home 1</SelectItem>
                  <SelectItem value='cat2'>Home 2</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By OPD' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='brand1'>OPD 1</SelectItem>
                  <SelectItem value='brand2'>OPD 2</SelectItem>
                </SelectContent>
              </Select>
{/* 
              <Select>
                <SelectTrigger className='w-[140px] bg-white'>
                  <SelectValue placeholder='Filter By POD' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='cat1'>Category 1</SelectItem>
                  <SelectItem value='cat2'>Category 2</SelectItem>
                </SelectContent>
              </Select> */}
              <Select></Select>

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
            <Button className='bg-[#E8F5E9] importExportBtn hover:bg-[#E8F5E9]/90'>
              <Upload className='mr-2 h-4 w-4' />
              Import
            </Button>
            <Button className='bg-[#E8F5E9] importExportBtn hover:bg-[#E8F5E9]/90'>
              <Download className='mr-2 h-4 w-4' />
              Export
            </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
