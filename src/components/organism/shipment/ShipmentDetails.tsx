import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import avatarImage from '@/assets/dashboard/tasks/avatar.svg'
import carSvg from '@/assets/shipment/car.svg'
import departureSvg from '@/assets/shipment/departure.svg'
import flagSvg from '@/assets/shipment/flag.svg'
import attachSvg from '@/assets/shipment/attach.svg'
import resendSvg from '@/assets/shipment/resend.svg'

export default function ShipmentDetails() {
  return (
    <div className='mx-auto max-w-[1400px] space-y-6 sm:p-6 p-2'>
      <h1 className='text-xl font-semibold text-[#1a365d]'>
        Shipment ZE2353453
      </h1>

      {/* First Row - 3 Cards */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <div className='rounded-3xl bg-gradient-to-br from-pink-300 via-pink-200 to-purple-200 p-6'>
          <div className='mb-3 flex items-center gap-2 font-medium text-[#1a365d]'>
            <Image src={carSvg} alt='car image' className='mr-3'/>
            Next Destination
          </div>
          <div className='space-y-1'>
            <div className='font-medium'>Rotterdam</div>
            <div className='text-sm text-gray-600'>NL</div>
            <div className='text-sm text-gray-600'>
              Scheduled Deliver Date: 29 Jan, 2023
            </div>
          </div>
        </div>

        <div className='shipmentDiv rounded-3xl p-6'>
          <div className='mb-3 flex items-center gap-2 font-medium text-[#1a365d]'>
          <Image src={departureSvg} alt='departure image' className='mr-3'/>
            Departure From
          </div>
        </div>

        <div className='shipmentDiv rounded-3xl p-6'>
          <div className='mb-3 flex items-center gap-2 font-medium text-[#1a365d]'>
          <Image src={flagSvg} alt='flag image' className='mr-3'/>
            Final Destination
          </div>
          <div className='space-y-1'>
            <div className='font-medium'>Molengraaffsingal 12</div>
            <div className='text-sm text-gray-600'>2629 JD Delf Netherland</div>
            <div className='text-sm text-gray-600'>
              Scheduled Deliver Date: 29 Jan, 2023
            </div>
          </div>
        </div>
      </div>

      {/* Second Row - 2 Sections */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3 lg:h-[415px]'>
        <div className='shipmentDiv rounded-3xl p-6 md:col-span-2'>
          <div className='mb-4 flex justify-between'>
            <div>
              <h2 className='font-medium text-[#1a365d]'>
                Sail Hardware Store(supplier)
              </h2>
              <div className='text-sm text-gray-600'>Shipment detail</div>
            </div>
            <div>
              <h2 className='text-right font-medium text-[#1a365d]'>
                Blue Sailboats Inc.(Buyer)
              </h2>
            </div>
          </div>
          <div className='text-sm'>
            <div className='font-medium text-[#1a365d]'>Racking Number:</div>
          </div>
        </div>

        <div className='shipmentDiv rounded-3xl p-6 pt-8'>
          <h2 className='mb-16 font-bold text-center text-xl text-blue-900'>Actions</h2>
          <div className='space-y-10'>
            <div  className='w-full flex flex-col justify-center items-center h-fit text-sm gap-2'>
              <Image src={attachSvg} alt='attach' className='w-6 h-6 '/>
              Attach File
            </div>
            <div  className='w-full justify-center items-center flex flex-col text-sm gap-2'>
            <Image src={resendSvg} alt='attach' className='w-6 h-6'/>
              Resend
            </div>
          </div>
        </div>
      </div>

      {/* Third Row - Table and Messages */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <div className='shipmentDiv rounded-3xl shadow-sm md:col-span-2 p-3 px-4'>
          <Table>
            <TableHeader>
              <TableRow className='hover:bg-transparent'>
                <TableHead className='text-[#1a365d] font-semibold'>
                  Despatch Advice
                </TableHead>
                <TableHead className='text-[#1a365d] font-semibold'>Item</TableHead>
                <TableHead className='text-[#1a365d] font-semibold'>
                  Despatch Quantity
                </TableHead>
                <TableHead className='text-[#1a365d] font-semibold'>
                  Backorder Quantity
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                {
                  id: 'P0326703 / 10',
                  item: '90292002 // PO2536842 / Hammer / 15 Kg',
                  dispatch: '15 PEC',
                  backorder: 'PEC'
                },
                {
                  id: 'P0329123 / 20',
                  item: '90292002 // PO2536842 / Grade A Bolts / 15 Kg',
                  dispatch: '4443 PEC',
                  backorder: 'PEC'
                },
                {
                  id: 'P0329834 / 30',
                  item: '90292002 // PO2536842 / Nuts Zinc / 15 Kg',
                  dispatch: '12122 PEC',
                  backorder: 'PEC'
                },
                {
                  id: 'P0329834 / 30',
                  item: '90292002 // PO2536842 / Nuts Zinc / 15 Kg',
                  dispatch: '12122 PEC',
                  backorder: 'PEC'
                }
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className='text-sm bg-white'>{row.id}</TableCell>
                  <TableCell className='text-sm bg-white '>{row.item}</TableCell>
                  <TableCell className='text-sm bg-white'>{row.dispatch}</TableCell>
                  <TableCell className='text-sm bg-white'>{row.backorder}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className='space-y-4'>
          <textarea placeholder='Type Your Message' className='px-4 py-3 bg-white w-full rounded-xl' />
          <Button className='px-4 bg-blue-900'>Send Message</Button>
          <div className='rounded-3xl bg-white p-4'>
            <Button
              variant='ghost'
              className='mb-2 w-full justify-between text-[#1a365d] button rounded-3xl'
            >
              Show All Activities
              <ChevronDown className='h-4 w-4' />
            </Button>
            <div className='mt-4 space-y-4'>
              {[1, 2].map((_, i) => (
                <div key={i} className='flex gap-3'>
                  {/* <Avatar className="w-8 h-8">
                    <AvatarImage src="/placeholder.svg" />
                  </Avatar> */}
                  <Image src={avatarImage} alt='' className='h-8 w-8' />
                  <div className='text-sm text-gray-600'>
                    Automatic order updates, including templates to jumpstart
                    your SMS marketing campaign!
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
