'use client'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { ChevronDown, Edit } from 'lucide-react'

export default function TaskListViewTable() {
  return (
    <div className='element w-full overflow-scroll'>
      <table className='w-full border-collapse rounded-xl'>
        {/* Header */}
        <thead className=''>
          <tr className='sideBar text-sm font-normal text-white'>
            <th className='rounded-tl-3xl px-4 py-6 text-center'>Created By</th>
            <th className='px-4 py-6 text-left'>Assigned To</th>
            <th className='px-4 py-6 text-left'>Order Number</th>
            <th className='px-4 py-6 text-left'>Task Type</th>
            <th className='px-4 py-6 text-left'>Created At</th>
            <th className='px-4 py-6 text-left'>Supplier</th>
            <th className='px-4 py-6 text-left'>Buyer</th>
            <th className='rounded-tr-3xl px-4 py-6 text-left'>
              Purchase Order
            </th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {[
            {
              createdBy: { name: 'Lisa Carolos', company: 'Ocean Electronic' },
              assignedTo: 'Lisa Carolos',
              orderNumber: 'OP-2323423423',
              taskType: { type: 'Message:', content: 'Thank You' },
              createdAt: '14 November',
              supplier: { name: 'Van Egmont', id: '080385707307' },
              buyer: 'Egmont Elektromet',
              purchaseOrder: '980000000000002'
            },
            {
              createdBy: { name: 'James Andre', company: 'Ocean Electronic' },
              assignedTo: 'Lisa Carolos',
              orderNumber: 'OP-232342344-4',
              taskType: {
                type: 'Change Proposed:',
                content: 'We Only\n8 stock Left'
              },
              createdAt: '9 November',
              supplier: { name: 'Van Egmont', id: '080385707307' },
              buyer: 'Egmont Elektromet',
              purchaseOrder: '980000000000002'
            },
            {
              createdBy: { name: 'Ruther Ford', company: 'Ocean Electronic' },
              assignedTo: 'Lisa Carolos',
              orderNumber: 'OP-2323423423',
              taskType: {
                type: 'Message:',
                content: 'Line 2 will\ndeliver tomorrow'
              },
              createdAt: '10 March',
              supplier: { name: 'Van Egmont', id: '080385707307' },
              buyer: 'Egmont Elektromet',
              purchaseOrder: '980000000000002'
            },
            {
              createdBy: { name: 'Kinalose', company: 'Ocean Electronic' },
              assignedTo: 'Lisa Carolos',
              orderNumber: 'OP-235223423',
              taskType: {
                type: 'Change Proposed:',
                content: 'We Only\n8 stock Left'
              },
              createdAt: '12 April',
              supplier: { name: 'Van Egmont', id: '080385707307' },
              buyer: 'Egmont Elektromet',
              purchaseOrder: '980000000000002'
            },
            {
              createdBy: { name: 'Lisa Carolos', company: 'Ocean Electronic' },
              assignedTo: 'Lisa Carolos',
              orderNumber: 'OP-334423',
              taskType: { type: 'Message:', content: 'Thank You' },
              createdAt: '14 November',
              supplier: { name: 'Van Egmont', id: '080385707307' },
              buyer: 'Egmont Elektromet',
              purchaseOrder: '980000000000002'
            }
          ].map((row, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? 'bg-pink-50' : 'bg-blue-50'}
            >
              {/* Created By */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-center gap-5'>
                  <Edit className='h-4 w-4 text-blue-950' />
                  <div className='flex items-center gap-2'>
                    <Avatar className='border-2 border-white'>
                      <AvatarImage
                        src='https://avatar.iran.liara.run/public/10'
                        className='h-9 w-9'
                      />
                    </Avatar>
                    <div>
                      <div className='text-sm font-medium'>
                        {row.createdBy.name}
                      </div>
                      <div className='text-xs text-gray-500'>
                        {row.createdBy.company}
                      </div>
                    </div>
                  </div>
                </div>
              </td>

              {/* Assigned To */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-center gap-2'>
                  {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden"> */}
                  <Avatar className='border-2 border-white'>
                    <AvatarImage
                      src='https://avatar.iran.liara.run/public/12'
                      className='h-9 w-9'
                    />
                  </Avatar>
                  {/* <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" /> */}
                  {/* </div> */}

                  <span className='text-sm'>{row.assignedTo}</span>
                </div>
              </td>

              {/* Order Number */}
              <td className='whitespace-nowrap px-4 py-3 text-sm'>
                {row.orderNumber}
              </td>

              {/* Task Type */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-start justify-between'>
                  <div>
                    <div className='text-sm font-medium'>
                      {row.taskType.type}
                    </div>
                    <div className='whitespace-pre-line text-sm text-gray-500'>
                      {row.taskType.content}
                    </div>
                  </div>
                  {/* <ChevronDown className="w-4 h-4 text-gray-400" /> */}
                </div>
              </td>

              {/* Created At */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-center justify-between'>
                  <span className='text-sm'>{row.createdAt}</span>
                  <ChevronDown className='h-4 w-4 text-gray-400' />
                </div>
              </td>

              {/* Supplier */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-center gap-2'>
                  {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" />
                  </div> */}
                  <div>
                    <div className='text-sm'>{row.supplier.name}</div>
                    <div className='text-xs text-gray-500'>
                      {row.supplier.id}
                    </div>
                  </div>
                </div>
              </td>

              {/* Buyer */}
              <td className='whitespace-nowrap px-4 py-3'>
                <div className='flex items-center gap-2'>
                  {/* <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src="/placeholder.svg?height=32&width=32" alt="" className="w-full h-full object-cover" />
                  </div> */}
                  <span className='text-sm'>{row.buyer}</span>
                </div>
              </td>

              {/* Purchase Order */}
              <td className='whitespace-nowrap px-4 py-3 text-sm'>
                {row.purchaseOrder}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
