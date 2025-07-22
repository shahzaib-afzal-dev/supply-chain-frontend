// 'use client'

// import { MoreVertical } from 'lucide-react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow
// } from '@/components/ui/table'
// import processSvg from '@/assets/orders/process.svg'
// import openSvg from '@/assets/orders/open.svg'
// import Image from 'next/image'
// import { useState } from 'react'
// import pksvg from '@/assets/shipment/overview/flags/Pak.svg'
// import CHsvg from '@/assets/shipment/overview/flags/CH.svg'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import MenuPopover from '../MenuPopover'

// interface Vendor {
//   vendorId: string
//   vendor: string
//   contactName: string
//   address: string
//   category: string
//   country: string
//   additionalInformation: string
//   logistics: string
// }

// export default function SupplierDetailTable() {
//   const [isOpen, setIsOpen] = useState(false)

//   const toggleModal = () => setIsOpen(!isOpen)
//   const vendors: Vendor[] = [
//     {
//       vendorId: '1001',
//       vendor: 'Laura Smits',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'Stephan',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'China',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'David',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'Laura Smits',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'Stephan',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'David',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     },
//     {
//       vendorId: '1001',
//       vendor: 'Laura Smits',
//       contactName: 'FoamTech Ltd.',
//       address: 'Colton road, Nz',
//       category: 'Issued',
//       country: 'Pakistan',
//       additionalInformation: 'Reliable partner...',
//       logistics: 'Open'
//     }
//   ]

//   return (
//     <div className='gray-50 w-full rounded-3xl py-8 shadow-sm'>
//       <Table>
//         <TableHeader>
//           <TableRow className='bg-white/50'>
//             <TableHead className='whitespace-nowrap rounded-tl-3xl text-sm font-medium text-blue-900'>
//               Vendor ID
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Vendor
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Contact Name
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Address
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Category
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Country
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Additional Information
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-sm font-medium text-blue-900'>
//               Logistics
//             </TableHead>

//             <TableHead className='w-[40px] rounded-tr-3xl'></TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {vendors.map((vendor, index) => (
//             <TableRow
//               key={index}
//               className='cursor-pointer bg-white hover:bg-gray-50/50'
//               onClick={toggleModal}
//             >
//               <TableCell className='text-xs font-medium'>
//                 {vendor.vendorId}
//               </TableCell>
//               <TableCell className='text-xs font-medium'>
//                 <div className='flex items-center gap-1'>
//                     <Avatar className='h-5 w-5'>
//                   <AvatarImage src={`https://avatar.iran.liara.run/public/1${index}`} alt='User avatar' />
//                   <AvatarFallback>L</AvatarFallback>
//                 </Avatar>
//                 {vendor.vendor}
//                 </div>
                
//               </TableCell>
//               <TableCell className='text-xs font-medium'>
//                 {vendor.contactName}
//               </TableCell>
//               <TableCell className='text-xs font-medium'>
//                 {vendor.address}
//               </TableCell>
//               <TableCell>
//                 <div className='flex items-center gap-1 whitespace-nowrap text-xs'>
//                   <Image src={processSvg} alt='process svg' />
//                   Issued
//                 </div>
//               </TableCell>
//               <TableCell className='text-xs'>
//                 <div className='flex items-center gap-1'>
//                   <Image
//                     src={pksvg || '/placeholder.svg'}
//                     alt='flag'
//                     width={20}
//                     height={20}
//                   />
//                   <span className='mx-1'>{'>'}</span>
//                   <Image src={CHsvg || '/placeholder.svg'} alt='flag' />
//                 </div>
//               </TableCell>
//               <TableCell className='text-xs'>
//                 {vendor.additionalInformation}
//               </TableCell>

//               <TableCell>
//                 <div className='flex items-center gap-1 text-xs'>
//                   <Image src={openSvg} alt='open svg' />
//                   Open
//                 </div>
//               </TableCell>
//               <TableCell>
//                 <MenuPopover trigger={
//                   <button className='rounded p-1 hover:bg-gray-100'>
//                   <MoreVertical className='h-4 w-4 text-gray-400' />
//                 </button>
//                 }/>
                
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   )
// }


"use client"
import { MoreVertical } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import processSvg from "@/assets/orders/process.svg"
import openSvg from "@/assets/orders/open.svg"
import Image from "next/image"
import { useState } from "react"
import pksvg from "@/assets/shipment/overview/flags/Pak.svg"
import CHsvg from "@/assets/shipment/overview/flags/CH.svg"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import MenuPopover from "../MenuPopover"
import EditVendorModal from "./edit-vendor-modal"

interface Vendor {
  vendorId: string
  vendor: string
  contactName: string
  address: string
  category: string
  country: string
  additionalInformation: string
  logistics: string
}

export default function SupplierDetailTable() {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const toggleModal = () => setIsOpen(!isOpen)

  const [vendors, setVendors] = useState<Vendor[]>([
    {
      vendorId: "1001",
      vendor: "Laura Smits",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1002",
      vendor: "Stephan",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "China",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1003",
      vendor: "David",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1004",
      vendor: "Laura Smits",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1005",
      vendor: "Stephan",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1006",
      vendor: "David",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
    {
      vendorId: "1007",
      vendor: "Laura Smits",
      contactName: "FoamTech Ltd.",
      address: "Colton road, Nz",
      category: "Issued",
      country: "Pakistan",
      additionalInformation: "Reliable partner...",
      logistics: "Open",
    },
  ])

  const handleEdit = (index: number) => {
    setEditingVendor(vendors[index])
    setEditingIndex(index)
    setIsEditModalOpen(true)
  }

  const handleDelete = (index: number) => {
    const updatedVendors = vendors.filter((_, i) => i !== index)
    setVendors(updatedVendors)
  }

  const handleSaveEdit = (updatedVendor: Vendor) => {
    if (editingIndex !== null) {
      const updatedVendors = [...vendors]
      updatedVendors[editingIndex] = updatedVendor
      setVendors(updatedVendors)
      setIsEditModalOpen(false)
      setEditingVendor(null)
      setEditingIndex(null)
    }
  }

  const handleCancelEdit = () => {
    setIsEditModalOpen(false)
    setEditingVendor(null)
    setEditingIndex(null)
  }

  return (
    <>
      <div className="gray-50 w-full rounded-3xl py-8 shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-white/50">
              <TableHead className="whitespace-nowrap rounded-tl-3xl text-sm font-medium text-blue-900">
                Vendor ID
              </TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Vendor</TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Contact Name</TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Address</TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Category</TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Country</TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">
                Additional Information
              </TableHead>
              <TableHead className="whitespace-nowrap text-sm font-medium text-blue-900">Logistics</TableHead>
              <TableHead className="w-[40px] rounded-tr-3xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vendors.map((vendor, index) => (
              <TableRow key={index} className="cursor-pointer bg-white hover:bg-gray-50/50" onClick={toggleModal}>
                <TableCell className="text-xs font-medium">{vendor.vendorId}</TableCell>
                <TableCell className="text-xs font-medium">
                  <div className="flex items-center gap-1">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={`https://avatar.iran.liara.run/public/1${index}`} alt="User avatar" />
                      <AvatarFallback>L</AvatarFallback>
                    </Avatar>
                    {vendor.vendor}
                  </div>
                </TableCell>
                <TableCell className="text-xs font-medium">{vendor.contactName}</TableCell>
                <TableCell className="text-xs font-medium">{vendor.address}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 whitespace-nowrap text-xs">
                    <Image src={processSvg || "/placeholder.svg"} alt="process svg" />
                    Issued
                  </div>
                </TableCell>
                <TableCell className="text-xs">
                  <div className="flex items-center gap-1">
                    <Image src={pksvg || "/placeholder.svg"} alt="flag" width={20} height={20} />
                    <span className="mx-1">{">"}</span>
                    <Image src={CHsvg || "/placeholder.svg"} alt="flag" />
                  </div>
                </TableCell>
                <TableCell className="text-xs">{vendor.additionalInformation}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-xs">
                    <Image src={openSvg || "/placeholder.svg"} alt="open svg" />
                    Open
                  </div>
                </TableCell>
                <TableCell>
                  <MenuPopover
                    trigger={
                      <button className="rounded p-1 hover:bg-gray-100">
                        <MoreVertical className="h-4 w-4 text-gray-400" />
                      </button>
                    }
                    onEdit={() => handleEdit(index)}
                    onDelete={() => handleDelete(index)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {isEditModalOpen && editingVendor && (
        <EditVendorModal
          vendor={editingVendor}
          isOpen={isEditModalOpen}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
      )}
    </>
  )
}
