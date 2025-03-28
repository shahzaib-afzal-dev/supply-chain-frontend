'use client'

import { Button } from '@/components/ui/button'
import {
  Eye,
  CirclePlus,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { useState } from 'react'
import filesvg from '@/assets/orders/create/file.svg'
import Image from 'next/image'
import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

type TransportType = 'Supplier' | 'Attributes' | 'Material'

interface ItemData {
  matnr: string
  laeda: string
  actions: string
  lvorm: string
  mtart: string
  matkl: string
  bismt: string
  meins: string
  brgew: string
  status: 'Completed' | 'Not Completed'
  NTGEW: string
  GEWEI: string
  VOLUM: string
  VOLEH: string
  GROES: string
  EAN11: string
  XCHPF: string
  LAENG: string
  BREIT: string
  HOEHE: string
  MEABM: string
  MSTAE: string
  MSTAV: string
  SYS_ACTIVE: string
  SYS_USER: string
  SYS_HANDLER: string
  SYS_DTINS: string
  SYS_DTUPD: string
  MSTDE: string
  MSTDV: string
  PROD_ID: string
}

const items: ItemData[] = [
  {
    matnr: '000000000000015330',
    laeda: '10/29/2024',
    actions: '',
    lvorm: 'HAWA',
    mtart: '120404',
    matkl: '120404',
    bismt: '',
    meins: 'PCE',
    brgew: '0.01',
    status: 'Completed',
    NTGEW: '0.01',
    GEWEI: 'KGM',
    VOLUM: '0.038',
    VOLEH: 'MTQ',
    GROES: '140*120',
    EAN11: '3830044123',
    XCHPF: '',
    LAENG: '56',
    BREIT: '0 ',
    HOEHE: '12',
    MEABM: '',
    MSTAE: '',
    MSTAV: '',
    SYS_ACTIVE: '',
    SYS_USER: 'SAP-AV2-400',
    SYS_HANDLER: 'SaveMATMAS',
    SYS_DTINS: '8/28/2019  5:00:16 PM',
    SYS_DTUPD: '10/28/2024 2:00:04 PM',
    MSTDE: '',
    MSTDV: '',
    PROD_ID: ''
  },
  {
    matnr: '000000000000000065',
    laeda: '10/29/2024',
    actions: '',
    lvorm: 'HAWA',
    mtart: '120403',
    matkl: '120404',
    bismt: '',
    meins: 'PCE',
    brgew: '2.82',
    status: 'Completed',
    NTGEW: '0.01',
    GEWEI: 'KGM',
    VOLUM: '0.038',
    VOLEH: 'MTQ',
    GROES: '140*120',
    EAN11: '3830044123',
    XCHPF: '',
    LAENG: '56',
    BREIT: '0 ',
    HOEHE: '12',
    MEABM: '',
    MSTAE: '',
    MSTAV: '',
    SYS_ACTIVE: '',
    SYS_USER: 'SAP-AV2-400',
    SYS_HANDLER: 'SaveMATMAS',
    SYS_DTINS: '8/28/2019  5:00:16 PM',
    SYS_DTUPD: '10/28/2024 2:00:04 PM',
    MSTDE: '',
    MSTDV: '',
    PROD_ID: ''
  },
  {
    matnr: '00000000000000006',
    laeda: '10/29/2024',
    actions: '',
    lvorm: 'HAWA',
    mtart: '120403',
    matkl: '120404',
    bismt: '',
    meins: 'PCE',
    brgew: '2.82',
    status: 'Completed',
    NTGEW: '0.01',
    GEWEI: 'KGM',
    VOLUM: '0.038',
    VOLEH: 'MTQ',
    GROES: '140*120',
    EAN11: '3830044123',
    XCHPF: '',
    LAENG: '56',
    BREIT: '0 ',
    HOEHE: '12',
    MEABM: '',
    MSTAE: '',
    MSTAV: '',
    SYS_ACTIVE: '',
    SYS_USER: 'SAP-AV2-400',
    SYS_HANDLER: 'SaveMATMAS',
    SYS_DTINS: '8/28/2019  5:00:16 PM',
    SYS_DTUPD: '10/28/2024 2:00:04 PM',
    MSTDE: '',
    MSTDV: '',
    PROD_ID: ''
  },
  {
    matnr: '000000000000000066',
    laeda: '10/29/2024',
    actions: '',
    lvorm: 'HAWA',
    mtart: '120403',
    matkl: '120404',
    bismt: '',
    meins: 'PCE',
    brgew: '2.82',
    status: 'Not Completed',
    NTGEW: '0.01',
    GEWEI: 'KGM',
    VOLUM: '0.038',
    VOLEH: 'MTQ',
    GROES: '140*120',
    EAN11: '3830044123',
    XCHPF: '',
    LAENG: '56',
    BREIT: '0 ',
    HOEHE: '12',
    MEABM: '',
    MSTAE: '',
    MSTAV: '',
    SYS_ACTIVE: '',
    SYS_USER: 'SAP-AV2-400',
    SYS_HANDLER: 'SaveMATMAS',
    SYS_DTINS: '8/28/2019  5:00:16 PM',
    SYS_DTUPD: '10/28/2024 2:00:04 PM',
    MSTDE: '',
    MSTDV: '',
    PROD_ID: ''
  },
  {
    matnr: '000000000000000067',
    laeda: '10/29/2024',
    actions: '',
    lvorm: 'HAWA',
    mtart: '120403',
    matkl: '120404',
    bismt: '',
    meins: 'PCE',
    brgew: '2.82',
    status: 'Not Completed',
    NTGEW: '0.01',
    GEWEI: 'KGM',
    VOLUM: '0.038',
    VOLEH: 'MTQ',
    GROES: '140*120',
    EAN11: '3830044123',
    XCHPF: '',
    LAENG: '56',
    BREIT: '0 ',
    HOEHE: '12',
    MEABM: '',
    MSTAE: '',
    MSTAV: '',
    SYS_ACTIVE: '',
    SYS_USER: 'SAP-AV2-400',
    SYS_HANDLER: 'SaveMATMAS',
    SYS_DTINS: '8/28/2019  5:00:16 PM',
    SYS_DTUPD: '10/28/2024 2:00:04 PM',
    MSTDE: '',
    MSTDV: '',
    PROD_ID: ''
  }

  // Add more items as needed
]
interface ListViewProps {
  tasks: string
  title?: string
}
export default function ItemsListView({ title = "Pending", tasks = 'Full' }: ListViewProps) {
      const [activeType, setActiveType] = useState<TransportType>('Material')
    
      const buttons = [
        { type: 'Material', label: 'Material' },
        { type: 'Attributes', label: 'Attributes' },
        { type: 'Supplier', label: 'Supplier' }
      ] as const
  return (
    <div>
        <div className='flex flex-col justify-between md:flex-row md:items-center'>
          <div className=''>
            {/* <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
            <p className="text-sm text-muted-foreground">Material</p> */}
            
          </div>
          <div className='flex flex-col gap-1 border shipmentTabsContainer shadow-md  px-2 py-1 md:flex-row md:rounded-full'>
            {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
            <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
            <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
            {buttons.map(({ type, label }) => (
              <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${
                  activeType === type
                    ? 'shipmentTabsButton text-white'
                    : 'bg-transparent text-blue-900'
                } ${type !== 'Supplier' ? 'border-r' : ''}`}
                onClick={() => setActiveType(type)}
              >
                {type == 'Material' ? (
                  <CirclePlus className='mr-2 h-4 w-4' />
                ) : (
                  <></>
                )}
                {label}
              </Button>
              {
              type !=='Supplier'? <Image src={tabBorderSvg} alt='logo'/>: ''
            }
              </div>
            ))}
          </div>
        </div>
        
        <div className='flex gap-1 -mt-6 -mb-5 pb-1'>
            <div className={`w-fit rounded-lg  pb-5 ${title=='Pending'? 'itemsPending':title=='UnderApproval'?'itemUnderApproval': 'itemProcessed'} px-4 py-2`}>
                <span className="font-medium text-white">{title}</span>
            </div>
            <div className={`w-fit rounded-lg pb-5 mt-2 ${tasks=='Full'? 'bg-[#9EFF8B] text-[#006730]':tasks=='Half'?'bg-[#8BFFF0] text-[#006730]': 'bg-[#FF7272] text-white'} px-4 py-2`}>
              <span className="font-medium text-sm flex gap-2 items-center">
                <Image src={filesvg} alt='file' className='h-5'/>
                {tasks=='Full'? '95 out of 100 Completed':tasks=='Half'? '50 out of 100 Completed': '9 out of 100 Completed' }
              </span>
            </div>
        </div>
      {activeType == 'Material' ? (
        <div className='rounded-2xl border md:overflow-hidden'>
          <Table>
            <TableHeader className='bg-[#002B49]'>
              <TableRow>
                <TableHead className='py-5 font-medium text-white'>
                  MATNR
                </TableHead>
                <TableHead className='font-medium text-white'>LAEDA</TableHead>
                <TableHead className='font-medium text-white'>
                  Actions
                </TableHead>
                <TableHead className='font-medium text-white'>LVORM</TableHead>
                <TableHead className='font-medium text-white'>MTART</TableHead>
                <TableHead className='font-medium text-white'>MATKL</TableHead>
                <TableHead className='font-medium text-white'>BISMT</TableHead>
                <TableHead className='font-medium text-white'>MEINS</TableHead>
                <TableHead className='font-medium text-white'>BRGEW</TableHead>
                {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
                <TableHead className='font-medium text-white'>NTGEW</TableHead>
                <TableHead className='font-medium text-white'>GEWEI</TableHead>
                <TableHead className='font-medium text-white'>VOLUM</TableHead>
                <TableHead className='font-medium text-white'>VOLEH</TableHead>
                <TableHead className='font-medium text-white'>GROES</TableHead>
                <TableHead className='font-medium text-white'>EAN11</TableHead>
                <TableHead className='font-medium text-white'>XCHPF</TableHead>
                <TableHead className='font-medium text-white'>LAENG</TableHead>
                <TableHead className='font-medium text-white'>BREIT</TableHead>
                <TableHead className='font-medium text-white'>HOEHE</TableHead>
                <TableHead className='font-medium text-white'>MEABM</TableHead>
                <TableHead className='font-medium text-white'>MSTAE</TableHead>
                <TableHead className='font-medium text-white'>MSTAV</TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_ACTIVE
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_USER
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_HANDLER
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_DTINS
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_DTUPD
                </TableHead>
                <TableHead className='font-medium text-white'>MSTDE</TableHead>
                <TableHead className='font-medium text-white'>MSTDV</TableHead>
                <TableHead className='font-medium text-white'>
                  PROD_ID
                </TableHead>
                <TableHead className='pl-8 font-medium text-white'>
                  STATUS
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow
                  key={item.matnr}
                  className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
                >
                  <TableCell className='font-medium'>{item.matnr}</TableCell>
                  <TableCell>{item.laeda}</TableCell>
                  <TableCell>{item.actions}</TableCell>
                  <TableCell>{item.lvorm}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.matkl}</TableCell>
                  <TableCell>{item.bismt}</TableCell>
                  <TableCell>{item.meins}</TableCell>
                  <TableCell>{item.brgew}</TableCell>
                  <TableCell>{item.NTGEW}</TableCell>
                  <TableCell>{item.GEWEI}</TableCell>
                  <TableCell>{item.VOLUM}</TableCell>
                  <TableCell>{item.VOLEH}</TableCell>
                  <TableCell>{item.GROES}</TableCell>
                  <TableCell>{item.EAN11}</TableCell>
                  <TableCell>{item.XCHPF}</TableCell>
                  <TableCell>{item.LAENG}</TableCell>
                  <TableCell>{item.HOEHE}</TableCell>
                  <TableCell>{item.MEABM}</TableCell>
                  <TableCell>{item.MSTAE}</TableCell>
                  <TableCell>{item.MSTAV}</TableCell>
                  <TableCell>{item.SYS_ACTIVE}</TableCell>
                  <TableCell className='whitespace-nowrap'>
                    {item.SYS_USER}
                  </TableCell>
                  <TableCell>{item.SYS_HANDLER}</TableCell>
                  <TableCell>{item.SYS_DTINS}</TableCell>
                  <TableCell>{item.SYS_DTUPD}</TableCell>
                  <TableCell>{item.MSTDE}</TableCell>
                  <TableCell>{item.MSTDV}</TableCell>
                  <TableCell>{item.PROD_ID}</TableCell>
                  <TableCell>{item.PROD_ID}</TableCell>
                  <TableCell className='flex items-center justify-between gap-2'>
                    <div
                      className={
                        item.status === 'Completed'
                          ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
                          : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
                      }
                    >
                      {item.status}
                    </div>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='h-8 w-8 border bg-white p-2'
                    >
                      <Eye className='h-4 w-4' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : activeType == 'Attributes' ? (
        <div className='rounded-2xl border md:overflow-hidden'>
          <Table>
            <TableHeader className='bg-[#002B49]'>
              <TableRow>
                <TableHead
                  colSpan={3}
                  className='border-r py-5 text-center font-medium text-white'
                >
                  EDI_DC40
                </TableHead>
                <TableHead
                  colSpan={3}
                  className='border-r text-center font-medium text-white'
                >
                  E1LFA1M
                </TableHead>
                <TableHead
                  colSpan={3}
                  className='border-r text-center font-medium text-white'
                >
                  E1LFA1M - E1LFB1M
                </TableHead>
                <TableHead
                  colSpan={3}
                  className='border-r text-center font-medium text-white'
                >
                  E1LFA1M - E1LFM1M
                </TableHead>
                <TableHead
                  colSpan={3}
                  className='border-r text-center font-medium text-white'
                >
                  E1LFA1M - E1LFASM
                </TableHead>
                <TableHead
                  colSpan={3}
                  className='border-r text-center font-medium text-white'
                >
                  E1LFA1M - E1LFBKM
                </TableHead>
                <TableHead className='pl-8 font-medium text-white'>
                  Status
                </TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow
                  key={item.matnr}
                  className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
                >
                  <TableCell className='font-medium'>{item.mtart}</TableCell>
                  <TableCell>{item.laeda}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.lvorm}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.matkl}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.meins}</TableCell>
                  {/* <TableCell>{item.brgew}</TableCell>
              <TableCell>{item.NTGEW}</TableCell>
              <TableCell>{item.GEWEI}</TableCell>
              <TableCell>{item.VOLUM}</TableCell>
              <TableCell>{item.VOLEH}</TableCell> */}
                  {/* <TableCell>{item.GROES}</TableCell> */}
                  <TableCell>{item.EAN11}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.LAENG}</TableCell>
                  {/* <TableCell>{item.HOEHE}</TableCell>
              <TableCell>{item.MEABM}</TableCell>
              <TableCell>{item.MSTAE}</TableCell>
              <TableCell>{item.MSTAV}</TableCell> */}
                  <TableCell>{item.SYS_ACTIVE}</TableCell>
                  <TableCell className='whitespace-nowrap'>
                    {item.SYS_USER}
                  </TableCell>
                  <TableCell>{item.SYS_HANDLER}</TableCell>
                  <TableCell>{item.SYS_DTINS}</TableCell>
                  <TableCell>{item.SYS_DTUPD}</TableCell>
                  {/* <TableCell>{item.MSTDE}</TableCell> */}
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  {/* <TableCell>{item.PROD_ID}</TableCell> */}
                  <TableCell className='flex items-center justify-between gap-2'>
                    <div
                      className={
                        item.status === 'Completed'
                          ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
                          : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
                      }
                    >
                      {item.status}
                    </div>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='h-8 w-8 border bg-white p-2'
                    >
                      <Eye className='h-4 w-4' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className='rounded-2xl border md:overflow-hidden'>
          <Table>
            <TableHeader className='bg-[#002B49]'>
              <TableRow>
                <TableHead className='py-5 font-medium text-white'>
                  KUNNR
                </TableHead>
                <TableHead className='font-medium text-white'>LIFNR</TableHead>
                <TableHead className='font-medium text-white'>KTOKD</TableHead>
                <TableHead className='font-medium text-white'>LAND1</TableHead>
                <TableHead className='font-medium text-white'>NAME1</TableHead>
                <TableHead className='font-medium text-white'>NAME2</TableHead>
                <TableHead className='font-medium text-white'>ORT01</TableHead>
                <TableHead className='font-medium text-white'>PSTLZ</TableHead>
                <TableHead className='font-medium text-white'>REGIO</TableHead>
                {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
                <TableHead className='font-medium text-white'>STRAS</TableHead>
                <TableHead className='font-medium text-white'>STCEG</TableHead>
                <TableHead className='font-medium text-white'>STKZN</TableHead>
                <TableHead className='font-medium text-white'>AUFSD</TableHead>
                <TableHead className='font-medium text-white'>LIFSD</TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_ACTIVE
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_HANDLER
                </TableHead>
                <TableHead className='font-medium text-white'>
                  SYS_DTINS
                </TableHead>
                <TableHead className='font-medium text-white'>TELF1</TableHead>
                <TableHead className='font-medium text-white'>TELF2</TableHead>
                <TableHead className='pl-8 font-medium text-white'>
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow
                  key={item.matnr}
                  className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
                >
                  <TableCell className='font-medium'>{item.matnr}</TableCell>
                  <TableCell>{item.LAENG}</TableCell>
                  <TableCell>{item.actions}</TableCell>
                  <TableCell>{item.lvorm}</TableCell>
                  <TableCell>{item.mtart}</TableCell>
                  <TableCell>{item.matkl}</TableCell>
                  <TableCell>{item.bismt}</TableCell>
                  <TableCell>{item.meins}</TableCell>
                  <TableCell>{item.brgew}</TableCell>
                  <TableCell>{item.NTGEW}</TableCell>
                  <TableCell>{item.GEWEI}</TableCell>
                  <TableCell>{item.VOLUM}</TableCell>
                  <TableCell>{item.VOLEH}</TableCell>
                  <TableCell>{item.GROES}</TableCell>
                  <TableCell>{item.EAN11}</TableCell>
                  <TableCell>{item.XCHPF}</TableCell>
                  <TableCell>{item.SYS_ACTIVE}</TableCell>
                  <TableCell>{item.SYS_HANDLER}</TableCell>
                  <TableCell>{item.SYS_DTINS}</TableCell>
                  <TableCell className='flex items-center justify-between gap-4 text-center'>
                    <div
                      className={
                        item.status === 'Completed'
                          ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
                          : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
                      }
                    >
                      {item.status}
                    </div>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='h-8 w-8 border bg-white p-2'
                    >
                      <Eye className='h-4 w-4' />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
