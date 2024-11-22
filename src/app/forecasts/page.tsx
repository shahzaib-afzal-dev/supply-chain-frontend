'use client'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import exportIcon from '@/assets/forecast/export.svg'
import Image from 'next/image'
import { useState } from 'react'

export default function Forecasts() {
  const [checkedItems, setCheckedItems] = useState<boolean[]>(Array(7).fill(false))

  const handleHeaderCheckboxChange = (checked: boolean) => {
    setCheckedItems(Array(7).fill(checked))
  }

  const handleItemCheckboxChange = (index: number, checked: boolean) => {
    setCheckedItems(prev => {
      const newCheckedItems = [...prev]
      newCheckedItems[index] = checked
      return newCheckedItems
    })
  }
  return (
    <div className='overflow-scroll element'>
    <div className='rounded-3xl tasktable px-6 py-4'>
      <div className='mb-6 flex items-center justify-between'>
        <h1 className='text-2xl font-semibold text-[#0A2472]'>Forecasts</h1>
        <Button variant='default' className='sideBar hover:bg-[#061845] rounded-full px-8'>
          Export
          <Image src={exportIcon} alt='export icon'/>
        </Button>
      </div>

      <div className='sideBar mb-6 h-fit md:h-36 rounded-3xl p-6 '>
        <div className='grid grid-cols-1 md:gap-8 md:grid-cols-3 md:px-8'>
          <div>
            <label className='sm:mb-2 block text-white px-2'>Supplier</label>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
              <input
                type='text'
                placeholder='Search'
                className='w-full rounded-full border border-gray-300 p-3 px-8 focus:ring-2 focus:ring-blue-400'
              />
            </div>
          </div>
          <div>
            <label className='sm:mb-2 block text-white px-2'>Forecast Number</label>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
              <input
                type='text'
                placeholder='Search'
                className='w-full rounded-full border border-gray-300 p-3 px-8 focus:ring-2 focus:ring-blue-400'
              />
            </div>
          </div>
          <div>
            <label className='sm:mb-2 block text-white px-2'>Item Number</label>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
              <input
                type='text'
                placeholder='Search'
                className='w-full rounded-full border border-gray-300 p-3 px-8 focus:ring-2 focus:ring-blue-400'
              />
            </div>
          </div>
        </div>
      </div>

      <div className='mb-4 rounded-xl bg-[#F8F7FF]'>
        <Table>
          <TableHeader className='bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5]'>
            <TableRow className='hover:bg-transparent'>
              <TableHead className='w-12'>
                <Checkbox checked={checkedItems.every(Boolean)}
                  onCheckedChange={handleHeaderCheckboxChange}/>
              </TableHead>
              <TableHead className='text-blue-900'>Item Number</TableHead>
              <TableHead className='text-blue-900'>Item Name</TableHead>
              <TableHead className='text-blue-900'>Company</TableHead>
              <TableHead className='text-blue-900'>Forecast Number</TableHead>
              <TableHead className='text-blue-900'>Issue Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 7 }).map((_, index) => (
              <TableRow
                key={index}
                className='hover:cursor-pointer hover:border-2 hover:border-pink-400'
              >
                <TableCell>
                  <Checkbox checked={checkedItems[index]}
                    onCheckedChange={(checked) => handleItemCheckboxChange(index, checked as boolean)}/>
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      
    </div>
    <div className='flex items-center justify-end gap-2 my-4 '>
    <div className='flex items-center gap-2'>
      <span className='text-sm text-gray-600'>Items Per Page:</span>
      <Select defaultValue='10'>
        <SelectTrigger className='w-[70px]'>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='10'>10</SelectItem>
          <SelectItem value='20'>20</SelectItem>
          <SelectItem value='50'>50</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className='flex items-center gap-4'>
      <span className='text-sm text-gray-600'>0 of 0</span>
      <div className='flex gap-2'>
        <Button variant='outline' size='icon' className='h-8 w-8' disabled>
          <ChevronLeft className='h-4 w-4' />
        </Button>
        <Button variant='outline' size='icon' className='h-8 w-8' disabled>
          <ChevronRight className='h-4 w-4' />
        </Button>
      </div>
    </div>
  </div>
  </div>
  )
}
