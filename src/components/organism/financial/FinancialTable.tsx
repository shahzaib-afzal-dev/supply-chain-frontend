// 'use client'

// import { useState } from 'react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow
// } from '@/components/ui/table'
// import { Checkbox } from '@/components/ui/checkbox'
// import { MoreVertical, Filter, Edit } from 'lucide-react'
// // import Image from 'next/image'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import Image from 'next/image'
// import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
// import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
// import PKFlag from '@/assets/shipment/overview/flags/Pak.svg'
// import CHFlag from '@/assets/shipment/overview/flags/CH.svg'
// import FRFlag from '@/assets/shipment/overview/flags/FR.svg'

// export default function FinancialTable() {
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [isExpanded, setIsExpanded] = useState(false)

//   const toggleRow = (id: string) => {
//     if (selectedRows.includes(id)) {
//       setSelectedRows(selectedRows.filter(rowId => rowId !== id))
//     } else {
//       setSelectedRows([...selectedRows, id])
//     }
//   }

//   const toggleExpand = () => {
//     setIsExpanded(!isExpanded)
//   }

//   const transactions = [
//     {
//       id: '1',
//       vendor: {
//         name: 'Jack',
//         image: 'https://avatar.iran.liara.run/public/40'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'NL',
//       to: 'GR',
//       fromFlag: NLFlag,
//       toFlag: GRFlag,
//       reference1: { flag: '🇩🇪', code: 'GR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '90 DAYS OA',
//       originalAmount: '€ 1000',
//       depositAmount: '€ 200',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 0,00', status: 'none' },
//       balanceAmount: '€ 500',
//       maturityDate: '-30'
//     },
//     {
//       id: '2',
//       vendor: {
//         name: 'Luke',
//         image: 'https://avatar.iran.liara.run/public/41'
//       },
//       recipient: { name: 'PK', flag: '🇵🇰' },
//       from: 'PK',
//       to: 'NL',
//       fromFlag: PKFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '120 DAYS OA',
//       originalAmount: '€ 2000',
//       depositAmount: '€ 150',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 1500',
//       maturityDate: '-9'
//     },
//     {
//       id: '3',
//       vendor: {
//         name: 'Levi',
//         image: 'https://avatar.iran.liara.run/public/42'
//       },
//       recipient: { name: 'CH', flag: '🇨🇭' },
//       from: 'CH',
//       to: 'NL',
//       fromFlag: CHFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: 'LC AT SIGHT',
//       paymentTermType: 'LC AT SIGHT',
//       originalAmount: '€ 100.000',
//       depositAmount: 'N.A.',
//       transferredAmount: { value: '€ 20.000', status: 'completed' },
//       dueAmount: { value: '€ 80.000', status: 'pending' },
//       balanceAmount: '€ 80.0',
//       maturityDate: '13'
//     },
//     {
//       id: '4',
//       vendor: { name: 'Max', image: 'https://avatar.iran.liara.run/public/43' },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'FR',
//       to: 'NL',
//       fromFlag: FRFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇫🇷', code: 'FR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: 'LC AT SIGHT',
//       paymentTermType: 'LC AT SIGHT',
//       originalAmount: '€ 5.000',
//       depositAmount: '€ 50',
//       transferredAmount: { value: '€ 0,00', status: 'none' },
//       dueAmount: { value: '€ 0,00', status: 'none' },
//       balanceAmount: '€ 5.000',
//       maturityDate: '0'
//     },
//     {
//       id: '5',
//       vendor: {
//         name: 'Noah',
//         image: 'https://avatar.iran.liara.run/public/44'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'PK',
//       to: 'FR',
//       fromFlag: PKFlag,
//       toFlag: FRFlag,
//       reference1: { flag: '🇩🇪', code: 'GR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '30% Deposit',
//       paymentTermType: 'LC 120 DAYS',
//       originalAmount: '€ 1000',
//       depositAmount: '€ 200',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 500',
//       maturityDate: '4'
//     },
//     {
//       id: '6',
//       vendor: { name: 'Eli', image: 'https://avatar.iran.liara.run/public/45' },
//       recipient: { name: 'PK', flag: '🇵🇰' },
//       from: 'NL',
//       to: 'PK',
//       fromFlag: NLFlag,
//       toFlag: PKFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '30% Against',
//       paymentTermType: '30% Deposit',
//       originalAmount: '€ 2000',
//       depositAmount: '€ 150',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 1500',
//       maturityDate: '21'
//     },
//     {
//       id: '7',
//       vendor: { name: 'Mia', image: 'https://avatar.iran.liara.run/public/46' },
//       recipient: { name: 'CH', flag: '🇨🇭' },
//       from: 'PK',
//       to: 'NL',
//       fromFlag: PKFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '70% Against',
//       paymentTermType: '70% Against',
//       originalAmount: '€ 100.000',
//       depositAmount: 'N.A.',
//       transferredAmount: { value: '€ 20.000', status: 'completed' },
//       dueAmount: { value: '€ 80.000', status: 'pending' },
//       balanceAmount: '€ 80.0',
//       maturityDate: '-52'
//     },
//     {
//       id: '8',
//       vendor: {
//         name: 'Ryan',
//         image: 'https://avatar.iran.liara.run/public/47'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'CH',
//       to: 'PK',
//       fromFlag: CHFlag,
//       toFlag: PKFlag,
//       reference1: { flag: '🇫🇷', code: 'FR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '90 DAYS OA',
//       paymentTermType: '90 DAYS OA',
//       originalAmount: '€ 5.000',
//       depositAmount: '€ 50',
//       transferredAmount: { value: '€ 0,00', status: 'none' },
//       dueAmount: { value: '€ 0,00', status: 'none' },
//       balanceAmount: '€ 5.000',
//       maturityDate: '-30'
//     },
//     {
//       id: '9',
//       vendor: {
//         name: 'Lily',
//         image: 'https://avatar.iran.liara.run/public/48'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'GR',
//       to: 'NL',
//       fromFlag: GRFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇩🇪', code: 'GR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: 'LC 120 DAYS',
//       paymentTermType: 'LC 120 DAYS',
//       originalAmount: '€ 1000',
//       depositAmount: '€ 200',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 500',
//       maturityDate: '-9'
//     },
//     {
//       id: '10',
//       vendor: {
//         name: 'Ella',
//         image: 'https://avatar.iran.liara.run/public/49'
//       },
//       recipient: { name: 'PK', flag: '🇵🇰' },
//       from: 'GR',
//       to: 'PK',
//       fromFlag: GRFlag,
//       toFlag: PKFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '70% Against',
//       paymentTermType: '70% Against',
//       originalAmount: '€ 2000',
//       depositAmount: '€ 150',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 1500',
//       maturityDate: '13'
//     },
//     {
//       id: '11',
//       vendor: {
//         name: 'Nora',
//         image: 'https://avatar.iran.liara.run/public/50'
//       },
//       recipient: { name: 'CH', flag: '🇨🇭' },
//       from: 'FR',
//       to: 'NL',
//       fromFlag: FRFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇳🇱', code: 'NL' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '30% Deposit',
//       paymentTermType: '30% Deposit',
//       originalAmount: '€ 100.000',
//       depositAmount: 'N.A.',
//       transferredAmount: { value: '€ 20.000', status: 'completed' },
//       dueAmount: { value: '€ 80.000', status: 'pending' },
//       balanceAmount: '€ 80.0',
//       maturityDate: '0'
//     },
//     {
//       id: '12',
//       vendor: {
//         name: 'Lucy',
//         image: 'https://avatar.iran.liara.run/public/52'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'GR',
//       to: 'FR',
//       fromFlag: GRFlag,
//       toFlag: FRFlag,
//       reference1: { flag: '🇫🇷', code: 'FR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '30% Deposit',
//       paymentTermType: '30% Deposit',
//       originalAmount: '€ 5.000',
//       depositAmount: '€ 50',
//       transferredAmount: { value: '€ 0,00', status: 'none' },
//       dueAmount: { value: '€ 0,00', status: 'none' },
//       balanceAmount: '€ 5.000',
//       maturityDate: '21'
//     },
//     {
//       id: '13',
//       vendor: {
//         name: 'Adam',
//         image: 'https://avatar.iran.liara.run/public/51'
//       },
//       recipient: { name: 'NL', flag: '🇳🇱' },
//       from: 'PK',
//       to: 'NL',
//       fromFlag: PKFlag,
//       toFlag: NLFlag,
//       reference1: { flag: '🇩🇪', code: 'GR' },
//       reference: 'RHB2418NL',
//       reference2: 'ETD 30-05-2024 NAC ',
//       reference3: '9207Z XPR-0108-0063',
//       paymentTerm: '90 DAYS OA',
//       paymentTermType: '90 DAYS OA',
//       originalAmount: '€ 1000',
//       depositAmount: '€ 150',
//       transferredAmount: { value: '€ 500', status: 'completed' },
//       dueAmount: { value: '€ 1500', status: 'pending' },
//       balanceAmount: '€ 500',
//       maturityDate: '13'
//     }
//   ]

//   return (
//     <div className='w-full'>
//       <div className='overflow-hidden rounded-lg border-0'>
//         <Table>
//           <TableHeader className='sideBar text-white'>
//             <TableRow className='border-0'>
//               <TableHead className='w-[40px] rounded-l-xl py-5 font-medium text-white'>
//                 <Edit className='h-4 w-4 text-white' />
//               </TableHead>
//               <TableHead className='font-medium text-white'>Vendor</TableHead>
//               <TableHead className='whitespace-nowrap font-medium text-white'>
//                 {/* <div className='ml-4 flex items-center gap-2'> */}
//                 Recipient
//                 <span className='ml-2 text-red-500'>↑</span>
//                 {/* </div> */}
//               </TableHead>
//               <TableHead className='whitespace-nowrap font-medium text-white'>
//                 Reference 1
//               </TableHead>
//               <TableHead className='whitespace-nowrap font-medium text-white'>
//                 Reference 2
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Payment <br /> term
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Original Amount
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Deposit Amount
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Transferred Amount
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Due Amount
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Balance Amount
//               </TableHead>
//               <TableHead className='font-medium text-white'>
//                 Maturity Date
//               </TableHead>
//               <TableHead className='w-[40px] rounded-r-xl font-medium text-white'>
//                 <Filter className='h-4 w-4' />
//               </TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {transactions
//               .slice(0, isExpanded ? transactions.length : 7)
//               .map(transaction => (
//                 <TableRow
//                   key={transaction.id}
//                   className='border-b hover:cursor-pointer hover:bg-blue-50'
//                 >
//                   <TableCell className='p-2 pl-4'>
//                     <Checkbox
//                       checked={selectedRows.includes(transaction.id)}
//                       onCheckedChange={() => toggleRow(transaction.id)}
//                     />
//                   </TableCell>
//                   <TableCell className=''>
//                     {/* flex items-center gap-2 */}
//                     <div className='w-18 flex h-8 items-center gap-2 overflow-visible rounded-full'>
//                       {/* <Image
//                       src={transaction.vendor.image || "/placeholder.svg"}
//                       alt={transaction.vendor.name}
//                       fill
//                       className="object-cover"
//                     /> */}
//                       <Avatar className='h-8 w-8'>
//                         <AvatarImage
//                           src={transaction.vendor.image || '/placeholder.svg'}
//                           alt='avatar'
//                         />
//                         <AvatarFallback>
//                           {transaction.vendor.name.charAt(0)}
//                         </AvatarFallback>
//                       </Avatar>

//                       <span>{transaction.vendor.name}</span>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className='flex items-center gap-2'>
//                       <div className='flex items-center gap-1'>
//                         <Image
//                           src={transaction.fromFlag || '/placeholder.svg'}
//                           width={24}
//                           height={16}
//                           alt={`${transaction.from} flag`}
//                           className='rounded'
//                         />
//                         <span className='text-gray-600'>
//                           {transaction.from}
//                         </span>
//                       </div>
//                       <span className='mx-2 text-gray-400'>→</span>
//                       <div className='-ml-3 flex items-center gap-1'>
//                         <Image
//                           src={transaction.toFlag || '/placeholder.svg'}
//                           width={24}
//                           height={16}
//                           alt={`${transaction.to} flag`}
//                           className='rounded'
//                         />
//                         <span className='text-gray-600'>{transaction.to}</span>
//                       </div>
//                     </div>
//                   </TableCell>
//                   <TableCell className='text-gray-600'>
//                     {transaction.reference}
//                   </TableCell>
//                   <TableCell className='whitespace-nowrap text-gray-600'>
//                     <div>{transaction.reference2}</div>
//                     <div>{transaction.reference3}</div>
//                   </TableCell>
//                   <TableCell>
//                     <div className='whitespace-nowrap text-xs text-gray-600'>
//                       <div>{transaction.paymentTerm}</div>
//                       {/* {transaction.paymentTermType && (
//                       <div className='text-[#012F53]'>
//                         {transaction.paymentTermType}
//                       </div>
//                     )} */}
//                     </div>
//                   </TableCell>
//                   <TableCell className='whitespace-nowrap text-center'>
//                     <div className='rounded-full bg-[#9A9A9A36] px-2'>
//                       {transaction.originalAmount}
//                     </div>
//                   </TableCell>
//                   <TableCell className='whitespace-nowrap text-center'>
//                     <div className='rounded-full bg-[#62CBFF36] px-2 text-blue-800'>
//                       {transaction.depositAmount}
//                     </div>
//                   </TableCell>
//                   <TableCell className={`whitespace-nowrap text-center`}>
//                     <div className='rounded-full bg-[#00FF1561] px-2 text-green-800'>
//                       {transaction.transferredAmount.value}
//                     </div>
//                   </TableCell>
//                   <TableCell className={`whitespace-nowrap text-center`}>
//                     <div className='whitespace-nowrap rounded-full bg-[#FF000036] px-2 text-red-800'>
//                       {transaction.dueAmount.value}
//                     </div>
//                   </TableCell>
//                   <TableCell className='whitespace-nowrap font-bold'>
//                     {transaction.balanceAmount}
//                   </TableCell>
//                   <TableCell>{transaction.maturityDate}</TableCell>
//                   <TableCell>
//                     <MoreVertical className='h-5 w-5 text-gray-500' />
//                   </TableCell>
//                 </TableRow>
//               ))}
//           </TableBody>
//         </Table>
//         {transactions.length > 7 && (
//           <div className='mb-4 mt-2 flex justify-center'>
//             <button
//               onClick={toggleExpand}
//               className='FinancialExpand flex items-center gap-2 rounded-full px-4 py-2 text-white transition-colors hover:bg-blue-700'
//             >
//               {isExpanded ? 'Contract it' : 'Expand it'}
//               <svg
//                 width='16'
//                 height='16'
//                 viewBox='0 0 16 16'
//                 fill='none'
//                 xmlns='http://www.w3.org/2000/svg'
//                 className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
//               >
//                 <path
//                   d='M8 12L2 6L3.4 4.6L8 9.2L12.6 4.6L14 6L8 12Z'
//                   fill='currentColor'
//                 />
//               </svg>
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { MoreVertical, Filter, Edit } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import NLFlag from "@/assets/shipment/overview/flags/NL.svg"
import GRFlag from "@/assets/shipment/overview/flags/GR.svg"
import PKFlag from "@/assets/shipment/overview/flags/Pak.svg"
import CHFlag from "@/assets/shipment/overview/flags/CH.svg"
import FRFlag from "@/assets/shipment/overview/flags/FR.svg"
import TaskDetailModal from "../product-development/boardView/TaskDetailModal"
import MenuPopover from "../MenuPopover"

interface Task {
  id: string
  title: string
  description: string
  status: string
  priority: string
  assignee: string
  dueDate: string
  tags: string[]
  vendor?: {
    name: string
    avatar: string
    company: string
  }
  recipient?: {
    primary: string
    secondary: string
  }
  paymentTerm?: string
  transferredAmount?: string
  originalAmount?: string
  dueAmount?: string
  depositAmount?: string
  balanceAmount?: string
  reference1?: string
  reference2?: string
  maturityDate?: string
  completionPercentage?: string
}

export default function FinancialTable() {
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const toggleRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowId) => rowId !== id))
    } else {
      setSelectedRows([...selectedRows, id])
    }
  }

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  const transactions = [
    {
      id: "1",
      vendor: {
        name: "Jack",
        image: "https://avatar.iran.liara.run/public/40",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "NL",
      to: "GR",
      fromFlag: NLFlag,
      toFlag: GRFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 500",
      maturityDate: "-30",
    },
    {
      id: "2",
      vendor: {
        name: "Luke",
        image: "https://avatar.iran.liara.run/public/41",
      },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "120 DAYS OA",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "-9",
    },
    {
      id: "3",
      vendor: {
        name: "Levi",
        image: "https://avatar.iran.liara.run/public/42",
      },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "CH",
      to: "NL",
      fromFlag: CHFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC AT SIGHT",
      paymentTermType: "LC AT SIGHT",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "13",
    },
    {
      id: "4",
      vendor: { name: "Max", image: "https://avatar.iran.liara.run/public/43" },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "FR",
      to: "NL",
      fromFlag: FRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC AT SIGHT",
      paymentTermType: "LC AT SIGHT",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "0",
    },
    {
      id: "5",
      vendor: {
        name: "Noah",
        image: "https://avatar.iran.liara.run/public/44",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "PK",
      to: "FR",
      fromFlag: PKFlag,
      toFlag: FRFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "LC 120 DAYS",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "4",
    },
    {
      id: "6",
      vendor: { name: "Eli", image: "https://avatar.iran.liara.run/public/45" },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "NL",
      to: "PK",
      fromFlag: NLFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Against",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "21",
    },
    {
      id: "7",
      vendor: { name: "Mia", image: "https://avatar.iran.liara.run/public/46" },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "70% Against",
      paymentTermType: "70% Against",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "-52",
    },
    {
      id: "8",
      vendor: {
        name: "Ryan",
        image: "https://avatar.iran.liara.run/public/47",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "CH",
      to: "PK",
      fromFlag: CHFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      paymentTermType: "90 DAYS OA",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "-30",
    },
    {
      id: "9",
      vendor: {
        name: "Lily",
        image: "https://avatar.iran.liara.run/public/48",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "GR",
      to: "NL",
      fromFlag: GRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "LC 120 DAYS",
      paymentTermType: "LC 120 DAYS",
      originalAmount: "€ 1000",
      depositAmount: "€ 200",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "-9",
    },
    {
      id: "10",
      vendor: {
        name: "Ella",
        image: "https://avatar.iran.liara.run/public/49",
      },
      recipient: { name: "PK", flag: "🇵🇰" },
      from: "GR",
      to: "PK",
      fromFlag: GRFlag,
      toFlag: PKFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "70% Against",
      paymentTermType: "70% Against",
      originalAmount: "€ 2000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 1500",
      maturityDate: "13",
    },
    {
      id: "11",
      vendor: {
        name: "Nora",
        image: "https://avatar.iran.liara.run/public/50",
      },
      recipient: { name: "CH", flag: "🇨🇭" },
      from: "FR",
      to: "NL",
      fromFlag: FRFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇳🇱", code: "NL" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 100.000",
      depositAmount: "N.A.",
      transferredAmount: { value: "€ 20.000", status: "completed" },
      dueAmount: { value: "€ 80.000", status: "pending" },
      balanceAmount: "€ 80.0",
      maturityDate: "0",
    },
    {
      id: "12",
      vendor: {
        name: "Lucy",
        image: "https://avatar.iran.liara.run/public/52",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "GR",
      to: "FR",
      fromFlag: GRFlag,
      toFlag: FRFlag,
      reference1: { flag: "🇫🇷", code: "FR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "30% Deposit",
      paymentTermType: "30% Deposit",
      originalAmount: "€ 5.000",
      depositAmount: "€ 50",
      transferredAmount: { value: "€ 0,00", status: "none" },
      dueAmount: { value: "€ 0,00", status: "none" },
      balanceAmount: "€ 5.000",
      maturityDate: "21",
    },
    {
      id: "13",
      vendor: {
        name: "Adam",
        image: "https://avatar.iran.liara.run/public/51",
      },
      recipient: { name: "NL", flag: "🇳🇱" },
      from: "PK",
      to: "NL",
      fromFlag: PKFlag,
      toFlag: NLFlag,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: "RHB2418NL",
      reference2: "ETD 30-05-2024 NAC ",
      reference3: "9207Z XPR-0108-0063",
      paymentTerm: "90 DAYS OA",
      paymentTermType: "90 DAYS OA",
      originalAmount: "€ 1000",
      depositAmount: "€ 150",
      transferredAmount: { value: "€ 500", status: "completed" },
      dueAmount: { value: "€ 1500", status: "pending" },
      balanceAmount: "€ 500",
      maturityDate: "13",
    },
  ]

  // Convert transaction data to task format for the modal
  const convertTransactionToTask = (transaction: any): Task => {
    return {
      id: transaction.id,
      title: `${transaction.vendor.name} Transaction`,
      description: `Financial transaction from ${transaction.from} to ${transaction.to}`,
      status: transaction.transferredAmount.status === "completed" ? "Completed" : "In Progress",
      priority: "Medium",
      assignee: transaction.vendor.name,
      dueDate: new Date().toISOString().split("T")[0],
      tags: [transaction.paymentTerm, transaction.from, transaction.to],
      vendor: {
        name: transaction.vendor.name,
        avatar: transaction.vendor.image,
        company: "Ocean Electronic",
      },
      recipient: {
        primary: transaction.from,
        secondary: transaction.to,
      },
      paymentTerm: transaction.paymentTerm,
      transferredAmount: transaction.transferredAmount.value,
      originalAmount: transaction.originalAmount,
      dueAmount: transaction.dueAmount.value,
      depositAmount: transaction.depositAmount,
      balanceAmount: transaction.balanceAmount,
      reference1: transaction.reference,
      reference2: `${transaction.reference2}${transaction.reference3}`,
      maturityDate: transaction.maturityDate,
      completionPercentage:
        transaction.transferredAmount.status === "completed" ? "100 out of 100 Completed" : "50 out of 100 Completed",
    }
  }

  // Handle double-click on table row
  const handleRowDoubleClick = (transaction: any) => {
    const task = convertTransactionToTask(transaction)
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  // Handle task save from modal
  const handleTaskSave = (updatedTask: Task) => {
    // Here you would typically update your data source
    // For now, we'll just close the modal
    console.log("Updated task:", updatedTask)
    setIsModalOpen(false)
    setSelectedTask(null)
  }

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedTask(null)
  }

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-lg border-0">
        <Table>
          <TableHeader className="sideBar text-white">
            <TableRow className="border-0">
              <TableHead className="w-[40px] rounded-l-xl py-5 font-medium text-white">
                <Edit className="h-4 w-4 text-white" />
              </TableHead>
              <TableHead className="font-medium text-white">Vendor</TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">
                Recipient
                <span className="ml-2 text-red-500">↑</span>
              </TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">Reference 1</TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">Reference 2</TableHead>
              <TableHead className="font-medium text-white">
                Payment <br /> term
              </TableHead>
              <TableHead className="font-medium text-white">Original Amount</TableHead>
              <TableHead className="font-medium text-white">Deposit Amount</TableHead>
              <TableHead className="font-medium text-white">Transferred Amount</TableHead>
              <TableHead className="font-medium text-white">Due Amount</TableHead>
              <TableHead className="font-medium text-white">Balance Amount</TableHead>
              <TableHead className="font-medium text-white">Maturity Date</TableHead>
              <TableHead className="w-[40px] rounded-r-xl font-medium text-white">
                <Filter className="h-4 w-4" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.slice(0, isExpanded ? transactions.length : 7).map((transaction) => (
              <TableRow
                key={transaction.id}
                className="border-b hover:cursor-pointer hover:bg-blue-50"
                onDoubleClick={() => handleRowDoubleClick(transaction)}
              >
                <TableCell className="p-2 pl-4">
                  <Checkbox
                    checked={selectedRows.includes(transaction.id)}
                    onCheckedChange={() => toggleRow(transaction.id)}
                  />
                </TableCell>
                <TableCell className="">
                  <div className="w-18 flex h-8 items-center gap-2 overflow-visible rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={transaction.vendor.image || "/placeholder.svg"} alt="avatar" />
                      <AvatarFallback>{transaction.vendor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{transaction.vendor.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Image
                        src={transaction.fromFlag || "/placeholder.svg"}
                        width={24}
                        height={16}
                        alt={`${transaction.from} flag`}
                        className="rounded"
                      />
                      <span className="text-gray-600">{transaction.from}</span>
                    </div>
                    <span className="mx-2 text-gray-400">→</span>
                    <div className="-ml-3 flex items-center gap-1">
                      <Image
                        src={transaction.toFlag || "/placeholder.svg"}
                        width={24}
                        height={16}
                        alt={`${transaction.to} flag`}
                        className="rounded"
                      />
                      <span className="text-gray-600">{transaction.to}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">{transaction.reference}</TableCell>
                <TableCell className="whitespace-nowrap text-gray-600">
                  <div>{transaction.reference2}</div>
                  <div>{transaction.reference3}</div>
                </TableCell>
                <TableCell>
                  <div className="whitespace-nowrap text-xs text-gray-600">
                    <div>{transaction.paymentTerm}</div>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-center">
                  <div className="rounded-full bg-[#9A9A9A36] px-2">{transaction.originalAmount}</div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-center">
                  <div className="rounded-full bg-[#62CBFF36] px-2 text-blue-800">{transaction.depositAmount}</div>
                </TableCell>
                <TableCell className={`whitespace-nowrap text-center`}>
                  <div className="rounded-full bg-[#00FF1561] px-2 text-green-800">
                    {transaction.transferredAmount.value}
                  </div>
                </TableCell>
                <TableCell className={`whitespace-nowrap text-center`}>
                  <div className="whitespace-nowrap rounded-full bg-[#FF000036] px-2 text-red-800">
                    {transaction.dueAmount.value}
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap font-bold">{transaction.balanceAmount}</TableCell>
                <TableCell>{transaction.maturityDate}</TableCell>
                <TableCell>
                  <MenuPopover trigger={
                    <MoreVertical className="h-5 w-5 text-gray-500" />
                  }/>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {transactions.length > 7 && (
          <div className="mb-4 mt-2 flex justify-center">
            <button
              onClick={toggleExpand}
              className="FinancialExpand flex items-center gap-2 rounded-full px-4 py-2 text-white transition-colors hover:bg-blue-700"
            >
              {isExpanded ? "Contract it" : "Expand it"}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`transform transition-transform ${isExpanded ? "rotate-180" : ""}`}
              >
                <path d="M8 12L2 6L3.4 4.6L8 9.2L12.6 4.6L14 6L8 12Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Task Detail Modal */}
      <TaskDetailModal isOpen={isModalOpen} onClose={handleModalClose} task={selectedTask} onTaskUpdate={handleTaskSave} />
    </div>
  )
}
