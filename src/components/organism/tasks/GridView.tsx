'use client'

import { Card } from '@/components/ui/card'
import { ChevronDown } from 'lucide-react'
// import { useState } from 'react'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { useRouter } from 'next/navigation'

// const productions = [
//   {
//     id: 1,
//     type: 'NOOS Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 2,
//     type: 'Promotion Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 3,
//     type: 'Home Textile Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 4,
//     type: 'Airfryer Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 5,
//     type: 'Pakistan Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 6,
//     type: 'Bangladesh Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 7,
//     type: 'China Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 8,
//     type: 'Suitcases Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   },
//   {
//     id: 9,
//     type: 'Candles Productions',
//     createdBy: {
//       name: 'Asmah',
//       role: 'Ocean Electronic',
//       avatar: 'https://avatar.iran.liara.run/public/20'
//     },
//     assignedTo: {
//       name: 'Lisa Caroline',
//       avatar: 'https://avatar.iran.liara.run/public/13'
//     },
//     createdAt: '14 November',
//     orderNumber: 'CP 2324234234',
//     supplier: 'Van Merksteijn',
//     purchaseOrder: 'SB00000000',
//     taskType: 'Message',
//     taskTypeNote: '"Thank You"',
//     buyer: {
//       name: 'Zigmunt',
//       department: 'Einkmarket'
//     },
//     date: '23 APR 2024'
//   }
// ]

export default function TasksGridView() {
//   const [selected, setSelected] = useState('ISSUED')
//   const handleClick = (label: string) => {
//     setSelected(label)
//   }
  return (
    <div className='w-full bg-[#F8F9FE] p-6'>
      <div className='mb-6 justify-between lg:flex lg:items-center'>
        <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
          Task Status
        </h2>

        {/* <div className='mb-4 flex flex-col lg:flex-row gap-2 lg:rounded-full bg-white p-1 shadow-lg'>
          {buttonLabels.map((label, index) => (
            <button
              key={index}
              onClick={() => handleClick(label)}
              className={`${
                selected === label
                  ? 'bg-[#1B2559] text-white'
                  : 'text-[#1B2559] hover:bg-gray-100'
              } rounded-full px-4 py-1.5 text-sm ${index !== buttonLabels.length - 1 ? 'border-r' : ''}`}
            >
              {label}
            </button>
          ))}
        </div> */}
      </div>

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
        {/* Delivered Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            All Types
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='delivered' />
            </div>
          ))}
        </div>

        {/* Canceled Column */}
        <div className=' '>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            All Types
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='canceled' />
            </div>
          ))}
        </div>

        {/* Overdue Column */}
        <div className=' '>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            All Types
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='overdue' />
            </div>
          ))}
        </div>

        {/* Rejected Column */}
        <div className=' '>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            All Types
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='rejected' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ShippingCard({
  variant
}: {
  variant: 'delivered' | 'canceled' | 'overdue' | 'rejected'
}) {
  const router = useRouter();
  const variantStyles = {
    delivered:
      'border-l-[#FFDEDE] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',

    canceled:
      'border-l-[#EADEFF] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    overdue:
      'border-l-[#CAFF5F] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]',
    rejected:
      'border-l-[#FFBABB] bg-gray-50 shadow-[0px 3.61px 12.36px 0px #00000012]'
  }

  return (
    <Card className='rounded-xl hover:cursor-pointer' onClick={() => router.push(`/tasks/1`, { scroll: false })}>
      <div
        className={`border-l-8 py-3 px-4 ${variantStyles[variant]} space-y-1 rounded-xl`}
      >
        <div className='flex items-start justify-between '>
          <div>
            <div className=' text-sm font-medium text-blue-950'>
              CREATED BY
            </div>
            <div className="flex">
            <Avatar className='border-2 border-white'>
                <AvatarImage src='https://avatar.iran.liara.run/public/12' className='h-7 w-7' />
            </Avatar>
            <div className='flex flex-col'>
              <span className="text-xs text-blue-950">Lisa Carolos</span>
              <span className="text-xs text-blue-950">Ocean Electronic</span>
            </div>
            </div>
          </div>
          <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-blue-950'>
            1
          </button>
        </div>

        <div>
          <div className=' text-sm font-medium text-[#1B2559]'>
            ASSIGNED TO
          </div>
          <div className="flex items-center">
            <Avatar className='border-2 border-white'>
                <AvatarImage src='https://avatar.iran.liara.run/public/13' className='h-7 w-7' />
            </Avatar>
              <span className="text-xs text-blue-950">Lisa Carolos</span>
            </div>
        </div>

        <div>
          <div className=' text-sm font-medium text-[#1B2559]'>
            Order Number
          </div>
          <div className='text-xs text-blue-950'>Week 2 2024</div>
        </div>

        <div>
          <div className=' text-sm font-medium text-[#1B2559]'>
            Task Type
          </div>
          <div className="text-xs text-blue-950">Message</div>
          <div className="text-xs text-blue-950">Thank You</div>
        </div>

        <div className='flex items-center lg:gap-4 gap-12'>
          <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            Supplier
          </div>
          <div className='text-xs text-blue-950'>
            <div className=''>Van Egmont</div>

            <div>080380707307</div>
          </div>
          </div>
          <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            Buyer
          </div>
          <div className='text-xs text-blue-950'>
            <div className=''>Egmont</div>
            <div>Eliktmeet</div>
          </div>
          </div>
        </div>

        <div className='flex items-center lg:gap-4 gap-12'>
          <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            CREATED AT
          </div>
          <div className='text-xs flex items-center gap-1 text-blue-950'>
            <div className=''>November</div>

            <ChevronDown size={16}/>
          </div>
          </div>
          <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            PURCHASE ORDER
          </div>
          <div className='text-xs text-blue-950'>
            <div className=''>98000000000002</div>
          </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
