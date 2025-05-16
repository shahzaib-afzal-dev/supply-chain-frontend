import { ChevronLeft, ChevronRight, Edit, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function TeamConnectionsTable() {
  const suppliers = [
    {
      id: 1,
      name: 'Dummy supplier (Royal Home Brands)',
      accountCode: '40000',
      date: 'July 5, 2024'
    },
    {
      id: 2,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 3,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 4,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 5,
      name: 'Dummy supplier (Royal Home Brands)',
      accountCode: '40000',
      date: 'July 5, 2024'
    },
    {
      id: 6,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 7,
      name: 'Dummy supplier (Royal Home Brands)',
      accountCode: '40000',
      date: 'July 5, 2024'
    },
    {
      id: 8,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 9,
      name: 'Dummy supplier (Royal Home Brands)',
      accountCode: '40000',
      date: 'July 5, 2024'
    },
    {
      id: 10,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    },
    {
      id: 11,
      name: 'Dummy supplier (Royal Home Brands)',
      accountCode: '40000',
      date: 'July 5, 2024'
    },
    {
      id: 12,
      name: 'Dummy supplier2 (Royal Home Brands)',
      accountCode: '543433',
      date: 'July 5, 2024'
    }
  ]

  return (
    <div className='min-h-screen w-full bg-gray-50'>
      <div className='container mx-auto px-4 py-8'>
        <h1 className='mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6'>
          Connections
        </h1>

        <div className='profileSettingbox relative rounded-3xl p-0 shadow-sm md:p-5'>
          {/* Table container with horizontal scroll for mobile */}
          <div className='overflow-x-auto'>
            {/* Header */}
            <div className='mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white'>
              <div className='w-8'>
                <Edit className='h-4 w-4' />
              </div>
              <div className='ml-4 flex-1 font-medium'>Name</div>
              {/* <div className='w-32 font-medium'>Account code</div> */}
              <div className='w-44 font-medium'>Position</div>
              <div className='w-32 font-medium'>Connected</div>
              <div className='w-10'></div>
            </div>

            {/* Table body */}
            <div className='min-w-[700px]'>
              {suppliers.map((supplier, index) => (
                <div
                  key={supplier.id}
                  className='mb-1 rounded-lg bg-white hover:bg-gray-50'
                >
                  <div className='flex items-center px-5 py-4'>
                    <div className='w-8'>
                      <Edit className='h-4 w-4 text-gray-600' />
                    </div>
                    <div className='ml-4 flex flex-1 items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-[#0a3356] text-white'>
                        <Avatar className='h-8 w-8'>
                          <AvatarImage
                            src={`https://avatar.iran.liara.run/public/3${index}`}
                            alt='avatar'
                          />
                          <AvatarFallback>
                            {supplier.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <span className='text-sm'>{supplier.name}</span>
                    </div>
                    <div className='w-44 text-sm'>{supplier.accountCode}</div>
                    {/* <div className='w-48 text-sm'></div> */}
                    <div className='w-32 text-sm text-gray-500'>
                      {supplier.date}
                    </div>
                    <div className='w-10'>
                      <Button variant='ghost' size='icon' className='h-8 w-8'>
                        <MoreVertical size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Pagination - made responsive */}
        <div className='flex justify-between'>
          <div className='bottom-4 mb-2 ml-10 flex justify-start md:mb-4'>
            <button className='sideBar flex h-10 w-10 items-center justify-center rounded-full shadow-lg'>
              <Image src={userIcon} alt='User Icon' width={20} height={20} />
            </button>
          </div>
          <div className='flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5'>
            <div className='flex items-center gap-2'>
              <span className='text-gray-500'>Items per page:</span>
              <div className='relative'>
                <select className='appearance-none bg-transparent py-1 pl-2 pr-6 focus:outline-none'>
                  <option>10</option>
                  <option>20</option>
                  <option>50</option>
                </select>
                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center'>
                  <svg
                    className='h-4 w-4 text-gray-500'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 9l-7 7-7-7'
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className='flex items-center'>
              <Button
                variant='ghost'
                size='icon'
                className='h-8 w-8 text-gray-500'
              >
                <ChevronLeft size={16} />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-8 w-8 text-gray-500'
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </div>
        {/* Floating Action Button */}
      </div>
    </div>
  )
}
