'use client'

import { Fragment, useState } from 'react'
import {
  Calendar,
  ChevronDown,
  Info,
  Maximize2,
  Minimize2,
  Plus,
  Search
} from 'lucide-react'
import { Button } from '@/components/ui/button'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import OrderLineTable from '@/components/organism/orders/create/orderSlug/OrderLineTable'
import PaymentForm from '@/components/organism/orders/create/orderSlug/PrePayment'
import VendorHistory from '@/components/organism/orders/create/orderSlug/VendorHistory'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'

export default function Createorder() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(true)

  const vendorData = [
    {
      id: '106039',
      name: 'Evergreen Line',
      locationCode: '',
      address: 'Centrale Markt 5',
      city: 'Zeewolde-west'
    },
    {
      id: '106038',
      name: 'Dick Vijn logistiek BV',
      locationCode: '',
      address: 'Parellaan 2',
      city: 'Hoofddorp'
    },
    {
      id: '106039',
      name: 'Eurobox Self Storage Hoofddorp',
      locationCode: '',
      address: 'Columbus 5',
      city: 'Nieuw-Vennep'
    },
    {
      id: '106039',
      name: 'Eurobox Self Storage Hoofddorp',
      locationCode: '',
      address: 'Frankweg 20',
      city: 'Zeewolde-west'
    },
    {
      id: '106039',
      name: 'Evergreen Line',
      locationCode: '',
      address: 'Centrale Markt 5',
      city: 'Zeewolde-west'
    }
  ]

  return (
    <div className='relative'>
      {/* Curved corner in top-right */}
      {/* <div className="absolute top-0 right-0 w-16 h-16 bg-[#003366] rounded-bl-3xl z-10"></div> */}

      <div className='max-h-screen rounded-lg bg-white'>
        <div className=''>
          <h1 className='mb-4 p-2 text-2xl font-bold text-[#003366]'>
            Royal Home
          </h1>

          <div className='overflow-hidden rounded-xl border-gray-200 p-2'>
            {/* Top Navigation */}
            <div className='sideBar element mb-4 flex space-x-4 overflow-x-scroll rounded-xl p-2 text-white'>
              <Button
                variant='ghost'
                className='rounded-lg bg-white px-6 text-blue-950 hover:bg-white/90'
              >
                Process
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Release
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Posting
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Order
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Request to approval
              </Button>
              <Button
                variant='ghost'
                className='rounded-md text-white hover:bg-white/80'
              >
                Print
              </Button>
            </div>

            {/* Main Content */}
            <div className='mb-4 flex flex-col p-6 pb-4 md:flex-row'>
              {/* Left Form Section */}
              <div className='flex-1 pr-0 md:pl-2 md:pr-4'>
                <div className='mb-4 flex items-center justify-between border-b'>
                  <h2 className='text-lg font-semibold text-[#002b49]'>
                    General
                  </h2>
                  <button
                    className='text-sm text-[#002b49]'
                    onClick={() => {
                      setShowDetails(!showDetails)
                    }}
                  >
                    Show {showDetails ? 'less' : 'more'}
                  </button>
                </div>

                {showDetails && (
                  <div className='grid h-[700px] grid-cols-1 gap-4 overflow-y-scroll md:grid-cols-2'>
                    {/* Left Column */}
                    <div className='space-y-4'>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Name
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='30000'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <ChevronDown className='absolute right-2 hover:cursor-pointer top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='Graphic Design Institute'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button
                            className='absolute -top-1 right-2 text-3xl text-gray-500'
                            onClick={() => setIsDialogOpen(true)}
                          >
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Document Date
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          BUY-FROM
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='33 Hatch Drive'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Address 2
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>City</label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='Miami'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>State</label>
                        <input
                          type='text'
                          value='FL'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                          readOnly
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          ZIP Code
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='33125'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Country/Region
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='US'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact No.
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='CT000015'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Contact
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='Bryan Jasso'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <button className='absolute right-2 -top-1.5 text-3xl text-gray-500'>
                            ...
                          </button>
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Document Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='4/8/20'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Posting Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='4/8/20'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className='space-y-4'>
                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Due Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='4/8/20'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Invoice No.
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Purchaser Code
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          No. of Archived Versions
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Order Date
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            value='4/8/20'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                            readOnly
                          />
                          <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Quote No.
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Order No.
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Vendor Shipment No.
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Alternate Vendor Address
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Responsibility Center
                        </label>
                        <div className='relative'>
                          <input
                            type='text'
                            className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2 pr-8'
                          />
                          <ChevronDown className='absolute right-2 top-3 h-5 w-5 text-gray-500' />
                        </div>
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>
                          Assigned User ID
                        </label>
                        <input
                          type='text'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                        />
                      </div>

                      <div className='space-y-1'>
                        <label className='text-sm text-[#002b49]'>Status</label>
                        <input
                          type='text'
                          value='Open'
                          className='w-full rounded-lg border border-gray-200 bg-gray-100 p-2'
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Tabs table and tools */}
                {/* <div className='mt-6'>
                  <div className='w-full rounded-xl bg-[#002b49] p-2'>
                    <div className='flex space-x-1 overflow-x-auto'>
                      <Button className='whitespace-nowrap rounded-xl bg-white px-6 py-2 text-[#002b49] hover:bg-white/80 hover:text-blue-950'>
                        Lines
                      </Button>
                      <Button className='whitespace-nowrap rounded-xl px-6 py-2 text-white hover:bg-white/80 hover:text-blue-950'>
                        Manage
                      </Button>
                      <Button className='whitespace-nowrap rounded-xl px-6 py-2 text-white hover:bg-white/80 hover:text-blue-950'>
                        More options
                      </Button>
                    </div>
                  </div>

                  <div className='mt-4 overflow-x-auto rounded border border-gray-200'>
                    <table className='w-full min-w-[600px]'>
                      <thead>
                        <tr className='bg-gray-50 text-sm text-[#002b49]'>
                          <th className='w-8 border-b border-r border-gray-200 p-2'></th>
                          <th className='border-b border-r border-gray-200 p-2 text-left'>
                            Type
                          </th>
                          <th className='border-b border-r border-gray-200 p-2 text-left'>
                            No
                          </th>
                          <th className='border-b border-r border-gray-200 p-2 text-left'>
                            Description
                          </th>
                          <th className='border-b border-r border-gray-200 p-2 text-left'>
                            Location Code
                          </th>
                          <th className='border-b border-gray-200 p-2 text-left'>
                            Bin Code
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className='border-r border-gray-200 p-2 text-center'>
                            →
                          </td>
                          <td className='border-r border-gray-200 p-2'>Item</td>
                          <td className='relative border-r border-gray-200 p-2'>
                            1908-S
                            <button className='absolute right-2 top-2.5 text-gray-500'>
                              :
                            </button>
                          </td>
                          <td className='border-r border-gray-200 p-2'>
                            Blue armless
                          </td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='p-2'></td>
                        </tr>
                        <tr>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='p-2'></td>
                        </tr>
                        <tr>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='border-r border-gray-200 p-2'></td>
                          <td className='p-2'></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  
                  <div className='mt-8 space-y-2'>
                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Subtotal Excl. Tax (USD)
                      </label>
                      <input
                        type='text'
                        value='0.00'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>

                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Inv. Discount Amount (USD)
                      </label>
                      <input
                        type='text'
                        value='0.00'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>

                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Invoice Discount %
                      </label>
                      <input
                        type='text'
                        value='0'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>

                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Total Excl. Tax (USD)
                      </label>
                      <input
                        type='text'
                        value='0.00'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>

                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Total Tax (USD)
                      </label>
                      <input
                        type='text'
                        value='0.00'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>

                    <div className='flex items-center justify-between'>
                      <label className='text-sm text-[#002b49]'>
                        Total Incl. Tax (USD)
                      </label>
                      <input
                        type='text'
                        value='0'
                        className='w-24 rounded border border-gray-200 bg-gray-100 p-2 text-right'
                        readOnly
                      />
                    </div>
                  </div>
                </div> */}
              </div>

              {/* Right Sidebar */}
              <div className='purchaseorderPopoverRightside h-fit w-80 rounded-xl border-l p-4 pb-44'>
                <Tabs defaultValue='details'>
                  <TabsList className='grid grid-cols-2'>
                    <TabsTrigger
                      value='details'
                      className='flex items-center gap-1'
                    >
                      <Info className='h-4 w-4' />
                      <span>Details</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value='attachment'
                      className='flex items-center gap-1'
                    >
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='h-4 w-4'
                      >
                        <path d='M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48' />
                      </svg>
                      <span>Attachment</span>
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value='details' className='mt-4'>
                    <div className='space-y-4 whitespace-nowrap'>
                      <h3 className='font-medium text-[#003366]'>
                        Vendor Statistics
                      </h3>
                      <div className='grid grid-cols-2 gap-1 text-sm'>
                        <div className='text-blue-950'>Vendor No.</div>
                        <div className='text-right font-medium'>30000</div>
                        <div className='text-blue-950'>Balance ($)</div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Outstanding Orders ($)
                        </div>
                        <div className='text-right font-medium'>3,880.45</div>
                        <div className='text-blue-950'>
                          Amt. Rcd. Not Invd. ($)
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>
                          Outstanding Invoices ($)
                        </div>
                        <div className='text-right font-medium'>4,508.39</div>
                        <div className='text-blue-950'>Total ($)</div>
                        <div className='text-right font-medium'>15,368.41</div>
                        <div className='text-blue-950'>
                          Overdue Amounts ($) as of 0
                        </div>
                        <div className='text-right font-medium'>6,979.57</div>
                        <div className='text-blue-950'>
                          Invoiced Prepayment Amoun
                        </div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Payments ($)</div>
                        <div className='text-right font-medium'>76,172.85</div>
                        <div className='text-blue-950'>Refunds ($)</div>
                        <div className='text-right font-medium'>0.00</div>
                        <div className='text-blue-950'>Last Payment Date</div>
                        <div className='text-right font-medium'>2/14/2019</div>
                      </div>

                      <Separator className='my-4' />
                    </div>
                  </TabsContent>
                  <TabsContent value='attachment'>
                    <div className='flex h-96 items-center justify-center text-gray-500'>
                      No attachments
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            <OrderLineTable />
            {/* <PrepaymentForm /> */}
            <div className='mt-4 flex flex-col gap-6 rounded-lg bg-white p-4 md:flex-row'>
              <div className='w-full md:w-3/5'>
                <PaymentForm />
              </div>
              <div className='mt-4 w-full md:mt-0 md:w-2/5'>
                <VendorHistory />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
          <DialogTitle className='sr-only'>Select Vendors</DialogTitle>
          <div className='mt-2 flex items-center justify-between rounded-xl px-4 py-2 text-blue-950'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Vendors</h2>
              <div className='flex items-center rounded-md border-none px-2 py-1 hover:cursor-pointer'>
                <Search className='mr-1 h-4 w-4 text-blue-950' />
                <ChevronDown className='h-4 w-4 text-blue-950' />
              </div>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-1 border-none bg-transparent text-blue-950 hover:bg-[#003a63] hover:text-white'
              >
                <Plus className='h-3 w-3' />
                <span>New</span>
              </Button>
            </div>
            <div className='-mt-4 mr-4 flex items-center gap-2'>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Maximize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Minimize2 className='h-3 w-3' />
              </Button>
              {/* <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full border-white bg-[#004565] p-0 text-white hover:bg-[#004565] hover:text-[#00264c]'
                onClick={() => setIsDialogOpen(false)}
              >
                <X className='h-3 w-3 text-white' />
              </Button> */}
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-white hover:bg-gray-100'>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      NO.
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Name
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Location Code
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Address
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      City
                    </TableHead>
                    {/* <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      unit cost
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      vendor item no.
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      vendor no.
                    </TableHead> */}
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {vendorData.map((vendor, index) => (
                    <Fragment key={index}>
                    <TableRow
                      key={index}
                      className='bg-[#EEEEEE] hover:bg-[#e5f0ff] hover:cursor-pointer'
                    >
                      <TableCell className='rounded-l-xl  px-2 py-3 text-sm'>
                        {vendor.id}
                      </TableCell>
                      <TableCell className='  px-2 py-3 text-sm'>
                        {vendor.name}
                      </TableCell>
                      <TableCell className='  px-2 py-3 text-sm'>
                        {/* You can add an <a> tag here if needed */}
                        {vendor.locationCode}
                      </TableCell>
                      <TableCell className='  px-2 py-3 text-sm'>
                        {vendor.address}
                      </TableCell>
                      <TableCell className='rounded-r-xl  px-2 py-3 text-sm'>
                        {vendor.city}
                      </TableCell>
                    </TableRow>
                    {/* Spacer Row */}
                    <tr>
                    <td colSpan={8} className='h-2 bg-transparent'></td>
                  </tr>
                  </Fragment>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}


{/* <TableBody>
                  <TableRow className='bg-white hover:bg-[#e5f0ff]'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      106039
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Evergreen Line
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Centrale Markt 5
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Zeewolde-west
                    </TableCell>
                  </TableRow>
                  <TableRow className='bg-white hover:bg-[#e5f0ff]'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      106038
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Dick Vijn logistiek BV
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                     
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Parellaan 2
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Hoofddorp
                    </TableCell>
                  </TableRow>
                  <TableRow className='bg-white hover:bg-[#e5f0ff]'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    106039
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    Eurobox Self Storage Hoofddorp
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    Columbus 5
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    Nieuw-Vennep
                    </TableCell>
                  </TableRow>
                  <TableRow className='bg-white hover:bg-[#e5f0ff]'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    106039
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    Eurobox Self Storage Hoofddorp
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    Frankweg 20
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Zeewolde-west
                    </TableCell>
                  </TableRow>
                  <TableRow className='bg-white hover:bg-[#e5f0ff]'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    106039
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Evergreen Line
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Centrale Markt 5
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Zeewolde-west
                    </TableCell>
                  </TableRow>
                </TableBody> */}