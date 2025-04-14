'use client'

// import { Button } from '@/components/ui/button'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
import {
  // Download,
  // Upload,
  // Flag,
  List,
  LayoutGrid,
  LayoutDashboard
} from 'lucide-react'
// import { useState } from 'react'
// import MapImage3 from '@/assets/shipment/MapImage3.png'
// import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ItemsListView from '@/components/organism/items/ListView'
import ItemBoardView from '@/components/organism/items/BoardView'
import ItemManagementHeader from '@/components/organism/items/Header'
import ItemGridViewCards from '@/components/organism/items/GridView'

// type TransportType = 'Supplier' | 'Attributes' | 'Material'

// interface ItemData {
//   matnr: string
//   laeda: string
//   actions: string
//   lvorm: string
//   mtart: string
//   matkl: string
//   bismt: string
//   meins: string
//   brgew: string
//   status: 'Completed' | 'Not Completed'
//   NTGEW: string
//   GEWEI: string
//   VOLUM: string
//   VOLEH: string
//   GROES: string
//   EAN11: string
//   XCHPF: string
//   LAENG: string
//   BREIT: string
//   HOEHE: string
//   MEABM: string
//   MSTAE: string
//   MSTAV: string
//   SYS_ACTIVE: string
//   SYS_USER: string
//   SYS_HANDLER: string
//   SYS_DTINS: string
//   SYS_DTUPD: string
//   MSTDE: string
//   MSTDV: string
//   PROD_ID: string
// }

// const items: ItemData[] = [
//   {
//     matnr: '000000000000015330',
//     laeda: '10/29/2024',
//     actions: '',
//     lvorm: 'HAWA',
//     mtart: '120404',
//     matkl: '120404',
//     bismt: '',
//     meins: 'PCE',
//     brgew: '0.01',
//     status: 'Completed',
//     NTGEW: '0.01',
//     GEWEI: 'KGM',
//     VOLUM: '0.038',
//     VOLEH: 'MTQ',
//     GROES: '140*120',
//     EAN11: '3830044123',
//     XCHPF: '',
//     LAENG: '56',
//     BREIT: '0 ',
//     HOEHE: '12',
//     MEABM: '',
//     MSTAE: '',
//     MSTAV: '',
//     SYS_ACTIVE: '',
//     SYS_USER: 'SAP-AV2-400',
//     SYS_HANDLER: 'SaveMATMAS',
//     SYS_DTINS: '8/28/2019  5:00:16 PM',
//     SYS_DTUPD: '10/28/2024 2:00:04 PM',
//     MSTDE: '',
//     MSTDV: '',
//     PROD_ID: ''
//   },
//   {
//     matnr: '000000000000000065',
//     laeda: '10/29/2024',
//     actions: '',
//     lvorm: 'HAWA',
//     mtart: '120403',
//     matkl: '120404',
//     bismt: '',
//     meins: 'PCE',
//     brgew: '2.82',
//     status: 'Completed',
//     NTGEW: '0.01',
//     GEWEI: 'KGM',
//     VOLUM: '0.038',
//     VOLEH: 'MTQ',
//     GROES: '140*120',
//     EAN11: '3830044123',
//     XCHPF: '',
//     LAENG: '56',
//     BREIT: '0 ',
//     HOEHE: '12',
//     MEABM: '',
//     MSTAE: '',
//     MSTAV: '',
//     SYS_ACTIVE: '',
//     SYS_USER: 'SAP-AV2-400',
//     SYS_HANDLER: 'SaveMATMAS',
//     SYS_DTINS: '8/28/2019  5:00:16 PM',
//     SYS_DTUPD: '10/28/2024 2:00:04 PM',
//     MSTDE: '',
//     MSTDV: '',
//     PROD_ID: ''
//   },
//   {
//     matnr: '00000000000000006',
//     laeda: '10/29/2024',
//     actions: '',
//     lvorm: 'HAWA',
//     mtart: '120403',
//     matkl: '120404',
//     bismt: '',
//     meins: 'PCE',
//     brgew: '2.82',
//     status: 'Completed',
//     NTGEW: '0.01',
//     GEWEI: 'KGM',
//     VOLUM: '0.038',
//     VOLEH: 'MTQ',
//     GROES: '140*120',
//     EAN11: '3830044123',
//     XCHPF: '',
//     LAENG: '56',
//     BREIT: '0 ',
//     HOEHE: '12',
//     MEABM: '',
//     MSTAE: '',
//     MSTAV: '',
//     SYS_ACTIVE: '',
//     SYS_USER: 'SAP-AV2-400',
//     SYS_HANDLER: 'SaveMATMAS',
//     SYS_DTINS: '8/28/2019  5:00:16 PM',
//     SYS_DTUPD: '10/28/2024 2:00:04 PM',
//     MSTDE: '',
//     MSTDV: '',
//     PROD_ID: ''
//   },
//   {
//     matnr: '000000000000000066',
//     laeda: '10/29/2024',
//     actions: '',
//     lvorm: 'HAWA',
//     mtart: '120403',
//     matkl: '120404',
//     bismt: '',
//     meins: 'PCE',
//     brgew: '2.82',
//     status: 'Not Completed',
//     NTGEW: '0.01',
//     GEWEI: 'KGM',
//     VOLUM: '0.038',
//     VOLEH: 'MTQ',
//     GROES: '140*120',
//     EAN11: '3830044123',
//     XCHPF: '',
//     LAENG: '56',
//     BREIT: '0 ',
//     HOEHE: '12',
//     MEABM: '',
//     MSTAE: '',
//     MSTAV: '',
//     SYS_ACTIVE: '',
//     SYS_USER: 'SAP-AV2-400',
//     SYS_HANDLER: 'SaveMATMAS',
//     SYS_DTINS: '8/28/2019  5:00:16 PM',
//     SYS_DTUPD: '10/28/2024 2:00:04 PM',
//     MSTDE: '',
//     MSTDV: '',
//     PROD_ID: ''
//   },
//   {
//     matnr: '000000000000000067',
//     laeda: '10/29/2024',
//     actions: '',
//     lvorm: 'HAWA',
//     mtart: '120403',
//     matkl: '120404',
//     bismt: '',
//     meins: 'PCE',
//     brgew: '2.82',
//     status: 'Not Completed',
//     NTGEW: '0.01',
//     GEWEI: 'KGM',
//     VOLUM: '0.038',
//     VOLEH: 'MTQ',
//     GROES: '140*120',
//     EAN11: '3830044123',
//     XCHPF: '',
//     LAENG: '56',
//     BREIT: '0 ',
//     HOEHE: '12',
//     MEABM: '',
//     MSTAE: '',
//     MSTAV: '',
//     SYS_ACTIVE: '',
//     SYS_USER: 'SAP-AV2-400',
//     SYS_HANDLER: 'SaveMATMAS',
//     SYS_DTINS: '8/28/2019  5:00:16 PM',
//     SYS_DTUPD: '10/28/2024 2:00:04 PM',
//     MSTDE: '',
//     MSTDV: '',
//     PROD_ID: ''
//   }

//   // Add more items as needed
// ]

export default function ItemsManagement() {
  // const [activeType, setActiveType] = useState<TransportType>('Material')

  // const buttons = [
  //   { type: 'Supplier', label: 'Supplier' },
  //   { type: 'Attributes', label: 'Attributes' },
  //   { type: 'Material', label: 'Material' }
  // ] as const

  return (
    <div className='w-full space-y-6'>
      <div className='space-y-4'>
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
        
        {/* <Image src={MapImage3} alt='Map' className='w-full mb-2 rounded-3xl' />
        <div className='flex flex-col items-center gap-4 rounded-2xl bg-[#002B49] p-4 md:flex-row'>
          <div className='relative'>
            <input
              placeholder='Search item'
              className='w-[200px] rounded-full bg-white p-2 pl-8'
            />
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='absolute left-2.5 top-2.5 h-5  w-5 text-gray-500'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
              />
            </svg>
          </div>

          <Select defaultValue='us'>
            <SelectTrigger className='w-[160px] bg-white'>
              <SelectValue>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  United State
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='us'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  United State
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className='w-[160px] bg-white'>
              <SelectValue placeholder='Brand' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='brand1'>Brand 1</SelectItem>
              <SelectItem value='brand2'>Brand 2</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className='w-[160px] bg-white'>
              <SelectValue placeholder='Product Category' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='cat1'>Category 1</SelectItem>
              <SelectItem value='cat2'>Category 2</SelectItem>
            </SelectContent>
          </Select>

          <div className='flex gap-2 md:ml-auto'>
            <Button className='bg-[#E8F5E9] importExportBtn hover:bg-[#E8F5E9]/90'>
              <Upload className='mr-2 h-4 w-4' />
              Import
            </Button>
            <Button className='bg-[#E8F5E9] importExportBtn hover:bg-[#E8F5E9]/90'>
              <Download className='mr-2 h-4 w-4' />
              Export
            </Button>
          </div>
        </div> */}
        <ItemManagementHeader/>
        <TabsContent value='List' className='space-y-4 mt-8'>
          <ItemsListView title='Pending' tasks='Full'/>
          <ItemsListView title='UnderApproval' tasks='Half'/>
          <ItemsListView title='Prossed' tasks='Quater'/>
        </TabsContent>
        <TabsContent value='Grid'>
          <ItemGridViewCards/>
        </TabsContent>
        <TabsContent value='Board'>
          
          <ItemBoardView/>
        </TabsContent>
        
        </Tabs>
      </div>
      
    </div>
  )
}
