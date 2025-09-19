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
import { PurchaseOrder, Line } from '@/store/modules/purchaseorder/types'

// interface PurchaseOrder {
//   purchaseOrderLine: string
//   salesOrderLine: string
//   items: {
//     code: string
//     description: string
//   }
//   quantity: string
//   firstDelivery: string
//   netPrice: string
//   process: 'In Progress' | 'Issued'
//   logistics: 'Open',
//   reference1: string,
//   reference2: string,
// }

interface PurchaseOrdersTableProps {
  order: PurchaseOrder | null
}

export default function PurchaseOrdersTable({
  order
}: PurchaseOrdersTableProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedLine, setSelectedLine] = useState<Line | null>(null)

  // const toggleModal = () => setIsOpen(!isOpen)
  const toggleModal = (line?: Line) => {
    if (line) {
      setSelectedLine(line)
    }
    setIsOpen(!isOpen)
  }
  // const orders: PurchaseOrder[] = [
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '1 Piece',
  //     firstDelivery: '14 Nov 2024',
  //     netPrice: '$23459 / PCE',
  //     process: 'In Progress',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '2 Piece',
  //     firstDelivery: '25 Jan 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '4 Piece',
  //     firstDelivery: '2 Feb 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '1 Piece',
  //     firstDelivery: '8 Dec 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '1 Piece',
  //     firstDelivery: '14 Aug 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '12 Piece',
  //     firstDelivery: '14 Jan 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   },
  //   {
  //     purchaseOrderLine: '080-807073-07',
  //     salesOrderLine: 'Line43 refine434',
  //     items: {
  //       code: '88-0000-02',
  //       description: 'Milling Saw-Willow2'
  //     },
  //     quantity: '6 Piece',
  //     firstDelivery: '4 Jun 2024',
  //     netPrice: '$23423 / PCE',
  //     process: 'Issued',
  //     logistics: 'Open',
  //     reference1: 'RHB2412NL',
  //     reference2:'RHB2412AM'
  //   }
  // ]
  const orderLines = order?.lines || [] // Replace 'orderLines' with the actual field name if different, e.g., order?.lines || []
  console.log('orderlines: ', orderLines[0])
  return (
    <div className='gray-50 w-full rounded-3xl py-8 shadow-sm'>
      <Table>
        <TableHeader>
          <TableRow className='bg-white/50'>
            <TableHead className='whitespace-nowrap rounded-tl-3xl text-sm font-medium text-blue-900'>
              Purchase Order Line
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Reference 1
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Reference 2
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Sales Order Line
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Items
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Quantity
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              First Delivery
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Net Price
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Process
            </TableHead>
            <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
              Logistics
            </TableHead>
            <TableHead className='w-[40px] rounded-tr-3xl'></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderLines.map((orderLine, index) => (
            <TableRow
              key={index}
              className='cursor-pointer bg-white hover:bg-gray-50/50'
              onClick={() => toggleModal(orderLine)}
            // onClick={toggleModal}
            >
              <TableCell className='text-xs font-medium'>
                {order?.purchaseOrderNumber}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {order?.reference1}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {order?.reference2}
              </TableCell>
              <TableCell className='text-xs font-medium'>
                {orderLine?.salesOrderNumber}
              </TableCell>
              <TableCell className='whitespace-nowrap text-xs'>
                <div className='space-y-1'>
                  <div className='font-medium'>{orderLine.item.number}</div>
                  <div className='text-gray-500'>{orderLine.description}</div>
                </div>
              </TableCell>
              <TableCell className='text-xs'>
                {orderLine.deliverySchedule?.[0].quantity}
              </TableCell>
              <TableCell className='text-xs'>
                {orderLine.deliverySchedule?.[0].date}
              </TableCell>
              <TableCell className='whitespace-nowrap text-xs'>
                {orderLine.prices?.netPrice}
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-1 whitespace-nowrap text-xs'>
                  <Image src={processSvg} alt='process svg' />
                  {/* {order.process === 'In Progress' ? (
                    <CircleEllipsis className="w-4 h-4 text-blue-500" />
                  ) : (
                    <CircleDot className="w-4 h-4 text-blue-500" />
                  )} */}
                  {/* {orderLine.process} */}
                </div>
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-1 text-xs'>
                  <Image src={openSvg} alt='open svg' />
                  {/* {orderLine.logistics} */}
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
      <OrderEditModal isOpen={isOpen} setIsOpen={setIsOpen} line={selectedLine} order={order} />
    </div>
  )
}
