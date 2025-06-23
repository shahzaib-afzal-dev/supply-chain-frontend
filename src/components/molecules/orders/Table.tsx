'use client'

import { Info } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import processSvg from '@/assets/orders/process.svg'
import openSvg from '@/assets/orders/open.svg'
import Image from 'next/image'
import { useState } from 'react'
import OrderEditModal from './Popover'

interface PurchaseOrder {
  purchaseOrderLine: string
  salesOrderLine: string
  items: {
    code: string
    description: string
  }
  quantity: string
  firstDelivery: string
  netPrice: string
  process: 'In Progress' | 'Issued'
  logistics: 'Open',
  reference1: string,
  reference2: string,
}

export default function PurchaseOrdersTable() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleModal = () => setIsOpen(!isOpen)
  const orders: PurchaseOrder[] = [
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '1 Piece',
      firstDelivery: '14 Nov 2024',
      netPrice: '$23459 / PCE',
      process: 'In Progress',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '2 Piece',
      firstDelivery: '25 Jan 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '4 Piece',
      firstDelivery: '2 Feb 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '1 Piece',
      firstDelivery: '8 Dec 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '1 Piece',
      firstDelivery: '14 Aug 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '12 Piece',
      firstDelivery: '14 Jan 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    },
    {
      purchaseOrderLine: '080-807073-07',
      salesOrderLine: 'Line43 refine434',
      items: {
        code: '88-0000-02',
        description: 'Milling Saw-Willow2'
      },
      quantity: '6 Piece',
      firstDelivery: '4 Jun 2024',
      netPrice: '$23423 / PCE',
      process: 'Issued',
      logistics: 'Open',
      reference1: 'RHB2412NL',
      reference2:'RHB2412AM'
    }
  ]

  return (
    <div className='gray-50 w-full rounded-3xl py-8 shadow-sm'>
      <Table>
        <TableHeader>
          <TableRow className='bg-white/50'>
            <TableHead className='rounded-tl-3xl text-sm font-medium text-blue-900 whitespace-nowrap'>
              Purchase Order Line
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Reference 1
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Reference 2
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Sales Order Line
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Items
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Quantity
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              First Delivery
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Net Price
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Process
            </TableHead>
            <TableHead className='text-sm font-medium text-blue-900 whitespace-nowrap'>
              Logistics
            </TableHead>
            <TableHead className='w-[40px] rounded-tr-3xl'></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow
              key={index}
              className='cursor-pointer bg-white hover:bg-gray-50/50'
              onClick={toggleModal}
            >
              <TableCell className='text-xs font-medium'>
                {order.purchaseOrderLine}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {order.reference1}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {order.reference2}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {order.salesOrderLine}
              </TableCell>
              <TableCell className='text-xs whitespace-nowrap'>
                <div className='space-y-1'>
                  <div className='font-medium'>{order.items.code}</div>
                  <div className='text-gray-500'>{order.items.description}</div>
                </div>
              </TableCell>
              <TableCell className='text-xs'>{order.quantity}</TableCell>
              <TableCell className='text-xs'>{order.firstDelivery}</TableCell>
              <TableCell className='text-xs whitespace-nowrap'>{order.netPrice}</TableCell>
              <TableCell>
                <div className='flex items-center gap-1 text-xs whitespace-nowrap'>
                  <Image src={processSvg} alt='process svg' />
                  {/* {order.process === 'In Progress' ? (
                    <CircleEllipsis className="w-4 h-4 text-blue-500" />
                  ) : (
                    <CircleDot className="w-4 h-4 text-blue-500" />
                  )} */}
                  {order.process}
                </div>
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-1 text-xs'>
                  <Image src={openSvg} alt='open svg' />
                  {order.logistics}
                </div>
              </TableCell>
              <TableCell>
                <button className='rounded p-1 hover:bg-gray-100'>
                  <Info className='h-4 w-4 text-gray-400' />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <OrderEditModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  )
}
