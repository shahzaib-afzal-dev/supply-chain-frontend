'use client'
import React, { useState } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Button } from '@/components/ui/button'
import { MoreVertical, X } from 'lucide-react'
import Image from 'next/image'

export default function SharePopover() {
  const [isSharePopover, setIsSharePopover] = useState(false)

  return (
    <div>
      <Popover open={isSharePopover} onOpenChange={setIsSharePopover}>
        <PopoverTrigger asChild>
          <Button
            variant='ghost'
            size='icon'
            className='h-8 w-8 text-gray-400 '
          >
            <MoreVertical className='h-5 w-5' />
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
                onClick={() => setIsSharePopover(false)}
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
                        <Image src={googlesvg} alt='' className='h-4 w-4' />
                        Google Drive
                      </div>
                    </SelectItem>
                    <SelectItem value='one'>
                      <div className='flex items-center gap-2'>
                        <Image src={onesvg} alt='' className='h-4 w-4' />
                        One Drive
                      </div>
                    </SelectItem>
                    <SelectItem value='drop'>
                      <div className='flex items-center gap-2'>
                        <Image src={dropboxsvg} alt='' className='h-4 w-4' />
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
              <div className='flex items-center justify-end gap-2 pt-2'>
                <Button
                  className='sideBar w-full rounded-full px-4 py-2 text-white'
                  onClick={() => setIsSharePopover(false)}
                >
                  Save & Continue
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
