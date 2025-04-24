'use client'

import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog'
import {
  // CheckCircle2,
  MoreVertical,
  // Ship,
  // Building,
  // ShieldCheck,
  // MessageCircle,
  JapaneseYen,
  SquarePen,
  HelpCircle
} from 'lucide-react'
// import { PurchaseOrderPopovers } from './NewPopover'
import signalSvg from '@/assets/orders/create/signal.svg'
import openAmountSvg from '@/assets/orders/create/openAmount.svg'
import filesvg from '@/assets/orders/create/file.svg'
import Image from 'next/image'
import CreateOrdersHeader from './Header'
import OrdersDataTable from './OrdersDataTable'
import VendorStatistics from './VandorStatistics'
// import PurchaseOrderPopover from './purchaseOrderPopover'
// import { PurchaseOrderPopovers } from './NewPopover'
import { useRouter } from 'next/navigation'

export default function PurchaseOrderDetails() {
  const [status, setStatus] = useState('Active')
  const router = useRouter()
  // const [contact, setContact] = useState({
  //   name: "John Doe",
  //   accountNumber: "1234567890",
  //   address: "123 Main Street, Apartment 2",
  // })
  const contact = {
    name: 'John Doe',
    accountNumber: '1234567890',
    address: '123 Main Street, Apartment 2'
  }
  // console.log(setContact({
  //   name: "John Doe",
  //   accountNumber: "1234567890",
  //   address: "123 Main Street, Apartment 2",
  // }))
  return (
    <div className='mx-auto min-h-screen bg-slate-50 py-3'>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-blue-900">Purchase order details</h1>
          <HelpCircle className="w-5 h-5 text-blue-900" />
        </div>
      <Button className="bg-[#003057] rounded-full hover:bg-[#00254a]" onClick={() =>
                    router.push(`/orders/create/1`, { scroll: false })
                  }>
          <SquarePen   className="w-4 h-4 mr-2" />
          Create Purchase Order
        </Button>
      {/* <PurchaseOrderPopover /> */}
      {/* <PurchaseOrderPopovers/>  */}
      </div>
      <div className='rounded-[30px] bg-blue-50 px-4 py-6'>
        <Card className='mb-8 overflow-hidden rounded-2xl bg-[#003057] text-white'>
          <CardContent className='p-4'>
            <div className='flex flex-col lg:flex-row gap-3 items-center justify-between'>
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
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant='outline'
                      className='rounded-md bg-white text-[#003057] hover:bg-gray-100'
                    >
                      Manage Contact
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Manage Contact</DialogTitle>
                    </DialogHeader>
                    <div className='grid gap-4 py-4'>
                      <div>
                        <p>Contact information for this purchase order</p>
                        <p className='text-sm text-muted-foreground'>
                          {contact.name}, Account Number:{' '}
                          {contact.accountNumber}
                        </p>
                      </div>
                      <DialogClose asChild>
                        <Button>Save Changes</Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant='outline'
                      className='rounded-md bg-white text-[#003057] hover:bg-gray-100'
                    >
                      Change Status
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Change Status</DialogTitle>
                    </DialogHeader>
                    <div className='grid gap-4 py-4'>
                      <div className='flex flex-col gap-2'>
                        <Button
                          variant={status === 'Active' ? 'default' : 'outline'}
                          onClick={() => setStatus('Active')}
                          className={
                            status === 'Active'
                              ? 'bg-green-600 hover:bg-green-700'
                              : ''
                          }
                        >
                          Active
                        </Button>
                        <Button
                          variant={status === 'Pending' ? 'default' : 'outline'}
                          onClick={() => setStatus('Pending')}
                          className={
                            status === 'Pending'
                              ? 'bg-yellow-600 hover:bg-yellow-700'
                              : ''
                          }
                        >
                          Pending
                        </Button>
                        <Button
                          variant={
                            status === 'Completed' ? 'default' : 'outline'
                          }
                          onClick={() => setStatus('Completed')}
                          className={
                            status === 'Completed'
                              ? 'bg-blue-600 hover:bg-blue-700'
                              : ''
                          }
                        >
                          Completed
                        </Button>
                      </div>
                      <DialogClose asChild>
                        <Button>Save Changes</Button>
                      </DialogClose>
                    </div>
                  </DialogContent>
                </Dialog>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant='outline'
                      size='icon'
                      className='h-10 w-10 rounded-md bg-white text-[#003057] hover:bg-gray-100'
                    >
                      <MoreVertical className='h-5 w-5' />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                    <DropdownMenuItem className='text-red-600'>
                      Delete Order
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
          {/* Vendor to Card */}
          <Card className='createOrdercardblue overflow-hidden rounded-[30px] text-white px-3'>
            <div className='flex items-center justify-between p-4'>
              <div className='flex items-center gap-2'>
                {/* <Building className='h-8 w-8' /> */}
                <Image src={openAmountSvg} alt='svg' className='h-8 w-8'/>
                {/* <h3 className="font-semibold">Vendor to</h3> */}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-white hover:bg-[#00254a]'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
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
                <Image src={signalSvg} alt='signal svg' className='w-8 h-8'/>
                {/* <h3 className="font-semibold text-[#003057]">Ship to</h3> */}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-[#003057] hover:bg-gray-100'
                  >
                    <MoreVertical className='h-5 w-5' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>Edit Shipping</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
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
                <Image src={filesvg} alt='signal svg' className='w-8 h-8'/>
                {/* <h3 className="font-semibold text-[#003057]">Vendor from</h3> */}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-[#003057] hover:bg-gray-100'
                  >
                    <MoreVertical className='h-8 w-8' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>Edit Vendor</DropdownMenuItem>
                  <DropdownMenuItem>View Details</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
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
              <div className='rounded-full sideBar'>
                <JapaneseYen className='h-8 w-8 p-1 fill-current text-white' />
                {/* <h3 className='font-semibold text-[#003057]'>Status</h3> */}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8 text-[#003057] hover:bg-gray-100'
                  >
                    <MoreVertical className='h-8 w-8' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>View History</DropdownMenuItem>
                  <DropdownMenuItem>Export Status</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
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
      <CreateOrdersHeader/>
      <OrdersDataTable/>
      <VendorStatistics/>
      {/* <LineItemsTable />
      <InvoiceTable /> */}
    </div>
  )
}
