'use client'

import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { useState } from 'react'
import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import {
  ChartNoAxesGantt,
  ChevronRight,
  CirclePlus,
  Plane,
  RefreshCcw,
  Ship,
  Train
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

const buttons = [
  { type: 'all', label: 'All Types', icon: CirclePlus },
  { type: 'ocean', label: 'Ocean', icon: Ship },
  { type: 'rail', label: 'Rail', icon: Train },
  { type: 'air', label: 'Air', icon: Plane },
  { type: 'lcl', label: 'LCL', icon: RefreshCcw },
  { type: 'road', label: 'Road', icon: ChartNoAxesGantt }
] as const
type TransportType = 'all' | 'ocean' | 'rail' | 'air' | 'lcl' | 'road'

export default function ShipmentDashboardGridView() {
  const [activeType, setActiveType] = useState<TransportType>('all')

  return (
    <div className='w-full bg-[#F8F9FE] p-4'>
      <div className='mb-6 justify-between lg:flex lg:items-center'>
        <h2 className='mb-4 text-center text-lg font-semibold text-[#1B2559]'>
          Shipment Status
        </h2>

        <div className='mb-4 flex gap-1 overflow-scroll border element shipmentTabsContainer px-2 shadow-md lg:flex-row lg:rounded-full'>
          {buttons.map(({ type, label, icon: Icon }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
            <Button
              key={type}
              className={`rounded-full px-4 ${
                activeType === type
                  ? 'shipmentTabsButton text-white'
                  : 'bg-transparent text-blue-900'
              } ${type !== 'road' ? 'border-r' : ''}`}
              onClick={() => setActiveType(type)}
            >
              <Icon className='mr-2 h-4 w-4' />
              {label}
            </Button>
            {
              type !=='road'? <Image src={tabBorderSvg} alt='logo'/>: ''
            }
            </div>
          ))}
        </div>
      </div>

      {activeType == 'all' ? (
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
      ) : activeType == 'ocean' ? (
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              OCEAN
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
              OCEAN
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
              OCEAN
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
              OCEAN
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>
      ) : activeType == 'rail' ? (
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              RAIL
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
              RAIL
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
              RAIL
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
              rail
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-4'>
          {/* Delivered Column */}
          <div>
            <div className='rounded-t-2xl bg-[#1B2559] px-4 py-2 text-sm font-medium text-white'>
              AIR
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
              AIR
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
              AIR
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
              AIR
            </div>
            {[1, 2, 3].map(i => (
              <div className='bg-blue-50 p-2' key={i}>
                <ShippingCard key={i} variant='rejected' />
              </div>
            ))}
          </div>
        </div>
      )}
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
    <Card className='rounded-xl hover:cursor-pointer' onClick={()=>router.push('/shipments/', { scroll: false })}>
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
        <div className='flex justify-between'>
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
            <Image src={OneSvg} alt='carrier' className='ml-4' />
          </div>
        </div>
      </div>
    </Card>
  )
}
