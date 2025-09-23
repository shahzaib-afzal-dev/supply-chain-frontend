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
import { useAppDispatch } from '@/store/hooks';
import { getPurchaseOrderByIdAsync } from '@/store/modules/purchaseorder/thunks';
import { toast } from 'react-toastify';
import AddOrderLineModal from '@/components/organism/orders/create/AddOrderLineModal';

interface PurchaseOrdersTableProps {
  order: PurchaseOrder | null
}

export default function PurchaseOrdersTable({
  order
}: PurchaseOrdersTableProps) {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false)
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedLine, setSelectedLine] = useState<Line | null>(null)

  const toggleModal = (line?: Line) => {
    if (line) {
      setSelectedLine(line)
    }
    setIsOpen(!isOpen)
  }
  const handleAddSuccess = async () => {
    if (order?._id) {
      try {
        await dispatch(getPurchaseOrderByIdAsync(order._id)).unwrap();
      } catch (error) {
        // toast.error('Failed to refresh order');

         toast.error(String(error), {
                autoClose: 3000,
                position: 'top-right'
              })
      }
    }
  };

  const orderLines = order?.lines || []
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
                  <div className='font-medium'>{orderLine.item?.number}</div>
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
                </div>
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-1 text-xs'>
                  <Image src={openSvg} alt='open svg' />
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
      <div className="flex justify-end mt-4">
        <button 
          className="bg-[#9FFBB2] text-primary-900 px-4 py-2 rounded-lg hover:bg-[#7FDB95] font-medium"
          onClick={() => setIsAddOpen(true)}
        >
          Add New Order Line +
        </button>
      </div>
      <OrderEditModal isOpen={isOpen} setIsOpen={setIsOpen} line={selectedLine} order={order} />
      <AddOrderLineModal 
        isOpen={isAddOpen} 
        setIsOpen={setIsAddOpen} 
        order={order} 
        onAddSuccess={handleAddSuccess}
      />
    </div>
  )
}