'use client'

import { CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
interface OrderEditModalProps {
  isOpen: boolean
  setIsOpen: (value: boolean) => void;
}

export default function OrderEditModal({
  isOpen,
  setIsOpen
}: OrderEditModalProps) {
  return (
    <>
      {isOpen && (
        <div className='element fixed inset-0 flex justify-end overflow-scroll bg-black bg-opacity-50'>
          <div className='popover element h-full w-[650px] overflow-scroll rounded-t-3xl px-8 py-4 text-blue-900 shadow-lg lg:mr-20 lg:mt-10'>
            <div className='flex h-full flex-col'>
              {/* Header */}
              <div className='border-b p-6'>
                <h2 className='text-xl font-semibold text-blue-900'>
                  Stel Wadjiginy Voor
                </h2>
                <p className='mt-2 text-sm text-blue-900'>
                  Keep your customers up to date regarding updates to their
                  purchases and returns. Sending order update messages builds
                  trusting the purchase process and leads to long-lasting
                  relationships between your brand and customers
                </p>
              </div>

              {/* Tabs */}
              <Tabs defaultValue='order-line' className='flex-1'>
                <TabsList className='w-full justify-center rounded-full border-b bg-white h-14 p-0'>
                  <TabsTrigger
                    value='order-line'
                    className='rounded-none border-b-2 border-transparent px-4 md:px-24 py-3 text-blue-900 data-[state=active]:rounded-full data-[state=active]:border-blue-900 data-[state=active]:bg-blue-900 data-[state=active]:text-white'
                  >
                    Order Line
                  </TabsTrigger>
                  <TabsTrigger
                    value='additional'
                    className='rounded-none border-b-2 border-transparent px-4 md:px-20 py-3 text-blue-900 data-[state=active]:rounded-full data-[state=active]:border-blue-900 data-[state=active]:bg-blue-900 data-[state=active]:text-white'
                  >
                    Additional Order Line
                  </TabsTrigger>
                </TabsList>

                <TabsContent value='order-line' className='space-y-6 px-4 py-2'>
                  {/* Reason Section */}
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium'>Reason</Label>
                    <input
                      placeholder='What is reason for the change?'
                      className='w-full rounded-lg p-3'
                    />
                  </div>

                  {/* Delivery Section */}
                  <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                      <Label className='text-sm font-medium'>Delivery</Label>
                      <div className='flex gap-2'>
                        <Button
                          className='rounded-full bg-blue-900 pb-1 text-lg'
                          size='icon'
                        >
                          {/* <span className="sr-only ">Remove</span> */}−
                        </Button>
                        <Button
                          className='rounded-full bg-blue-900 pb-1 text-lg'
                          size='icon'
                        >
                          {/* <span className="sr-only ">Remove</span> */}+
                        </Button>
                      </div>
                    </div>

                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-3'>
                      <div className=''>
                        <Label className='text-xs text-blue-900'>
                          Position
                        </Label>
                        <input
                          defaultValue='1'
                          className='mt-1 w-full rounded-lg p-2 lg:w-44'
                        />
                      </div>
                      <div>
                        <Label className='rounded-lg text-xs text-blue-900'>
                          Date
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant='outline'
                              className={cn(
                                'mt-1 w-full justify-start text-left font-normal'
                              )}
                            >
                              <CalendarIcon className='mr-2 h-4 w-4' />
                              12/02/2023
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className='w-auto p-0'>
                            <Calendar />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label className='text-xs text-blue-900'>
                          Quantity
                        </Label>
                        <div className='mt-1 flex gap-2'>
                          <input
                            defaultValue='500'
                            className='rounded-lg p-2'
                            placeholder='PEC'
                          />
                          <div className='rounded bg-gray-100 px-3 py-2 text-sm lg:hidden'>
                            PEC
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price Section */}
                  <div className='space-y-4'>
                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
                      <div>
                        <Label className='text-xs text-blue-900'>Price</Label>
                        <div className='mt-1 flex gap-2'>
                          <input
                            defaultValue='$1380'
                            className='rounded-lg p-2'
                          />
                          <div className='rounded bg-gray-100 px-1 py-2  text-sm text-gray-800'>
                            100/ PEC
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label className='text-xs text-blue-900'>
                          Discount
                        </Label>
                        <div className='mt-1 flex gap-2'>
                          <input defaultValue='10' className='rounded-lg p-2' />
                          <div className='rounded bg-gray-100 px-3 py-2 text-sm text-gray-800'>
                            %
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Note Section */}
                  <div className='space-y-4'>
                    <Label className='text-sm font-medium'>Note</Label>
                    <div className='flex gap-2'>
                      <input defaultValue='$180' className='rounded-lg p-2' />
                      <div className='rounded bg-gray-100 px-1 py-2 text-sm text-gray-800'>
                        15/ PEC
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Footer */}
              <div className='flex justify-end gap-3 border-t-2 p-4'>
                <Button variant='outline' onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button
                  className='bg-blue-900 hover:shadow-xl'
                  onClick={() => setIsOpen(false)}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}