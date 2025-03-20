'use client'

import { Card } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

const buttonLabels = [
  'ISSUED',
  'IN PROGRESS',
  'CONFIRMED',
  'REJECTED',
  'COMPLETED',
  'CANCELED'
]
export default function LogisticsStatus() {
  const [selected, setSelected] = useState('ISSUED')
  const handleClick = (label: string) => {
    setSelected(label)
  }
  return (
    <div className='w-full bg-[#F8F9FE] p-6'>
      <div className='mb-6 lg:flex lg:items-center justify-between'>
        <h2 className='mb-4 text-lg text-center font-semibold text-[#1B2559]'>
          Logistical Status
        </h2>

        <div className='mb-4 lg:flex-row element rounded-xl lg:rounded-full shipmentTabsContainer flex gap-1 overflow-scroll border px-2 shadow-md'>
          {buttonLabels.map((label, index) => (
            <div key={index} className={`flex gap-1 py-1`}>
            <button
              key={index}
              onClick={() => handleClick(label)}
              className={`${
                selected === label
                  ? 'shipmentTabsButton text-white'
                  : 'bg-transparent text-blue-900'
              } rounded-full px-4 text-sm ${index !== buttonLabels.length - 1 ? 'border-r' : ''}`}
            >
              {label}
            </button>
            {label !== 'CANCELED' ? <Image src={tabBorderSvg} alt='logo'/> : ''}
            </div>
          ))}
        </div>
      </div>

      
        {selected=='ISSUED'?
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              ISSUED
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
              IN PROGRESS
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='canceled' />
              </div>
            ))}
          </div>

          {/* Overdue Column */}
          <div className=' ' >
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              CONFIRM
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
              REJECTED
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>:selected=='IN PROGRESS'?
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              IN PROGRESS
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
              COMPLETED
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='canceled' />
              </div>
            ))}
          </div>

          {/* Overdue Column */}
          <div className=' ' >
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              CONFIRM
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
              REJECTED
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>:selected=='CONFIRMED'?
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
        {/* Delivered Column */}
        <div>
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            OPEN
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
            PRODUCED
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='canceled' />
            </div>
          ))}
        </div>

        {/* Overdue Column */}
        <div className=' ' >
          <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
            READY TO SHIP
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
            SHIPPED
          </div>
          {[1, 2, 3].map(i => (
            <div className='bg-blue-50 p-2' key={i}>
              <ShippingCard key={i} variant='rejected' />
            </div>
          ))}
        </div>
      </div>:<div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              ISSUED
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
              IN PROGRESS
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='canceled' />
              </div>
            ))}
          </div>

          {/* Overdue Column */}
          <div className=' ' >
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              CONFIRM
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
              REJECTED
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>}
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
    <Card className='rounded-xl hover:cursor-pointer' onClick={()=>router.push(`/orders`, { scroll: false })}>
      <div
        className={`border-l-8 p-4 ${variantStyles[variant]} space-y-3 rounded-xl`}
      >
        <div className='flex items-start justify-between'>
          <div>
            <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
              REFERENCE 1
            </div>
            <div className='text-xs text-[#A3AED0]'>01234567</div>
          </div>
          <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-[#A3AED0]'>
            1
          </button>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            REFERENCE 2
          </div>
          <div className='text-xs text-[#A3AED0]'>E12-34-567-890-123</div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>
            PROMOTION
          </div>
          <div className='text-xs text-[#A3AED0]'>Week 2 2024</div>
        </div>

        <div>
          <div className='mb-0.5 text-sm font-medium text-[#1B2559]'>NOOS</div>
          <div className='text-xs text-[#A3AED0]'>Week 2 2024</div>
        </div>

        <div>
          <div className='mb-1 text-sm font-medium text-[#1B2559]'>
            RECIPIENT
          </div>
          <div className='flex items-center gap-1'>
            <div className='flex gap-1'>
              <Image src={NLFlag} alt='' /> NL
            </div>

            <div>
              <ChevronRight size={16} />
            </div>
            <div className='flex gap-1'>
              <Image src={GRFlag} alt='' /> GR
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <div className='text-sm font-medium text-[#1B2559]'>CARRIER</div>
          <Image src={OneSvg} alt='carrier'/>
        </div>
      </div>
    </Card>
  )
}
