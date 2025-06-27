import ActionsMenu from '@/components/molecules/orders/SideBarAction'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import React from 'react'
import pksvg from "@/assets/shipment/overview/flags/Pak.svg"
import CHsvg from "@/assets/shipment/overview/flags/CH.svg"
import Image from 'next/image'
// import bgDetails from '@/assets/orders/bgDetailImage.svg'

interface OrderProgressProps {
  currentStep: number
}
export default function Supplierdetail({ currentStep = 2 }: OrderProgressProps) {
  const messages = [
    {
      id: 1,
      avatar: 'https://avatar.iran.liara.run/public/15',
      message:
        'Automate order updates, including templates to jumpstart your SMS marketing campaign',
      initials: 'JD'
    },
    {
      id: 2,
      avatar: 'https://avatar.iran.liara.run/public/16',
      message:
        'Automate order updates, including templates to jumpstart your SMS marketing campaign',
      initials: 'AS'
    },
    {
      id: 3,
      avatar: 'https://avatar.iran.liara.run/public/17',
      message:
        'Automate order updates, including templates to jumpstart your SMS marketing campaign',
      initials: 'RB'
    }
  ]
  console.log(currentStep)
  return (
    <div className='w-full p-4'>
      <div className='grid grid-cols-1 lg:grid-cols-12 lg:gap-6'>
        {/* Actions Section */}
        <div className='col-span-2 space-y-2 rounded-3xl bg-white p-6 text-center shadow-sm'>

        <ActionsMenu/>
        </div>

        {/* Main Content Card  bg-gradient-to-br from-blue-100 to-purple-50*/}
        <div
          className='col-span-6 h-full w-full rounded-[5%] bg-gradient-radial from-[#7fecff] via-[#e6e6ff] to-[#ffd6ff] bg-[length:160%_120%] bg-center bg-no-repeat px-8 py-10 pl-14 shadow-sm'
          // style={{
          // backgroundImage: `url(${bgDetails.src})`,
          // backgroundRepeat: 'no-repeat',
          // backgroundSize: '160% 120%',
          // backgroundPosition: 'center',
          // width: '100%',
          // height: '100%',
          // boxShadow: 'none',
          // borderRadius: '5%'
          // }}
        >
          <div className='grid grid-cols-5 gap-8'>
            <div className='space-y-2'>
              <h2 className='text-sm font-semibold text-gray-900'>Vendor ID</h2>

              <div className='space-y-2'>
                <h3 className='text-sm text-gray-600'>1001</h3>
              </div>

              
            </div>
            <div className='space-y-2'>
              <h2 className='text-sm font-semibold text-gray-900'>Buyer</h2>

              <div className=' flex -ml-5 gap-1 items-center whitespace-nowrap'>
                <Avatar className='h-6 w-6'>
                  <AvatarImage src='https://avatar.iran.liara.run/public/15' alt='User avatar' />
                  <AvatarFallback>L</AvatarFallback>
                </Avatar>
                <h3 className='text-sm text-gray-600'> Laura Smits</h3>
              </div>
            </div>

            <div className='space-y-2'>
              <h2 className='mb-2 text-sm font-semibold text-gray-900 '>
                Contact Name
              </h2>
              <div >
                <p className='text-sm text-gray-600'>Foam Tech Ltd.</p>
              </div>
            </div>
            <div className='space-y-2'>
              <h2 className='text-sm font-semibold text-gray-900'>Country</h2>

              <div className='flex gap-1 items-center'>
                <Image src={pksvg || "/placeholder.svg"} alt="flag" width={20} height={20} />
                <span className="mx-1">{">"}</span>
                <Image src={CHsvg || "/placeholder.svg"} alt="flag" />
              </div>

            </div>

            <div className='space-y-8'>
              <h2 className='text-sm font-semibold text-gray-900'>Supplier</h2>

              <div className='space-y-2'>
                <p className='text-sm text-gray-600'>Name 1</p>
                <p className='text-sm text-gray-600'>Name 2</p>
                <p className='text-sm text-gray-600'>Address 1</p>
                <p className='text-sm text-gray-600'>Address 2</p>
                <p className='text-sm text-gray-600'>NL</p>
                <p className='text-sm text-gray-600'>Supplier Premises</p>
              </div>

              <div className='space-y-2'>
                <p className='text-sm text-gray-600'>Incoterms Code</p>
              </div>

              <div className='space-y-2'>
                <p className='text-sm text-gray-600'>Payment Terms Code</p>
              </div>
            </div>
          </div>
        </div>

        <div className='col-span-4 mx-auto w-full rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 p-6 shadow-sm'>
          {/* Show All Activities Button */}
          <Button
            variant='outline'
            className='button mb-8 flex w-full justify-between rounded-full bg-white shadow-sm hover:bg-gray-50'
          >
            Show All Activities
            <ChevronDown className='ml-2 h-4 w-4' />
          </Button>

          {/* Messages */}
          <div className='space-y-6'>
            {messages.map(message => (
              <div key={message.id} className='flex items-start gap-3'>
                <Avatar className='h-10 w-10'>
                  <AvatarImage src={message.avatar} alt='User avatar' />
                  <AvatarFallback>{message.initials}</AvatarFallback>
                </Avatar>
                <div className='max-w-md rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm'>
                  <p className='text-sm leading-relaxed text-gray-700'>
                    {message.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
