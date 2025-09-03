// 'use client'
// import React, { useState } from 'react'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'
// import { Button } from '@/components/ui/button'
// import {
//   AudioLines,
//   ChevronDown,
//   ChevronRight,
//   Equal,
//   Filter,
//   Flag,
//   GripVertical,
//   MoreHorizontal,
//   PenSquare,
//   Plus,
//   Search,
//   Share2,
//   Table2,
//   Trash2,
//   X
// } from 'lucide-react'
// import MapImage3 from '@/assets/shipment/MapImage3.png'
// import Image from 'next/image'
// import ExportButton from '../Export'
// import ImportButton from '../Import'
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger
// } from '@/components/ui/popover'
// import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
// import { Label } from '@/components/ui/label'
// import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
// import onesvg from '@/assets/productDevelopment/oneDrive.svg'
// import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
// import { Checkbox } from '@/components/ui/checkbox'
// import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
// import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
// import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
// import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
// import BellNotificationPopover from '../BellNotification'

// export default function FiltersHeader() {
//   const [isPopoverOpen, setIsPopoverOpen] = useState(false)
//   const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
//   const [newColumnName, setNewColumnName] = useState('')
//   const [showAddInput, setShowAddInput] = useState(false)
//   const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
//   const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
//   const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
//     const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
//     const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
//   const [columns, setColumns] = useState([
//     // { id: "vendor-id", name: "Vendor ID", visible: true },
//     { id: 'CreatedBy', name: 'Created By', visible: true },
//     { id: 'Assigned', name: 'Assigned By', visible: true },
//     { id: 'Reference1', name: 'Reference 1', visible: true },
//     { id: 'Reference2', name: 'Reference 2', visible: true },
//     { id: 'TaskTyoe', name: 'Task Type', visible: true },
//     { id: 'CreatedAt', name: 'Created At', visible: true },
//     { id: 'Date', name: 'Due Date', visible: true },
//     { id: 'Priority', name: 'Priority', visible: true }
//   ])
//   const [activeFilters, setActiveFilters] = useState([
//     { id: 'REFERENCE1', name: 'REFERENCE 1' },
//     { id: 'REFERENCE2', name: 'REFERENCE 2' },
//     { id: 'CONTAINER', name: 'CONTAINER Nr' },
//     { id: 'STATUS', name: 'STATUS' }
//   ])
//   const [activeMaturityFilters, setMaturityFilters] = useState([
//       { id: 'one', name: OneSvg },
//       { id: 'mearsk', name: MearskSvg },
//       { id: 'cma', name: CmaSvg },
//       { id: 'cosco', name: CoscoSvg },
//       { id: 'kim', name: kimSvg }
//     ])

//   const toggleColumnVisibility = (columnId: string) => {
//     setColumns(
//       columns.map(col =>
//         col.id === columnId ? { ...col, visible: !col.visible } : col
//       )
//     )
//   }
//   const addNewColumn = () => {
//     if (newColumnName.trim()) {
//       const newColumn = {
//         id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
//         name: newColumnName,
//         visible: true
//       }
//       setColumns([...columns, newColumn])
//       setNewColumnName('')
//       setShowAddInput(false)
//     }
//   }
//   const removeColumn = (columnId: string) => {
//     setColumns(columns.filter(col => col.id !== columnId))
//   }
//   const removeFilter = (filterId: string) => {
//     setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
//   }

//   const clearAllFilters = () => {
//     setActiveFilters([])
//   }

//     const removeMaturotyFilter = (filterId: string) => {
//       setMaturityFilters(
//         activeMaturityFilters.filter(filter => filter.id !== filterId)
//       )
//     }

//     const clearAllMaturityFilters = () => {
//       setMaturityFilters([])
//     }
//   return (
//     <div>
//       <Image src={MapImage3} alt='Map' className='w-full rounded-3xl' />

//       <div className='sideBar mb-2 mt-4 w-full rounded-xl'>
//         {/* Header */}
//         <header className='element flex flex-col items-center justify-between gap-2 overflow-x-scroll p-4 sm:flex-row'>
//           <div className='flex flex-col items-center gap-4 sm:flex-row'>
//             <div className='relative flex items-center gap-2 whitespace-nowrap rounded-md bg-white p-2 px-3 text-sm text-muted-foreground'>
//               <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <span className='pl-5'>In Order - Dashboard</span>
//             </div>
//             <div className='relative'>
//               <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <input
//                 className='rounded-full p-2 pl-9'
//                 placeholder='Search by keyword'
//                 type='search'
//               />
//             </div>
//             <Select defaultValue='us'>
//               <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
//                 <SelectValue></SelectValue>
//               </SelectTrigger>
//               <SelectContent className='productdevelopmentpopup'>
//                 <SelectItem value='us'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-3 w-4 fill-current' />
//                     United State
//                   </div>
//                 </SelectItem>
//                 <SelectItem value='ch'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-3 w-4 fill-current' />
//                     China
//                   </div>
//                 </SelectItem>
//                 <SelectItem value='ca'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-3 w-4 fill-current' />
//                     Canada
//                   </div>
//                 </SelectItem>
//                 <SelectItem value='gr'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-3 w-4 fill-current' />
//                     Germany
//                   </div>
//                 </SelectItem>
//                 <SelectItem value='uk'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-3 w-4 fill-current' />
//                     United Kingdom
//                   </div>
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//           <div className='flex flex-col items-center gap-1 sm:flex-row'>
//             <div className='flex gap-1'>
//               {/* <Button size='icon' variant='outline'>
//                 <Bell className='h-5 w-5' />
//               </Button> */}
//               <BellNotificationPopover/>
//               <Select defaultValue='100'>
//                 <SelectTrigger className='w-[130px]'>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent className='productdevelopmentpopup'>
//                   <SelectItem value='50'>50 Per Page</SelectItem>
//                   <SelectItem value='100'>100 Per Page</SelectItem>
//                   <SelectItem value='200'>200 Per Page</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select defaultValue='1'>
//                 <SelectTrigger className='w-[100px]'>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent className='productdevelopmentpopup'>
//                   <SelectItem value='1'>1 Page</SelectItem>
//                   <SelectItem value='2'>2 Page</SelectItem>
//                   <SelectItem value='3'>3 Page</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className='flex gap-1'>
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     <Filter className='mr-2 h-4 w-4' />
//                     Filter
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Advanced Filters</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-600'
//                       >
//                         + Add More Filters
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       {/* Filter By Name */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select Type
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>
//                               Supplier Name 1
//                             </SelectItem>
//                             <SelectItem value='name2'>
//                               Supplier Name 2
//                             </SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Reference 1
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Reference 1'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Reference 2
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Reference 2'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           CONTAINER Nr
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter CONTAINER Nr'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           BL NUMBER
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter BL NUMBER'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           STATUS
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter STATUS'
//                         />
//                       </div>

//                       {/* Active Filters */}
//                       {activeFilters.length > 0 && (
//                         <div className='border-t border-gray-300 pt-1'>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mb-4 h-1 w-full text-gray-800'
//                           />
//                           <Label className='mb-3 block text-sm font-medium'>
//                             Active Filters
//                           </Label>
//                           <div className='flex flex-wrap gap-2'>
//                             {activeFilters.map(filter => (
//                               <div
//                                 key={filter.id}
//                                 className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
//                               >
//                                 <span>{filter.name}</span>
//                                 <Button
//                                   variant='ghost'
//                                   size='icon'
//                                   className='h-4 w-4 rounded-full hover:bg-blue-200'
//                                   onClick={() => removeFilter(filter.id)}
//                                 >
//                                   <X className='h-3 w-3' />
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mt-4 h-1 w-full text-gray-800'
//                           />
//                         </div>
//                       )}

//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-between pt-6'>
//                         <Button
//                           variant='link'
//                           className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
//                           onClick={clearAllFilters}
//                         >
//                           <Trash2 className='h-4 w-4' />
//                           Clear All Filters
//                         </Button>
//                         <Button className='sideBar rounded-lg px-6 py-2 text-white'>
//                           Apply Filters
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//               <Popover
//                 open={isSharePopoverOpen}
//                 onOpenChange={setIsSharePopoverOpen}
//               >
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     <Share2 className='mr-2 h-4 w-4' />
//                     share
//                     {/* <ChevronDown className='h-4 w-4' /> */}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
//                   align='end'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Share Drive Links</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsSharePopoverOpen(false)}
//                       >
//                         <X />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       {/* Filter By Name */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select Drive
//                         </Label>
//                         <Select defaultValue='google'>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue>
//                               {/* <div className='flex items-center gap-2'>
//                                           <Flag className='h-4 w-4 fill-current' />
//                                           United State
//                                         </div> */}
//                             </SelectValue>
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='google'>
//                               <div className='flex items-center gap-2'>
//                                 {/* <Flag className='h-4 w-4 fill-current' /> */}
//                                 <Image
//                                   src={googlesvg}
//                                   alt=''
//                                   className='h-4 w-4'
//                                 />
//                                 Google Drive
//                               </div>
//                             </SelectItem>
//                             <SelectItem value='one'>
//                               <div className='flex items-center gap-2'>
//                                 <Image
//                                   src={onesvg}
//                                   alt=''
//                                   className='h-4 w-4'
//                                 />
//                                 One Drive
//                               </div>
//                             </SelectItem>
//                             <SelectItem value='drop'>
//                               <div className='flex items-center gap-2'>
//                                 <Image
//                                   src={dropboxsvg}
//                                   alt=''
//                                   className='h-4 w-4'
//                                 />
//                                 Dropbox
//                               </div>
//                             </SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       <Image
//                         src={HorizrontalLine}
//                         alt=''
//                         className='h-1 w-full text-gray-800'
//                       />

//                       {/* Action Buttons */}
//                       <div
//                         className='flex items-center justify-end gap-2 pt-2'
//                         onClick={() => setIsSharePopoverOpen(false)}
//                       >
//                         <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
//                           Save & Continue
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//               <Popover open={isMenuPopoverOpen} onOpenChange={setIsMenuPopoverOpen}>
//             <PopoverTrigger asChild>
//               <Button variant='outline'>
//                 <MoreHorizontal className='h-4 w-4' />
//               </Button>
//             </PopoverTrigger>
//             <PopoverContent
//               className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
//               align='end'
//             >
//               <div className='p-4'>
//                 <div className='mb-6 flex items-center justify-between'>
//                   <h3 className='font-semibold'>Customize</h3>
//                   <Button
//                     variant='link'
//                     className='h-auto p-0 text-sm text-blue-950'
//                     onClick={() => setIsMenuPopoverOpen(false)}
//                   >
//                     <X />
//                   </Button>
//                 </div>

//                 <div className='space-y-4'>
//                   {/* Filter By Name */}
//                   <div>
//                     <Label className='mb-2 block text-sm font-medium'>
//                       TITLE
//                     </Label>
//                     <input
//                       className='w-full rounded-lg bg-gray-100 p-2 pl-4'
//                       placeholder='My Reminders'
//                     />
//                   </div>
//                   <div>
//                     <Label className='mb-2 block text-sm font-bold'>
//                       SHOW TAB
//                     </Label>
//                     {[
//                       'By Events',
//                       'With Dates',
//                       'Assigned by Me',
//                       'By Type',
//                       'By Location',
//                       'By REFERENCE 1',
//                       'By REFERENCE 2'
//                     ].map((val, index) => (
//                       <div key={index} className='flex items-center gap-2'>
//                         <Equal className='h-4 w-4' />
//                         <Checkbox className='h-4 w-4' title='By Events' />
//                         <Label className='text-sm'>{val}</Label>
//                       </div>
//                     ))}
//                   </div>
//                   <div>
//                     <Label className='mb-2 block text-sm font-bold'>
//                       SHOW BY REFERENCES
//                     </Label>
//                     {['By Material', 'By CONTAINER Nr', 'By BL NUMBER'].map(
//                       (val, index) => (
//                         <div key={index} className='flex items-center gap-2'>
//                           <Equal className='h-4 w-4' />
//                           <Checkbox className='h-4 w-4' title='By Events' />
//                           <Label className='text-sm'>{val}</Label>
//                         </div>
//                       )
//                     )}
//                   </div>
//                   <div>
//                     <Label className='mb-2 block text-sm font-bold'>
//                       SHOW BY Columns
//                     </Label>
//                     {[
//                       'By ETD/POL',
//                       'By ETA/POD',
//                       'By RECIPIENT',
//                       'By CARRIER'
//                     ].map((val, index) => (
//                       <div key={index} className='flex items-center gap-2'>
//                         <Equal className='h-4 w-4' />
//                         <Checkbox className='h-4 w-4' title='By Events' />
//                         <Label className='text-sm'>{val}</Label>
//                       </div>
//                     ))}
//                   </div>

//                   <Image
//                     src={HorizrontalLine}
//                     alt=''
//                     className='h-1 w-full text-gray-800'
//                   />

//                   {/* Action Buttons */}
//                   <div className='flex items-center justify-end pt-0'>
//                     <Button
//                       className='sideBar w-full rounded-full px-4 py-2 text-white'
//                       onClick={() => setIsMenuPopoverOpen(false)}
//                     >
//                       Save & Continue
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </PopoverContent>
//           </Popover>
//             </div>
//           </div>
//         </header>

//         {/* Toolbar */}
//         <div className='element flex flex-col items-center justify-between overflow-x-scroll border-b p-4 sm:flex-row'>
//           <div className='flex w-full flex-col items-center gap-4 sm:flex-row'>
//             <Popover
//               open={isColumnPopoverOpen}
//               onOpenChange={setIsColumnPopoverOpen}
//             >
//               <PopoverTrigger asChild>
//                 <Button variant='outline' className='gap-2'>
//                   <Table2 className='h-4 w-4' />
//                   Select Columns
//                 </Button>
//               </PopoverTrigger>
//               <PopoverContent
//                 className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
//                 align='start'
//               >
//                 <div className='p-4'>
//                   <div className='mb-4 flex items-center justify-between'>
//                     <h3 className='font-semibold'>Displayed columns</h3>
//                     <Button
//                       variant='ghost'
//                       size='icon'
//                       className='h-6 w-6 rounded-full'
//                       onClick={() => setIsColumnPopoverOpen(false)}
//                     >
//                       <X className='h-4 w-4 text-[#012F53]' />
//                     </Button>
//                   </div>

//                   <div className='space-y-2'>
//                     {columns.map(column => (
//                       <div key={column.id}>
//                         <Image
//                           src={HorizrontalLine}
//                           alt=''
//                           className='mb-1 h-1 w-full text-gray-800'
//                         />
//                         <div
//                           key={column.id}
//                           className={
//                             `flex cursor-pointer items-center space-x-3 rounded bg-transparent p-1`
//                             // ${column.visible ? "bg-white" : "bg-gray-300  opacity-60"}
//                           }
//                           onClick={() => toggleColumnVisibility(column.id)}
//                         >
//                           <GripVertical className='h-4 w-4' />
//                           <Label
//                             className={`flex-1 cursor-pointer text-sm font-medium ${
//                               column.visible
//                                 ? 'text-[#012F53]'
//                                 : 'text-gray-500'
//                             }`}
//                           >
//                             {column.name}
//                           </Label>
//                           <Button
//                             variant='ghost'
//                             size='icon'
//                             className='h-6 w-6 hover:bg-red-100'
//                             onClick={e => {
//                               e.stopPropagation()
//                               removeColumn(column.id)
//                             }}
//                           >
//                             <X className='h-3 w-3 text-[#012F53]' />
//                           </Button>
//                         </div>
//                       </div>
//                     ))}

//                     <div className='pt-2'>
//                       {showAddInput ? (
//                         <div className='flex gap-3'>
//                           <input
//                             value={newColumnName}
//                             onChange={e => setNewColumnName(e.target.value)}
//                             placeholder='Enter column name'
//                             className='rounded-md bg-white px-2 text-sm'
//                             // onKeyPress={(e) => e.key === "Enter" && addNewColumn()}
//                           />
//                           <Button
//                             size='sm'
//                             onClick={addNewColumn}
//                             disabled={!newColumnName.trim()}
//                           >
//                             <Plus className='h-3 w-3' />
//                           </Button>
//                           <Button
//                             size='sm'
//                             variant='outline'
//                             onClick={() => {
//                               setShowAddInput(false)
//                               setNewColumnName('')
//                             }}
//                           >
//                             <X className='h-3 w-3' />
//                           </Button>
//                         </div>
//                       ) : (
//                         <Button
//                           variant='outline'
//                           className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
//                           onClick={() => setShowAddInput(true)}
//                         >
//                           <div className='flex items-center gap-2'>
//                             <Plus className='h-4 w-4' />
//                             <span>Add column</span>
//                           </div>
//                           <ChevronRight className='h-4 w-4' />
//                         </Button>
//                       )}
//                     </div>

//                     <div className='flex justify-end gap-1 pt-6'>
//                       <Button
//                         // variant="outline"
//                         size='sm'
//                         className='rounded-full border-gray-300 bg-transparent px-6 py-2 text-gray-700 hover:shadow-none'
//                         onClick={() => setIsColumnPopoverOpen(false)}
//                       >
//                         Cancel
//                       </Button>
//                       <Button
//                         size='sm'
//                         className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
//                         onClick={() => setIsColumnPopoverOpen(false)}
//                       >
//                         Apply Filter
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </PopoverContent>
//             </Popover>

//             <div className='flex flex-col gap-1 sm:flex-row'>
//               {/* <div className='relative'>
//                 <Edit className='absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//                 <Button variant='outline' className='pl-8'>
//                   Add Order
//                 </Button>
//               </div> */}
//               <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     <PenSquare className='mr-1 h-4 w-4' />
//                     Add Task
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Add Task</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsPopoverOpen(false)}
//                       >
//                         <X className='h-4 w-4' />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       {/* Filter By Name */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Created By
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Created By'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Assigned To
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Assigned To'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Reference 1
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Reference 1'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Reference 2
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Reference 2'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Task Type
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Task Type'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Created At
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Created At'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Due Date
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Due Date'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Priority
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter Priority'
//                         />
//                       </div>
//                       <Image
//                         src={HorizrontalLine}
//                         alt=''
//                         className='h-1 w-full text-gray-800'
//                       />
//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-between pt-0'>
//                         <Button
//                           className='sideBar w-full rounded-lg px-6 py-2 text-white'
//                           onClick={() => setIsPopoverOpen(false)}
//                         >
//                           Save & Continue
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//               <Popover
//                 open={isCarrierPopoverOpen}
//                 onOpenChange={setIsCarrierPopoverOpen}
//               >
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     {/* <Filter className="mr-2 h-4 w-4" /> */}
//                     Filter By Carrier
//                     <ChevronDown className='h-4 w-4' />
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Filter By Carrier</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsCarrierPopoverOpen(false)}
//                       >
//                         <X />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       {/* Filter By Name */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select CARRIER
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             {activeMaturityFilters.map((item, index) => (
//                               <SelectItem key={index} value={item.id}>
//                                 <Image src={item.name} alt='img' />
//                               </SelectItem>
//                             ))}
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       {/* Active Filters */}
//                       {activeMaturityFilters.length > 0 && (
//                         <div className='border-t border-gray-300 pt-1'>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mb-4 h-1 w-full text-gray-800'
//                           />
//                           <Label className='mb-3 block text-sm font-medium'>
//                             Active Filters
//                           </Label>
//                           <div className='flex flex-wrap gap-2'>
//                             {activeMaturityFilters.map(filter => (
//                               <div
//                                 key={filter.id}
//                                 className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
//                               >
//                                 <span>
//                                   <Image src={filter.name} alt='' />
//                                 </span>
//                                 <Button
//                                   variant='ghost'
//                                   size='icon'
//                                   className='h-4 w-4 rounded-full hover:bg-blue-200'
//                                   onClick={() =>
//                                     removeMaturotyFilter(filter.id)
//                                   }
//                                 >
//                                   <X className='h-3 w-3' />
//                                 </Button>
//                               </div>
//                             ))}
//                           </div>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mt-4 h-1 w-full text-gray-800'
//                           />
//                         </div>
//                       )}

//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-between pt-6'>
//                         <Button
//                           variant='link'
//                           className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
//                           onClick={clearAllMaturityFilters}
//                         >
//                           <Trash2 className='h-4 w-4' />
//                           Clear All Filters
//                         </Button>
//                         <Button
//                           className='sideBar rounded-lg px-6 py-2 text-white'
//                           onClick={() => setIsCarrierPopoverOpen(false)}
//                         >
//                           Apply Filters
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//               <Popover
//                 open={isETAPopoverOpen}
//                 onOpenChange={setIsETAPopoverOpen}
//               >
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     {/* <Filter className="mr-2 h-4 w-4" /> */}
//                     Filter by ETA
//                     <ChevronDown className='h-4 w-4' />
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Filter by ETA</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsETAPopoverOpen(false)}
//                       >
//                         <X />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       <div className='flex justify-between'>
//                         <div>
//                           <Label className='mb-2 block text-sm font-medium'>
//                             Sender
//                           </Label>
//                           <Select defaultValue='us'>
//                             <SelectTrigger className='rounded-lg bg-white'>
//                               <SelectValue></SelectValue>
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value='us'>
//                                 <div className='flex items-center gap-2'>
//                                   DE, Frankfurt
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='uk'>
//                                 <div className='flex items-center gap-2'>
//                                   NL, Rotterdam
//                                 </div>
//                               </SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div>
//                           <Label className='mb-2 block text-sm font-medium'>
//                             Recipient
//                           </Label>
//                           <Select defaultValue='us'>
//                             <SelectTrigger className='rounded-lg bg-white'>
//                               <SelectValue></SelectValue>
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value='us'>
//                                 <div className='flex items-center gap-2'>
//                                   NL, Rotterdam
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='ch'>
//                                 <div className='flex items-center gap-2'>
//                                   DE, Frankfurt
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='uk'>
//                                 <div className='flex items-center gap-2'>
//                                   United Kingdom
//                                 </div>
//                               </SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>

//                       {/* Active Filters */}
//                       {activeMaturityFilters.length > 0 && (
//                         <div className='border-t border-gray-300 pt-1'>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mt-4 h-1 w-full text-gray-800'
//                           />
//                         </div>
//                       )}

//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-between pt-6'>
//                         <Button
//                           variant='link'
//                           className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
//                           onClick={clearAllMaturityFilters}
//                         >
//                           <Trash2 className='h-4 w-4' />
//                           Clear All Filters
//                         </Button>
//                         <Button
//                           className='sideBar rounded-lg px-6 py-2 text-white'
//                           onClick={() => setIsETAPopoverOpen(false)}
//                         >
//                           Apply Filters
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//               <Popover
//                 open={isPODPopoverOpen}
//                 onOpenChange={setIsPODPopoverOpen}
//               >
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     {/* <Filter className="mr-2 h-4 w-4" /> */}
//                     Filter by POD
//                     <ChevronDown className='h-4 w-4' />
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Filter by POD</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsPODPopoverOpen(false)}
//                       >
//                         <X />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       <div className='flex justify-between'>
//                         <div>
//                           <Label className='mb-2 block text-sm font-medium'>
//                             Sender
//                           </Label>
//                           <Select defaultValue='us'>
//                             <SelectTrigger className='rounded-lg bg-white'>
//                               <SelectValue></SelectValue>
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value='us'>
//                                 <div className='flex items-center gap-2'>
//                                   DE, Frankfurt
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='uk'>
//                                 <div className='flex items-center gap-2'>
//                                   NL, Rotterdam
//                                 </div>
//                               </SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div>
//                           <Label className='mb-2 block text-sm font-medium'>
//                             Recipient
//                           </Label>
//                           <Select defaultValue='us'>
//                             <SelectTrigger className='rounded-lg bg-white'>
//                               <SelectValue></SelectValue>
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value='us'>
//                                 <div className='flex items-center gap-2'>
//                                   NL, Rotterdam
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='ch'>
//                                 <div className='flex items-center gap-2'>
//                                   DE, Frankfurt
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value='uk'>
//                                 <div className='flex items-center gap-2'>
//                                   United Kingdom
//                                 </div>
//                               </SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>

//                       {/* Active Filters */}
//                       {activeMaturityFilters.length > 0 && (
//                         <div className='border-t border-gray-300 pt-1'>
//                           <Image
//                             src={HorizrontalLine}
//                             alt=''
//                             className='mt-4 h-1 w-full text-gray-800'
//                           />
//                         </div>
//                       )}

//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-between pt-6'>
//                         <Button
//                           variant='link'
//                           className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
//                           onClick={clearAllMaturityFilters}
//                         >
//                           <Trash2 className='h-4 w-4' />
//                           Clear All Filters
//                         </Button>
//                         <Button
//                           className='sideBar rounded-lg px-6 py-2 text-white'
//                           onClick={() => setIsPODPopoverOpen(false)}
//                         >
//                           Apply Filters
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>

//               <Select>
//               <SelectTrigger className='w-[150px] bg-white'>
//                 <SelectValue placeholder='Filter By Priority' />
//               </SelectTrigger>
//               <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
//                 <SelectItem value='cat1'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-4 w-4 fill-current text-[#19A600]' /> Low
//                   </div>{' '}
//                 </SelectItem>
//                 <SelectItem value='cat2'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-4 w-4 fill-current text-[#D97E00]' />{' '}
//                     Medium
//                   </div>
//                 </SelectItem>
//                 <SelectItem value='cat3'>
//                   <div className='flex items-center gap-2'>
//                     <Flag className='h-4 w-4 fill-current text-[#BD0000]' />{' '}
//                     High
//                   </div>
//                 </SelectItem>
//               </SelectContent>
//             </Select>
//             </div>

//             <div className='flex gap-2 md:ml-auto'>
//               <ImportButton />
//               <ExportButton />
//               {/* <Button className='importExportBtn text-blue-900 hover:bg-[#E8F5E9]/90'>
//                 <FileDown className='mr-2 h-4 w-4' />
//                 Import
//               </Button>
//               <Button className='importExportBtn text-blue-900 hover:bg-[#E8F5E9]/90'>
//                 <FileUp className='mr-2 h-4 w-4' />
//                 Export
//               </Button> */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

'use client'

import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import {
  AudioLines,
  ChevronDown,
  ChevronRight,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  PenSquare,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import ExportButton from '../Export'
import ImportButton from '../Import'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'
import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import BellNotificationPopover from '../BellNotification'
import { useTaskFilter } from '@/contexts/TaskFilterContext'
import { TaskSummary } from '@/store/modules/task/types'

export default function FiltersHeader() {
  const { filterState, updateFilter, clearAllFilters, addTask, filteredTasks } =
    useTaskFilter()
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isPriorityPopoverOpen, setIsPriorityPopoverOpen] = useState(false)

  const [newTask, setNewTask] = useState({
    createdBy: '',
    createdByDept: '',
    assignedTo: '',
    reference1: '',
    reference2: '',
    taskType: '',
    createdAt: '',
    dueDate: '',
    priority: 'P1' as 'P1' | 'P2' | 'P3',
    title: '',
    description: ''
  })

  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: 'one', name: OneSvg },
    { id: 'mearsk', name: MearskSvg },
    { id: 'cma', name: CmaSvg },
    { id: 'cosco', name: CoscoSvg },
    { id: 'kim', name: kimSvg }
  ])

  const toggleColumnVisibility = (columnId: string) => {
    const updatedColumns = filterState.columns.map(col =>
      col.id === columnId ? { ...col, visible: !col.visible } : col
    )
    updateFilter('columns', updatedColumns)
  }

  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
        name: newColumnName,
        visible: true
      }
      updateFilter('columns', [...filterState.columns, newColumn])
      setNewColumnName('')
      setShowAddInput(false)
    }
  }

  const removeColumn = (columnId: string) => {
    const updatedColumns = filterState.columns.filter(
      col => col.id !== columnId
    )
    updateFilter('columns', updatedColumns)
  }

  const removeFilter = (filterId: string) => {
    const updatedFilters = filterState.activeFilters.filter(
      filter => filter.id !== filterId
    )
    updateFilter('activeFilters', updatedFilters)
  }

  const removeMaturotyFilter = (filterId: string) => {
    setMaturityFilters(
      activeMaturityFilters.filter(filter => filter.id !== filterId)
    )
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const handleAddTask = () => {
    if (newTask.createdBy && newTask.assignedTo && newTask.reference1) {
      const task: TaskSummary = {
        _id: Date.now().toString(), // optional
        title: newTask.title || 'Untitled Task',
        description: newTask.description || 'No description',
        status: 'Open', // or map from newTask
        priority:
          (newTask.priority?.toLowerCase() as 'p1' | 'p2' | 'p3') || 'p3',

        assignedBy: {
          _id: 'assignedBy_' + Date.now(),
          name: newTask.createdBy,
          avatar: '/placeholder.svg',
          department: newTask.createdByDept || 'Ocean Electronic',
          email: ''
        },

        assignedTo: {
          _id: 'assignedTo_' + Date.now(),
          name: newTask.assignedTo,
          avatar: '/placeholder.svg',
          email: ''
        },

        reference1: newTask.reference1,
        reference2: newTask.reference2 || 'N/A',
        type: newTask.taskType + ' Productions' || 'General Productions',
        createdAt: newTask.createdAt || new Date().toISOString(),
        dueDate: newTask.dueDate || 'TBD',
        orderNumber: newTask.reference1,
        supplier: 'Van Merksteijn',
        purchaseOrder: newTask.reference2 || 'N/A',

        buyer: {
          name: 'Zigmunt',
          department: 'Einkmarket'
        },

        relatedOrder: newTask.reference1 || 'N/A'
      }
      addTask(task)
      setNewTask({
        createdBy: '',
        createdByDept: '',
        assignedTo: '',
        reference1: '',
        reference2: '',
        taskType: '',
        createdAt: '',
        dueDate: '',
        priority: 'P1',
        title: '',
        description: ''
      })
      setIsPopoverOpen(false)
    }
  }

  const applyFilters = () => {
    setIsCarrierPopoverOpen(false)
    setIsETAPopoverOpen(false)
    setIsPODPopoverOpen(false)
    setIsPriorityPopoverOpen(false)
  }
  const taskHeaders: Array<{ key: keyof TaskSummary; label: string }> = [
      { key: '_id', label: '_id' },
      { key: 'title', label: 'Title' },
      { key: 'description', label: 'Description' },
      { key: 'status', label: 'Status' },
      { key: 'priority', label: 'Priority' },
      { key: 'assignedTo', label: 'Assigned To' },
      { key: 'assignedBy', label: 'Assigned By' },
      { key: 'reference1', label: 'Reference 1' },
      { key: 'reference2', label: 'Reference 2' },
      { key: 'orderNumber', label: 'Order Number' },
      { key: 'purchaseOrder', label: 'Purchase Order' },
      { key: 'type', label: 'Type' },
      { key: 'createdAt', label: 'Created At' },
      { key: 'dueDate', label: 'Due Date' },
      { key: 'relatedOrder', label: 'Related Order' },
    ]

  return (
    <div>
      {/* <Image
        src={MapImage3 || '/placeholder.svg'}
        alt='Map'
        className='w-full rounded-3xl'
      /> */}
      <Image
        src={MapImage3}
        alt='Map'
        width={1200}
        height={600}
        quality={75}
        priority
        placeholder='blur'
        blurDataURL='/placeholder.svg'
        className='w-full rounded-3xl'
      />
      <div className='sideBar mt-4 space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        {/* Header */}
        <header className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          {/* Left Section - Main Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            {/* First Group */}
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:min-w-[160px] sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[6400px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0 text-muted-foreground' />
                <span className='truncate'>In Order - Dashboard</span>
              </Button>
              <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
                <Search
                  aria-label='search'
                  className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground'
                />
                <input
                  className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                  placeholder='Search by keyword'
                  type='search'
                  value={filterState.searchKeyword}
                  onChange={e => updateFilter('searchKeyword', e.target.value)}
                />
              </div>
              <Select
                value={filterState.country}
                onValueChange={value => updateFilter('country', value)}
              >
                <SelectTrigger className='h-10 w-full rounded-3xl bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[130px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectItem>
                  <SelectItem value='ch'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      China
                    </div>
                  </SelectItem>
                  <SelectItem value='ca'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      Canada
                    </div>
                  </SelectItem>
                  <SelectItem value='gr'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      Germany
                    </div>
                  </SelectItem>
                  <SelectItem value='uk'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United Kingdom
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* Right Section - Action Controls */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:ml-auto sm:flex-shrink-0 min-[640px]:flex-row'>
            <div className='flex gap-2 overflow-x-auto'>
              <div className='h-10 w-10 flex-shrink-0'>
                <BellNotificationPopover />
              </div>
              <Select defaultValue='100'>
                <SelectTrigger
                  aria-label='select pages'
                  className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[120px]'
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1'>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[100px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='1'>1 Page</SelectItem>
                  <SelectItem value='2'>2 Page</SelectItem>
                  <SelectItem value='3'>3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-2 overflow-x-auto'>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    aria-label='Filter Tasks'
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Filter className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Filter</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Advanced Filters</h3>
                      <Button
                        aria-label='add more filters'
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-600'
                      >
                        + Add More Filters
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Type
                        </Label>
                        <Select
                          value={filterState.selectType}
                          onValueChange={value =>
                            updateFilter('selectType', value)
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='quantity'>
                              Quantity approval
                            </SelectItem>
                            <SelectItem value='landing'>
                              Landing approval
                            </SelectItem>
                            <SelectItem value='inspection'>
                              Inspection approval
                            </SelectItem>
                            <SelectItem value='delivery'>
                              Delivery approval
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={filterState.reference1}
                          onChange={e =>
                            updateFilter('reference1', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                          value={filterState.reference2}
                          onChange={e =>
                            updateFilter('reference2', e.target.value)
                          }
                        />
                      </div>
                      {/* <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          CONTAINER Nr
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter CONTAINER Nr'
                          value={filterState.containerNr}
                          onChange={e =>
                            updateFilter('containerNr', e.target.value)
                          }
                        />
                      </div> */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          BL NUMBER
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BL NUMBER'
                          value={filterState.blNumber}
                          onChange={e =>
                            updateFilter('blNumber', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          STATUS
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter STATUS'
                          value={filterState.status}
                          onChange={e => updateFilter('status', e.target.value)}
                        />
                      </div>
                      {filterState.activeFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='mb-4 h-1 w-full rounded bg-gray-300' />
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {filterState.activeFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  aria-label='Remove Filter'
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeFilter(filter.id)}
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300' />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          aria-label='Clear All Filters'
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          aria-label='apply filters'
                          className='sideBar rounded-lg px-6 py-2 text-white'
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isSharePopoverOpen}
                onOpenChange={setIsSharePopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    aria-label='Share Drive Links'
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Share2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Share</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Share Drive Links</h3>
                      <Button
                        aria-label='share drive links'
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Drive
                        </Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={googlesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={onesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={dropboxsvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300' />
                      <div className='flex items-center justify-end gap-2 pt-2'>
                        <Button
                          aria-label='save and continue'
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsSharePopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isMenuPopoverOpen}
                onOpenChange={setIsMenuPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-10 flex-shrink-0 bg-white'
                  >
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Customize</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsMenuPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          TITLE
                        </Label>
                        <input
                          className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                          placeholder='My Reminders'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW TAB
                        </Label>
                        {[
                          'By Events',
                          'With Dates',
                          'Assigned by Me',
                          'By Type',
                          'By Location',
                          'By REFERENCE 1',
                          'By REFERENCE 2'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY REFERENCES
                        </Label>
                        {['By Material', 'By CONTAINER Nr', 'By BL NUMBER'].map(
                          (val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY Columns
                        </Label>
                        {[
                          'By ETD/POL',
                          'By ETA/POD',
                          'By RECIPIENT',
                          'By CARRIER'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300' />
                      <div className='flex items-center justify-end pt-0'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsMenuPopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </header>
        {/* Toolbar */}
        <div className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between'>
          {/* Left Section */}
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Popover
                open={isColumnPopoverOpen}
                onOpenChange={setIsColumnPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <Table2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Select Columns</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='start'
                >
                  <div className='p-4'>
                    <div className='mb-4 flex items-center justify-between'>
                      <h3 className='font-semibold'>Displayed columns</h3>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='h-6 w-6 rounded-full'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        <X className='h-4 w-4 text-[#012F53]' />
                      </Button>
                    </div>
                    <div className='space-y-2'>
                      {filterState.columns.map(column => (
                        <div key={column.id}>
                          <div className='mb-1 h-1 w-full rounded bg-gray-300' />
                          <div
                            className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                            onClick={() => toggleColumnVisibility(column.id)}
                          >
                            <GripVertical className='h-4 w-4' />
                            <Label
                              className={`flex-1 cursor-pointer text-sm font-medium ${column.visible ? 'text-[#012F53]' : 'text-gray-500'}`}
                            >
                              {column.name}
                            </Label>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-6 w-6 hover:bg-red-100'
                              onClick={e => {
                                e.stopPropagation()
                                removeColumn(column.id)
                              }}
                            >
                              <X className='h-3 w-3 text-[#012F53]' />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <div className='pt-2'>
                        {showAddInput ? (
                          <div className='flex gap-3'>
                            <input
                              value={newColumnName}
                              onChange={e => setNewColumnName(e.target.value)}
                              placeholder='Enter column name'
                              className='rounded-md bg-white px-2 text-sm'
                            />
                            <Button
                              size='sm'
                              onClick={addNewColumn}
                              disabled={!newColumnName.trim()}
                            >
                              <Plus className='h-3 w-3' />
                            </Button>
                            <Button
                              size='sm'
                              variant='outline'
                              onClick={() => {
                                setShowAddInput(false)
                                setNewColumnName('')
                              }}
                            >
                              <X className='h-3 w-3' />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant='outline'
                            className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
                            onClick={() => setShowAddInput(true)}
                          >
                            <div className='flex items-center gap-2'>
                              <Plus className='h-4 w-4' />
                              <span>Add column</span>
                            </div>
                            <ChevronRight className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                      <div className='flex justify-end gap-1 pt-6'>
                        <Button
                          size='sm'
                          className='rounded-full border-gray-300 bg-white px-6 py-2 text-gray-700 hover:shadow-none'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size='sm'
                          className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Apply Filter
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:min-w-[140px] min-[640px]:w-auto min-[640px]:min-w-[120px] xl:flex-shrink xl:flex-grow-0'
                  >
                    <PenSquare className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Add Task</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Add Task</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        <X className='h-4 w-4' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created By
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Created By'
                          value={newTask.createdBy}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              createdBy: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Department
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Department'
                          value={newTask.createdByDept}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              createdByDept: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Assigned To
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Assigned To'
                          value={newTask.assignedTo}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              assignedTo: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 1
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 1'
                          value={newTask.reference1}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              reference1: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Reference 2
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Reference 2'
                          value={newTask.reference2}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              reference2: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Task Type
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Task Type'
                          value={newTask.taskType}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              taskType: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Created At
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Created At'
                          value={newTask.createdAt}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              createdAt: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Due Date
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter Due Date'
                          value={newTask.dueDate}
                          onChange={e =>
                            setNewTask(prev => ({
                              ...prev,
                              dueDate: e.target.value
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Priority
                        </Label>
                        <Select
                          value={newTask.priority}
                          onValueChange={(value: 'P1' | 'P2' | 'P3') =>
                            setNewTask(prev => ({ ...prev, priority: value }))
                          }
                        >
                          <SelectTrigger className='w-full rounded-lg bg-white'>
                            <SelectValue placeholder='Select Priority' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='P1'>P1 - High</SelectItem>
                            <SelectItem value='P2'>P2 - Medium</SelectItem>
                            <SelectItem value='P3'>P3 - Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className='h-1 w-full rounded bg-gray-300' />
                      <div className='flex items-center justify-between pt-0'>
                        <Button
                          className='sideBar w-full rounded-lg px-6 py-2 text-white'
                          onClick={handleAddTask}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isCarrierPopoverOpen}
                onOpenChange={setIsCarrierPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    aria-label='Filter By Carrier'
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Carrier</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter By Carrier</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsCarrierPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select CARRIER
                        </Label>
                        <Select
                          value={filterState.carrier}
                          onValueChange={value =>
                            updateFilter('carrier', value)
                          }
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            {activeMaturityFilters.map((item, index) => (
                              <SelectItem key={index} value={item.id}>
                                <Image
                                  src={item.name || '/placeholder.svg'}
                                  alt='img'
                                />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='mb-4 h-1 w-full rounded bg-gray-300' />
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeMaturityFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>
                                  <Image
                                    src={filter.name || '/placeholder.svg'}
                                    alt=''
                                  />
                                </span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() =>
                                    removeMaturotyFilter(filter.id)
                                  }
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300' />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isETAPopoverOpen}
                onOpenChange={setIsETAPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by ETA</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter by ETA</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsETAPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select
                            value={filterState.etaSender}
                            onValueChange={value =>
                              updateFilter('etaSender', value)
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='frankfurt'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='rotterdam'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select
                            value={filterState.etaRecipient}
                            onValueChange={value =>
                              updateFilter('etaRecipient', value)
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='rotterdam'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                              <SelectItem value='frankfurt'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  United Kingdom
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300' />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isPODPopoverOpen}
                onOpenChange={setIsPODPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by POD</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter by POD</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPODPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select
                            value={filterState.podSender}
                            onValueChange={value =>
                              updateFilter('podSender', value)
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='frankfurt'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='rotterdam'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select
                            value={filterState.podRecipient}
                            onValueChange={value =>
                              updateFilter('podRecipient', value)
                            }
                          >
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='rotterdam'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                              <SelectItem value='frankfurt'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  United Kingdom
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300' />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isPriorityPopoverOpen}
                onOpenChange={setIsPriorityPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter by Priority</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter by Priority</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPriorityPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4'>
                        {[
                          { value: 'cat1', label: 'Low', color: '#19A600' },
                          { value: 'cat2', label: 'Medium', color: '#D97E00' },
                          { value: 'cat3', label: 'High', color: '#BD0000' }
                        ].map(option => (
                          <Button
                            key={option.value}
                            variant='ghost'
                            className='flex w-full items-center justify-start gap-2 hover:bg-gray-100'
                            onClick={() => {
                              updateFilter('priority', option.value)
                              setIsPriorityPopoverOpen(false)
                            }}
                          >
                            <Flag
                              className='h-4 w-4 fill-current'
                              style={{ color: option.color }}
                            />
                            {option.label}
                          </Button>
                        ))}
                      </div>
                      {filterState.priority && (
                        <div className='border-t border-gray-300 pt-1'>
                          <div className='mt-4 h-1 w-full rounded bg-gray-300' />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={() => {
                            clearAllMaturityFilters()
                            setIsPriorityPopoverOpen(false)
                          }}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={() => {
                            applyFilters()
                            setIsPriorityPopoverOpen(false)
                          }}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          {/* Right Section */}
          <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
            <ImportButton />
            <ExportButton<TaskSummary>
                          data={filteredTasks || []}
                          headers={taskHeaders}
                          fileName='tasks_export.csv'
                          disabled={!filteredTasks || filteredTasks.length === 0}
                        />
            {/* <ExportButton /> */}
          </div>
        </div>
      </div>
    </div>
  )
}
