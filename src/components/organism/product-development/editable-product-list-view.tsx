// 'use client'
// import { useState } from 'react'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import { Badge } from '@/components/ui/badge'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow
// } from '@/components/ui/table'
// import { Button } from '@/components/ui/button'
// import { cn } from '@/lib/utils'
// import { Check, Package, Plus, X } from 'lucide-react'
// import { Label } from '@/components/ui/label'
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger
// } from '@/components/ui/popover'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'

// export interface ProductItem {
//   name: string
//   accountable: {
//     name: string
//     avatar: string
//     department: string
//   }
//   type: {
//     status: string
//   }
//   reference1: string
//   reference2: {
//     etd: string
//     code: string
//   }
//   country: string
//   brand: string
//   originalSamples: string
//   retailOrOnline: string
// }

// interface EditableProductListViewProps {
//   initialProducts?: ProductItem[]
//   onAddProduct?: (product: ProductItem) => void
//   title?: string
//   onUpdateProduct?: (index: number, product: ProductItem) => void
// }

// export default function EditableProductListView({
//   initialProducts = [], // Provide default empty array
//   onAddProduct,
//   title = 'Legenda',
//   onUpdateProduct
// }: EditableProductListViewProps) {
//   const [products, setProducts] = useState<ProductItem[]>(initialProducts)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [editingIndex, setEditingIndex] = useState<number | null>(null)
//   const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

//   // Form state for new product
//   const [newProduct, setNewProduct] = useState<ProductItem>({
//     name: '',
//     accountable: {
//       name: '',
//       avatar: '',
//       department: 'Ocean Electronic'
//     },
//     type: {
//       status: 'Pending'
//     },
//     reference1: '',
//     reference2: {
//       etd: '',
//       code: '92072 XPR-0108-0063'
//     },
//     country: '',
//     brand: '',
//     originalSamples: '',
//     retailOrOnline: ''
//   })

//   // Function to open dialog with default values
//   const openAddDialog = () => {
//     setNewProduct({
//       name: '',
//       accountable: {
//         name: '',
//         avatar: '',
//         department: 'Ocean Electronic'
//       },
//       type: {
//         status: 'Pending'
//       },
//       reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
//       reference2: {
//         etd: new Date()
//           .toLocaleDateString('en-GB', {
//             day: '2-digit',
//             month: '2-digit',
//             year: 'numeric'
//           })
//           .replace(/\//g, '-'),
//         code: '92072 XPR-0108-0063'
//       },
//       country: 'USA',
//       brand: '',
//       originalSamples: '',
//       retailOrOnline: ''
//     })
//     setIsDialogOpen(true)
//   }

//   // Function to handle form input changes for new product
//   const handleInputChange = (field: string, value: string) => {
//     if (field === 'accountable.name') {
//       setNewProduct({
//         ...newProduct,
//         accountable: {
//           ...newProduct.accountable,
//           name: value,
//           avatar: value
//             ? `https://avatar.iran.liara.run/public/${value.length + 30}`
//             : ''
//         }
//       })
//     } else if (field === 'reference2.etd') {
//       setNewProduct({
//         ...newProduct,
//         reference2: {
//           ...newProduct.reference2,
//           etd: value
//         }
//       })
//     } else if (field === 'type.status') {
//       setNewProduct({
//         ...newProduct,
//         type: {
//           status: value
//         }
//       })
//     } else {
//       setNewProduct({
//         ...newProduct,
//         [field]: value
//       })
//     }
//   }

//   // Function to add the new product
//   const addNewProduct = () => {
//     if (
//       !newProduct.name ||
//       !newProduct.accountable.name ||
//       !newProduct.reference1
//     ) {
//       return
//     }

//     setProducts([...products, newProduct])

//     if (onAddProduct) {
//       onAddProduct(newProduct)
//     }

//     setIsDialogOpen(false)
//   }

//   // Function to start editing a product
//   const startEditing = (index: number) => {
//     setEditingIndex(index)
//     setEditingProduct({ ...products[index] })
//   }

//   // Function to cancel editing
//   const cancelEditing = () => {
//     setEditingIndex(null)
//     setEditingProduct(null)
//   }

//   // Function to save edited product
//   const saveEditing = () => {
//     if (editingIndex !== null && editingProduct) {
//       const updatedProducts = [...products]
//       updatedProducts[editingIndex] = editingProduct
//       setProducts(updatedProducts)

//       if (onUpdateProduct) {
//         onUpdateProduct(editingIndex, editingProduct)
//       }

//       setEditingIndex(null)
//       setEditingProduct(null)
//     }
//   }

//   // Function to handle editing changes
//   const handleEditChange = (field: string, value: string) => {
//     if (!editingProduct) return

//     if (field === 'accountable.name') {
//       setEditingProduct({
//         ...editingProduct,
//         accountable: {
//           ...editingProduct.accountable,
//           name: value,
//           avatar: value
//             ? `https://avatar.iran.liara.run/public/${value.length + 30}`
//             : ''
//         }
//       })
//     } else if (field === 'reference2.etd') {
//       setEditingProduct({
//         ...editingProduct,
//         reference2: {
//           ...editingProduct.reference2,
//           etd: value
//         }
//       })
//     } else if (field === 'type.status') {
//       setEditingProduct({
//         ...editingProduct,
//         type: {
//           status: value
//         }
//       })
//     } else {
//       setEditingProduct({
//         ...editingProduct,
//         [field]: value
//       })
//     }
//   }

//   return (
//     <div className='relative mt-12'>
//       <div
//         className={`absolute -top-10 left-0 ${title == 'Legenda' ? 'bg-[#FF5C5C]' : title == 'Priority 1' ? 'bg-[#7874FF]' : 'bg-[#FFA646]'} z-10 rounded-t-lg px-6 py-2`}
//       >
//         <span className='font-medium text-white'>{title}</span>
//       </div>

//       <Table>
//         <TableHeader className='sideBar text-white'>
//           <TableRow>
//             <TableHead className='whitespace-nowrap rounded-tl-xl py-5 pl-8 text-white'>
//               NAME
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-white'>
//               ACCOUNTABLE
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-white'>
//               VERVALDATUM
//             </TableHead>
//             <TableHead className='whitespace-nowrap text-white'>TYPE</TableHead>
//             <TableHead className='whitespace-nowrap text-white'>
//               REFERENCE 1
//             </TableHead>
//             <TableHead className='whitespace-nowrap rounded-tr-xl text-white'>
//               REFERENCE 2
//             </TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {products && products.length > 0 ? (
//             // Map through products if they exist
//             products.map((product, index) => (
//               <TableRow
//                 key={`${product.reference1}-${index}`}
//                 className={cn(
//                   'h-[72px]',
//                   index % 2 === 0 ? 'bg-purple-50' : 'bg-blue-50',
//                   editingIndex === index
//                     ? 'bg-blue-100'
//                     : 'hover:cursor-pointer'
//                 )}
//                 onDoubleClick={e => {
//                   e.preventDefault()
//                   startEditing(index)
//                 }}
//               >
//                 <TableCell>
//                   {editingIndex === index && editingProduct ? (
//                     <input
//                       type='text'
//                       value={editingProduct.name}
//                       onChange={e => handleEditChange('name', e.target.value)}
//                       className='w-full rounded border p-1'
//                       onClick={e => e.stopPropagation()}
//                     />
//                   ) : (
//                     <div className='whitespace-nowrap text-sm'>
//                       {product.name}
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {editingIndex === index && editingProduct ? (
//                     <input
//                       type='text'
//                       value={editingProduct.accountable.name}
//                       onChange={e =>
//                         handleEditChange('accountable.name', e.target.value)
//                       }
//                       className='w-full rounded border p-1'
//                       onClick={e => e.stopPropagation()}
//                     />
//                   ) : (
//                     <div className='flex items-center gap-2 whitespace-nowrap'>
//                       <Avatar className='h-8 w-8'>
//                         <AvatarImage src={product.accountable.avatar} />
//                         <AvatarFallback>
//                           {product.accountable.name.charAt(0)}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div className='flex flex-col'>
//                         <span className='text-sm font-medium'>
//                           {product.accountable.name}
//                         </span>
//                         <span className='text-xs text-muted-foreground'>
//                           {product.accountable.department}
//                         </span>
//                       </div>
//                     </div>
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   <div className='flex justify-center'>
//                     <Package className='h-6 w-6 text-blue-950' />
//                   </div>
//                 </TableCell>
//                 <TableCell>
//                   {editingIndex === index && editingProduct ? (
//                     <select
//                       value={editingProduct.type.status}
//                       onChange={e =>
//                         handleEditChange('type.status', e.target.value)
//                       }
//                       className='w-full rounded border p-1'
//                       onClick={e => e.stopPropagation()}
//                     >
//                       <option value='InProgress'>InProgress</option>
//                       <option value='Pending'>Pending</option>
//                       <option value='Completed'>Completed</option>
//                     </select>
//                   ) : (
//                     <Badge
//                       variant='outline'
//                       className='rounded-md border-amber-300 bg-amber-100 px-2 py-1 text-amber-800'
//                     >
//                       <span className='text-xs'>• </span>
//                       {product.type.status}
//                     </Badge>
//                   )}
//                 </TableCell>
//                 <TableCell className='font-medium'>
//                   {editingIndex === index && editingProduct ? (
//                     <input
//                       type='text'
//                       value={editingProduct.reference1}
//                       onChange={e =>
//                         handleEditChange('reference1', e.target.value)
//                       }
//                       className='w-full rounded border p-1'
//                       onClick={e => e.stopPropagation()}
//                     />
//                   ) : (
//                     product.reference1
//                   )}
//                 </TableCell>
//                 <TableCell>
//                   {editingIndex === index && editingProduct ? (
//                     <div className='flex items-center gap-2'>
//                       <input
//                         type='text'
//                         value={editingProduct.reference2.etd}
//                         onChange={e =>
//                           handleEditChange('reference2.etd', e.target.value)
//                         }
//                         className='w-full rounded border p-1'
//                         onClick={e => e.stopPropagation()}
//                       />
//                       <div className='flex gap-1'>
//                         <button
//                           onClick={e => {
//                             e.stopPropagation()
//                             saveEditing()
//                           }}
//                           className='rounded bg-green-100 p-1 hover:bg-green-200'
//                         >
//                           <Check className='h-4 w-4 text-green-600' />
//                         </button>
//                         <button
//                           onClick={e => {
//                             e.stopPropagation()
//                             cancelEditing()
//                           }}
//                           className='rounded bg-red-100 p-1 hover:bg-red-200'
//                         >
//                           <X className='h-4 w-4 text-red-600' />
//                         </button>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className='flex flex-col whitespace-nowrap'>
//                       <span className='text-sm'>
//                         ETD {product.reference2.etd} NAC
//                       </span>
//                       <span className='text-xs text-muted-foreground'>
//                         {product.reference2.code}
//                       </span>
//                     </div>
//                   )}
//                 </TableCell>
//               </TableRow>
//             ))
//           ) : (
//             // Show a message if no products exist
//             <TableRow>
//               <TableCell colSpan={6} className='py-4 text-center'>
//                 No products found. Add a new product using the button below.
//               </TableCell>
//             </TableRow>
//           )}
//           {/* Add New Line Button Row */}
//           <TableRow className={cn('h-[72px] bg-purple-50')}>
//             <TableCell colSpan={5}></TableCell>
//             <TableCell colSpan={1} className='p-0'>
//               <Popover open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//                 <PopoverTrigger asChild>
//                   <Button
//                     onClick={openAddDialog}
//                     className='flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-400 text-white hover:bg-green-500'
//                   >
//                     <Plus className='h-5 w-5' />
//                     Add New Line
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg'
//                   align='start'
//                 >
//                   <div className='flex items-center justify-between p-1 px-4'>
//                     <h1>Add New line Information</h1>
//                     <X
//                       className='hover:cursor-pointer'
//                       onClick={() => setIsDialogOpen(false)}
//                     />
//                   </div>
//                   <div className='grid gap-4 px-4 py-4'>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='vendor'
//                         className='text-sm font-medium text-[#012F53]'
//                       >
//                         Vendor
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.name}
//                         onValueChange={value =>
//                           handleInputChange('name', value)
//                         }
//                       >
//                         <SelectTrigger className='profileSettingBtn w-full rounded-full'>
//                           <SelectValue placeholder='Select vendor' />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value='Guangzhou Textile, Ltd'>
//                             Guangzhou Textile, Ltd
//                           </SelectItem>
//                           <SelectItem value='Shanghai Electronics Co.'>
//                             Shanghai Electronics Co.
//                           </SelectItem>
//                           <SelectItem value='Shenzhen Tech Ltd'>
//                             Shenzhen Tech Ltd
//                           </SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='destinationCountry'
//                         className='text-sm font-medium text-[#012F53]'
//                       >
//                         Destination Country
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.country}
//                         onValueChange={value =>
//                           handleInputChange('country', value)
//                         }
//                       >
//                         <SelectTrigger className='profileSettingBtn w-full rounded-full'>
//                           <div className='flex items-center gap-2'>
//                             {/* {newProduct.country === "USA" && (
//                               <span className="inline-block w-5">🇺🇸</span>
//                             )} */}
//                             <SelectValue placeholder='Select country' />
//                           </div>
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value='USA'>
//                             <div className='flex items-center gap-2'>
//                               <span>🇺🇸</span>
//                               <span>United State</span>
//                             </div>
//                           </SelectItem>
//                           <SelectItem value='Canada'>
//                             <div className='flex items-center gap-2'>
//                               <span>🇨🇦</span>
//                               <span>Canada</span>
//                             </div>
//                           </SelectItem>
//                           <SelectItem value='United Kingdom'>
//                             <div className='flex items-center gap-2'>
//                               <span>🇬🇧</span>
//                               <span>United Kingdom</span>
//                             </div>
//                           </SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='brand'
//                         className='text-sm font-medium text-[#012F53]'
//                       >
//                         Brand
//                       </Label>
//                       <input
//                         id='brand'
//                         type='text'
//                         value={newProduct.brand}
//                         onChange={e =>
//                           handleInputChange('brand', e.target.value)
//                         }
//                         className='w-full rounded-lg border bg-white p-2'
//                         placeholder='Enter Brand'
//                       />
//                     </div>
//                     <div className='grid grid-cols-2 gap-4'>
//                       <div className='space-y-1'>
//                         <Label
//                           htmlFor='originalSamples'
//                           className='text-sm font-medium text-[#012F53]'
//                         >
//                           Original Samples Available
//                         </Label>
//                         <Select
//                           defaultValue={newProduct.originalSamples}
//                           onValueChange={value =>
//                             handleInputChange('originalSamples', value)
//                           }
//                         >
//                           <SelectTrigger className='profileSettingBtn w-full rounded-full'>
//                             <SelectValue placeholder='Select' />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='Yes'>Yes</SelectItem>
//                             <SelectItem value='No'>No</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       <div className='space-y-1'>
//                         <Label
//                           htmlFor='retailOrOnline'
//                           className='text-sm font-medium text-[#012F53]'
//                         >
//                           Retail or Online
//                         </Label>
//                         <Select
//                           defaultValue={newProduct.retailOrOnline}
//                           onValueChange={value =>
//                             handleInputChange('retailOrOnline', value)
//                           }
//                         >
//                           <SelectTrigger className='profileSettingBtn w-full rounded-full'>
//                             <SelectValue placeholder='Select' />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='Online'>Online</SelectItem>
//                             <SelectItem value='Retail'>Retail</SelectItem>
//                             <SelectItem value='Both'>Both</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='accountable'
//                         className='text-sm font-medium text-[#012F53]'
//                       >
//                         Accountable
//                       </Label>
//                       <input
//                         id='accountable'
//                         type='text'
//                         value={newProduct.accountable.name}
//                         onChange={e =>
//                           handleInputChange('accountable.name', e.target.value)
//                         }
//                         className='w-full rounded-lg border bg-white p-2'
//                         placeholder='Person Name'
//                       />
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='status'
//                         className='text-sm font-medium text-[#012F53]'
//                       >
//                         Status
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.type.status}
//                         onValueChange={value =>
//                           handleInputChange('type.status', value)
//                         }
//                       >
//                         <SelectTrigger className='profileSettingBtn w-full rounded-full'>
//                           <SelectValue placeholder='Select Status' />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value='InProgress'>InProgress</SelectItem>
//                           <SelectItem value='Pending'>Pending</SelectItem>
//                           <SelectItem value='Completed'>Completed</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='reference1'
//                         className='text-right text-[#012F53]'
//                       >
//                         Reference 1
//                       </Label>
//                       <div className='col-span-3'>
//                         <input
//                           id='reference1'
//                           type='text'
//                           value={newProduct.reference1}
//                           onChange={e =>
//                             handleInputChange('reference1', e.target.value)
//                           }
//                           className='w-full rounded-lg border p-2'
//                           placeholder='Enter Reference 1'
//                         />
//                       </div>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='reference2'
//                         className='text-right text-[#012F53]'
//                       >
//                         Reference 2
//                       </Label>
//                       <div className='col-span-3'>
//                         <input
//                           id='reference2'
//                           type='text'
//                           value={newProduct.reference2.code}
//                           onChange={e =>
//                             handleInputChange('reference2', e.target.value)
//                           }
//                           className='w-full rounded-lg border p-2'
//                           placeholder='Enter Reference 2'
//                         />
//                       </div>
//                     </div>
//                     <div className='space-y-1'>
//                       <Label
//                         htmlFor='etd'
//                         className='text-right text-[#012F53]'
//                       >
//                         Deadline
//                       </Label>
//                       <div className='col-span-3'>
//                         <input
//                           id='etd'
//                           type='text'
//                           value={newProduct.reference2.etd}
//                           onChange={e =>
//                             handleInputChange('reference2.etd', e.target.value)
//                           }
//                           className='w-full rounded-lg border p-2'
//                           placeholder='Enter Deadline'
//                         />
//                       </div>
//                     </div>
//                   </div>
//                   <div className='flex justify-end'>
//                     <div className='rounded-full bg-white p-1'>
//                       <Button
//                         variant='outline'
//                         className='rounded-full border-none'
//                         onClick={() => setIsDialogOpen(false)}
//                       >
//                         Cancel
//                       </Button>
//                       <Button className='rounded-full' onClick={addNewProduct}>
//                         Save Changes
//                       </Button>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//             </TableCell>
//           </TableRow>
//         </TableBody>
//       </Table>
//     </div>
//   )
// }
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */






"use client"

import React from "react"
import { useState, useEffect, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check, Package, Plus, X } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import TaskDetailModal from "./boardView/TaskDetailModal"
import { MoreHorizontal } from 'lucide-react'
import MenuPopover from '../MenuPopover'  // Replace with the correct path, e.g., '@/components/MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'  // Replace with the correct path
import { useAppDispatch } from '@/store/hooks'
import { deleteProductDevelopmentAsync, getProductDevelopmentsAsync } from '@/store/modules/product/thunks'
import { toast } from 'react-toastify'
import { Doc, ProductDevelopment } from '@/store/modules/product/types'
import ProductDetailModal from "./detail/ProductDetailModal" 
import { createProductDevelopmentAsync } from '@/store/modules/product/thunks'
import { getCountries } from '@/utils/locationData'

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
`

export interface ProductItem {
  vendorId: string
  _id?: string
  name: string
  accountable: {
    name: string
    avatar: string
    department: string
  }
  status: string
  type: string
  reference1: string
  reference2: string
  deadline: string
  country: string
  brand: string
  originalSamples: string
  retailOrOnline: string
  description?: string  
  notes?: string       
  progress: number      
  documents: Doc[]      
  createdBy: string | { _id: string; email: string }    // Updated
  companyId: string | { _id: string; name: string }     // Updated
  createdAt: string     
  updatedAt: string     
}

interface EditableProductListViewProps {
  initialProducts?: ProductItem[]
  onAddProduct?: (product: ProductItem) => void
  title?: string
  typeFilter?: string 
  onUpdateProduct?: (index: number, product: ProductItem) => void
  onDeleteProduct?: (product: ProductItem) => void
}

const emptyProducts: ProductItem[] = [];

export default function EditableProductListView({
  initialProducts = emptyProducts,
  // onAddProduct,
  title = "Legenda",
  typeFilter,
  onUpdateProduct,
}: EditableProductListViewProps): React.JSX.Element {

  const dispatch = useAppDispatch()
  const [products, setProducts] = useState<ProductItem[]>(initialProducts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

  // Modal states
  // const [isModalOpen, setIsModalOpen] = useState(false)
  // const [selectedTask, setSelectedTask] = useState<any>(null)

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
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
// const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
const [isProductModalOpen, setIsProductModalOpen] = useState(false)
const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
// const [updating, setUpdating] = useState(false)  // For save loading
const [deleting, setDeleting] = useState(false)  // Add if not present
const [isSubmitting, setIsSubmitting] = useState(false)
const [formErrors, setFormErrors] = useState<Record<string, string>>({})
const [countries, setCountries] = useState<{ id: string; name: string }[]>([])
const todayISO = new Date().toISOString().split('T')[0]
const lastAddedIdRef = useRef<string | null>(null)


useEffect(() => {
  try {
    const loaded = getCountries()
    setCountries(loaded)
  } catch {}
}, [])

  // Update local products when initialProducts or typeFilter changes
  useEffect(() => {
    setProducts((prev) => {
      const filteredProducts = typeFilter
        ? initialProducts.filter((product) => product.type === typeFilter) // Fixed: product.type (string) === typeFilter
        : initialProducts;
      
      // Shallow check: only update if the arrays differ (prevents unnecessary re-renders)
      if (JSON.stringify(prev) !== JSON.stringify(filteredProducts)) {
        return filteredProducts;
      }
      return prev;
    });
  }, [initialProducts, typeFilter]);

  // Form state for new product
// Form state for new product - COMPLETE with all required fields
const [newProduct, setNewProduct] = useState<ProductItem>({
  vendorId: "",
  name: "",
  accountable: {
    name: "",
    avatar: "",
    department: "Ocean Electronic",
  },
  status: "Pending",
  type: typeFilter || "Priority 1",
  reference1: "",
  reference2: "",
  deadline: "",
  country: "",
  brand: "",
  originalSamples: "",
  retailOrOnline: "",
  description: "",
  notes: "",
  progress: 0,
  documents: [],
  createdBy: "",
  companyId: "",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

  // Convert product to task format
  // const convertProductToTask = (product: ProductItem, index: number): any => {
  //   return {
  //     id: `product-${index}`,
  //     title: product.name || "Untitled Product",
  //     description: `Product from ${product.brand || "Unknown Brand"} - ${product.country || "Unknown Country"}`,
  //     status: product.status, // Fixed: product.status
  //     priority: "Medium",
  //     assignee: {
  //       name: product.accountable.name,
  //       avatar: product.accountable.avatar,
  //       initials: product.accountable.name.charAt(0),
  //     },
  //     dueDate: product.deadline
  //       ? new Date(product.deadline).toISOString().split("T")[0]
  //       : "",
  //     tags: [
  //       product.brand,
  //       product.country,
  //       product.retailOrOnline,
  //       product.originalSamples === "Yes" ? "Samples Available" : "No Samples",
  //     ].filter(Boolean),
  //     comments: [],
  //     projects: ["Product Development"],
  //     attachments: [],
  //   }
  // }

  // Handle double click to open modal
  // const handleDoubleClick = (index: number) => {
  //   const product = products[index]
  //   const task = convertProductToTask(product, index)
  //   setSelectedTask(task)
  //   setIsModalOpen(true)
  // }

  // Handle task update from modal
  // const handleTaskUpdate = (updatedTask: any) => {
  //   const index = Number.parseInt(updatedTask.id.replace("product-", ""))
  //   if (index >= 0 && index < products.length) {
  //     const updatedProduct: ProductItem = {
  //       ...products[index],
  //       name: updatedTask.title,
  //       accountable: {
  //         ...products[index].accountable,
  //         name: updatedTask.assignee?.name || updatedTask.assignee,
  //         avatar:
  //           updatedTask.assignee?.avatar ||
  //           (updatedTask.assignee?.name
  //             ? `https://avatar.iran.liara.run/public/${updatedTask.assignee.name.length + 30}`
  //             : products[index].accountable.avatar),
  //       },
  //       status: updatedTask.status, // Fixed: status
  //       deadline: updatedTask.dueDate
  //         ? new Date(updatedTask.dueDate)
  //             .toLocaleDateString("en-GB", {
  //               day: "2-digit",
  //               month: "2-digit",
  //               year: "numeric",
  //             })
  //             .replace(/\//g, "-")
  //         : products[index].deadline,
  //     }

  //     const newProducts = [...products]
  //     newProducts[index] = updatedProduct
  //     setProducts(newProducts)

  //     if (onUpdateProduct) {
  //       onUpdateProduct(index, updatedProduct)
  //     }
  //   }
  // }

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    const rowId = `product-${index}`
    e.dataTransfer.setData("rowId", rowId)
    e.dataTransfer.setData("sourceIndex", index.toString())
    e.dataTransfer.effectAllowed = "move"

    setDraggedRow({ rowId, index })

    setTimeout(() => {
      const element = document.getElementById(rowId)
      if (element) {
        element.classList.add("dragging-row")
      }
    }, 0)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    const rowId = `product-${index}`
    if (draggedRow?.rowId === rowId) return

    setDragOverRowId(rowId)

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

    // const rowId = e.dataTransfer.getData("rowId")
    const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))

    if (!dragOverRowId || draggedRow?.rowId === dragOverRowId) return

    const targetIndex = Number.parseInt(dragOverRowId.replace("product-", ""))

    setProducts((prevProducts) => {
      const newProducts = [...prevProducts]
      const draggedProduct = newProducts[sourceIndex]

      // Remove the dragged product
      newProducts.splice(sourceIndex, 1)

      // Calculate new insert position
      let insertIndex = targetIndex
      if (sourceIndex < targetIndex) {
        insertIndex = targetIndex - 1
      }
      if (dragOverPosition === "bottom") {
        insertIndex += 1
      }

      // Insert the product at the new position
      newProducts.splice(insertIndex, 0, draggedProduct)

      return newProducts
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
  const handleTouchStart = (e: React.TouchEvent, index: number) => {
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
      const rowId = `product-${index}`
      setTouchDragging(true)
      setDraggedRow({ rowId, index })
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
      const rowId = rowElement.id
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

    if (dragOverRowId && draggedRow && touchSourceIndex !== null) {
      const targetIndex = Number.parseInt(dragOverRowId.replace("product-", ""))
      const sourceIndex = touchSourceIndex

      setProducts((prevProducts) => {
        const newProducts = [...prevProducts]
        const draggedProduct = newProducts[sourceIndex]

        // Remove the dragged product
        newProducts.splice(sourceIndex, 1)

        // Calculate new insert position
        let insertIndex = targetIndex
        if (sourceIndex < targetIndex) {
          insertIndex = targetIndex - 1
        }
        if (dragOverPosition === "bottom") {
          insertIndex += 1
        }

        // Insert the product at the new position
        newProducts.splice(insertIndex, 0, draggedProduct)

        return newProducts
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

  // Function to open dialog with default values
// Function to open dialog with default values
const openAddDialog = () => {
  setNewProduct({
    vendorId: "",
    name: "",
    accountable: {
      name: "",
      avatar: "",
      department: "Ocean Electronic",
    },
    status: "In Progress",
    type: typeFilter || "Priority 1",
    reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
    reference2: "92072 XPR-0108-0063",
    deadline: new Date().toISOString().split('T')[0],  // yyyy-mm-dd
    country: "USA",
    brand: "",
    originalSamples: "Yes",
    retailOrOnline: "Online",
    description: "",
    notes: "",
    progress: 0,
    documents: [],
    createdBy: "",
    companyId: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })
  setFormErrors({})
  setIsDialogOpen(true)
}

  // Function to handle form input changes for new product
 // Function to handle form input changes for new product
const handleInputChange = (field: keyof ProductItem | 'accountable.name', value: string) => {
  setNewProduct(prev => {
    if (field === 'accountable.name') {
      return {
        ...prev,
        accountable: {
          ...prev.accountable,
          name: value,
          avatar: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
        },
      }
    }
    return { ...prev, [field]: value }
  })
}

  // Function to add the new product
  const addNewProduct = async (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()

  if (isSubmitting) return

  setIsSubmitting(true)

  // Validation
  const newErrors: Record<string, string> = {}
  if (!newProduct.name) newErrors.name = 'Required'
  if (!newProduct.country) newErrors.country = 'Required'
  if (!newProduct.brand) newErrors.brand = 'Required'
  if (!newProduct.accountable.name) newErrors.accountable = 'Required'
  if (!newProduct.status) newErrors.status = 'Required'
  if (!newProduct.reference1) newErrors.reference1 = 'Required'
  if (!newProduct.reference2) newErrors.reference2 = 'Required'
  if (!newProduct.deadline) {
    newErrors.deadline = 'Required'
  } else {
    const picked = new Date(newProduct.deadline)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (picked < today) newErrors.deadline = 'Deadline cannot be in the past'
  }
  if (!newProduct.type) newErrors.type = 'Required'

  setFormErrors(newErrors)
  if (Object.keys(newErrors).length > 0) {
    toast.error('Please fill all required fields')
    setIsSubmitting(false)
    return
  }

  const uniqueId = `temp-${Date.now()}`
  if (lastAddedIdRef.current === uniqueId) {
    setIsSubmitting(false)
    setIsDialogOpen(false)
    return
  }
  lastAddedIdRef.current = uniqueId

  // Create temp ProductItem for optimistic add
  const tempItem: ProductItem = {
    vendorId: newProduct.vendorId,
    _id: uniqueId,
    name: newProduct.name,
    accountable: {
      name: newProduct.accountable.name,
      avatar: `https://avatar.iran.liara.run/public/${newProduct.accountable.name.length + 30}`,
      department: "Ocean Electronic",
    },
    status: newProduct.status,
    type: newProduct.type,
    reference1: newProduct.reference1,
    reference2: newProduct.reference2,
    deadline: newProduct.deadline,  // yyyy-mm-dd
    country: newProduct.country,
    brand: newProduct.brand,
    originalSamples: newProduct.originalSamples,
    retailOrOnline: newProduct.retailOrOnline,
    description: '',
    notes: '',
    progress: 0,
    documents: [],
    createdBy: '',
    companyId: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // Optimistic add to local products
  setProducts(prev => [...prev, tempItem])

  // API payload (map to ProductDevelopment format)
  const apiPayload = {
    vendor: newProduct.name,
    destinationCountry: newProduct.country,
    brand: newProduct.brand,
    originalSamplesAvailable: newProduct.originalSamples as 'Yes' | 'No' | 'Partial',
    retailOrOnline: newProduct.retailOrOnline as 'Retail' | 'Online' | 'Both',
    accountable: newProduct.accountable.name,
    status: newProduct.status as 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled',
    reference1: newProduct.reference1,
    reference2: newProduct.reference2,
    deadline: `${newProduct.deadline}T00:00:00.000Z`,
    type: newProduct.type as ProductDevelopment['type'],
    description: '',
    notes: '',
    progress: 0,
    documents: [],
  }

  try {
    await dispatch(createProductDevelopmentAsync(apiPayload)).unwrap()
    await dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
    toast.success('New product added!')
  } catch (err) {
    setProducts(prev => prev.filter(p => p._id !== uniqueId))
    toast.error(String(err) || 'Failed to create product')
  } finally {
    setNewProduct({ 
      vendorId: "",
      name: "",
      accountable: {
        name: "",
        avatar: "",
        department: "Ocean Electronic",
      },
      status: "Pending",
      type: typeFilter || "Priority 1",
      reference1: "",
      reference2: "",
      deadline: "",
      country: "",
      brand: "",
      originalSamples: "",
      retailOrOnline: "",
      description: "",
      notes: "",
      progress: 0,
      documents: [],
      createdBy: "",
      companyId: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
    setFormErrors({})
    setIsDialogOpen(false)
    setIsSubmitting(false)
  }
}

  // Function to start editing a product
  // const startEditing = (index: number) => {
  //   setEditingIndex(index)
  //   setEditingProduct({ ...products[index] })
  // }

  // Function to cancel editing
  const cancelEditing = () => {
    setEditingIndex(null)
    setEditingProduct(null)
  }

  // Function to save edited product
  const saveEditing = () => {
    if (editingIndex !== null && editingProduct) {
      const updatedProducts = [...products]
      updatedProducts[editingIndex] = editingProduct
      setProducts(updatedProducts)
      if (onUpdateProduct) {
        onUpdateProduct(editingIndex, editingProduct)
      }
      setEditingIndex(null)
      setEditingProduct(null)
    }
  }

  // Function to handle editing changes
  const handleEditChange = (field: string, value: string) => {
    if (!editingProduct) return
    if (field === "accountable.name") {
      setEditingProduct({
        ...editingProduct,
        accountable: {
          ...editingProduct.accountable,
          name: value,
          avatar: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
        },
      })
    } else if (field === "deadline") { // Fixed
      setEditingProduct({
        ...editingProduct,
        deadline: value,
      })
    } else if (field === "status") { // Fixed
      setEditingProduct({
        ...editingProduct,
        status: value,
      })
    } else if (field === "reference2") { // Fixed
      setEditingProduct({
        ...editingProduct,
        reference2: value,
      })
    } else {
      setEditingProduct({
        ...editingProduct,
        [field]: value,
      })
    }
  }


const handleEdit = (index: number) => {
  setSelectedProduct(products[index])
  setIsProductModalOpen(true)
}

const handleDelete = (index: number) => {
  setSelectedProduct(products[index])
  setDeleteConfirmOpen(true)
}

const confirmDelete = async () => {
  if (!selectedProduct?._id) return
  setDeleting(true)
  try {
    await dispatch(deleteProductDevelopmentAsync(selectedProduct._id)).unwrap()
    toast.success('Product deleted successfully!', { autoClose: 3000, position: 'top-right' })
    // Refresh list
    await dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
    setDeleteConfirmOpen(false)
    setSelectedProduct(null)
  } catch (error: unknown) {
    let errorMessage = 'Failed to delete product. Please try again.'
    if (error instanceof Error) errorMessage = error.message
    else if (typeof error === 'string') errorMessage = error
    else if (error && typeof error === 'object' && 'message' in error) errorMessage = (error as { message: string }).message
    toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
  } finally {
    setDeleting(false)
  }
}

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

  return (
    <div className="relative mt-12">
      <style jsx>{dragStyles}</style>
      <div
        className={`absolute -top-10 left-0 ${title == "Legenda" ? "bg-[#FF5C5C]" : title == "Priority 1" ? "bg-[#7874FF]" : "bg-[#FFA646]"} z-10 rounded-t-lg px-6 py-2`}
      >
        <span className="font-medium text-white">{title}</span>
      </div>
      <Table>
        <TableHeader className="sideBar text-white">
         <TableRow>
  <TableHead className="w-[200px] whitespace-nowrap rounded-tl-xl py-5 pl-8 text-white">NAME</TableHead>
  <TableHead className="w-[200px] whitespace-nowrap text-white">ACCOUNTABLE</TableHead>
  <TableHead className="w-[120px] whitespace-nowrap text-white">VERVALDATUM</TableHead>
  <TableHead className="w-[120px] whitespace-nowrap text-white">TYPE</TableHead>
  <TableHead className="w-[150px] whitespace-nowrap text-white">REFERENCE 1</TableHead>
  <TableHead className="w-[200px] whitespace-nowrap text-white">REFERENCE 2</TableHead>
  <TableHead className="w-[100px] whitespace-nowrap rounded-tr-xl text-white">ACTIONS</TableHead>
</TableRow>
        </TableHeader>
        <TableBody>
          {products && products.length > 0 ? (
            products.map((product, index) => (
              <React.Fragment key={`${product.reference1}-${index}`}>
                {/* Top drop indicator */}
                {dragOverRowId === `product-${index}` && dragOverPosition === "top" && (
                  <tr>
                    <td colSpan={6} className="p-0">
                      <div className="row-drop-indicator"></div>
                    </td>
                  </tr>
                )}

                <TableRow
                  id={`product-${index}`}
                  className={cn(
                    "h-[72px] draggable-row cursor-pointer transition-all duration-200",
                    index % 2 === 0 ? "bg-purple-50" : "bg-blue-50",
                    editingIndex === index ? "bg-blue-100" : "hover:cursor-pointer",
                    draggedRow?.rowId === `product-${index}` ? "dragging-row" : "",
                  )}
                  draggable={editingIndex !== index}
                  onDoubleClick={(e) => {
                    e.preventDefault()
                    handleEdit(index)
                  }}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, index)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <TableCell>
                    {editingIndex === index && editingProduct ? (
                      <input
                        type='text'
                        value={editingProduct.name}
                        onChange={(e) => handleEditChange('name', e.target.value)}
                        className='w-full rounded border p-1'
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <div className='whitespace-nowrap text-sm'>{product.name}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    {editingIndex === index && editingProduct ? (
                      <input
                        type='text'
                        value={editingProduct.accountable.name}
                        onChange={(e) => handleEditChange('accountable.name', e.target.value)}
                        className='w-full rounded border p-1'
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <div className='flex items-center gap-2 whitespace-nowrap'>
                        <Avatar className='h-8 w-8'>
                          <AvatarImage src={product.accountable.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{product.accountable.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className='flex flex-col'>
                          <span className='text-sm font-medium'>{product.accountable.name}</span>
                          <span className='text-xs text-muted-foreground'>{product.accountable.department}</span>
                        </div>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className='flex justify-center'>
                      <Package className='h-6 w-6 text-blue-950' />
                    </div>
                  </TableCell>
                  <TableCell>
                    {editingIndex === index && editingProduct ? (
                      <select
                        value={editingProduct.status} // Fixed
                        onChange={(e) => handleEditChange('status', e.target.value)} // Fixed
                        className='w-full rounded border p-1'
                        onClick={(e) => e.stopPropagation()}
                      >
                        <option value='InProgress'>InProgress</option>
                        <option value='Pending'>Pending</option>
                        <option value='Completed'>Completed</option>
                      </select>
                    ) : (
                      <Badge
                        variant="outline"
                        className="rounded-md border-amber-300 bg-amber-100 px-2 py-1 text-amber-800"
                      >
                        <span className="text-xs">• </span>
                        {product.status} {/* Fixed */}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                    {editingIndex === index && editingProduct ? (
                      <input
                        type='text'
                        value={editingProduct.reference1}
                        onChange={(e) =>
                          handleEditChange('reference1', e.target.value)
                        }
                        className='w-full rounded border p-1'
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      product.reference1
                    )}
                  </TableCell>
                  <TableCell>
                    {editingIndex === index && editingProduct ? (
                      <div className='flex items-center gap-2'>
                        <input
                          type='text'
                          value={editingProduct.deadline} // Fixed: was reference2.etd
                          onChange={(e) => handleEditChange('deadline', e.target.value)} // Fixed
                          className='w-full rounded border p-1'
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div className='flex gap-1'>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              saveEditing()
                            }}
                            className='rounded bg-green-100 p-1 hover:bg-green-200'
                          >
                            <Check className='h-4 w-4 text-green-600' />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              cancelEditing()
                            }}
                            className='rounded bg-red-100 p-1 hover:bg-red-200'
                          >
                            <X className='h-4 w-4 text-red-600' />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className='flex flex-col whitespace-nowrap'>
                        <span className='text-sm'>
                          ETD {product.deadline.split('T')[0].split('-').reverse().join('-')} NAC {/* Fixed: format deadline */}
                        </span>
                        <span className='text-xs text-muted-foreground'>
                          {product.reference2} {/* Fixed */}
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
  <MenuPopover
    trigger={
      <Button
        onClick={e => { e.stopPropagation() }}
        variant="ghost"
        size="icon"
        className="h-8 w-8"
      >
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    }
    onEdit={() => handleEdit(index)}
    onDelete={() => handleDelete(index)}
    userRole="admin"
    isConditionallyRendered={false}
  />
</TableCell>
                </TableRow>

                {/* Bottom drop indicator */}
                {dragOverRowId === `product-${index}` && dragOverPosition === "bottom" && (
                  <tr>
                    <td colSpan={6} className="p-0">
                      <div className="row-drop-indicator"></div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
            // Show a message if no products exist
           <TableRow>
  <TableCell colSpan={7} className="py-4 text-center">
    No products found. Add a new product using the button below.
  </TableCell>
</TableRow>
          )}
          {/* Add New Line Button Row */}
          <TableRow className={cn("h-[72px] bg-purple-50")}>
  <TableCell colSpan={6}></TableCell>
  <TableCell className="p-0">
              <Popover open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <PopoverTrigger asChild>
                  <Button
                    onClick={openAddDialog}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-400 text-white hover:bg-green-500"
                  >
                    <Plus className="h-5 w-5" />
                    Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
  <h1>Add New line Information</h1>
  <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
</div>
<div className="grid gap-4 px-4 py-4">
  <div className="space-y-1">
    <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">Vendor</Label>
    <Select value={newProduct.name} onValueChange={value => handleInputChange('name', value)}>
      <SelectTrigger className="profileSettingBtn w-full rounded-full">
        <SelectValue placeholder="Select vendor" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Guangzhou Textile, Ltd">Guangzhou Textile, Ltd</SelectItem>
        <SelectItem value="Shanghai Electronics Co.">Shanghai Electronics Co.</SelectItem>
        <SelectItem value="Shenzhen Tech Ltd">Shenzhen Tech Ltd</SelectItem>
      </SelectContent>
    </Select>
    {formErrors.name && <div className="text-xs text-red-500 mt-1">{formErrors.name}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="destinationCountry" className="text-sm font-medium text-[#012F53]">Destination Country</Label>
    <Select value={newProduct.country} onValueChange={value => handleInputChange('country', value)}>
      <SelectTrigger className="profileSettingBtn w-full rounded-full">
        <SelectValue placeholder="Select Country" />
      </SelectTrigger>
      <SelectContent>
        {countries.map(c => (
          <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
        ))}
      </SelectContent>
    </Select>
    {formErrors.country && <div className="text-xs text-red-500 mt-1">{formErrors.country}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="brand" className="text-sm font-medium text-[#012F53]">Brand</Label>
    <input id="brand" type="text" value={newProduct.brand} onChange={e => handleInputChange('brand', e.target.value)} className="w-full rounded-lg border bg-white p-2" placeholder="Enter Brand" />
    {formErrors.brand && <div className="text-xs text-red-500 mt-1">{formErrors.brand}</div>}
  </div>
  <div className="grid grid-cols-2 gap-4">
    <div className="space-y-1">
      <Label htmlFor="originalSamples" className="text-sm font-medium text-[#012F53]">Original Samples Available</Label>
      <Select value={newProduct.originalSamples} onValueChange={value => handleInputChange('originalSamples', value)}>
        <SelectTrigger className="profileSettingBtn w-full rounded-full">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Yes">Yes</SelectItem>
          <SelectItem value="No">No</SelectItem>
          <SelectItem value="Partial">Partial</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-1">
      <Label htmlFor="retailOrOnline" className="text-sm font-medium text-[#012F53]">Retail or Online</Label>
      <Select value={newProduct.retailOrOnline} onValueChange={value => handleInputChange('retailOrOnline', value)}>
        <SelectTrigger className="profileSettingBtn w-full rounded-full">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Retail">Retail</SelectItem>
          <SelectItem value="Online">Online</SelectItem>
          <SelectItem value="Both">Both</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
  <div className="space-y-1">
    <Label htmlFor="accountable" className="text-sm font-medium text-[#012F53]">Accountable</Label>
    <input id="accountable" type="text" value={newProduct.accountable.name} onChange={e => handleInputChange('accountable.name', e.target.value)} className="w-full rounded-lg border bg-white p-2" placeholder="Person Name" />
    {formErrors.accountable && <div className="text-xs text-red-500 mt-1">{formErrors.accountable}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">Status</Label>
    <Select value={newProduct.status} onValueChange={value => handleInputChange('status', value)}>
      <SelectTrigger className="profileSettingBtn w-full rounded-full">
        <SelectValue placeholder="Select Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Pending">Pending</SelectItem>
        <SelectItem value="In Progress">In Progress</SelectItem>
        <SelectItem value="Completed">Completed</SelectItem>
        <SelectItem value="On Hold">On Hold</SelectItem>
        <SelectItem value="Cancelled">Cancelled</SelectItem>
      </SelectContent>
    </Select>
    {formErrors.status && <div className="text-xs text-red-500 mt-1">{formErrors.status}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="reference1" className="text-sm font-medium text-[#012F53]">Reference 1</Label>
    <input id="reference1" type="text" value={newProduct.reference1} onChange={e => handleInputChange('reference1', e.target.value)} className="w-full rounded-lg border p-2" placeholder="Enter Reference 1" />
    {formErrors.reference1 && <div className="text-xs text-red-500 mt-1">{formErrors.reference1}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="reference2" className="text-sm font-medium text-[#012F53]">Reference 2</Label>
    <input id="reference2" type="text" value={newProduct.reference2} onChange={e => handleInputChange('reference2', e.target.value)} className="w-full rounded-lg border p-2" placeholder="Enter Reference 2" />
    {formErrors.reference2 && <div className="text-xs text-red-500 mt-1">{formErrors.reference2}</div>}
  </div>
  <div className="space-y-1">
    <Label htmlFor="deadline" className="text-sm font-medium text-[#012F53]">Deadline</Label>
    <input id="deadline" type="date" min={todayISO} value={newProduct.deadline} onChange={e => handleInputChange('deadline', e.target.value)} className="w-full rounded-lg border p-2" />
    {formErrors.deadline && <div className="text-xs text-red-500 mt-1">{formErrors.deadline}</div>}
  </div>
</div>
<div className="flex justify-end">
  <div className="rounded-full bg-white p-1">
    <Button
      variant="outline"
      className="rounded-full border-none"
      onClick={() => setIsDialogOpen(false)}
      disabled={isSubmitting}
    >
      Cancel
    </Button>
    <Button
      className="rounded-full"
      disabled={isSubmitting}
      onClick={addNewProduct}
    >
      {isSubmitting ? 'Saving...' : 'Save Changes'}
    </Button>
  </div>
</div>
                 
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      {/* Task Detail Modal */}
      {/* <TaskDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={selectedTask}
        onTaskUpdate={handleTaskUpdate}
      /> */}




{selectedProduct && (
  <ProductDetailModal
    isOpen={isProductModalOpen}
    onClose={() => setIsProductModalOpen(false)}
    product={selectedProduct}
    onProductUpdate={(updated) => {
      const index = products.findIndex(p => p._id === updated._id)
      if (index >= 0) {
        const newProducts = [...products]
        newProducts[index] = updated
        setProducts(newProducts)
        if (onUpdateProduct) onUpdateProduct(index, updated)
      }
    }}
  />
)}



<DeleteConfirmationDialog
  open={deleteConfirmOpen}
  onOpenChange={setDeleteConfirmOpen}
  onConfirm={confirmDelete}
  deleting={deleting}
  title='Confirm Product Deletion'
  description='Are you sure you want to delete this product? This action cannot be undone.'
/>
    </div>
  )
}


// "use client"

// import React from "react"

// import { useState, useEffect, useRef } from "react"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { cn } from "@/lib/utils"
// import { Check, Package, Plus, X } from "lucide-react"
// import { Label } from "@/components/ui/label"
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// const dragStyles = `
//   .dragging-row {
//     background-color: rgba(59, 130, 246, 0.1);
//     border: 2px solid #3b82f6;
//     opacity: 0.8;
//     transform: scale(1.01);
//     z-index: 50;
//   }
  
//   .row-drop-indicator {
//     height: 3px;
//     background-color: #3b82f6;
//     margin: 0;
//     transition: all 0.2s ease;
//   }

//   .touch-dragging-row {
//     position: absolute;
//     z-index: 100;
//     pointer-events: none;
//     opacity: 0.8;
//     transform: scale(0.98);
//     transition: none;
//     box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//     background: white;
//     border: 2px solid #3b82f6;
//     border-radius: 4px;
//   }
// `

// export interface ProductItem {
//   name: string
//   accountable: {
//     name: string
//     avatar: string
//     department: string
//   }
//   type: {
//     status: string
//   }
//   reference1: string
//   reference2: {
//     etd: string
//     code: string
//   }
//   country: string
//   brand: string
//   originalSamples: string
//   retailOrOnline: string
// }

// interface EditableProductListViewProps {
//   initialProducts?: ProductItem[]
//   onAddProduct?: (product: ProductItem) => void
//   title?: string
//   onUpdateProduct?: (index: number, product: ProductItem) => void
// }

// export default function EditableProductListView({
//   initialProducts = [], // Provide default empty array
//   onAddProduct,
//   title = "Legenda",
//   onUpdateProduct,
// }: EditableProductListViewProps) {
//   const [products, setProducts] = useState<ProductItem[]>(initialProducts)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [editingIndex, setEditingIndex] = useState<number | null>(null)
//   const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

//   // Drag and drop states
//   const [draggedRow, setDraggedRow] = useState<{ rowId: string; index: number } | null>(null)
//   const [dragOverRowId, setDragOverRowId] = useState<string | null>(null)
//   const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

//   // Touch drag states
//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchRow, setTouchRow] = useState<HTMLElement | null>(null)
//   const [touchRowClone, setTouchRowClone] = useState<HTMLElement | null>(null)
//   const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
//   const touchMoveCountRef = useRef<number>(0)

//   // Form state for new product
//   const [newProduct, setNewProduct] = useState<ProductItem>({
//     name: "",
//     accountable: {
//       name: "",
//       avatar: "",
//       department: "Ocean Electronic",
//     },
//     type: {
//       status: "Pending",
//     },
//     reference1: "",
//     reference2: {
//       etd: "",
//       code: "92072 XPR-0108-0063",
//     },
//     country: "",
//     brand: "",
//     originalSamples: "",
//     retailOrOnline: "",
//   })

//   // Cleanup effect
//   useEffect(() => {
//     return () => {
//       if (touchTimeoutRef.current) {
//         clearTimeout(touchTimeoutRef.current)
//       }
//       if (touchRowClone && document.body.contains(touchRowClone)) {
//         document.body.removeChild(touchRowClone)
//       }
//     }
//   }, [touchRowClone])

//   // Drag handlers
//   const handleDragStart = (e: React.DragEvent, index: number) => {
//     const rowId = `product-${index}`
//     e.dataTransfer.setData("rowId", rowId)
//     e.dataTransfer.setData("sourceIndex", index.toString())
//     e.dataTransfer.effectAllowed = "move"

//     setDraggedRow({ rowId, index })

//     setTimeout(() => {
//       const element = document.getElementById(rowId)
//       if (element) {
//         element.classList.add("dragging-row")
//       }
//     }, 0)
//   }

//   const handleDragOver = (e: React.DragEvent, index: number) => {
//     e.preventDefault()
//     const rowId = `product-${index}`
//     if (draggedRow?.rowId === rowId) return

//     setDragOverRowId(rowId)

//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? "top" : "bottom"
//     setDragOverPosition(position)
//   }

//   const handleDragLeave = () => {
//     setDragOverRowId(null)
//     setDragOverPosition(null)
//   }

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault()

//     const rowId = e.dataTransfer.getData("rowId")
//     const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))

//     if (!dragOverRowId || draggedRow?.rowId === dragOverRowId) return

//     const targetIndex = Number.parseInt(dragOverRowId.replace("product-", ""))

//     setProducts((prevProducts) => {
//       const newProducts = [...prevProducts]
//       const draggedProduct = newProducts[sourceIndex]

//       // Remove the dragged product
//       newProducts.splice(sourceIndex, 1)

//       // Calculate new insert position
//       let insertIndex = targetIndex
//       if (sourceIndex < targetIndex) {
//         insertIndex = targetIndex - 1
//       }
//       if (dragOverPosition === "bottom") {
//         insertIndex += 1
//       }

//       // Insert the product at the new position
//       newProducts.splice(insertIndex, 0, draggedProduct)

//       return newProducts
//     })

//     setDraggedRow(null)
//     setDragOverRowId(null)
//     setDragOverPosition(null)
//   }

//   const handleDragEnd = () => {
//     const rows = document.querySelectorAll(".draggable-row")
//     rows.forEach((row) => {
//       const rowElement = row as HTMLElement
//       rowElement.classList.remove("dragging-row")
//     })

//     setDraggedRow(null)
//     setDragOverRowId(null)
//     setDragOverPosition(null)
//   }

//   // Touch handlers
//   const handleTouchStart = (e: React.TouchEvent, index: number) => {
//     const touch = e.touches[0]
//     const row = e.currentTarget as HTMLElement
//     const rect = row.getBoundingClientRect()

//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top,
//     })

//     setTouchSourceIndex(index)
//     touchMoveCountRef.current = 0

//     touchTimeoutRef.current = setTimeout(() => {
//       const rowId = `product-${index}`
//       setTouchDragging(true)
//       setDraggedRow({ rowId, index })
//       setTouchRow(row)

//       const clone = row.cloneNode(true) as HTMLElement
//       clone.classList.add("touch-dragging-row")
//       clone.style.width = `${rect.width}px`
//       clone.style.left = `${touch.clientX - touchOffset.x}px`
//       clone.style.top = `${touch.clientY - touchOffset.y}px`
//       document.body.appendChild(clone)
//       setTouchRowClone(clone)

//       row.style.opacity = "0.4"
//     }, 200)
//   }

//   const handleTouchMove = (e: React.TouchEvent) => {
//     touchMoveCountRef.current += 1

//     if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//       return
//     }

//     if (!touchDragging || !touchRowClone) return

//     e.preventDefault()

//     const touch = e.touches[0]
//     touchRowClone.style.left = `${touch.clientX - touchOffset.x}px`
//     touchRowClone.style.top = `${touch.clientY - touchOffset.y}px`

//     const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
//     let rowElement = null

//     for (const element of elementsUnderTouch) {
//       if (element.classList.contains("draggable-row") && element !== touchRow) {
//         rowElement = element as HTMLElement
//         break
//       }
//     }

//     setDragOverRowId(null)
//     setDragOverPosition(null)

//     if (rowElement) {
//       const rowId = rowElement.id
//       const rect = rowElement.getBoundingClientRect()
//       const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"

//       setDragOverRowId(rowId)
//       setDragOverPosition(position)
//     }
//   }

//   const handleTouchEnd = () => {
//     if (touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//     }

//     if (!touchDragging) return

//     if (dragOverRowId && draggedRow && touchSourceIndex !== null) {
//       const targetIndex = Number.parseInt(dragOverRowId.replace("product-", ""))
//       const sourceIndex = touchSourceIndex

//       setProducts((prevProducts) => {
//         const newProducts = [...prevProducts]
//         const draggedProduct = newProducts[sourceIndex]

//         // Remove the dragged product
//         newProducts.splice(sourceIndex, 1)

//         // Calculate new insert position
//         let insertIndex = targetIndex
//         if (sourceIndex < targetIndex) {
//           insertIndex = targetIndex - 1
//         }
//         if (dragOverPosition === "bottom") {
//           insertIndex += 1
//         }

//         // Insert the product at the new position
//         newProducts.splice(insertIndex, 0, draggedProduct)

//         return newProducts
//       })
//     }

//     // Clean up
//     if (touchRow) {
//       touchRow.style.opacity = "1"
//     }

//     if (touchRowClone && document.body.contains(touchRowClone)) {
//       document.body.removeChild(touchRowClone)
//       setTouchRowClone(null)
//     }

//     setTouchDragging(false)
//     setTouchRow(null)
//     setDraggedRow(null)
//     setDragOverRowId(null)
//     setDragOverPosition(null)
//     setTouchSourceIndex(null)
//   }

//   // Function to open dialog with default values
//   const openAddDialog = () => {
//     setNewProduct({
//       name: "",
//       accountable: {
//         name: "",
//         avatar: "",
//         department: "Ocean Electronic",
//       },
//       type: {
//         status: "Pending",
//       },
//       reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
//       reference2: {
//         etd: new Date()
//           .toLocaleDateString("en-GB", {
//             day: "2-digit",
//             month: "2-digit",
//             year: "numeric",
//           })
//           .replace(/\//g, "-"),
//         code: "92072 XPR-0108-0063",
//       },
//       country: "USA",
//       brand: "",
//       originalSamples: "",
//       retailOrOnline: "",
//     })
//     setIsDialogOpen(true)
//   }

//   // Function to handle form input changes for new product
//   const handleInputChange = (field: string, value: string) => {
//     if (field === "accountable.name") {
//       setNewProduct({
//         ...newProduct,
//         accountable: {
//           ...newProduct.accountable,
//           name: value,
//           avatar: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
//         },
//       })
//     } else if (field === "reference2.etd") {
//       setNewProduct({
//         ...newProduct,
//         reference2: {
//           ...newProduct.reference2,
//           etd: value,
//         },
//       })
//     } else if (field === "type.status") {
//       setNewProduct({
//         ...newProduct,
//         type: {
//           status: value,
//         },
//       })
//     } else {
//       setNewProduct({
//         ...newProduct,
//         [field]: value,
//       })
//     }
//   }

//   // Function to add the new product
//   const addNewProduct = () => {
//     if (!newProduct.name || !newProduct.accountable.name || !newProduct.reference1) {
//       return
//     }
//     setProducts([...products, newProduct])
//     if (onAddProduct) {
//       onAddProduct(newProduct)
//     }
//     setIsDialogOpen(false)
//   }

//   // Function to start editing a product
//   const startEditing = (index: number) => {
//     setEditingIndex(index)
//     setEditingProduct({ ...products[index] })
//   }

//   // Function to cancel editing
//   const cancelEditing = () => {
//     setEditingIndex(null)
//     setEditingProduct(null)
//   }

//   // Function to save edited product
//   const saveEditing = () => {
//     if (editingIndex !== null && editingProduct) {
//       const updatedProducts = [...products]
//       updatedProducts[editingIndex] = editingProduct
//       setProducts(updatedProducts)
//       if (onUpdateProduct) {
//         onUpdateProduct(editingIndex, editingProduct)
//       }
//       setEditingIndex(null)
//       setEditingProduct(null)
//     }
//   }

//   // Function to handle editing changes
//   const handleEditChange = (field: string, value: string) => {
//     if (!editingProduct) return
//     if (field === "accountable.name") {
//       setEditingProduct({
//         ...editingProduct,
//         accountable: {
//           ...editingProduct.accountable,
//           name: value,
//           avatar: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
//         },
//       })
//     } else if (field === "reference2.etd") {
//       setEditingProduct({
//         ...editingProduct,
//         reference2: {
//           ...editingProduct.reference2,
//           etd: value,
//         },
//       })
//     } else if (field === "type.status") {
//       setEditingProduct({
//         ...editingProduct,
//         type: {
//           status: value,
//         },
//       })
//     } else {
//       setEditingProduct({
//         ...editingProduct,
//         [field]: value,
//       })
//     }
//   }

//   return (
//     <div className="relative mt-12">
//       <style jsx>{dragStyles}</style>
//       <div
//         className={`absolute -top-10 left-0 ${title == "Legenda" ? "bg-[#FF5C5C]" : title == "Priority 1" ? "bg-[#7874FF]" : "bg-[#FFA646]"} z-10 rounded-t-lg px-6 py-2`}
//       >
//         <span className="font-medium text-white">{title}</span>
//       </div>
//       <Table>
//         <TableHeader className="sideBar text-white">
//           <TableRow>
//             <TableHead className="whitespace-nowrap rounded-tl-xl py-5 pl-8 text-white">NAME</TableHead>
//             <TableHead className="whitespace-nowrap text-white">ACCOUNTABLE</TableHead>
//             <TableHead className="whitespace-nowrap text-white">VERVALDATUM</TableHead>
//             <TableHead className="whitespace-nowrap text-white">TYPE</TableHead>
//             <TableHead className="whitespace-nowrap text-white">REFERENCE 1</TableHead>
//             <TableHead className="whitespace-nowrap rounded-tr-xl text-white">REFERENCE 2</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {products && products.length > 0 ? (
//             // Map through products if they exist
//             products.map((product, index) => (
//               <React.Fragment key={`${product.reference1}-${index}`}>
//                 {/* Top drop indicator */}
//                 {dragOverRowId === `product-${index}` && dragOverPosition === "top" && (
//                   <tr>
//                     <td colSpan={6} className="p-0">
//                       <div className="row-drop-indicator"></div>
//                     </td>
//                   </tr>
//                 )}

//                 <TableRow
//                   id={`product-${index}`}
//                   className={cn(
//                     "h-[72px] draggable-row cursor-pointer transition-all duration-200",
//                     index % 2 === 0 ? "bg-purple-50" : "bg-blue-50",
//                     editingIndex === index ? "bg-blue-100" : "hover:cursor-pointer",
//                     draggedRow?.rowId === `product-${index}` ? "dragging-row" : "",
//                   )}
//                   draggable={editingIndex !== index}
//                   onDoubleClick={(e) => {
//                     e.preventDefault()
//                     if (editingIndex !== index) {
//                       startEditing(index)
//                     }
//                   }}
//                   onDragStart={(e) => handleDragStart(e, index)}
//                   onDragOver={(e) => handleDragOver(e, index)}
//                   onDragLeave={handleDragLeave}
//                   onDrop={handleDrop}
//                   onDragEnd={handleDragEnd}
//                   onTouchStart={(e) => handleTouchStart(e, index)}
//                   onTouchMove={handleTouchMove}
//                   onTouchEnd={handleTouchEnd}
//                 >
//                   <TableCell>
//                     {editingIndex === index && editingProduct ? (
//                       <input
//                         type="text"
//                         value={editingProduct.name}
//                         onChange={(e) => handleEditChange("name", e.target.value)}
//                         className="w-full rounded border p-1"
//                         onClick={(e) => e.stopPropagation()}
//                       />
//                     ) : (
//                       <div className="whitespace-nowrap text-sm">{product.name}</div>
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     {editingIndex === index && editingProduct ? (
//                       <input
//                         type="text"
//                         value={editingProduct.accountable.name}
//                         onChange={(e) => handleEditChange("accountable.name", e.target.value)}
//                         className="w-full rounded border p-1"
//                         onClick={(e) => e.stopPropagation()}
//                       />
//                     ) : (
//                       <div className="flex items-center gap-2 whitespace-nowrap">
//                         <Avatar className="h-8 w-8">
//                           <AvatarImage src={product.accountable.avatar || "/placeholder.svg"} />
//                           <AvatarFallback>{product.accountable.name.charAt(0)}</AvatarFallback>
//                         </Avatar>
//                         <div className="flex flex-col">
//                           <span className="text-sm font-medium">{product.accountable.name}</span>
//                           <span className="text-xs text-muted-foreground">{product.accountable.department}</span>
//                         </div>
//                       </div>
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex justify-center">
//                       <Package className="h-6 w-6 text-blue-950" />
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     {editingIndex === index && editingProduct ? (
//                       <select
//                         value={editingProduct.type.status}
//                         onChange={(e) => handleEditChange("type.status", e.target.value)}
//                         className="w-full rounded border p-1"
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         <option value="InProgress">InProgress</option>
//                         <option value="Pending">Pending</option>
//                         <option value="Completed">Completed</option>
//                       </select>
//                     ) : (
//                       <Badge
//                         variant="outline"
//                         className="rounded-md border-amber-300 bg-amber-100 px-2 py-1 text-amber-800"
//                       >
//                         <span className="text-xs">• </span>
//                         {product.type.status}
//                       </Badge>
//                     )}
//                   </TableCell>
//                   <TableCell className="font-medium">
//                     {editingIndex === index && editingProduct ? (
//                       <input
//                         type="text"
//                         value={editingProduct.reference1}
//                         onChange={(e) => handleEditChange("reference1", e.target.value)}
//                         className="w-full rounded border p-1"
//                         onClick={(e) => e.stopPropagation()}
//                       />
//                     ) : (
//                       product.reference1
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     {editingIndex === index && editingProduct ? (
//                       <div className="flex items-center gap-2">
//                         <input
//                           type="text"
//                           value={editingProduct.reference2.etd}
//                           onChange={(e) => handleEditChange("reference2.etd", e.target.value)}
//                           className="w-full rounded border p-1"
//                           onClick={(e) => e.stopPropagation()}
//                         />
//                         <div className="flex gap-1">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation()
//                               saveEditing()
//                             }}
//                             className="rounded bg-green-100 p-1 hover:bg-green-200"
//                           >
//                             <Check className="h-4 w-4 text-green-600" />
//                           </button>
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation()
//                               cancelEditing()
//                             }}
//                             className="rounded bg-red-100 p-1 hover:bg-red-200"
//                           >
//                             <X className="h-4 w-4 text-red-600" />
//                           </button>
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="flex flex-col whitespace-nowrap">
//                         <span className="text-sm">ETD {product.reference2.etd} NAC</span>
//                         <span className="text-xs text-muted-foreground">{product.reference2.code}</span>
//                       </div>
//                     )}
//                   </TableCell>
//                 </TableRow>

//                 {/* Bottom drop indicator */}
//                 {dragOverRowId === `product-${index}` && dragOverPosition === "bottom" && (
//                   <tr>
//                     <td colSpan={6} className="p-0">
//                       <div className="row-drop-indicator"></div>
//                     </td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             ))
//           ) : (
//             // Show a message if no products exist
//             <TableRow>
//               <TableCell colSpan={6} className="py-4 text-center">
//                 No products found. Add a new product using the button below.
//               </TableCell>
//             </TableRow>
//           )}
//           {/* Add New Line Button Row */}
//           <TableRow className={cn("h-[72px] bg-purple-50")}>
//             <TableCell colSpan={5}></TableCell>
//             <TableCell colSpan={1} className="p-0">
//               <Popover open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//                 <PopoverTrigger asChild>
//                   <Button
//                     onClick={openAddDialog}
//                     className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-400 text-white hover:bg-green-500"
//                   >
//                     <Plus className="h-5 w-5" />
//                     Add New Line
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
//                   align="start"
//                 >
//                   <div className="flex items-center justify-between p-1 px-4">
//                     <h1>Add New line Information</h1>
//                     <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
//                   </div>
//                   <div className="grid gap-4 px-4 py-4">
//                     <div className="space-y-1">
//                       <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">
//                         Vendor
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.name}
//                         onValueChange={(value) => handleInputChange("name", value)}
//                       >
//                         <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                           <SelectValue placeholder="Select vendor" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="Guangzhou Textile, Ltd">Guangzhou Textile, Ltd</SelectItem>
//                           <SelectItem value="Shanghai Electronics Co.">Shanghai Electronics Co.</SelectItem>
//                           <SelectItem value="Shenzhen Tech Ltd">Shenzhen Tech Ltd</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="destinationCountry" className="text-sm font-medium text-[#012F53]">
//                         Destination Country
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.country}
//                         onValueChange={(value) => handleInputChange("country", value)}
//                       >
//                         <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                           <div className="flex items-center gap-2">
//                             <SelectValue placeholder="Select country" />
//                           </div>
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="USA">
//                             <div className="flex items-center gap-2">
//                               <span>🇺🇸</span>
//                               <span>United State</span>
//                             </div>
//                           </SelectItem>
//                           <SelectItem value="Canada">
//                             <div className="flex items-center gap-2">
//                               <span>🇨🇦</span>
//                               <span>Canada</span>
//                             </div>
//                           </SelectItem>
//                           <SelectItem value="United Kingdom">
//                             <div className="flex items-center gap-2">
//                               <span>🇬🇧</span>
//                               <span>United Kingdom</span>
//                             </div>
//                           </SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="brand" className="text-sm font-medium text-[#012F53]">
//                         Brand
//                       </Label>
//                       <input
//                         id="brand"
//                         type="text"
//                         value={newProduct.brand}
//                         onChange={(e) => handleInputChange("brand", e.target.value)}
//                         className="w-full rounded-lg border bg-white p-2"
//                         placeholder="Enter Brand"
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <div className="space-y-1">
//                         <Label htmlFor="originalSamples" className="text-sm font-medium text-[#012F53]">
//                           Original Samples Available
//                         </Label>
//                         <Select
//                           defaultValue={newProduct.originalSamples}
//                           onValueChange={(value) => handleInputChange("originalSamples", value)}
//                         >
//                           <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                             <SelectValue placeholder="Select" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="Yes">Yes</SelectItem>
//                             <SelectItem value="No">No</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                       <div className="space-y-1">
//                         <Label htmlFor="retailOrOnline" className="text-sm font-medium text-[#012F53]">
//                           Retail or Online
//                         </Label>
//                         <Select
//                           defaultValue={newProduct.retailOrOnline}
//                           onValueChange={(value) => handleInputChange("retailOrOnline", value)}
//                         >
//                           <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                             <SelectValue placeholder="Select" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value="Online">Online</SelectItem>
//                             <SelectItem value="Retail">Retail</SelectItem>
//                             <SelectItem value="Both">Both</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="accountable" className="text-sm font-medium text-[#012F53]">
//                         Accountable
//                       </Label>
//                       <input
//                         id="accountable"
//                         type="text"
//                         value={newProduct.accountable.name}
//                         onChange={(e) => handleInputChange("accountable.name", e.target.value)}
//                         className="w-full rounded-lg border bg-white p-2"
//                         placeholder="Person Name"
//                       />
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
//                         Status
//                       </Label>
//                       <Select
//                         defaultValue={newProduct.type.status}
//                         onValueChange={(value) => handleInputChange("type.status", value)}
//                       >
//                         <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                           <SelectValue placeholder="Select Status" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectItem value="InProgress">InProgress</SelectItem>
//                           <SelectItem value="Pending">Pending</SelectItem>
//                           <SelectItem value="Completed">Completed</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="reference1" className="text-right text-[#012F53]">
//                         Reference 1
//                       </Label>
//                       <div className="col-span-3">
//                         <input
//                           id="reference1"
//                           type="text"
//                           value={newProduct.reference1}
//                           onChange={(e) => handleInputChange("reference1", e.target.value)}
//                           className="w-full rounded-lg border p-2"
//                           placeholder="Enter Reference 1"
//                         />
//                       </div>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="reference2" className="text-right text-[#012F53]">
//                         Reference 2
//                       </Label>
//                       <div className="col-span-3">
//                         <input
//                           id="reference2"
//                           type="text"
//                           value={newProduct.reference2.code}
//                           onChange={(e) => handleInputChange("reference2", e.target.value)}
//                           className="w-full rounded-lg border p-2"
//                           placeholder="Enter Reference 2"
//                         />
//                       </div>
//                     </div>
//                     <div className="space-y-1">
//                       <Label htmlFor="etd" className="text-right text-[#012F53]">
//                         Deadline
//                       </Label>
//                       <div className="col-span-3">
//                         <input
//                           id="etd"
//                           type="text"
//                           value={newProduct.reference2.etd}
//                           onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
//                           className="w-full rounded-lg border p-2"
//                           placeholder="Enter Deadline"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                   <div className="flex justify-end">
//                     <div className="rounded-full bg-white p-1">
//                       <Button
//                         variant="outline"
//                         className="rounded-full border-none"
//                         onClick={() => setIsDialogOpen(false)}
//                       >
//                         Cancel
//                       </Button>
//                       <Button className="rounded-full" onClick={addNewProduct}>
//                         Save Changes
//                       </Button>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//             </TableCell>
//           </TableRow>
//         </TableBody>
//       </Table>
//     </div>
//   )
// }