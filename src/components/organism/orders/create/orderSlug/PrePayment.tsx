'use client'

import { useState, useEffect } from 'react'
import { Calendar, ChevronDown, Edit3 } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { OrderFormData } from '@/types/order'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import Image from 'next/image'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import { useCallback } from 'react'
interface PaymentFormProps {
  onPaymentFormUpdate: (paymentData: Partial<OrderFormData>) => void
  initialData: OrderFormData
}

export default function PaymentForm({
  onPaymentFormUpdate,
  initialData
}: PaymentFormProps) {
  const [compressPrePay, setCompressPrePay] = useState(true)
  const [selectedAddress, setSelectedAddress] = useState('default')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setCompressPrePay(initialData.compressPrePay)
  }, [initialData.compressPrePay])

  const handleInputChange = useCallback(
    (field: keyof OrderFormData, value: string | boolean) => {
      onPaymentFormUpdate({ [field]: value })
    },
    [onPaymentFormUpdate]
  )

  // const handleInputChange = (
  //   field: keyof OrderFormData,
  //   value: string | boolean
  // ) => {
  //   onPaymentFormUpdate({ [field]: value })
  // }

  const handleSwitchChange = useCallback(
    (checked: boolean) => {
      setCompressPrePay(checked)
      handleInputChange('compressPrePay', checked)
    },
    [handleInputChange]
  )

  // const handleSwitchChange = (checked: boolean) => {
  //   setCompressPrePay(checked)
  //   handleInputChange('compressPrePay', checked)
  // }

  const addresses = [
    { id: 'default', label: 'Default (Address)', hasEdit: true },
    { id: 'warehouse', label: 'Warehouse A', hasEdit: false },
    { id: 'office', label: 'Main Office', hasEdit: false },
    { id: 'logistics', label: 'Third-Party Logistic Center', hasEdit: false },
    { id: 'attention', label: 'Attention', hasEdit: false },
    { id: 'content', label: 'Content', hasEdit: false }
  ]
  const remit = [
    { id: 'default', label: 'R001 – Accounts Payable)', hasEdit: true },
    { id: 'vendor', label: 'R002 – Vendor Direct', hasEdit: false },
    { id: 'finance', label: 'R003 – Finance Dept', hasEdit: false },
    { id: 'external', label: 'R004 – External Partner', hasEdit: false }
  ]
  const vendor = [
    { id: 'default', label: 'Default (Vendor)', hasEdit: true },
    { id: 'vendor', label: 'Vendor A – Local', hasEdit: false },
    { id: 'finance', label: 'Vendor B – International', hasEdit: false },
    { id: 'external', label: 'Vendor C – On Contract', hasEdit: false }
  ]
  const transaction = [
    { id: 'default', label: 'None', hasEdit: true },
    { id: 'vendor', label: 'Duty-Free', hasEdit: false },
    { id: 'finance', label: 'Government Contract', hasEdit: false },
    { id: 'external', label: 'Export Incentive', hasEdit: false }
  ]
  const transactionType = [
    { id: 'default', label: 'Import', hasEdit: true },
    { id: 'vendor', label: 'Export', hasEdit: false },
    { id: 'finance', label: 'Domestic Purchase', hasEdit: false },
    { id: 'external', label: 'Transit Trade', hasEdit: false }
  ]
  const entryPoint = [
    { id: 'default', label: 'Port of Karachi', hasEdit: true },
    { id: 'vendor', label: 'London Port', hasEdit: false },
    { id: 'finance', label: 'Mumbai Port', hasEdit: false },
    { id: 'external', label: 'Jaddah Port', hasEdit: false }
  ]
  const transportMethod = [
    { id: 'default', label: 'Sea Freight', hasEdit: true },
    { id: 'vendor', label: 'Air Freight', hasEdit: false },
    { id: 'finance', label: 'Road Transport', hasEdit: false },
    { id: 'external', label: 'Rail Transport', hasEdit: false }
  ]

  const handleAddressChange = (addressId: string) => {
    setSelectedAddress(addressId)
  }

  const handleDone = () => {
    setIsOpen(false)
    // Handle the selection logic here
  }

  const handleCancel = () => {
    setIsOpen(false)
  }

  return (
    <div className='h-[400px] overflow-y-auto border-r pr-4'>
      {/* Shipping And Payment Section */}
      <div className='mb-6'>
        <h1 className='mb-4 border-b pb-2 text-2xl font-bold text-[#0a3356]'>
          Shipping And Payment
        </h1>

        <div className='grid grid-cols-1 items-center gap-x-2 space-y-2 md:grid-cols-2'>
          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Ship to</label>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'>
                    Default(Company Address)
                  </span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Shipping And Payment
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {addresses.map(address => (
                      <div
                        key={address.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={address.id}
                            checked={selectedAddress === address.id}
                            onCheckedChange={() =>
                              handleAddressChange(address.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={address.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === address.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {address.label}
                          </label>
                        </div>
                        {address.hasEdit && selectedAddress === address.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Remit to Code</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'></span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Remit to Code
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {remit.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Pay to</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'>Default(Vendor)</span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Pay to
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {vendor.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Foreign Trade Section */}
      <div className='mb-6'>
        <h1 className='mb-4 border-b pb-2 text-2xl font-bold text-[#0a3356]'>
          Foreign Trade
        </h1>

        <div className='grid grid-cols-1 items-center gap-x-2 space-y-2 md:grid-cols-2'>
          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>
              Transaction Special
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'>Default(Vendor)</span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Transaction Special
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {transaction.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>
              Transaction Type
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'></span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Transaction Type
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {transactionType.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Entry Point</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'></span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Entry Point
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {entryPoint.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>
              Transport Method
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant='outline'
                  className='w-[268px] justify-between bg-gray-100 text-left font-normal'
                >
                  <span className='text-gray-700'></span>
                  <ChevronDown className='h-4 w-4 text-gray-500' />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0'
                align='end'
              >
                <div className='p-4'>
                  <h3 className='mb-2 text-lg font-semibold text-[#003057]'>
                    Transport Method
                  </h3>
                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='mb-2 h-1 w-full text-gray-800'
                  />
                  <div className='space-y-3'>
                    {transportMethod.map(remit => (
                      <div
                        key={remit.id}
                        className='flex items-center justify-between'
                      >
                        <div className='flex items-center space-x-3'>
                          <Checkbox
                            id={remit.id}
                            checked={selectedAddress === remit.id}
                            onCheckedChange={() =>
                              handleAddressChange(remit.id)
                            }
                            className='data-[state=checked]:border-blue-950 data-[state=checked]:bg-blue-950'
                          />
                          <label
                            htmlFor={remit.id}
                            className={`cursor-pointer text-sm ${
                              selectedAddress === remit.id
                                ? 'font-medium text-blue-950'
                                : 'text-gray-600'
                            }`}
                          >
                            {remit.label}
                          </label>
                        </div>
                        {remit.hasEdit && selectedAddress === remit.id && (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0 text-gray-400 hover:text-gray-600'
                          >
                            <Edit3 className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className='mt-6 flex justify-end space-x-2 border-t pt-4'>
                    <Button
                      variant='ghost'
                      // onClick={handleCancel}
                      className='text-gray-500 hover:text-gray-700'
                    >
                      Cancel
                    </Button>
                    <Button
                      // onClick={handleDone}
                      className='sideBar text-white hover:bg-blue-950'
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Area</label>
            <div className='flex-1'>
              <Select>
                <SelectTrigger className='rounded-md border-0 bg-[#f2f2f2]'>
                  <SelectValue placeholder='' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='area1'>Area 1</SelectItem>
                  <SelectItem value='area2'>Area 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Prepayment Section */}
      <div>
        <h1 className='mb-4 border-b pb-2 text-2xl font-bold text-[#0a3356]'>
          Prepayment
        </h1>

        <div className='grid grid-cols-1 items-center gap-x-2 space-y-2 md:grid-cols-2'>
          <div className='flex items-center'>
            <label className='w-36 overflow-hidden text-ellipsis whitespace-nowrap text-sm text-gray-600'>
              Prepayment %
            </label>
            <div className='flex-1'>
              <Select>
                <SelectTrigger className='rounded-md border-0 bg-[#f2f2f2]'>
                  <SelectValue placeholder='' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='10'>10%</SelectItem>
                  <SelectItem value='25'>25%</SelectItem>
                  <SelectItem value='50'>50%</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className='flex items-center'>
            <label className='w-36 overflow-hidden text-ellipsis whitespace-nowrap text-sm text-gray-600'>
              Compress Prepay...
            </label>
            <div className='flex-1'>
              {/* <Switch
                checked={compressPrePay}
                onCheckedChange={setCompressPrePay}
                className='data-[state=checked]:bg-blue-600'
              /> */}
              <Switch
                checked={compressPrePay}
                onCheckedChange={handleSwitchChange}
                className='data-[state=checked]:bg-blue-600'
              />
            </div>
          </div>

          <div className='flex items-center'>
            <label className='w-36 overflow-hidden text-ellipsis whitespace-nowrap text-sm text-gray-600'>
              Prepmt. Payment...
            </label>
            <div className='flex-1'>
              <Select defaultValue='30 DAGEN'>
                <SelectTrigger className='rounded-md border-0 bg-[#f2f2f2]'>
                  <SelectValue placeholder='30 DAGEN' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='30 DAGEN'>30 DAGEN</SelectItem>
                  <SelectItem value='60 DAGEN'>60 DAGEN</SelectItem>
                  <SelectItem value='90 DAGEN'>90 DAGEN</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className='flex items-center'>
            <label className='w-36 overflow-hidden text-ellipsis whitespace-nowrap text-sm text-gray-600'>
              Prepayment Due...
            </label>
            <div className='relative flex-1'>
              <input
                type='text'
                defaultValue='4/8/701'
                className='w-full rounded-md border-0 bg-[#f2f2f2] p-2 pr-10'
              />
              <Calendar className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-500' />
            </div>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Entry Point</label>
            <div className='flex-1'>
              <Select>
                <SelectTrigger className='rounded-md border-0 bg-[#f2f2f2]'>
                  <SelectValue placeholder='' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='point1'>Point 1</SelectItem>
                  <SelectItem value='point2'>Point 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className='flex items-center'>
            <label className='w-36 text-sm text-gray-600'>Area</label>
            <div className='flex-1'>
              <Select>
                <SelectTrigger className='rounded-md border-0 bg-[#f2f2f2]'>
                  <SelectValue placeholder='' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='area1'>Area 1</SelectItem>
                  <SelectItem value='area2'>Area 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
