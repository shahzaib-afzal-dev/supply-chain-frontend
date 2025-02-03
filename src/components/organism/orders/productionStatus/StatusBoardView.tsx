// "use client"

// import { Card, CardContent, CardHeader } from "@/components/ui/card"
// import { Avatar, AvatarImage } from "@/components/ui/avatar"
// import { MoreVertical, Calendar } from "lucide-react"
// import { Badge } from "@/components/ui/badge"
// import { useState } from "react"
// import NLFlag from '@/assets/shipment/overview/flags/NL.svg'
// import GRFlag from '@/assets/shipment/overview/flags/GR.svg'
// import Image from "next/image"

// const buttonLabels = [
//     'ISSUED',
//     'IN PROGRESS',
//     'CONFIRMED',
//     'REJECTED',
//     'COMPLETED',
//     'CANCELED'
//   ]
// export default function OrdersBoardView() {

//       const [selected, setSelected] = useState('ISSUED')
//       const handleClick = (label: string) => {
//         setSelected(label)
//       }
//   return (
//     <div className="container p-4 bg-blue-50 rounded-xl">
//         <div className='mb-6 lg:flex lg:items-center justify-between'>
//         <h2 className='mb-4 text-lg text-center font-semibold text-[#1B2559]'>
//           Logistical Status
//         </h2>

//         <div className='mb-4 flex flex-col lg:flex-row gap-2 lg:rounded-full bg-white p-1 shadow-lg'>
//           {buttonLabels.map((label, index) => (
//             <button
//               key={index}
//               onClick={() => handleClick(label)}
//               className={`${
//                 selected === label
//                   ? 'bg-[#1B2559] text-white'
//                   : 'text-[#1B2559] hover:bg-gray-100'
//               } rounded-full px-4 py-1.5 text-sm ${index !== buttonLabels.length - 1 ? 'border-r' : ''}`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {/* Reference 1 Card */}
//         <Card className="relative boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#EEF1FF] text-[#4B57B9] hover:bg-[#EEF1FF]">REFERENCE 1</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-1 mb-12">
//               <p className="text-sm text-gray-600">RHB24I2NL</p>
//               <p className="text-sm text-gray-600">RHB24I2NL</p>
//               <p className="text-sm text-gray-600">RHB24I2NL</p>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Reference 2 Card */}
//         <Card className="relative bg-white boardViewCard ">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#FFF8E6] text-[#B99B4B] hover:bg-[#FFF8E6]">REFERENCE 2</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-1 mb-12">
//               <p className="text-sm text-gray-600">ETD 30-05-2024 NAC</p>
//               <p className="text-sm text-gray-600">D2072 XPR-0108-0063</p>
//               <p className="text-sm text-gray-600">Knee Pillow ArtHva + WhiteX</p>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Promotion Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#FFE6F7] text-[#B94B99] hover:bg-[#FFE6F7]">PROMOTION</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-1 mb-12">
//               <p className="text-sm text-gray-600">Week 3 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* NOOS Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#E6FFF8] text-[#4BB99B] hover:bg-[#E6FFF8]">NOOS</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-1 mb-12">
//               <p className="text-sm text-gray-600">Week 3 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Recipient Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#F1FFE6] text-[#4BB94B] hover:bg-[#F1FFE6]">RECIPIENT</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-3 mb-4">
//               <div className="flex items-center gap-2">
//                 <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//             </div>
//               <div className="flex items-center gap-2">
//               <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//               <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Carrier Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#EEF1FF] text-[#4B57B9] hover:bg-[#EEF1FF]">CARRIER</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="flex items-center justify-center h-28 border-b">
//               <div className="text-2xl font-bold">SC</div>
//             </div>
//             <div className="flex justify-between items-center mt-4">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Recipient Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#F1FFE6] text-[#4BB94B] hover:bg-[#F1FFE6]">RECIPIENT</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-3 mb-4">
//               <div className="flex items-center gap-2">
//                 <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//             </div>
//               <div className="flex items-center gap-2">
//               <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//               <div className="flex gap-1">
//                 <Image src={NLFlag} alt="NL"/> NL
//                 </div>
//                 <span className="text-gray-400">→</span>
//                 <div className="flex gap-1">
//                 <Image src={GRFlag} alt="GR"/> NL
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Carrier Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#EEF1FF] text-[#4B57B9] hover:bg-[#EEF1FF]">CARRIER</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="flex items-center justify-center h-28 border-b">
//               <div className="text-2xl font-bold">SC</div>
//             </div>
//             <div className="flex justify-between items-center mt-4">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//         {/* NOOS Card */}
//         <Card className="relative bg-white boardViewCard">
//           <CardHeader className="flex flex-row justify-between items-start p-4">
//             <Badge className="bg-[#E6FFF8] text-[#4BB99B] hover:bg-[#E6FFF8]">NOOS</Badge>
//             <button className="text-gray-500 hover:text-gray-700">
//               <MoreVertical className="h-5 w-5" />
//             </button>
//           </CardHeader>
//           <CardContent className="p-4">
//             <div className="space-y-1 mb-12">
//               <p className="text-sm text-gray-600">Week 3 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//               <p className="text-sm text-gray-600">Week 2 2025</p>
//             </div>
//             <div className="flex justify-between items-center pt-4 border-t">
//               <div className="flex -space-x-2">
//                 {[1, 2, 3].map((i) => (
//                   <Avatar key={i} className="border-2 border-white bg-slate-400">
//                     <AvatarImage src={`https://avatar.iran.liara.run/public/22`} />
//                   </Avatar>
//                 ))}
//               </div>
//               <div className="flex items-center text-[#4B57B9] text-sm">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 26 APR 2025
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }

'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import {
  Calendar,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import NL from '@/assets/shipment/overview/flags/NL.svg'
import GR from '@/assets/shipment/overview/flags/GR.svg'
import CH from '@/assets/shipment/overview/flags/CH.svg'
import PK from '@/assets/shipment/overview/flags/Pak.svg'
import FR from '@/assets/shipment/overview/flags/FR.svg'
import ScSvg from '@/assets/shipment/overview/carrier/SC.svg'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import KimSvg from '@/assets/shipment/overview/carrier/Kim.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import DHLSvg from '@/assets/shipment/dhl.svg'
import Image from 'next/image'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

type StatusType =
  | 'ISSUED'
  | 'IN PROGRESS'
  | 'CONFIRMED'
  | 'REJECTED'
  | 'COMPLETED'
  | 'CANCELED'

const productions = [
  {
    id: 1,
    type: 'NOOS Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: ScSvg,
    date: '14 AUG 2024'
  },
  {
    id: 2,
    type: 'Promotion Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'CH',
      to: 'GR',
      fromIcon: CH,
      toIcon: GR
    },
    carrier: DHLSvg,
    date: '26 APR 2025'
  },
  {
    id: 3,
    type: 'Home Textile Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: DHLSvg,
    date: '31 MAY 2023'
  },
  {
    id: 4,
    type: 'Airfryer Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'NL',
      to: 'GR',
      fromIcon: NL,
      toIcon: GR
    },
    carrier: OneSvg,
    date: '24 APR 2025'
  },
  {
    id: 5,
    type: 'Pakistan Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'GR',
      to: 'NL',
      fromIcon: GR,
      toIcon: NL
    },
    carrier: ScSvg,
    date: '26 APR 2025'
  },
  {
    id: 6,
    type: 'Bangladesh Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'FR',
      to: 'NL',
      fromIcon: FR,
      toIcon: NL
    },
    carrier: MearskSvg,
    date: '14 JUN 2025'
  },
  {
    id: 7,
    type: 'China Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'CN',
      to: 'NL',
      fromIcon: CH,
      toIcon: NL
    },
    carrier: OneSvg,
    date: '11 APR 2022'
  },
  {
    id: 8,
    type: 'Suitcases Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'NL',
      to: 'GR',
      fromIcon: NL,
      toIcon: GR
    },
    carrier: ScSvg,
    date: '14 APR 2023'
  },
  {
    id: 9,
    type: 'Candles Productions',
    reference1: 'RHB24I2NL',
    reference2: 'ETD 30-05-2024 NAC D2072',
    promotion: 'Week 2 2025',
    noos: 'Week 1 2025',
    recipient: {
      from: 'PK',
      to: 'NL',
      fromIcon: PK,
      toIcon: NL
    },
    carrier: MearskSvg,
    date: '26 APR 2025'
  }
]
const avaterData = [
  `https://avatar.iran.liara.run/public/20`,
  `https://avatar.iran.liara.run/public/13`,
  `https://avatar.iran.liara.run/public/22`
]

export default function OrdersBoardView() {
  const [activeStatus, setActiveStatus] = useState<StatusType>('ISSUED')

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'NOOS Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Promotion Productions':
        return 'bg-[#FFF8E6] text-[#B99B4B]'
      case 'Home Textile Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      case 'Airfryer Productions':
        return 'bg-[#E6FFF8] text-[#4BB99B]'
      case 'Pakistan Productions':
        return 'bg-[#F1FFE6] text-[#4BB94B]'
      case 'Bangladesh Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'China Productions':
        return 'bg-[#FFE6E6] text-[#B94B4B]'
      case 'Suitcases Productions':
        return 'bg-[#EEF1FF] text-[#4B57B9]'
      case 'Candles Productions':
        return 'bg-[#FFE6F7] text-[#B94B99]'
      default:
        return 'bg-[#EEF1FF] text-[#4B57B9]'
    }
  }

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
    <div className='container mx-auto max-w-7xl rounded-xl bg-blue-50 p-4'>
      <div className='mb-6 justify-between lg:flex'>
        <h2 className='mb-4 text-lg font-semibold text-[#1B2559]'>
          Production Status
        </h2>
        <div className='flex flex-col flex-wrap gap-2 bg-white p-1 lg:flex-row lg:rounded-full'>
          {(
            [
              'ISSUED',
              'IN PROGRESS',
              'CONFIRMED',
              'REJECTED',
              'COMPLETED',
              'CANCELED'
            ] as StatusType[]
          ).map(status => (
            <Button
              key={status}
              variant={activeStatus === status ? 'default' : 'outline'}
              onClick={() => setActiveStatus(status)}
              className={`${activeStatus === status ? 'bg-[#1B2559] text-white' : ''} rounded-full border-none`}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {productions.map((production, index) => (
          <Card key={index} className='boardViewCard relative bg-white'>
            <CardContent className='p-4'>
              <div className='mb-4 flex items-start justify-between'>
                <div
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(production.type)}`}
                >
                  {production.type}
                </div>
                {/* <button className="text-gray-500 hover:text-gray-700">
                  <MoreVertical className="h-5 w-5" />
                </button> */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant='ghost' size='icon' className='h-8 w-8'>
                      <MoreHorizontal className='h-4 w-4' />
                      <span className='sr-only'>Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleView(+production.id)}
                    >
                      <Eye className='mr-2 h-4 w-4' />
                      <span>View</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleEdit(+production.id)}
                    >
                      <Pencil className='mr-2 h-4 w-4' />
                      <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className='cursor-pointer'
                      onClick={() => handleDelete(+production.id)}
                    >
                      <Trash2 className='mr-2 h-4 w-4' />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs text-gray-500'>REFERENCE 1</div>
                  <div className='text-sm font-medium'>
                    {production.reference1}
                  </div>
                </div>
                <div className='col-span-2'>
                  <div className='mb-1 text-xs text-gray-500'>REFERENCE 2</div>
                  <div className='text-sm font-medium'>
                    {production.reference2}
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs text-gray-500'>PROMOTION</div>
                  <div className='text-sm font-medium'>
                    {production.promotion}
                  </div>
                </div>
                <div>
                  <div className='mb-1 text-xs text-gray-500'>RECIPIENT</div>
                  <div className='flex items-center gap-1'>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={production.recipient.fromIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {production.recipient.from}
                    </div>
                    <span className='text-gray-400'>
                      <ChevronRight size={16} />
                    </span>
                    <div className='flex items-center gap-1'>
                      <Image
                        src={production.recipient.toIcon}
                        className='h-3'
                        alt='icon'
                      />
                      {production.recipient.to}
                    </div>
                  </div>
                </div>
              </div>

              <div className='mb-4 grid grid-cols-3 gap-2'>
                <div>
                  <div className='mb-1 text-xs text-gray-500'>NOOS</div>
                  <div className='text-sm font-medium'>{production.noos}</div>
                </div>
                <div>
                  <div className='mb-1 text-xs text-gray-500'>CARRIER</div>
                  <div className='text-sm font-medium'>
                    <Image src={production.carrier} alt='icon' />
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-between border-t pt-4'>
                <div className='flex -space-x-2'>
                  {avaterData.map((data, index) => (
                    <Avatar key={index} className='border-2 border-white'>
                      <AvatarImage src={data} />
                    </Avatar>
                  ))}
                </div>
                <div className='flex items-center text-sm text-[#4B57B9]'>
                  <Calendar className='mr-2 h-4 w-4' />
                  {production.date}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
