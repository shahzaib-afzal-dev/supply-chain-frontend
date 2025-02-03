'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import {
  MoreVertical,
  Copy,
  MessageCircle,
  // MoreHorizontal,
  Eye,
  Pencil,
  Trash2
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
// import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

interface OrderData {
  id: string
  date: string
  customer: string
  payment: 'Success' | 'Pending'
  total: string
  delivery: string
  items: {
    count: number
    text: string
  }
  fulfillment: 'Fulfilled' | 'Unfulfilled'
}

const orders: OrderData[] = [
  {
    id: '#0872',
    date: '11 FEB, 2024',
    customer: 'John Wick',
    payment: 'Pending',
    total: '$20.00',
    delivery: 'N/A',
    items: {
      count: 2,
      text: 'Items'
    },
    fulfillment: 'Unfulfilled'
  },
  {
    id: '#1265',
    date: '5 JAN, 2024',
    customer: 'Dean Jones',
    payment: 'Success',
    total: '$22.00',
    delivery: 'N/A',
    items: {
      count: 9,
      text: 'Items'
    },
    fulfillment: 'Fulfilled'
  },
  {
    id: '#0873',
    date: '11 FEB, 2024',
    customer: 'John Wick',
    payment: 'Pending',
    total: '$20.00',
    delivery: 'N/A',
    items: {
      count: 2,
      text: 'Items'
    },
    fulfillment: 'Unfulfilled'
  },
  {
    id: '#1264',
    date: '5 JAN, 2024',
    customer: 'Dean Jones',
    payment: 'Success',
    total: '$22.00',
    delivery: 'N/A',
    items: {
      count: 9,
      text: 'Items'
    },
    fulfillment: 'Fulfilled'
  },
  {
    id: '#0876',
    date: '11 FEB, 2024',
    customer: 'John Wick',
    payment: 'Pending',
    total: '$20.00',
    delivery: 'N/A',
    items: {
      count: 2,
      text: 'Items'
    },
    fulfillment: 'Fulfilled'
  },
  {
    id: '#1268',
    date: '5 JAN, 2024',
    customer: 'Dean Jones',
    payment: 'Success',
    total: '$22.00',
    delivery: 'N/A',
    items: {
      count: 9,
      text: 'Items'
    },
    fulfillment: 'Unfulfilled'
  }
  // Add more orders as needed
]

export default function OrderTable() {
  const handleEdit = (id: number) => {
    console.log(`Edit item ${id}`)
    // Add your edit logic here
  }

  const handleDelete = (id: number) => {
    console.log(`Delete item ${id}`)
    // Add your delete logic here
  }

  const handleView = (id: number) => {
    console.log(`View item ${id}`)
    // Add your view logic here
  }
  return (
    <div className='w-full overflow-hidden rounded-lg border'>
      <Table>
        <TableHeader className='bg-[#002B49]'>
          <TableRow>
            <TableHead className='w-[40px]'>
              <Checkbox className='mt-2 rounded-sm' />
            </TableHead>
            <TableHead className='font-medium text-white'>ORDER</TableHead>
            <TableHead className='font-medium text-white'>DATE</TableHead>
            <TableHead className='font-medium text-white'>CUSTOMER</TableHead>
            <TableHead className='font-medium text-white'>PAYMENT</TableHead>
            <TableHead className='font-medium text-white'>TOTAL</TableHead>
            <TableHead className='font-medium text-white'>DELIVERY</TableHead>
            <TableHead className='font-medium text-white'>ITEM</TableHead>
            <TableHead className='font-medium text-white'>
              FULFILLMENT
            </TableHead>
            <TableHead className='w-[120px] font-medium text-white'>
              ACTION
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow
              key={order.id}
              className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
            >
              <TableCell>
                <Checkbox className='rounded-sm' />
              </TableCell>
              <TableCell className='font-medium'>{order.id}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    order.payment === 'Success'
                      ? 'bg-[#E6FFF2] text-green-700'
                      : 'bg-[#FFF4E5] text-orange-700'
                  }`}
                >
                  • {order.payment}
                </span>
              </TableCell>
              <TableCell>{order.total}</TableCell>
              <TableCell>{order.delivery}</TableCell>
              <TableCell>
                {order.items.count} {order.items.text}
              </TableCell>
              <TableCell>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    order.fulfillment === 'Fulfilled'
                      ? 'bg-[#E6FFF2] text-green-700'
                      : 'bg-[#FFE9E9] text-red-700'
                  }`}
                >
                  • {order.fulfillment}
                </span>
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-1'>
                  <Button variant='ghost' size='icon' className='h-8 w-8'>
                    <Copy className='h-4 w-4' />
                  </Button>
                  <Button variant='ghost' size='icon' className='h-8 w-8'>
                    <MessageCircle className='h-4 w-4' />
                  </Button>
                  {/* <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button> */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon' className='h-8 w-8'>
                        <MoreVertical className='h-4 w-4' />
                        <span className='sr-only'>Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleView(+order.id)}
                      >
                        <Eye className='mr-2 h-4 w-4' />
                        <span>View</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleEdit(+order.id)}
                      >
                        <Pencil className='mr-2 h-4 w-4' />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className='cursor-pointer'
                        onClick={() => handleDelete(+order.id)}
                      >
                        <Trash2 className='mr-2 h-4 w-4' />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
