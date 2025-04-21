import React from 'react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Phone,
  MessageSquare,
  Mail,
  MoreVertical,
  Smartphone,
  Bell
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

export default function VendorProfile() {
  return (
    <div className='mt-20 w-full h-full lg:w-80'>
      <Card className='vendorProfile shadow-md'>
        <CardHeader className='flex flex-row items-center justify-between pb-2'>
          <CardTitle className='text-lg font-medium'>Vendor Profile</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' size='icon'>
                <MoreVertical className='h-5 w-5' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem>Edit Profile</DropdownMenuItem>
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col items-center'>
            {/* <div className='relative'>
                      <div className='absolute -right-1 -top-1 h-full w-full rotate-45 transform rounded-full border-4 border-t-4 border-b-transparent border-l-transparent border-r-transparent border-t-[#22C55E]'></div>
                      <Avatar className='h-24 w-24 border-4 border-white'>
                        <AvatarImage
                          src='https://avatar.iran.liara.run/public/7'
                          alt='Profile'
                        />
                        <AvatarFallback>PR</AvatarFallback>
                      </Avatar>
                    </div> */}
            <div className='relative h-28 w-28'>
              {/* Background circle */}
              <svg
                className='absolute left-0 top-0 h-full w-full'
                viewBox='0 0 36 36'
              >
                <path
                  className='text-gray-200'
                  strokeWidth='3.8'
                  fill='none'
                  d='M18 2.0845
         a 15.9155 15.9155 0 0 1 0 31.831
         a 15.9155 15.9155 0 0 1 0 -31.831'
                  stroke='white'
                />
                <path
                  className='text-green-500'
                  strokeWidth='3.8'
                  fill='none'
                  strokeLinecap='round'
                  strokeDasharray='90, 100'
                  d='M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'
                  stroke='url(#gradient)'
                />
                <defs>
                  <linearGradient
                    id='gradient'
                    x1='0%'
                    y1='0%'
                    x2='100%'
                    y2='0%'
                  >
                    <stop offset='0%' stopColor='#16a34a' />
                    <stop offset='100%' stopColor='#22c55e' />
                  </linearGradient>
                </defs>
              </svg>

              {/* Avatar */}
              <div className='absolute inset-1 flex items-center justify-center rounded-full bg-white'>
              <Avatar className='h-24 w-24 border-4 border-white'>
                        <AvatarImage
                          src='https://avatar.iran.liara.run/public/7'
                          alt='Profile'
                        />
                        <AvatarFallback>PR</AvatarFallback>
                      </Avatar>
              </div>
            </div>

            {/* <h3 className='mt-4 text-lg font-medium'>Good Morning Prashant</h3> */}
            <p className='mt-4 text-center text-sm text-gray-500'>
              Your profile need to be filled at least 90% to fulfill the
              requirements
            </p>

            <div className='mt-4 flex justify-center gap-4'>
              <Button
                variant='outline'
                size='icon'
                className='h-10 w-10 rounded-full'
              >
                <Bell className='h-5 w-5' />
              </Button>
              <Button
                variant='outline'
                size='icon'
                className='h-10 w-10 rounded-full'
              >
                <MessageSquare className='h-5 w-5' />
              </Button>
              <Button
                variant='outline'
                size='icon'
                className='h-10 w-10 rounded-full'
              >
                <Mail className='h-5 w-5' />
              </Button>
            </div>
            <h4 className='mt-6 w-full rounded-full bg-white px-3 py-1 font-medium'>
              About
            </h4>
            <div className='vendorProfileData w-full p-2'>
              <div className='space-y-2'>
                <div className='flex justify-between'>
                  <span className='flex items-center gap-1 text-sm text-gray-500'>
                    <Phone className='h-4 w-4' />
                    Phone
                  </span>
                  <span className='text-sm font-medium text-blue-600'>
                    (+1) 407-7044
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='flex items-center gap-1 text-sm text-gray-500'>
                    <Smartphone className='h-4 w-4' />
                    Mobile
                  </span>
                  <span className='text-sm font-medium text-blue-600'>
                    +1st a value
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='flex items-center gap-1 text-sm text-gray-500'>
                    <Mail className='h-4 w-4' />
                    Email
                  </span>
                  <span className='text-sm font-medium text-blue-600'>
                    +1st a value
                  </span>
                </div>
              </div>
            </div>

            {/* Chart */}
            {/* <div className='mt-6 h-32 w-full'>
                      <div className='flex h-full items-end justify-between'>
                        <div className='h-[30%] w-1/6 rounded-t-md bg-gradient-to-t from-[#0a2e52] to-[#2a5e8f]'></div>
                        <div className='h-[45%] w-1/6 rounded-t-md bg-gradient-to-t from-[#0a2e52] to-[#2a5e8f]'></div>
                        <div className='h-[65%] w-1/6 rounded-t-md bg-gradient-to-t from-[#0a2e52] to-[#2a5e8f]'></div>
                        <div className='h-[85%] w-1/6 rounded-t-md bg-gradient-to-t from-[#0a2e52] to-[#2a5e8f]'></div>
                        <div className='h-[70%] w-1/6 rounded-t-md bg-gradient-to-t from-[#0a2e52] to-[#2a5e8f]'></div>
                      </div>
                    </div> */}
            <div className='mt-14 w-full px-2'>
              <div className='flex h-32 items-end justify-between'>
                {/* 0% - Very Weak */}
                <div className='flex flex-col items-center'>
                  <div className='flex w-8 flex-col justify-end'>
                    <div className='h-[8px] rounded-t-md bg-[#D00000]'></div>
                    <div className='h-[10px] bg-[#9D0208]'></div>
                    <div className='h-[12px] bg-[#6A040F]'></div>
                    <div className='h-[14px]  bg-[#370617]'></div>
                  </div>
                  <div className='mt-2 text-center'>
                    <div className='text-xs font-semibold'>0%</div>
                    <div className='text-[10px] text-gray-500'>
                      Very
                      <br />
                      Weak
                    </div>
                  </div>
                </div>

                {/* 25% - Data Needed */}
                <div className='flex flex-col items-center'>
                  <div className='flex w-8 flex-col justify-end'>
                  <div className='h-[14px] rounded-t-md bg-[#B5C5D2]'></div>
                  <div className='h-[16px] bg-[#2A4B78]'></div>
                    <div className='h-[18px] bg-[#102F57]'></div>
                    <div className='h-[20px]  bg-[#0A1D3B]'></div>
                  </div>
                  <div className='mt-2 text-center'>
                    <div className='text-xs font-semibold'>25%</div>
                    <div className='text-[10px] text-gray-500'>
                      Data
                      <br />
                      Needed
                    </div>
                  </div>
                </div>

                {/* 50% - Weak */}
                <div className='flex flex-col items-center'>
                  <div className='flex w-8 flex-col justify-end'>
                  <div className='h-[18px] rounded-t-md bg-[#F4EFA6]'></div>
                  <div className='h-[20px] bg-[#B5AB2A]'></div>
                    <div className='h-[22px] bg-[#8E8600]'></div>
                    <div className='h-[24px]  bg-[#736E00]'></div>
                  </div>
                  <div className='mt-2 text-center'>
                    <div className='text-xs font-semibold'>50%</div>
                    <div className='text-[10px] text-gray-500'>Weak <br/> -</div>
                  </div>
                </div>

                {/* 75% - Strong */}
                <div className='flex flex-col items-center'>
                  <div className='flex w-8 flex-col justify-end'>
                  <div className='h-[20px] rounded-t-md bg-[#C2F2FA]'></div>
                  <div className='h-[22px] bg-[#8BE6F7]'></div>
                    <div className='h-[24px] bg-[#3DD3EC]'></div>
                    <div className='h-[30px]  bg-[#06B6D4]'></div>
                  </div>
                  <div className='mt-2 text-center'>
                    <div className='text-xs font-semibold'>75%</div>
                    <div className='text-[10px] text-gray-500'>Strong <br/> -</div>
                  </div>
                </div>

                {/* 100% - Very Strong */}
                <div className='flex flex-col items-center'>
                  <div className='flex w-8 flex-col justify-end'>
                  <div className='h-[24px] rounded-t-md bg-[#86FFAC]'></div>
                    <div className='h-[26px] bg-[#86EFAC]'></div>
                    <div className='h-[30px] bg-[#4ADE80]'></div>
                    <div className='h-[34px]  bg-[#22C55E]'></div>
                  </div>
                  <div className='mt-2 text-center'>
                    <div className='text-xs font-semibold'>100%</div>
                    <div className='text-[10px] text-gray-500'>
                      Very
                      <br />
                      Strong
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Button className='mt-6 w-full bg-[#0a2e52]'>Done</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
