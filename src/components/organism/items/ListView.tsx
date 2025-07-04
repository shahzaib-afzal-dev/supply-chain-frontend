// 'use client'

// import { Button } from '@/components/ui/button'
// import {
//   Eye,
//   CirclePlus,
// } from 'lucide-react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow
// } from '@/components/ui/table'
// import { useState } from 'react'
// import filesvg from '@/assets/orders/create/file.svg'
// import Image from 'next/image'
// import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'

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
// interface ListViewProps {
//   tasks: string
//   title?: string
// }
// export default function ItemsListView({ title = "Pending", tasks = 'Full' }: ListViewProps) {
//       const [activeType, setActiveType] = useState<TransportType>('Material')
    
//       const buttons = [
//         { type: 'Material', label: 'Material' },
//         { type: 'Attributes', label: 'Attributes' },
//         { type: 'Supplier', label: 'Supplier' }
//       ] as const
//   return (
//     <div>
//         <div className='flex flex-col justify-between md:flex-row md:items-center'>
//           <div className=''>
//             {/* <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
//             <p className="text-sm text-muted-foreground">Material</p> */}
            
//           </div>
//           <div className='flex gap-1 border shipmentTabsContainer shadow-md  px-2 py-1 w-fit rounded-full'>
//             {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
//             <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
//             <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
//             {buttons.map(({ type, label }) => (
//               <div key={type} className={`flex gap-1 pt-1`}>
//               <Button
//                 key={type}
//                 className={`rounded-full px-4 ${
//                   activeType === type
//                     ? 'shipmentTabsButton text-white'
//                     : 'bg-transparent text-blue-900'
//                 } ${type !== 'Supplier' ? 'border-r' : ''}`}
//                 onClick={() => setActiveType(type)}
//               >
//                 {type == 'Material' ? (
//                   <CirclePlus className='mr-2 h-4 w-4' />
//                 ) : (
//                   <></>
//                 )}
//                 {label}
//               </Button>
//               {
//               type !=='Supplier'? <Image src={tabBorderSvg} alt='logo'/>: ''
//             }
//               </div>
//             ))}
//           </div>
//         </div>
        
//         <div className='flex gap-1 md:-mt-6 mt-2 -mb-5 pb-1'>
//             <div className={`w-fit rounded-lg  pb-5 ${title=='Pending'? 'itemsPending':title=='UnderApproval'?'itemUnderApproval': 'itemProcessed'} px-4 py-2`}>
//                 <span className="font-medium text-white">{title}</span>
//             </div>
//             <div className={`w-fit rounded-lg pb-5 mt-2 ${tasks=='Full'? 'bg-[#9EFF8B] text-[#006730]':tasks=='Half'?'bg-[#8BFFF0] text-[#006730]': 'bg-[#FF7272] text-white'} px-4 py-2`}>
//               <span className="font-medium text-sm flex gap-2 items-center">
//                 <Image src={filesvg} alt='file' className='h-5'/>
//                 {tasks=='Full'? '95 out of 100 Completed':tasks=='Half'? '50 out of 100 Completed': '9 out of 100 Completed' }
//               </span>
//             </div>
//         </div>
//       {activeType == 'Material' ? (
//         <div className='rounded-2xl border md:overflow-hidden'>
//           <Table>
//             <TableHeader className='bg-[#002B49]'>
//               <TableRow>
//                 <TableHead className='py-5 font-medium text-white'>
//                   MATNR
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>LAEDA</TableHead>
//                 <TableHead className='font-medium text-white'>
//                   Actions
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>LVORM</TableHead>
//                 <TableHead className='font-medium text-white'>MTART</TableHead>
//                 <TableHead className='font-medium text-white'>MATKL</TableHead>
//                 <TableHead className='font-medium text-white'>BISMT</TableHead>
//                 <TableHead className='font-medium text-white'>MEINS</TableHead>
//                 <TableHead className='font-medium text-white'>BRGEW</TableHead>
//                 {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
//                 <TableHead className='font-medium text-white'>NTGEW</TableHead>
//                 <TableHead className='font-medium text-white'>GEWEI</TableHead>
//                 <TableHead className='font-medium text-white'>VOLUM</TableHead>
//                 <TableHead className='font-medium text-white'>VOLEH</TableHead>
//                 <TableHead className='font-medium text-white'>GROES</TableHead>
//                 <TableHead className='font-medium text-white'>EAN11</TableHead>
//                 <TableHead className='font-medium text-white'>XCHPF</TableHead>
//                 <TableHead className='font-medium text-white'>LAENG</TableHead>
//                 <TableHead className='font-medium text-white'>BREIT</TableHead>
//                 <TableHead className='font-medium text-white'>HOEHE</TableHead>
//                 <TableHead className='font-medium text-white'>MEABM</TableHead>
//                 <TableHead className='font-medium text-white'>MSTAE</TableHead>
//                 <TableHead className='font-medium text-white'>MSTAV</TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_ACTIVE
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_USER
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_HANDLER
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_DTINS
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_DTUPD
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>MSTDE</TableHead>
//                 <TableHead className='font-medium text-white'>MSTDV</TableHead>
//                 <TableHead className='font-medium text-white'>
//                   PROD_ID
//                 </TableHead>
//                 <TableHead className='pl-8 font-medium text-white'>
//                   STATUS
//                 </TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {items.map((item, index) => (
//                 <TableRow
//                   key={item.matnr}
//                   className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
//                 >
//                   <TableCell className='font-medium'>{item.matnr}</TableCell>
//                   <TableCell>{item.laeda}</TableCell>
//                   <TableCell>{item.actions}</TableCell>
//                   <TableCell>{item.lvorm}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.matkl}</TableCell>
//                   <TableCell>{item.bismt}</TableCell>
//                   <TableCell>{item.meins}</TableCell>
//                   <TableCell>{item.brgew}</TableCell>
//                   <TableCell>{item.NTGEW}</TableCell>
//                   <TableCell>{item.GEWEI}</TableCell>
//                   <TableCell>{item.VOLUM}</TableCell>
//                   <TableCell>{item.VOLEH}</TableCell>
//                   <TableCell>{item.GROES}</TableCell>
//                   <TableCell>{item.EAN11}</TableCell>
//                   <TableCell>{item.XCHPF}</TableCell>
//                   <TableCell>{item.LAENG}</TableCell>
//                   <TableCell>{item.HOEHE}</TableCell>
//                   <TableCell>{item.MEABM}</TableCell>
//                   <TableCell>{item.MSTAE}</TableCell>
//                   <TableCell>{item.MSTAV}</TableCell>
//                   <TableCell>{item.SYS_ACTIVE}</TableCell>
//                   <TableCell className='whitespace-nowrap'>
//                     {item.SYS_USER}
//                   </TableCell>
//                   <TableCell>{item.SYS_HANDLER}</TableCell>
//                   <TableCell>{item.SYS_DTINS}</TableCell>
//                   <TableCell>{item.SYS_DTUPD}</TableCell>
//                   <TableCell>{item.MSTDE}</TableCell>
//                   <TableCell>{item.MSTDV}</TableCell>
//                   <TableCell>{item.PROD_ID}</TableCell>
//                   <TableCell>{item.PROD_ID}</TableCell>
//                   <TableCell className='flex items-center justify-between gap-2'>
//                     <div
//                       className={
//                         item.status === 'Completed'
//                           ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
//                           : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
//                       }
//                     >
//                       {item.status}
//                     </div>
//                     <Button
//                       variant='ghost'
//                       size='icon'
//                       className='h-8 w-8 border bg-white p-2'
//                     >
//                       <Eye className='h-4 w-4' />
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       ) : activeType == 'Attributes' ? (
//         <div className='rounded-2xl border md:overflow-hidden'>
//           <Table>
//             <TableHeader className='bg-[#002B49]'>
//               <TableRow>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r py-5 text-center font-medium text-white'
//                 >
//                   EDI_DC40
//                 </TableHead>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r text-center font-medium text-white'
//                 >
//                   E1LFA1M
//                 </TableHead>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r text-center font-medium text-white'
//                 >
//                   E1LFA1M - E1LFB1M
//                 </TableHead>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r text-center font-medium text-white'
//                 >
//                   E1LFA1M - E1LFM1M
//                 </TableHead>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r text-center font-medium text-white'
//                 >
//                   E1LFA1M - E1LFASM
//                 </TableHead>
//                 <TableHead
//                   colSpan={3}
//                   className='border-r text-center font-medium text-white'
//                 >
//                   E1LFA1M - E1LFBKM
//                 </TableHead>
//                 <TableHead className='pl-8 font-medium text-white'>
//                   Status
//                 </TableHead>
                
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {items.map((item, index) => (
//                 <TableRow
//                   key={item.matnr}
//                   className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
//                 >
//                   <TableCell className='font-medium'>{item.mtart}</TableCell>
//                   <TableCell>{item.laeda}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.lvorm}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.matkl}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.meins}</TableCell>
//                   {/* <TableCell>{item.brgew}</TableCell>
//               <TableCell>{item.NTGEW}</TableCell>
//               <TableCell>{item.GEWEI}</TableCell>
//               <TableCell>{item.VOLUM}</TableCell>
//               <TableCell>{item.VOLEH}</TableCell> */}
//                   {/* <TableCell>{item.GROES}</TableCell> */}
//                   <TableCell>{item.EAN11}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.LAENG}</TableCell>
//                   {/* <TableCell>{item.HOEHE}</TableCell>
//               <TableCell>{item.MEABM}</TableCell>
//               <TableCell>{item.MSTAE}</TableCell>
//               <TableCell>{item.MSTAV}</TableCell> */}
//                   <TableCell>{item.SYS_ACTIVE}</TableCell>
//                   <TableCell className='whitespace-nowrap'>
//                     {item.SYS_USER}
//                   </TableCell>
//                   <TableCell>{item.SYS_HANDLER}</TableCell>
//                   <TableCell>{item.SYS_DTINS}</TableCell>
//                   <TableCell>{item.SYS_DTUPD}</TableCell>
//                   {/* <TableCell>{item.MSTDE}</TableCell> */}
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   {/* <TableCell>{item.PROD_ID}</TableCell> */}
//                   <TableCell className='flex items-center justify-between gap-2'>
//                     <div
//                       className={
//                         item.status === 'Completed'
//                           ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
//                           : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
//                       }
//                     >
//                       {item.status}
//                     </div>
//                     <Button
//                       variant='ghost'
//                       size='icon'
//                       className='h-8 w-8 border bg-white p-2'
//                     >
//                       <Eye className='h-4 w-4' />
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       ) : (
//         <div className='rounded-2xl border md:overflow-hidden'>
//           <Table>
//             <TableHeader className='bg-[#002B49]'>
//               <TableRow>
//                 <TableHead className='py-5 font-medium text-white'>
//                   KUNNR
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>LIFNR</TableHead>
//                 <TableHead className='font-medium text-white'>KTOKD</TableHead>
//                 <TableHead className='font-medium text-white'>LAND1</TableHead>
//                 <TableHead className='font-medium text-white'>NAME1</TableHead>
//                 <TableHead className='font-medium text-white'>NAME2</TableHead>
//                 <TableHead className='font-medium text-white'>ORT01</TableHead>
//                 <TableHead className='font-medium text-white'>PSTLZ</TableHead>
//                 <TableHead className='font-medium text-white'>REGIO</TableHead>
//                 {/* <TableHead className="text-white font-medium">STATUS</TableHead> */}
//                 <TableHead className='font-medium text-white'>STRAS</TableHead>
//                 <TableHead className='font-medium text-white'>STCEG</TableHead>
//                 <TableHead className='font-medium text-white'>STKZN</TableHead>
//                 <TableHead className='font-medium text-white'>AUFSD</TableHead>
//                 <TableHead className='font-medium text-white'>LIFSD</TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_ACTIVE
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_HANDLER
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>
//                   SYS_DTINS
//                 </TableHead>
//                 <TableHead className='font-medium text-white'>TELF1</TableHead>
//                 <TableHead className='font-medium text-white'>TELF2</TableHead>
//                 <TableHead className='pl-8 font-medium text-white'>
//                   Status
//                 </TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {items.map((item, index) => (
//                 <TableRow
//                   key={item.matnr}
//                   className={index % 2 === 0 ? 'bg-[#fff1f6]' : 'bg-[#f0f7ff]'}
//                 >
//                   <TableCell className='font-medium'>{item.matnr}</TableCell>
//                   <TableCell>{item.LAENG}</TableCell>
//                   <TableCell>{item.actions}</TableCell>
//                   <TableCell>{item.lvorm}</TableCell>
//                   <TableCell>{item.mtart}</TableCell>
//                   <TableCell>{item.matkl}</TableCell>
//                   <TableCell>{item.bismt}</TableCell>
//                   <TableCell>{item.meins}</TableCell>
//                   <TableCell>{item.brgew}</TableCell>
//                   <TableCell>{item.NTGEW}</TableCell>
//                   <TableCell>{item.GEWEI}</TableCell>
//                   <TableCell>{item.VOLUM}</TableCell>
//                   <TableCell>{item.VOLEH}</TableCell>
//                   <TableCell>{item.GROES}</TableCell>
//                   <TableCell>{item.EAN11}</TableCell>
//                   <TableCell>{item.XCHPF}</TableCell>
//                   <TableCell>{item.SYS_ACTIVE}</TableCell>
//                   <TableCell>{item.SYS_HANDLER}</TableCell>
//                   <TableCell>{item.SYS_DTINS}</TableCell>
//                   <TableCell className='flex items-center justify-between gap-4 text-center'>
//                     <div
//                       className={
//                         item.status === 'Completed'
//                           ? 'w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white'
//                           : 'w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white'
//                       }
//                     >
//                       {item.status}
//                     </div>
//                     <Button
//                       variant='ghost'
//                       size='icon'
//                       className='h-8 w-8 border bg-white p-2'
//                     >
//                       <Eye className='h-4 w-4' />
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       )}
//     </div>
//   )
// }



"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Eye, CirclePlus } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState, useEffect, useRef } from "react"
import filesvg from "@/assets/orders/create/file.svg"
import Image from "next/image"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"

type TransportType = "Supplier" | "Attributes" | "Material"

interface ItemData {
  id: string
  matnr: string
  laeda: string
  actions: string
  lvorm: string
  mtart: string
  matkl: string
  bismt: string
  meins: string
  brgew: string
  status: "Completed" | "Not Completed"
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
  isActive?: boolean
}

// Task interface for modal compatibility
interface Task {
  id: string
  title: string
  description?: string
  column: string
  content: string
  assignee: {
    avatar: string
    name: string
    initials: string
  }
  commentCount: number
  filters?: string[]
  projects?: string[]
  status?: string
  comments?: string[]
  isActive?: boolean
}

const dragStyles = `
  .dragging-row {
    background-color: rgba(59, 130, 246, 0.1);
    border: 2px solid #3b82f6;
    opacity: 0.8;
    transform: scale(1.01);
    z-index: 50;
  }
  
  .row-drop-indicator {
    height: 3px;
    background-color: #3b82f6;
    margin: 0;
    transition: all 0.2s ease;
  }

  .touch-dragging-row {
    position: absolute;
    z-index: 100;
    pointer-events: none;
    opacity: 0.8;
    transform: scale(0.98);
    transition: none;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    background: white;
    border: 2px solid #3b82f6;
    border-radius: 4px;
  }

  .row-active {
    background-color: #012F53 !important;
    color: white !important;
  }

  .row-active td {
    color: white !important;
    border-color: rgba(255, 255, 255, 0.2) !important;
  }
`

interface ListViewProps {
  tasks: string
  title?: string
}

export default function ItemsListView({ title = "Pending", tasks = "Full" }: ListViewProps) {
  const [activeType, setActiveType] = useState<TransportType>("Material")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  // Drag and drop states
  const [draggedRow, setDraggedRow] = useState<{ rowId: string; index: number } | null>(null)
  const [dragOverRowId, setDragOverRowId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchRow, setTouchRow] = useState<HTMLElement | null>(null)
  const [touchRowClone, setTouchRowClone] = useState<HTMLElement | null>(null)
  const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  const buttons = [
    { type: "Material", label: "Material" },
    { type: "Attributes", label: "Attributes" },
    { type: "Supplier", label: "Supplier" },
  ] as const

  // Convert static items to state with unique IDs
  const [items, setItems] = useState<ItemData[]>([
    {
      id: "item1",
      matnr: "000000000000015330",
      laeda: "10/29/2024",
      actions: "",
      lvorm: "HAWA",
      mtart: "120404",
      matkl: "120404",
      bismt: "",
      meins: "PCE",
      brgew: "0.01",
      status: "Completed",
      NTGEW: "0.01",
      GEWEI: "KGM",
      VOLUM: "0.038",
      VOLEH: "MTQ",
      GROES: "140*120",
      EAN11: "3830044123",
      XCHPF: "",
      LAENG: "56",
      BREIT: "0 ",
      HOEHE: "12",
      MEABM: "",
      MSTAE: "",
      MSTAV: "",
      SYS_ACTIVE: "",
      SYS_USER: "SAP-AV2-400",
      SYS_HANDLER: "SaveMATMAS",
      SYS_DTINS: "8/28/2019  5:00:16 PM",
      SYS_DTUPD: "10/28/2024 2:00:04 PM",
      MSTDE: "",
      MSTDV: "",
      PROD_ID: "",
      isActive: false,
    },
    {
      id: "item2",
      matnr: "000000000000000065",
      laeda: "10/29/2024",
      actions: "",
      lvorm: "HAWA",
      mtart: "120403",
      matkl: "120404",
      bismt: "",
      meins: "PCE",
      brgew: "2.82",
      status: "Completed",
      NTGEW: "0.01",
      GEWEI: "KGM",
      VOLUM: "0.038",
      VOLEH: "MTQ",
      GROES: "140*120",
      EAN11: "3830044123",
      XCHPF: "",
      LAENG: "56",
      BREIT: "0 ",
      HOEHE: "12",
      MEABM: "",
      MSTAE: "",
      MSTAV: "",
      SYS_ACTIVE: "",
      SYS_USER: "SAP-AV2-400",
      SYS_HANDLER: "SaveMATMAS",
      SYS_DTINS: "8/28/2019  5:00:16 PM",
      SYS_DTUPD: "10/28/2024 2:00:04 PM",
      MSTDE: "",
      MSTDV: "",
      PROD_ID: "",
      isActive: false,
    },
    {
      id: "item3",
      matnr: "00000000000000006",
      laeda: "10/29/2024",
      actions: "",
      lvorm: "HAWA",
      mtart: "120403",
      matkl: "120404",
      bismt: "",
      meins: "PCE",
      brgew: "2.82",
      status: "Completed",
      NTGEW: "0.01",
      GEWEI: "KGM",
      VOLUM: "0.038",
      VOLEH: "MTQ",
      GROES: "140*120",
      EAN11: "3830044123",
      XCHPF: "",
      LAENG: "56",
      BREIT: "0 ",
      HOEHE: "12",
      MEABM: "",
      MSTAE: "",
      MSTAV: "",
      SYS_ACTIVE: "",
      SYS_USER: "SAP-AV2-400",
      SYS_HANDLER: "SaveMATMAS",
      SYS_DTINS: "8/28/2019  5:00:16 PM",
      SYS_DTUPD: "10/28/2024 2:00:04 PM",
      MSTDE: "",
      MSTDV: "",
      PROD_ID: "",
      isActive: false,
    },
    {
      id: "item4",
      matnr: "000000000000000066",
      laeda: "10/29/2024",
      actions: "",
      lvorm: "HAWA",
      mtart: "120403",
      matkl: "120404",
      bismt: "",
      meins: "PCE",
      brgew: "2.82",
      status: "Not Completed",
      NTGEW: "0.01",
      GEWEI: "KGM",
      VOLUM: "0.038",
      VOLEH: "MTQ",
      GROES: "140*120",
      EAN11: "3830044123",
      XCHPF: "",
      LAENG: "56",
      BREIT: "0 ",
      HOEHE: "12",
      MEABM: "",
      MSTAE: "",
      MSTAV: "",
      SYS_ACTIVE: "",
      SYS_USER: "SAP-AV2-400",
      SYS_HANDLER: "SaveMATMAS",
      SYS_DTINS: "8/28/2019  5:00:16 PM",
      SYS_DTUPD: "10/28/2024 2:00:04 PM",
      MSTDE: "",
      MSTDV: "",
      PROD_ID: "",
      isActive: false,
    },
    {
      id: "item5",
      matnr: "000000000000000067",
      laeda: "10/29/2024",
      actions: "",
      lvorm: "HAWA",
      mtart: "120403",
      matkl: "120404",
      bismt: "",
      meins: "PCE",
      brgew: "2.82",
      status: "Not Completed",
      NTGEW: "0.01",
      GEWEI: "KGM",
      VOLUM: "0.038",
      VOLEH: "MTQ",
      GROES: "140*120",
      EAN11: "3830044123",
      XCHPF: "",
      LAENG: "56",
      BREIT: "0 ",
      HOEHE: "12",
      MEABM: "",
      MSTAE: "",
      MSTAV: "",
      SYS_ACTIVE: "",
      SYS_USER: "SAP-AV2-400",
      SYS_HANDLER: "SaveMATMAS",
      SYS_DTINS: "8/28/2019  5:00:16 PM",
      SYS_DTUPD: "10/28/2024 2:00:04 PM",
      MSTDE: "",
      MSTDV: "",
      PROD_ID: "",
      isActive: false,
    },
  ])

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      if (touchRowClone && document.body.contains(touchRowClone)) {
        document.body.removeChild(touchRowClone)
      }
    }
  }, [touchRowClone])

  // Convert ItemData to Task for modal compatibility
  const convertItemToTask = (item: ItemData): Task => {
    return {
      id: item.id,
      title: `Material ${item.matnr}`,
      description: `Material details for ${item.matnr}`,
      column: "material",
      content: `Material code: ${item.matnr}, Type: ${item.mtart}, Status: ${item.status}`,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "Material Manager",
        initials: "MM",
      },
      commentCount: 0,
      filters: [item.status],
      projects: [`Material ${item.matnr}`],
      status: item.status,
      comments: [],
      isActive: item.isActive,
    }
  }

  // Handle double click to set active row and open modal
  const handleDoubleClick = (itemId: string) => {
    console.log(touchSourceIndex,)
    const foundItem = items.find((item) => item.id === itemId)
    if (!foundItem) return

    const updatedItems = items.map((item) => ({
      ...item,
      isActive: item.id === itemId,
    }))

    setItems(updatedItems)

    const taskForModal = convertItemToTask({ ...foundItem, isActive: true })
    setSelectedTask(taskForModal)
    setIsModalOpen(true)
  }

  // Handle task update from modal
  const handleTaskUpdate = (updatedTask: Task) => {
    const updatedItems = items.map((item) => {
      if (item.id === updatedTask.id) {
        return {
          ...item,
          status: (updatedTask.status as "Completed" | "Not Completed") || item.status,
          isActive: updatedTask.isActive || false,
        }
      }
      return item
    })

    setItems(updatedItems)

    if (selectedTask && selectedTask.id === updatedTask.id) {
      setSelectedTask(updatedTask)
    }
  }

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, itemId: string, index: number) => {
    e.dataTransfer.setData("itemId", itemId)
    e.dataTransfer.setData("sourceIndex", index.toString())
    e.dataTransfer.effectAllowed = "move"

    setDraggedRow({ rowId: itemId, index })

    setTimeout(() => {
      const element = document.getElementById(`row-${itemId}`)
      if (element) {
        element.classList.add("dragging-row")
      }
    }, 0)
  }

  const handleDragOver = (e: React.DragEvent, itemId: string) => {
    e.preventDefault()
    if (draggedRow?.rowId === itemId) return

    setDragOverRowId(itemId)

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
  }

  const handleDragLeave = () => {
    setDragOverRowId(null)
    setDragOverPosition(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()

    const itemId = e.dataTransfer.getData("itemId")
    // const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))

    if (!dragOverRowId || draggedRow?.rowId === dragOverRowId) return

    setItems((prevItems) => {
      const newItems = [...prevItems]
      const draggedItemIndex = newItems.findIndex((item) => item.id === itemId)
      const targetItemIndex = newItems.findIndex((item) => item.id === dragOverRowId)

      if (draggedItemIndex === -1 || targetItemIndex === -1) return prevItems

      // Remove the dragged item
      const [draggedItem] = newItems.splice(draggedItemIndex, 1)

      // Calculate new insert position
      let insertIndex = targetItemIndex
      if (draggedItemIndex < targetItemIndex) {
        insertIndex = targetItemIndex
      }
      if (dragOverPosition === "bottom") {
        insertIndex += 1
      }

      // Insert the item at the new position
      newItems.splice(insertIndex, 0, draggedItem)

      return newItems
    })

    setDraggedRow(null)
    setDragOverRowId(null)
    setDragOverPosition(null)
  }

  const handleDragEnd = () => {
    const rows = document.querySelectorAll(".draggable-row")
    rows.forEach((row) => {
      const rowElement = row as HTMLElement
      rowElement.classList.remove("dragging-row")
    })

    setDraggedRow(null)
    setDragOverRowId(null)
    setDragOverPosition(null)
  }

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent, itemId: string, index: number) => {
    const touch = e.touches[0]
    const row = e.currentTarget as HTMLElement
    const rect = row.getBoundingClientRect()

    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })

    setTouchSourceIndex(index)
    touchMoveCountRef.current = 0

    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedRow({ rowId: itemId, index })
      setTouchRow(row)

      const clone = row.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging-row")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchRowClone(clone)

      row.style.opacity = "0.4"
    }, 200)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchMoveCountRef.current += 1

    if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
      return
    }

    if (!touchDragging || !touchRowClone) return

    e.preventDefault()

    const touch = e.touches[0]
    touchRowClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchRowClone.style.top = `${touch.clientY - touchOffset.y}px`

    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    let rowElement = null

    for (const element of elementsUnderTouch) {
      if (element.classList.contains("draggable-row") && element !== touchRow) {
        rowElement = element as HTMLElement
        break
      }
    }

    setDragOverRowId(null)
    setDragOverPosition(null)

    if (rowElement) {
      const rowId = rowElement.id.replace("row-", "")
      const rect = rowElement.getBoundingClientRect()
      const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"

      setDragOverRowId(rowId)
      setDragOverPosition(position)
    }
  }

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }

    if (!touchDragging) return

    if (dragOverRowId && draggedRow) {
      setItems((prevItems) => {
        const newItems = [...prevItems]
        const draggedItemIndex = newItems.findIndex((item) => item.id === draggedRow.rowId)
        const targetItemIndex = newItems.findIndex((item) => item.id === dragOverRowId)

        if (draggedItemIndex === -1 || targetItemIndex === -1) return prevItems

        // Remove the dragged item
        const [draggedItem] = newItems.splice(draggedItemIndex, 1)

        // Calculate new insert position
        let insertIndex = targetItemIndex
        if (draggedItemIndex < targetItemIndex) {
          insertIndex = targetItemIndex
        }
        if (dragOverPosition === "bottom") {
          insertIndex += 1
        }

        // Insert the item at the new position
        newItems.splice(insertIndex, 0, draggedItem)

        return newItems
      })
    }

    // Clean up
    if (touchRow) {
      touchRow.style.opacity = "1"
    }

    if (touchRowClone && document.body.contains(touchRowClone)) {
      document.body.removeChild(touchRowClone)
      setTouchRowClone(null)
    }

    setTouchDragging(false)
    setTouchRow(null)
    setDraggedRow(null)
    setDragOverRowId(null)
    setDragOverPosition(null)
    setTouchSourceIndex(null)
  }

  return (
    <div>
      <style jsx>{dragStyles}</style>
      <div className="flex flex-col justify-between md:flex-row md:items-center">
        <div className="">
          {/* <h1 className="text-xl font-semibold text-[#002B49]">Items</h1>
          <p className="text-sm text-muted-foreground">Material</p> */}
        </div>
        <div className="flex gap-1 border shipmentTabsContainer shadow-md  px-2 py-1 w-fit rounded-full">
          {buttons.map(({ type, label }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${
                  activeType === type ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"
                } ${type !== "Supplier" ? "border-r" : ""}`}
                onClick={() => setActiveType(type)}
              >
                {type == "Material" ? <CirclePlus className="mr-2 h-4 w-4" /> : <></>}
                {label}
              </Button>
              {type !== "Supplier" ? <Image src={tabBorderSvg || "/placeholder.svg"} alt="logo" /> : ""}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-1 md:-mt-6 mt-2 -mb-5 pb-1">
        <div
          className={`w-fit rounded-lg  pb-5 ${title == "Pending" ? "itemsPending" : title == "UnderApproval" ? "itemUnderApproval" : "itemProcessed"} px-4 py-2`}
        >
          <span className="font-medium text-white">{title}</span>
        </div>
        <div
          className={`w-fit rounded-lg pb-5 mt-2 ${tasks == "Full" ? "bg-[#9EFF8B] text-[#006730]" : tasks == "Half" ? "bg-[#8BFFF0] text-[#006730]" : "bg-[#FF7272] text-white"} px-4 py-2`}
        >
          <span className="font-medium text-sm flex gap-2 items-center">
            <Image src={filesvg || "/placeholder.svg"} alt="file" className="h-5" />
            {tasks == "Full"
              ? "95 out of 100 Completed"
              : tasks == "Half"
                ? "50 out of 100 Completed"
                : "9 out of 100 Completed"}
          </span>
        </div>
      </div>

      {activeType == "Material" ? (
        <div className="rounded-2xl border md:overflow-hidden">
          <Table>
            <TableHeader className="bg-[#002B49]">
              <TableRow>
                <TableHead className="py-5 font-medium text-white">MATNR</TableHead>
                <TableHead className="font-medium text-white">LAEDA</TableHead>
                <TableHead className="font-medium text-white">Actions</TableHead>
                <TableHead className="font-medium text-white">LVORM</TableHead>
                <TableHead className="font-medium text-white">MTART</TableHead>
                <TableHead className="font-medium text-white">MATKL</TableHead>
                <TableHead className="font-medium text-white">BISMT</TableHead>
                <TableHead className="font-medium text-white">MEINS</TableHead>
                <TableHead className="font-medium text-white">BRGEW</TableHead>
                <TableHead className="font-medium text-white">NTGEW</TableHead>
                <TableHead className="font-medium text-white">GEWEI</TableHead>
                <TableHead className="font-medium text-white">VOLUM</TableHead>
                <TableHead className="font-medium text-white">VOLEH</TableHead>
                <TableHead className="font-medium text-white">GROES</TableHead>
                <TableHead className="font-medium text-white">EAN11</TableHead>
                <TableHead className="font-medium text-white">XCHPF</TableHead>
                <TableHead className="font-medium text-white">LAENG</TableHead>
                <TableHead className="font-medium text-white">BREIT</TableHead>
                <TableHead className="font-medium text-white">HOEHE</TableHead>
                <TableHead className="font-medium text-white">MEABM</TableHead>
                <TableHead className="font-medium text-white">MSTAE</TableHead>
                <TableHead className="font-medium text-white">MSTAV</TableHead>
                <TableHead className="font-medium text-white">SYS_ACTIVE</TableHead>
                <TableHead className="font-medium text-white">SYS_USER</TableHead>
                <TableHead className="font-medium text-white">SYS_HANDLER</TableHead>
                <TableHead className="font-medium text-white">SYS_DTINS</TableHead>
                <TableHead className="font-medium text-white">SYS_DTUPD</TableHead>
                <TableHead className="font-medium text-white">MSTDE</TableHead>
                <TableHead className="font-medium text-white">MSTDV</TableHead>
                <TableHead className="font-medium text-white">PROD_ID</TableHead>
                <TableHead className="pl-8 font-medium text-white">STATUS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <React.Fragment key={item.id}>
                  {/* Top drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "top" && (
                    <tr>
                      <td colSpan={31} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}

                  <TableRow
                    id={`row-${item.id}`}
                    key={item.matnr}
                    className={`draggable-row cursor-pointer transition-all duration-200 ${
                      item.isActive ? "row-active" : index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"
                    } ${draggedRow?.rowId === item.id ? "dragging-row" : ""}`}
                    draggable
                    onDoubleClick={() => handleDoubleClick(item.id)}
                    onDragStart={(e) => handleDragStart(e, item.id, index)}
                    onDragOver={(e) => handleDragOver(e, item.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, item.id, index)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <TableCell className="font-medium">{item.matnr}</TableCell>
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
                    <TableCell className="whitespace-nowrap">{item.SYS_USER}</TableCell>
                    <TableCell>{item.SYS_HANDLER}</TableCell>
                    <TableCell>{item.SYS_DTINS}</TableCell>
                    <TableCell>{item.SYS_DTUPD}</TableCell>
                    <TableCell>{item.MSTDE}</TableCell>
                    <TableCell>{item.MSTDV}</TableCell>
                    <TableCell>{item.PROD_ID}</TableCell>
                    <TableCell>{item.PROD_ID}</TableCell>
                    <TableCell className="flex items-center justify-between gap-2">
                      <div
                        className={
                          item.status === "Completed"
                            ? "w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white"
                            : "w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white"
                        }
                      >
                        {item.status}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 border bg-white p-2">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>

                  {/* Bottom drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "bottom" && (
                    <tr>
                      <td colSpan={31} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : activeType == "Attributes" ? (
        <div className="rounded-2xl border md:overflow-hidden">
          <Table>
            <TableHeader className="bg-[#002B49]">
              <TableRow>
                <TableHead colSpan={3} className="border-r py-5 text-center font-medium text-white">
                  EDI_DC40
                </TableHead>
                <TableHead colSpan={3} className="border-r text-center font-medium text-white">
                  E1LFA1M
                </TableHead>
                <TableHead colSpan={3} className="border-r text-center font-medium text-white">
                  E1LFA1M - E1LFB1M
                </TableHead>
                <TableHead colSpan={3} className="border-r text-center font-medium text-white">
                  E1LFA1M - E1LFM1M
                </TableHead>
                <TableHead colSpan={3} className="border-r text-center font-medium text-white">
                  E1LFA1M - E1LFASM
                </TableHead>
                <TableHead colSpan={3} className="border-r text-center font-medium text-white">
                  E1LFA1M - E1LFBKM
                </TableHead>
                <TableHead className="pl-8 font-medium text-white">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <React.Fragment key={item.id}>
                  {/* Top drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "top" && (
                    <tr>
                      <td colSpan={19} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}

                  <TableRow
                    id={`row-${item.id}`}
                    key={item.matnr}
                    className={`draggable-row cursor-pointer transition-all duration-200 ${
                      item.isActive ? "row-active" : index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"
                    } ${draggedRow?.rowId === item.id ? "dragging-row" : ""}`}
                    draggable
                    onDoubleClick={() => handleDoubleClick(item.id)}
                    onDragStart={(e) => handleDragStart(e, item.id, index)}
                    onDragOver={(e) => handleDragOver(e, item.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, item.id, index)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <TableCell className="font-medium">{item.mtart}</TableCell>
                    <TableCell>{item.laeda}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell>{item.lvorm}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell>{item.matkl}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell>{item.meins}</TableCell>
                    <TableCell>{item.EAN11}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell>{item.LAENG}</TableCell>
                    <TableCell>{item.SYS_ACTIVE}</TableCell>
                    <TableCell className="whitespace-nowrap">{item.SYS_USER}</TableCell>
                    <TableCell>{item.SYS_HANDLER}</TableCell>
                    <TableCell>{item.SYS_DTINS}</TableCell>
                    <TableCell>{item.SYS_DTUPD}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell>{item.mtart}</TableCell>
                    <TableCell className="flex items-center justify-between gap-2">
                      <div
                        className={
                          item.status === "Completed"
                            ? "w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white"
                            : "w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white"
                        }
                      >
                        {item.status}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 border bg-white p-2">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>

                  {/* Bottom drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "bottom" && (
                    <tr>
                      <td colSpan={19} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="rounded-2xl border md:overflow-hidden">
          <Table>
            <TableHeader className="bg-[#002B49]">
              <TableRow>
                <TableHead className="py-5 font-medium text-white">KUNNR</TableHead>
                <TableHead className="font-medium text-white">LIFNR</TableHead>
                <TableHead className="font-medium text-white">KTOKD</TableHead>
                <TableHead className="font-medium text-white">LAND1</TableHead>
                <TableHead className="font-medium text-white">NAME1</TableHead>
                <TableHead className="font-medium text-white">NAME2</TableHead>
                <TableHead className="font-medium text-white">ORT01</TableHead>
                <TableHead className="font-medium text-white">PSTLZ</TableHead>
                <TableHead className="font-medium text-white">REGIO</TableHead>
                <TableHead className="font-medium text-white">STRAS</TableHead>
                <TableHead className="font-medium text-white">STCEG</TableHead>
                <TableHead className="font-medium text-white">STKZN</TableHead>
                <TableHead className="font-medium text-white">AUFSD</TableHead>
                <TableHead className="font-medium text-white">LIFSD</TableHead>
                <TableHead className="font-medium text-white">SYS_ACTIVE</TableHead>
                <TableHead className="font-medium text-white">SYS_HANDLER</TableHead>
                <TableHead className="font-medium text-white">SYS_DTINS</TableHead>
                <TableHead className="font-medium text-white">TELF1</TableHead>
                <TableHead className="font-medium text-white">TELF2</TableHead>
                <TableHead className="pl-8 font-medium text-white">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <React.Fragment key={item.id}>
                  {/* Top drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "top" && (
                    <tr>
                      <td colSpan={20} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}

                  <TableRow
                    id={`row-${item.id}`}
                    key={item.matnr}
                    className={`draggable-row cursor-pointer transition-all duration-200 ${
                      item.isActive ? "row-active" : index % 2 === 0 ? "bg-[#fff1f6]" : "bg-[#f0f7ff]"
                    } ${draggedRow?.rowId === item.id ? "dragging-row" : ""}`}
                    draggable
                    onDoubleClick={() => handleDoubleClick(item.id)}
                    onDragStart={(e) => handleDragStart(e, item.id, index)}
                    onDragOver={(e) => handleDragOver(e, item.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, item.id, index)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <TableCell className="font-medium">{item.matnr}</TableCell>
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
                    <TableCell className="flex items-center justify-between gap-4 text-center">
                      <div
                        className={
                          item.status === "Completed"
                            ? "w-full rounded-sm bg-green-500 p-1 text-center text-xs text-white"
                            : "w-full whitespace-nowrap rounded-sm bg-red-500 p-1 text-center text-xs text-white"
                        }
                      >
                        {item.status}
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 border bg-white p-2">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>

                  {/* Bottom drop indicator */}
                  {dragOverRowId === item.id && dragOverPosition === "bottom" && (
                    <tr>
                      <td colSpan={20} className="p-0">
                        <div className="row-drop-indicator"></div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Task Detail Modal */}
      {selectedTask && (
        <TaskDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          task={selectedTask}
          onTaskUpdate={handleTaskUpdate}
        />
      )}
    </div>
  )
}
