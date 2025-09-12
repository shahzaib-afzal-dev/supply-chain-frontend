'use client'

// import { useEffect } from 'react'
import ActionsMenu from '@/components/molecules/orders/SideBarAction'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import React from 'react'
// import { useAppSelector, useAppDispatch } from '@/store/hooks'
// import { getPurchaseOrderByIdAsync } from '@/store/modules/purchaseorder/thunks'
// import {
//   selectCurrentOrderLoading,
//   selectCurrentOrderError,
//   selectCurrentPurchaseOrder
// } from '@/store/modules/purchaseorder/selectors'
// import bgDetails from '@/assets/orders/bgDetailImage.svg'
// import { useParams } from 'next/navigation'

import { PurchaseOrder } from '@/store/modules/purchaseorder/types'
interface OrderProgressProps {
  currentStep: number
  order?: PurchaseOrder | null // Adjust to PurchaseOrder | null if it can be null
}
export default function Orderdetail({
  currentStep = 2,
  order
}: OrderProgressProps) {
  // const order = useAppSelector(selectCurrentPurchaseOrder)
  // console.log('order: ', order)
  // const dispatch = useAppDispatch()
  // const { slug } = useParams()
  // console.log(slug)

  // useEffect(() => {
  //   if (slug && typeof slug === 'string') {
  //     console.log('Fetching task with ID:', slug)
  //     const result = dispatch(getPurchaseOrderByIdAsync(slug))
  //     console.log('Dispatched getTaskByIdAsync, result:', result)
  //   } else {
  //     console.log('Invalid or missing task ID:', slug)
  //   }

  //   // return () => {
  //   //   dispatch(clear())
  //   // }
  // }, [dispatch, slug])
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
          {/* <h2 className='mb-4 text-sm font-semibold text-gray-900'>Actions</h2>
          {currentStep == 2 ? (
            <p className='text-sm text-gray-500'>No Actions Available</p>
          ) : (
            <div className='flex flex-col'>
              <div>
                <p>Attach File</p>
              </div>
              <p>Resend</p>
              <p>Update Logistical Status</p>
            </div>
          )} */}

          <ActionsMenu />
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
          <div className='grid grid-cols-3 gap-8'>
            <div className='space-y-8'>
              <h2 className='text-sm font-semibold text-gray-900'>Details</h2>

              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>
                  Destination
                </h3>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.addressLines?.join(', ')}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.city}, {order?.destination?.postalCode}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.countryName} (
                  {order?.destination?.countryCodeIso2})
                </p>
              </div>

              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>Incoterms</h3>
                <p className='text-sm text-gray-600'>
                  {order?.terms}, {order?.destination?.postalCode}
                </p>
              </div>

              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>
                  Payment Terms
                </h3>
              </div>
            </div>

            <div className='space-y-2'>
              <h2 className='mb-8 text-sm font-semibold text-gray-900'>
                Buyer
              </h2>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.names?.join(', ') ??
                  order?.buyerParty?.name ??
                  ''}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.addressLines?.join(', ')}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.city}{' '}
                {order?.buyerParty?.address?.postalCode}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.countryName}
              </p>
            </div>

            <div className='space-y-4 sm:space-y-8'>
              <h2 className='text-sm font-semibold text-gray-900'>Supplier</h2>

              <div className='space-y-2'>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.names?.[0] ?? ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.names?.[1] ?? ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.address?.addressLines?.[0]}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.address?.addressLines?.[1]}
                </p>
                <p className='text-sm text-gray-600'>NL</p>
                <p className='text-sm font-medium text-gray-900'>
                  Supplier Premises
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.names?.join(', ') ??
                    order?.supplierParty?.name ??
                    ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.addressLines?.join(', ')}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.city}{' '}
                  {order?.supplierParty?.address?.postalCode}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.countryName}
                </p>
              </div>

              <div className='space-y-2'>
                <p className='text-sm font-medium text-gray-900'>
                  Incoterms Code
                </p>
              </div>

              <div className='space-y-2'>
                <p className='text-sm font-medium text-gray-900'>
                  Payment Terms Code
                </p>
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
