import SupplierDatabaseHeader from '@/components/organism/suppliers/Header'
import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import EditableSuppliersListView from '@/components/organism/suppliers/ListView'
import pksvg from '@/assets/shipment/overview/flags/Pak.svg'
import CHsvg from '@/assets/shipment/overview/flags/CH.svg'
import FRsvg from '@/assets/shipment/overview/flags/FR.svg'
import GRsvg from '@/assets/shipment/overview/flags/GR.svg'
import NLsvg from '@/assets/shipment/overview/flags/NL.svg'
import SuppliersGridView from '@/components/organism/suppliers/GridView'
import SuppliersBoardView from '@/components/organism/suppliers/BoardView'

const suppliers = [
  {
    vendorId: '1001',
    vendor: {
      name: 'FoamTech Ltd.',
      logo: ''
    },
    contactName: 'Laura Smits',
    contactEmail: 'li@ft.com',
    contactPhone: '+49 323 232 ...',
    address: 'Colton road, Nz',
    category: 'Colton road, Nz',
    country: {
      primary: pksvg,
      secondary: CHsvg
    },
    additionalInfo: 'Reliable partner...'
  },
  {
    vendorId: '1001',
    vendor: {
      name: 'FoamTech Ltd.',
      logo: ''
    },
    contactName: 'Stephan',
    contactEmail: 'li@ft.com',
    contactPhone: '+49 323 232 ...',
    address: 'Colton road, Nz',
    category: 'Colton road, Nz',
    country: {
      primary: FRsvg,
      secondary: GRsvg
    },
    additionalInfo: 'Reliable partner...'
  },
  {
    vendorId: '1001',
    vendor: {
      name: 'FoamTech Ltd.',
      logo: ''
    },
    contactName: 'David',
    contactEmail: 'li@ft.com',
    contactPhone: '+49 323 232 ...',
    address: 'Colton road, Nz',
    category: 'Colton road, Nz',
    country: {
      primary: NLsvg,
      secondary: pksvg
    },
    additionalInfo: 'Reliable partner...'
  },
  {
    vendorId: '1001',
    vendor: {
      name: 'FoamTech Ltd.',
      logo: ''
    },
    contactName: 'Laura Smits',
    contactEmail: 'li@ft.com',
    contactPhone: '+49 323 232 ...',
    address: 'Colton road, Nz',
    category: 'Colton road, Nz',
    country: {
      primary: pksvg,
      secondary: CHsvg
    },
    additionalInfo: 'Reliable partner...'
  }
]

export default function SupplierDatabase() {
  return (
    <div>
      <div className='mb-8 flex items-center justify-between'>
        <Tabs defaultValue='List' className='w-full'>
          <div className='mb-8 flex w-full justify-end lg:-mt-16'>
            <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
              <TabsTrigger
                value='List'
                className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <List className='h-3 w-3' />
                List View
              </TabsTrigger>
              <TabsTrigger
                value='Grid'
                className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutGrid className='h-3 w-3 fill-current' />
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value='Board'
                className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                <LayoutDashboard className='h-3 w-3 fill-current' />
                Board View
              </TabsTrigger>
            </TabsList>
          </div>
          <SupplierDatabaseHeader />
          <TabsContent value='List' className='flex flex-col gap-2'>
            <EditableSuppliersListView
              title='Priority 1'
              initialSuppliers={suppliers}
            />
            <EditableSuppliersListView
              title='Priority 2'
              initialSuppliers={suppliers}
            />
            <EditableSuppliersListView
              title='Priority 3'
              initialSuppliers={suppliers}
            />
          </TabsContent>
          <TabsContent value='Grid'>
            <SuppliersGridView />
          </TabsContent>
          <TabsContent value='Board'>
            <SuppliersBoardView />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
