'use client'

import { useRef, useState } from 'react'
import { ChevronDown, X, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
// import { Input } from "@/components/ui/input"
import googleDrivesvg from '@/assets/productDevelopment/googleDrive.svg'
import oneDrivesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import Image from 'next/image'

type DriveOption = {
  name: string
  icon: string
  bgColor: string
  textColor: string
}

export default function SharedLinkPopover() {
  const [open, setOpen] = useState(false)
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [selectedDrive, setSelectedDrive] = useState<DriveOption>({
    name: 'Google Drive',
    icon: googleDrivesvg,
    bgColor: 'bg-gray-900',
    textColor: 'text-white'
  })

  const popupRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const driveOptions: DriveOption[] = [
    {
      name: 'Google Drive',
      icon: googleDrivesvg,
      bgColor: 'bg-[#012846]',
      textColor: 'text-white'
    },
    {
      name: 'One Drive',
      icon: oneDrivesvg,
      bgColor: 'bg-[#012846]',
      textColor: 'text-white'
    },
    {
      name: 'Dropbox',
      icon: dropboxsvg,
      bgColor: 'bg-[#012846]',
      textColor: 'text-white'
    }
  ]
  const handleDriveSelect = (drive: DriveOption) => {
    setSelectedDrive(drive)
    setIsPopupOpen(false)
  }

  return (
    <div className='relative'>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant='ghost'
            className='rounded-full border-none bg-transparent text-gray-600 hover:bg-transparent ' 
          >
            <MoreVertical className='h-4 w-4' />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className='element dashboardFilter min-h-52 w-[700px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg'
          align='start'
        >
          <div className='mb-4 flex items-center justify-between border-b-2 p-4'>
            <h2 className='text-xl font-medium text-white'>Open Shared Link</h2>
            <button
              onClick={() => setOpen(false)}
              className='text-white hover:text-gray-200'
            >
              <X size={20} />
            </button>
          </div>
          {/* <div className="border-white border-2 bg-white mb-4" /> */}
          <div className=''>
            <div className='flex items-center rounded-xl border bg-white px-1 py-1'>
              <div className='flex flex-1 items-center px-3 py-1'>
                <svg
                  className='mr-2 h-5 w-5 text-gray-800'
                  xmlns='http://www.w3.org/2000/svg'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' />
                  <path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' />
                </svg>
                <input
                // name='inp'
                  className='w-full px-1 py-2 text-sm text-gray-800'
                  placeholder='https://drive.google.com/file/d/1LDRlyZaZTF-b...'
                  // value='https://drive.google.com/file/d/1LDRlyZaZTF-b..'
                />
              </div>
              <div className='relative'>
                <Button
                  ref={buttonRef}
                  className={`productTaskGoogleDriveBtn mr-1 flex items-center rounded-xl px-3 py-2`}
                  onClick={() => setIsPopupOpen(!isPopupOpen)}
                >
                  <div className='flex items-center'>
                    <div className='mr-2'>
                      <Image
                        src={selectedDrive.icon || '/placeholder.svg'}
                        alt={selectedDrive.name}
                        width={16}
                        height={16}
                        className='h-4 w-4'
                      />
                    </div>
                    <span className='text-sm font-medium'>
                      {selectedDrive.name}
                    </span>
                  </div>
                  <ChevronDown className='ml-2 h-4 w-4' />
                </Button>

                {isPopupOpen && (
                  <div
                    ref={popupRef}
                    className='absolute right-0 top-auto z-10 mt-1 w-64 rounded-md border-2 border-white bg-[#D0D9E2F5] shadow-lg'
                  >
                    <div className='flex items-center justify-between p-3'>
                      <span className='text-sm font-medium text-gray-600'>
                        Select Drive
                      </span>
                      <button
                        onClick={() => setIsPopupOpen(false)}
                        className='text-gray-400 hover:text-gray-600'
                      >
                        <X className='h-4 w-4' />
                      </button>
                    </div>
                    <div className='p-2'>
                      {driveOptions.map((drive, index) => (
                        <button
                          key={index}
                          className={`w-full ${drive.name === selectedDrive.name ? drive.bgColor : 'border border-gray-200 bg-white'} mb-2 flex items-center rounded-xl p-3 last:mb-0`}
                          onClick={() => handleDriveSelect(drive)}
                        >
                          <div className='mr-2 flex h-6 w-6 items-center justify-center'>
                            <Image
                              src={drive.icon || '/placeholder.svg'}
                              alt={drive.name}
                              width={16}
                              height={16}
                              className='h-4 w-4'
                            />
                          </div>
                          <span
                            className={`text-sm ${drive.name === selectedDrive.name ? 'text-white' : 'text-gray-600'}`}
                          >
                            {drive.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
