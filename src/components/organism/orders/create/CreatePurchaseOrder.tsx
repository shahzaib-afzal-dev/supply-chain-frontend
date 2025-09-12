'use client'

import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  MoreVertical,
  JapaneseYen,
  SquarePen,
  HelpCircle,
  X,
  Equal
} from 'lucide-react'
import signalSvg from '@/assets/orders/create/signal.svg'
import openAmountSvg from '@/assets/orders/create/openAmount.svg'
import filesvg from '@/assets/orders/create/file.svg'
import Image from 'next/image'
import CreateOrdersHeader from './Header'
import OrdersDataTable from './OrdersDataTable'
import VendorStatistics from './VandorStatistics'
import { useRouter } from 'next/navigation'
import SharePopover from '@/components/molecules/orders/create/SharePopover'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import StatusPopover from '@/components/molecules/orders/create/StatusPopover'
import ManageContactPopover from '@/components/molecules/orders/create/ManageContact'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectPurchaseOrders,
  selectPurchaseOrdersLoading,
  selectPurchaseOrdersError
} from '@/store/modules/purchaseorder/selectors'
import { getAllPurchaseOrdersAsync } from '@/store/modules/purchaseorder/thunks'
import OrderDataInitializer from '@/components/organism/orders/OrderDataInitializer'
import { useEffect } from 'react'

export default function PurchaseOrderDetails() {
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const orders = useAppSelector(selectPurchaseOrders)
  const loading = useAppSelector(selectPurchaseOrdersLoading)
  const error = useAppSelector(selectPurchaseOrdersError)

  useEffect(() => {
    dispatch(
      getAllPurchaseOrdersAsync({
        page: 1,
        limit: 100,
        status: '',
        orderType: ''
      })
    )
  }, [dispatch])

  return (
    <div className='mx-auto min-h-screen bg-slate-50 py-3'>
      <div className='mb-6 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <h1 className='text-2xl font-bold text-blue-900'>
            Purchase order details
          </h1>
          <HelpCircle className='h-5 w-5 text-blue-900' />
        </div>
        <Button
          className='rounded-full bg-[#003057] hover:bg-[#00254a]'
          onClick={() => router.push(`/orders/create/1`, { scroll: false })}
        >
          <SquarePen className='mr-2 h-4 w-4' />
          Create Purchase Order
        </Button>
      </div>
      <div className='rounded-[30px] bg-blue-50 px-4 py-6'>
        <Card className='mb-8 overflow-hidden rounded-2xl bg-[#003057] text-white'>
          <CardContent className='p-4'>
            <div className='flex flex-col items-center justify-between gap-3 lg:flex-row'>
              <div className='flex items-center gap-4'>
                <Avatar className='h-12 w-12 border-2 border-white'>
                  <AvatarImage
                    src='https://avatar.iran.liara.run/public/6'
                    alt='User'
                  />
                  <AvatarFallback className='bg-orange-300 text-white'>
                    JD
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className='text-lg font-semibold'>Order: DQ2390829823</h2>
                </div>
              </div>
              <div className='flex gap-2'>
                <ManageContactPopover />

                <StatusPopover />

                <Popover
                  open={isMenuPopoverOpen}
                  onOpenChange={setIsMenuPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <Button variant='outline'>
                      <MoreVertical className='h-4 w-4 text-blue-950' />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                    align='end'
                  >
                    <div className='p-4'>
                      <div className='mb-6 flex items-center justify-between'>
                        <h3 className='font-semibold'>Customize</h3>
                        <Button
                          variant='link'
                          className='h-auto p-0 text-sm text-blue-950'
                          onClick={() => setIsMenuPopoverOpen(false)}
                        >
                          <X />
                        </Button>
                      </div>

                      <div className='space-y-4'>
                        {/* Filter By Name */}
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            TITLE
                          </Label>
                          <input
                            className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                            placeholder='My Reminders'
                          />
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            SHOW TAB
                          </Label>
                          {[
                            'By Events',
                            'With Dates',
                            'Assigned To',
                            'By Type',
                            'By Location',
                            'By Vendor',
                            'By Status'
                          ].map((val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          ))}
                        </div>
                        <div>
                          <Label className='mb-2 block text-sm font-medium'>
                            SHOW BY REFERENCES
                          </Label>
                          {['By Reference 1', 'By Reference 2'].map(
                            (val, index) => (
                              <div
                                key={index}
                                className='flex items-center gap-2'
                              >
                                <Equal className='h-4 w-4' />
                                <Checkbox
                                  className='h-4 w-4'
                                  title='By Events'
                                />
                                <Label className='text-sm'>{val}</Label>
                              </div>
                            )
                          )}
                        </div>

                        <Image
                          src={HorizrontalLine}
                          alt=''
                          className='h-1 w-full text-gray-800'
                        />

                        {/* Action Buttons */}
                        <div className='flex items-center justify-end pt-0'>
                          <Button
                            className='sideBar w-full rounded-full px-4 py-2 text-white'
                            onClick={() => setIsMenuPopoverOpen(false)}
                          >
                            Save & Continue
                          </Button>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
          {/* Vendor to Card */}
          <Card className='createOrdercardblue overflow-hidden rounded-[30px] px-3 text-white'>
            <div className='flex items-center justify-between p-4'>
              <div className='flex items-center gap-2'>
                {/* <Building className='h-8 w-8' /> */}
                <Image src={openAmountSvg} alt='svg' className='h-8 w-8' />
                {/* <h3 className="font-semibold">Vendor to</h3> */}
              </div>
              <SharePopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-gray-400'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                }
                align='end'
              />
            </div>
            <CardContent className='p-4 pt-0'>
              <div className='flex flex-col gap-12'>
                <div className='space-y-4'>
                  {/* <p className="font-medium">Amazon Internal Account</p> */}
                  <p className='mt-1 text-lg text-white'>
                    Open Amount
                    <br />
                    Purchase Orders
                  </p>
                  <p className='text-3xl font-medium'>$1,906</p>
                </div>
                <div>
                  <Button className='rounded-full text-xs'>See more</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ship to Card */}
          <Card className='createOrdercards overflow-hidden rounded-[30px] px-3'>
            <div className='flex items-center justify-between p-4'>
              <div className='flex items-center gap-2'>
                {/* <Ship className='h-8 w-8 text-[#003057]' /> */}
                <Image src={signalSvg} alt='signal svg' className='h-8 w-8' />
                {/* <h3 className="font-semibold text-[#003057]">Ship to</h3> */}
              </div>
              <SharePopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-gray-400'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                }
                align='end'
              />
            </div>
            <CardContent className='p-4 pt-0'>
              <div className='flex flex-col gap-12'>
                <div className='space-y-4'>
                  {/* <p className="font-medium">Amazon Internal Account</p> */}
                  <p className='mt-1 text-lg text-blue-950'>
                    Transit Amount
                    <br />
                    Purchase Orders
                  </p>
                  <p className='text-3xl font-medium text-blue-950'>$63,890</p>
                </div>
                <div>
                  <Button className='rounded-full text-xs'>See more</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendor from Card */}
          <Card className='createOrdercards overflow-hidden rounded-[30px] px-3'>
            <div className='flex items-center justify-between p-4'>
              <div className='flex items-center gap-2'>
                {/* <ShieldCheck className='h-8 w-8 text-[#003057]' /> */}
                <Image src={filesvg} alt='signal svg' className='h-8 w-8' />
                {/* <h3 className="font-semibold text-[#003057]">Vendor from</h3> */}
              </div>
              <SharePopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-gray-400'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                }
                align='end'
              />
            </div>
            <CardContent className='p-4 pt-0'>
              <div className='flex flex-col gap-12'>
                <div className='space-y-4'>
                  {/* <p className="font-medium">Amazon Internal Account</p> */}
                  <p className='mt-1 text-lg text-blue-950'>
                    OVERDUE PURCH.
                    <br />
                    INVOICE
                  </p>
                  <p className='text-3xl font-medium text-blue-950'>$49,422</p>
                </div>
                <div>
                  <Button className='rounded-full text-xs'>See more</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status Card */}
          <Card className='createOrdercards overflow-hidden rounded-[30px] px-3'>
            <div className='flex items-center justify-between p-4'>
              <div className='sideBar rounded-full'>
                <JapaneseYen className='h-8 w-8 fill-current p-1 text-white' />
                {/* <h3 className='font-semibold text-[#003057]'>Status</h3> */}
              </div>
              <SharePopover
                trigger={
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-gray-400'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                }
                align='end'
              />
            </div>
            <CardContent className='p-4 pt-0'>
              <div className='flex flex-col gap-12'>
                <div className='space-y-4'>
                  {/* <p className="font-medium">Amazon Internal Account</p> */}
                  <p className='mt-1 text-lg text-blue-950'>
                    Quantity and Order
                    <br />
                    Lines Under Production
                  </p>
                  <p className='text-3xl font-medium text-blue-950'>0</p>
                </div>
                <div>
                  <Button className='rounded-full text-xs'>See more</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <CreateOrdersHeader />
      {loading && (
        <div className='flex h-64 items-center justify-center'>
          Loading orders...
        </div>
      )}
      {error && (
        <div className='flex h-64 items-center justify-center text-red-500'>
          Error: {error}
        </div>
      )}
      <OrderDataInitializer initialOrders={orders || []} />
      <OrdersDataTable />
      <VendorStatistics />
      {/* <LineItemsTable />
      <InvoiceTable /> */}
    </div>
  )
}
