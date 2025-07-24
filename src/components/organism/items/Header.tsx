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
//   Edit,
//   Equal,
//   Filter,
//   Flag,
//   GripVertical,
//   MoreHorizontal,
//   Plus,
//   Search,
//   Share2,
//   Table2,
//   Trash2,
//   X
// } from 'lucide-react'
// // import ContainerTrackingTable from './ContainerTrackingTable'
// import MapImage3 from '@/assets/shipment/MapImage3.png'
// import Image from 'next/image'
// import { useState } from 'react'
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger
// } from '@/components/ui/popover'
// import { Label } from '@/components/ui/label'
// import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
// import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
// import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
// import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
// import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
// import ImportButton from '../Import'
// import ExportButton from '../Export'
// import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
// import onesvg from '@/assets/productDevelopment/oneDrive.svg'
// import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
// import { Checkbox } from '@/components/ui/checkbox'
// import BellNotificationPopover from '../BellNotification'

// export default function ItemManagementHeader() {
//   const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
//   const [columns, setColumns] = useState([
//     // { id: "vendor-id", name: "Vendor ID", visible: true },
//     { id: 'MATNR', name: 'MATNR', visible: true },
//     { id: 'LAEDA', name: 'LAEDA', visible: true },
//     { id: 'ACTIONS', name: 'ACTIONS', visible: true },
//     { id: 'LVORM', name: 'LVORM', visible: true },
//     { id: 'MTART', name: 'MTART', visible: true },
//     { id: 'MATKL', name: 'MATKL', visible: true }
//   ])
//   const [activeFilters, setActiveFilters] = useState([
//     { id: 'MATNR', name: 'MATNR' },
//     { id: 'LAEDA', name: 'LAEDA' },
//     { id: 'ACTIONS', name: 'ACTIONS' },
//     { id: 'LVORM', name: 'LVORM' }
//   ])
//   const [newColumnName, setNewColumnName] = useState('')
//   const [showAddInput, setShowAddInput] = useState(false)
//   const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
//   const [isPopoverOpen, setIsPopoverOpen] = useState(false)
//   const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
//   const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
//   const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
//   const [isMenuPopoverOpen,setIsMenuPopoverOpen] =useState(false)
//   const [activeMaturityFilters, setMaturityFilters] = useState([
//     { id: 'one', name: OneSvg },
//     { id: 'mearsk', name: MearskSvg },
//     { id: 'cma', name: CmaSvg },
//     { id: 'cosco', name: CoscoSvg },
//     { id: 'kim', name: kimSvg }
//   ])
//   const removeMaturotyFilter = (filterId: string) => {
//     setMaturityFilters(
//       activeMaturityFilters.filter(filter => filter.id !== filterId)
//     )
//   }

//   const clearAllMaturityFilters = () => {
//     setMaturityFilters([])
//   }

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
//   return (
//     <div>
//       <Image src={MapImage3} alt='Map' className='w-full rounded-3xl' />

//       <div className='sideBar mb-8 mt-4 w-full rounded-xl'>
//         {/* Header */}
//         <header className='element flex flex-col items-center justify-between gap-2 overflow-scroll p-4 sm:flex-row'>
//           <div className='flex flex-col items-center gap-4 sm:flex-row'>
//             {/* <div className='flex items-center gap-2'>
//               <h1 className='text-xl font-semibold text-blue-900'>Shipments</h1>
//               <ChevronRight className='h-4 w-4 text-muted-foreground' />
//             </div> */}
//             <div className='relative flex items-center gap-2 whitespace-nowrap rounded-full bg-white p-2 px-3 text-sm text-muted-foreground'>
//               <AudioLines className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <span className='pl-5'>Item - Dashboard</span>
//             </div>
//             <div className='relative'>
//               <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
//               <input
//                 className='rounded-full p-2 pl-9'
//                 placeholder='Search by keyword'
//                 type='search'
//               />
//             </div>
//           </div>
//           <div className='flex flex-col items-center gap-1 sm:flex-row'>
//             <div className='flex gap-1'>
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
//                           Select MATNR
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

//                       {/* Filter By ID */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select LAEDA
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>LAEDA 1</SelectItem>
//                             <SelectItem value='name2'>LAEDA 2</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       {/* Filter By Contact */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select ACTIONS
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>ACTION 1</SelectItem>
//                             <SelectItem value='name2'>ACTION 2</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       {/* Filter By Address */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select LVORM
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>LVORM 1</SelectItem>
//                             <SelectItem value='name2'>LVORM 2</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>

//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select MTART
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>MTART 1</SelectItem>
//                             <SelectItem value='name2'>MTART 2</SelectItem>
//                           </SelectContent>
//                         </Select>
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           Select MATKL
//                         </Label>
//                         <Select>
//                           <SelectTrigger className='rounded-lg bg-white'>
//                             <SelectValue placeholder='Select' />
//                             {/* <ChevronDown className="h-4 w-4" /> */}
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectItem value='name1'>MATKL 1</SelectItem>
//                             <SelectItem value='name2'>MATKL 2</SelectItem>
//                           </SelectContent>
//                         </Select>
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
//                                 <Flag className='h-4 w-4 fill-current' />
//                                 United State
//                               </div> */}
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
//               <Popover
//                 open={isMenuPopoverOpen}
//                 onOpenChange={setIsMenuPopoverOpen}
//               >
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     <MoreHorizontal className='h-4 w-4' />
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
//                   align='end'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Customize</h3>
//                       <Button
//                         variant='link'
//                         className='h-auto p-0 text-sm text-blue-950'
//                         onClick={() => setIsMenuPopoverOpen(false)}
//                       >
//                         <X />
//                       </Button>
//                     </div>

//                     <div className='space-y-4'>
//                       {/* Filter By Name */}
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           TITLE
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-gray-100 p-2 pl-4'
//                           placeholder='My Reminders'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-bold'>
//                           SHOW TAB
//                         </Label>
//                         {[
//                           'By Events',
//                           'With Dates',
//                           'Assigned by Me',
//                           'By Type',
//                           'By Location',
//                           'By Name',
//                           'By Status'
//                         ].map((val, index) => (
//                           <div key={index} className='flex items-center gap-2'>
//                             <Equal className='h-4 w-4' />
//                             <Checkbox className='h-4 w-4' title='By Events' />
//                             <Label className='text-sm'>{val}</Label>
//                           </div>
//                         ))}
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-bold'>
//                           SHOW BY REFERENCES
//                         </Label>
//                         {['By Material', 'By Attributes', 'By Supplier'].map(
//                           (val, index) => (
//                             <div
//                               key={index}
//                               className='flex items-center gap-2'
//                             >
//                               <Equal className='h-4 w-4' />
//                               <Checkbox className='h-4 w-4' title='By Events' />
//                               <Label className='text-sm'>{val}</Label>
//                             </div>
//                           )
//                         )}
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-bold'>
//                           SHOW BY Columns
//                         </Label>
//                         {[
//                           'By MATNR',
//                           'By LAEDA',
//                           'By ACTIONS',
//                           'By LVORM'
//                         ].map((val, index) => (
//                           <div key={index} className='flex items-center gap-2'>
//                             <Equal className='h-4 w-4' />
//                             <Checkbox className='h-4 w-4' title='By Events' />
//                             <Label className='text-sm'>{val}</Label>
//                           </div>
//                         ))}
//                       </div>

//                       <Image
//                         src={HorizrontalLine}
//                         alt=''
//                         className='h-1 w-full text-gray-800'
//                       />

//                       {/* Action Buttons */}
//                       <div className='flex items-center justify-end pt-0'>
//                         <Button
//                           className='sideBar w-full rounded-full px-4 py-2 text-white'
//                           onClick={() => setIsMenuPopoverOpen(false)}
//                         >
//                           Save & Continue
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </PopoverContent>
//               </Popover>
//             </div>
//           </div>
//         </header>

//         {/* Toolbar */}
//         <div className='element flex flex-col items-center justify-between overflow-scroll border-b p-4 sm:flex-row'>
//           <div className='flex w-full flex-col items-center gap-4 sm:flex-row'>
//             {/* <Button variant='outline' className='gap-2'>
//               <Table2 className='h-4 w-4' />
//               Select Columns
//             </Button> */}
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
//                           {/* <div
//                                       className={`w-3 h-3 rounded-full border-2 ${
//                                         column.visible ? "bg-blue-600 border-blue-600" : "border-gray-400"
//                                       }`}
//                                     /> */}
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
//                         // <Button
//                         //   variant="outline"
//                         //   className="p-2 w-full h-auto bg-gray-100 text-sm"
//                         //   onClick={() => setShowAddInput(true)}
//                         // >
//                         //   <div className='flex gap-10 items-center'> + Add column <ChevronRight/> </div>
//                         // </Button>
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
//               <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
//                 <PopoverTrigger asChild>
//                   <Button variant='outline'>
//                     <Edit className='mr-1 h-4 w-4' />
//                     Add Item
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent
//                   className='productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96'
//                   align='center'
//                 >
//                   <div className='p-4'>
//                     <div className='mb-6 flex items-center justify-between'>
//                       <h3 className='font-semibold'>Add Items</h3>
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
//                           MATNR
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter MATNR'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           LAEDA
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter LAEDA'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           LVORM
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter LVORM'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           MTART
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter MTART'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           MATKL
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter MATKL'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           BISMT
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter BISMT'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           MEINS
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter MEINS'
//                         />
//                       </div>
//                       <div>
//                         <Label className='mb-2 block text-sm font-medium'>
//                           BRGEW
//                         </Label>
//                         <input
//                           className='w-full rounded-lg bg-white p-2 pl-4'
//                           placeholder='Enter BRGEW'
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

//               <Select defaultValue='us'>
//                 <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
//                   <SelectValue></SelectValue>
//                 </SelectTrigger>
//                 <SelectContent className='productdevelopmentpopup'>
//                   <SelectItem value='us'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       United State
//                     </div>
//                   </SelectItem>
//                   <SelectItem value='ch'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       China
//                     </div>
//                   </SelectItem>
//                   <SelectItem value='ca'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       Canada
//                     </div>
//                   </SelectItem>
//                   <SelectItem value='gr'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       Germany
//                     </div>
//                   </SelectItem>
//                   <SelectItem value='uk'>
//                     <div className='flex items-center gap-2'>
//                       <Flag className='h-3 w-4 fill-current' />
//                       United Kingdom
//                     </div>
//                   </SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div className='flex gap-2 md:ml-auto'>
//               <ImportButton />
//               <ExportButton />
//             </div>
//           </div>
//         </div>

//         {/* <ContainerTrackingTable /> */}
//       </div>
//     </div>
//   )
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  AudioLines,
  ChevronDown,
  ChevronRight,
  Edit,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X,
} from "lucide-react"
import MapImage3 from "@/assets/shipment/MapImage3.png"
import Image from "next/image"
import { useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import HorizrontalLine from "@/assets/supplier/horizontalLine.svg"
import OneSvg from "@/assets/shipment/overview/carrier/One.svg"
import MearskSvg from "@/assets/shipment/overview/carrier/Mearsk.svg"
import CmaSvg from "@/assets/shipment/overview/carrier/Cma.svg"
import CoscoSvg from "@/assets/shipment/overview/carrier/Cosco.svg"
import kimSvg from "@/assets/shipment/overview/carrier/kim.svg"
import ImportButton from "../Import"
import ExportButton from "../Export"
import googlesvg from "@/assets/productDevelopment/googleDrive.svg"
import onesvg from "@/assets/productDevelopment/oneDrive.svg"
import dropboxsvg from "@/assets/productDevelopment/dropbox.svg"
import { Checkbox } from "@/components/ui/checkbox"
import BellNotificationPopover from "../BellNotification"

interface ItemManagementHeaderProps {
  searchTerm?: string
  onSearchChange?: (term: string) => void
  filters?: {
    matnr: string
    laeda: string
    actions: string
    lvorm: string
    mtart: string
    matkl: string
  }
  onFiltersChange?: (filters: any) => void
  onAddItem?: (item: any) => void
  items?: any[]
  setItems?: (items: any[]) => void
}

export default function ItemManagementHeader({
  searchTerm = "",
  onSearchChange,
  filters = {
    matnr: "",
    laeda: "",
    actions: "",
    lvorm: "",
    mtart: "",
    matkl: "",
  },
  onFiltersChange,
  onAddItem,
  // items = [],
  // setItems,
}: ItemManagementHeaderProps) {
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [columns, setColumns] = useState([
    { id: "MATNR", name: "MATNR", visible: true },
    { id: "LAEDA", name: "LAEDA", visible: true },
    { id: "ACTIONS", name: "ACTIONS", visible: true },
    { id: "LVORM", name: "LVORM", visible: true },
    { id: "MTART", name: "MTART", visible: true },
    { id: "MATKL", name: "MATKL", visible: true },
  ])
  const [activeFilters, setActiveFilters] = useState([
    { id: "MATNR", name: "MATNR" },
    { id: "LAEDA", name: "LAEDA" },
    { id: "ACTIONS", name: "ACTIONS" },
    { id: "LVORM", name: "LVORM" },
  ])
  const [newColumnName, setNewColumnName] = useState("")
  const [showAddInput, setShowAddInput] = useState(false)
  const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [activeMaturityFilters, setMaturityFilters] = useState([
    { id: "one", name: OneSvg },
    { id: "mearsk", name: MearskSvg },
    { id: "cma", name: CmaSvg },
    { id: "cosco", name: CoscoSvg },
    { id: "kim", name: kimSvg },
  ])

  // Form state for adding new items
  const [newItemForm, setNewItemForm] = useState({
    matnr: "",
    laeda: "",
    lvorm: "",
    mtart: "",
    matkl: "",
    bismt: "",
    meins: "",
    brgew: "",
  })

  const removeMaturotyFilter = (filterId: string) => {
    setMaturityFilters(activeMaturityFilters.filter((filter) => filter.id !== filterId))
  }

  const clearAllMaturityFilters = () => {
    setMaturityFilters([])
  }

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(columns.map((col) => (col.id === columnId ? { ...col, visible: !col.visible } : col)))
  }

  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, "-"),
        name: newColumnName,
        visible: true,
      }
      setColumns([...columns, newColumn])
      setNewColumnName("")
      setShowAddInput(false)
    }
  }

  const removeColumn = (columnId: string) => {
    setColumns(columns.filter((col) => col.id !== columnId))
  }

  const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter((filter) => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
    if (onFiltersChange) {
      onFiltersChange({
        matnr: "",
        laeda: "",
        actions: "",
        lvorm: "",
        mtart: "",
        matkl: "",
      })
    }
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (onSearchChange) {
      onSearchChange(value)
    }
  }

  const handleFilterChange = (filterType: string, value: string) => {
    const newFilters = { ...filters, [filterType]: value }
    if (onFiltersChange) {
      onFiltersChange(newFilters)
    }
  }

  const handleAddItem = () => {
    if (onAddItem && newItemForm.matnr && newItemForm.laeda) {
      const newItem = {
        id: `item-${Date.now()}`,
        title: `${newItemForm.matnr} Production`,
        date: new Date()
          .toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
          .replace(/ /g, " ")
          .toUpperCase(),
        status: "Not Completed",
        statusColor: "bg-[#71CD43]",
        avatar: "/placeholder.svg?height=40&width=40",
        column: "pending" as const,
        isActive: false,
        matne: newItemForm.matnr,
        mtart: newItemForm.mtart,
        brgew: newItemForm.brgew,
        laeda: newItemForm.laeda,
        matxl: newItemForm.matkl,
        lvorm: newItemForm.lvorm,
        meins: newItemForm.meins,
        completionRate: "0 out of 100 Completed",
      }

      onAddItem(newItem)

      // Reset form
      setNewItemForm({
        matnr: "",
        laeda: "",
        lvorm: "",
        mtart: "",
        matkl: "",
        bismt: "",
        meins: "",
        brgew: "",
      })
      setIsPopoverOpen(false)
    }
  }

  const handleFormChange = (field: string, value: string) => {
    setNewItemForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <Image src={MapImage3 || "/placeholder.svg"} alt="Map" className="w-full rounded-3xl" />
      <div className="sideBar mb-8 mt-4 w-full rounded-xl">
        {/* Header */}
        <header className="element flex flex-col items-center justify-between gap-2 overflow-scroll p-4 sm:flex-row">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="relative flex items-center gap-2 whitespace-nowrap rounded-full bg-white p-2 px-3 text-sm text-muted-foreground">
              <AudioLines className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <span className="pl-5">Item - Dashboard</span>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                className="rounded-full p-2 pl-9"
                placeholder="Search by keyword"
                type="search"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 sm:flex-row">
            <div className="flex gap-1">
              <BellNotificationPopover />
              <Select defaultValue="100">
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="productdevelopmentpopup">
                  <SelectItem value="50">50 Per Page</SelectItem>
                  <SelectItem value="100">100 Per Page</SelectItem>
                  <SelectItem value="200">200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="1">
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="productdevelopmentpopup">
                  <SelectItem value="1">1 Page</SelectItem>
                  <SelectItem value="2">2 Page</SelectItem>
                  <SelectItem value="3">3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-1">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96" align="center">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Advanced Filters</h3>
                      <Button variant="link" className="h-auto p-0 text-sm text-blue-600">
                        + Add More Filters
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {/* Filter By MATNR */}
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select MATNR</Label>
                        <Select value={filters.matnr} onValueChange={(value) => handleFilterChange("matnr", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="000000000538E">000000000538E</SelectItem>
                            <SelectItem value="000000000539E">000000000539E</SelectItem>
                            <SelectItem value="000000000540E">000000000540E</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By LAEDA */}
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select LAEDA</Label>
                        <Select value={filters.laeda} onValueChange={(value) => handleFilterChange("laeda", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10/09/2024">10/09/2024</SelectItem>
                            <SelectItem value="11/09/2024">11/09/2024</SelectItem>
                            <SelectItem value="12/09/2024">12/09/2024</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By ACTIONS */}
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select ACTIONS</Label>
                        <Select value={filters.actions} onValueChange={(value) => handleFilterChange("actions", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ACTION 1">ACTION 1</SelectItem>
                            <SelectItem value="ACTION 2">ACTION 2</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By LVORM */}
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select LVORM</Label>
                        <Select value={filters.lvorm} onValueChange={(value) => handleFilterChange("lvorm", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="FMAA">FMAA</SelectItem>
                            <SelectItem value="FMAB">FMAB</SelectItem>
                            <SelectItem value="FMAC">FMAC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select MTART</Label>
                        <Select value={filters.mtart} onValueChange={(value) => handleFilterChange("mtart", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ZCHAD4">ZCHAD4</SelectItem>
                            <SelectItem value="ZCHAD5">ZCHAD5</SelectItem>
                            <SelectItem value="ZCHAD6">ZCHAD6</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select MATKL</Label>
                        <Select value={filters.matkl} onValueChange={(value) => handleFilterChange("matkl", value)}>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ZCHAD4">ZCHAD4</SelectItem>
                            <SelectItem value="ZCHAD5">ZCHAD5</SelectItem>
                            <SelectItem value="ZCHAD6">ZCHAD6</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Active Filters */}
                      {activeFilters.length > 0 && (
                        <div className="border-t border-gray-300 pt-1">
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mb-4 h-1 w-full text-gray-800"
                          />
                          <Label className="mb-3 block text-sm font-medium">Active Filters</Label>
                          <div className="flex flex-wrap gap-2">
                            {activeFilters.map((filter) => (
                              <div
                                key={filter.id}
                                className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-4 w-4 rounded-full hover:bg-blue-200"
                                  onClick={() => removeFilter(filter.id)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mt-4 h-1 w-full text-gray-800"
                          />
                        </div>
                      )}
                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-6">
                        <Button
                          variant="link"
                          className="flex h-auto items-center gap-1 p-0 text-sm text-red-600"
                          onClick={clearAllFilters}
                        >
                          <Trash2 className="h-4 w-4" />
                          Clear All Filters
                        </Button>
                        <Button className="sideBar rounded-lg px-6 py-2 text-white">Apply Filters</Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isSharePopoverOpen} onOpenChange={setIsSharePopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Share2 className="mr-2 h-4 w-4" />
                    share
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53]" align="end">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Share Drive Links</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select Drive</Label>
                        <Select defaultValue="google">
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="google">
                              <div className="flex items-center gap-2">
                                <Image src={googlesvg || "/placeholder.svg"} alt="" className="h-4 w-4" />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value="one">
                              <div className="flex items-center gap-2">
                                <Image src={onesvg || "/placeholder.svg"} alt="" className="h-4 w-4" />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value="drop">
                              <div className="flex items-center gap-2">
                                <Image src={dropboxsvg || "/placeholder.svg"} alt="" className="h-4 w-4" />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Image src={HorizrontalLine || "/placeholder.svg"} alt="" className="h-1 w-full text-gray-800" />
                      <div
                        className="flex items-center justify-end gap-2 pt-2"
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <Button className="sideBar w-full rounded-full px-4 py-2 text-white">Save & Continue</Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isMenuPopoverOpen} onOpenChange={setIsMenuPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53]" align="end">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Customize</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsMenuPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="mb-2 block text-sm font-medium">TITLE</Label>
                        <input className="w-full rounded-lg bg-gray-100 p-2 pl-4" placeholder="My Reminders" />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-bold">SHOW TAB</Label>
                        {[
                          "By Events",
                          "With Dates",
                          "Assigned by Me",
                          "By Type",
                          "By Location",
                          "By Name",
                          "By Status",
                        ].map((val, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Equal className="h-4 w-4" />
                            <Checkbox className="h-4 w-4" title="By Events" />
                            <Label className="text-sm">{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-bold">SHOW BY REFERENCES</Label>
                        {["By Material", "By Attributes", "By Supplier"].map((val, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Equal className="h-4 w-4" />
                            <Checkbox className="h-4 w-4" title="By Events" />
                            <Label className="text-sm">{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-bold">SHOW BY Columns</Label>
                        {["By MATNR", "By LAEDA", "By ACTIONS", "By LVORM"].map((val, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Equal className="h-4 w-4" />
                            <Checkbox className="h-4 w-4" title="By Events" />
                            <Label className="text-sm">{val}</Label>
                          </div>
                        ))}
                      </div>
                      <Image src={HorizrontalLine || "/placeholder.svg"} alt="" className="h-1 w-full text-gray-800" />
                      <div className="flex items-center justify-end pt-0">
                        <Button
                          className="sideBar w-full rounded-full px-4 py-2 text-white"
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
        <div className="element flex flex-col items-center justify-between overflow-scroll border-b p-4 sm:flex-row">
          <div className="flex w-full flex-col items-center gap-4 sm:flex-row">
            <Popover open={isColumnPopoverOpen} onOpenChange={setIsColumnPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Table2 className="h-4 w-4" />
                  Select Columns
                </Button>
              </PopoverTrigger>
              <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53]" align="start">
                <div className="p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold">Displayed columns</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 rounded-full"
                      onClick={() => setIsColumnPopoverOpen(false)}
                    >
                      <X className="h-4 w-4 text-[#012F53]" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {columns.map((column) => (
                      <div key={column.id}>
                        <Image
                          src={HorizrontalLine || "/placeholder.svg"}
                          alt=""
                          className="mb-1 h-1 w-full text-gray-800"
                        />
                        <div
                          key={column.id}
                          className="flex cursor-pointer items-center space-x-3 rounded bg-transparent p-1"
                          onClick={() => toggleColumnVisibility(column.id)}
                        >
                          <GripVertical className="h-4 w-4" />
                          <Label
                            className={`flex-1 cursor-pointer text-sm font-medium ${
                              column.visible ? "text-[#012F53]" : "text-gray-500"
                            }`}
                          >
                            {column.name}
                          </Label>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 hover:bg-red-100"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeColumn(column.id)
                            }}
                          >
                            <X className="h-3 w-3 text-[#012F53]" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-2">
                      {showAddInput ? (
                        <div className="flex gap-3">
                          <input
                            value={newColumnName}
                            onChange={(e) => setNewColumnName(e.target.value)}
                            placeholder="Enter column name"
                            className="rounded-md bg-white px-2 text-sm"
                          />
                          <Button size="sm" onClick={addNewColumn} disabled={!newColumnName.trim()}>
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setShowAddInput(false)
                              setNewColumnName("")
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          className="flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg"
                          onClick={() => setShowAddInput(true)}
                        >
                          <div className="flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            <span>Add column</span>
                          </div>
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="flex justify-end gap-1 pt-6">
                      <Button
                        size="sm"
                        className="rounded-full border-gray-300 bg-transparent px-6 py-2 text-gray-700 hover:shadow-none"
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        className="rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950"
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Apply Filter
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <div className="flex flex-col gap-1 sm:flex-row">
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Edit className="mr-1 h-4 w-4" />
                    Add Item
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96"
                  align="center"
                >
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Add Items</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="mb-2 block text-sm font-medium">MATNR</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter MATNR"
                          value={newItemForm.matnr}
                          onChange={(e) => handleFormChange("matnr", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">LAEDA</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter LAEDA"
                          value={newItemForm.laeda}
                          onChange={(e) => handleFormChange("laeda", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">LVORM</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter LVORM"
                          value={newItemForm.lvorm}
                          onChange={(e) => handleFormChange("lvorm", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">MTART</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter MTART"
                          value={newItemForm.mtart}
                          onChange={(e) => handleFormChange("mtart", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">MATKL</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter MATKL"
                          value={newItemForm.matkl}
                          onChange={(e) => handleFormChange("matkl", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">BISMT</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter BISMT"
                          value={newItemForm.bismt}
                          onChange={(e) => handleFormChange("bismt", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">MEINS</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter MEINS"
                          value={newItemForm.meins}
                          onChange={(e) => handleFormChange("meins", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="mb-2 block text-sm font-medium">BRGEW</Label>
                        <input
                          className="w-full rounded-lg bg-white p-2 pl-4"
                          placeholder="Enter BRGEW"
                          value={newItemForm.brgew}
                          onChange={(e) => handleFormChange("brgew", e.target.value)}
                        />
                      </div>
                      <Image src={HorizrontalLine || "/placeholder.svg"} alt="" className="h-1 w-full text-gray-800" />
                      <div className="flex items-center justify-between pt-0">
                        <Button
                          className="sideBar w-full rounded-lg px-6 py-2 text-white"
                          onClick={handleAddItem}
                          disabled={!newItemForm.matnr || !newItemForm.laeda}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isCarrierPopoverOpen} onOpenChange={setIsCarrierPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    Filter By Carrier
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96" align="center">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Filter By Carrier</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsCarrierPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label className="mb-2 block text-sm font-medium">Select CARRIER</Label>
                        <Select>
                          <SelectTrigger className="rounded-lg bg-white">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            {activeMaturityFilters.map((item, index) => (
                              <SelectItem key={index} value={item.id}>
                                <Image src={item.name || "/placeholder.svg"} alt="img" />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className="border-t border-gray-300 pt-1">
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mb-4 h-1 w-full text-gray-800"
                          />
                          <Label className="mb-3 block text-sm font-medium">Active Filters</Label>
                          <div className="flex flex-wrap gap-2">
                            {activeMaturityFilters.map((filter) => (
                              <div
                                key={filter.id}
                                className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                              >
                                <span>
                                  <Image src={filter.name || "/placeholder.svg"} alt="" />
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-4 w-4 rounded-full hover:bg-blue-200"
                                  onClick={() => removeMaturotyFilter(filter.id)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mt-4 h-1 w-full text-gray-800"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-6">
                        <Button
                          variant="link"
                          className="flex h-auto items-center gap-1 p-0 text-sm text-red-600"
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className="h-4 w-4" />
                          Clear All Filters
                        </Button>
                        <Button
                          className="sideBar rounded-lg px-6 py-2 text-white"
                          onClick={() => setIsCarrierPopoverOpen(false)}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isETAPopoverOpen} onOpenChange={setIsETAPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    Filter by ETA
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96" align="center">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Filter by ETA</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsETAPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <div>
                          <Label className="mb-2 block text-sm font-medium">Sender</Label>
                          <Select defaultValue="us">
                            <SelectTrigger className="rounded-lg bg-white">
                              <SelectValue></SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">
                                <div className="flex items-center gap-2">DE, Frankfurt</div>
                              </SelectItem>
                              <SelectItem value="uk">
                                <div className="flex items-center gap-2">NL, Rotterdam</div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="mb-2 block text-sm font-medium">Recipient</Label>
                          <Select defaultValue="us">
                            <SelectTrigger className="rounded-lg bg-white">
                              <SelectValue></SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">
                                <div className="flex items-center gap-2">NL, Rotterdam</div>
                              </SelectItem>
                              <SelectItem value="ch">
                                <div className="flex items-center gap-2">DE, Frankfurt</div>
                              </SelectItem>
                              <SelectItem value="uk">
                                <div className="flex items-center gap-2">United Kingdom</div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className="border-t border-gray-300 pt-1">
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mt-4 h-1 w-full text-gray-800"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-6">
                        <Button
                          variant="link"
                          className="flex h-auto items-center gap-1 p-0 text-sm text-red-600"
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className="h-4 w-4" />
                          Clear All Filters
                        </Button>
                        <Button
                          className="sideBar rounded-lg px-6 py-2 text-white"
                          onClick={() => setIsETAPopoverOpen(false)}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover open={isPODPopoverOpen} onOpenChange={setIsPODPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    Filter by POD
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96" align="center">
                  <div className="p-4">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="font-semibold">Filter by POD</h3>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-sm text-blue-950"
                        onClick={() => setIsPODPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <div>
                          <Label className="mb-2 block text-sm font-medium">Sender</Label>
                          <Select defaultValue="us">
                            <SelectTrigger className="rounded-lg bg-white">
                              <SelectValue></SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">
                                <div className="flex items-center gap-2">DE, Frankfurt</div>
                              </SelectItem>
                              <SelectItem value="uk">
                                <div className="flex items-center gap-2">NL, Rotterdam</div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="mb-2 block text-sm font-medium">Recipient</Label>
                          <Select defaultValue="us">
                            <SelectTrigger className="rounded-lg bg-white">
                              <SelectValue></SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">
                                <div className="flex items-center gap-2">NL, Rotterdam</div>
                              </SelectItem>
                              <SelectItem value="ch">
                                <div className="flex items-center gap-2">DE, Frankfurt</div>
                              </SelectItem>
                              <SelectItem value="uk">
                                <div className="flex items-center gap-2">United Kingdom</div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className="border-t border-gray-300 pt-1">
                          <Image
                            src={HorizrontalLine || "/placeholder.svg"}
                            alt=""
                            className="mt-4 h-1 w-full text-gray-800"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-6">
                        <Button
                          variant="link"
                          className="flex h-auto items-center gap-1 p-0 text-sm text-red-600"
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className="h-4 w-4" />
                          Clear All Filters
                        </Button>
                        <Button
                          className="sideBar rounded-lg px-6 py-2 text-white"
                          onClick={() => setIsPODPopoverOpen(false)}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select defaultValue="us">
                <SelectTrigger className="w-[150px] rounded-3xl bg-white">
                  <SelectValue></SelectValue>
                </SelectTrigger>
                <SelectContent className="productdevelopmentpopup">
                  <SelectItem value="us">
                    <div className="flex items-center gap-2">
                      <Flag className="h-3 w-4 fill-current" />
                      United State
                    </div>
                  </SelectItem>
                  <SelectItem value="ch">
                    <div className="flex items-center gap-2">
                      <Flag className="h-3 w-4 fill-current" />
                      China
                    </div>
                  </SelectItem>
                  <SelectItem value="ca">
                    <div className="flex items-center gap-2">
                      <Flag className="h-3 w-4 fill-current" />
                      Canada
                    </div>
                  </SelectItem>
                  <SelectItem value="gr">
                    <div className="flex items-center gap-2">
                      <Flag className="h-3 w-4 fill-current" />
                      Germany
                    </div>
                  </SelectItem>
                  <SelectItem value="uk">
                    <div className="flex items-center gap-2">
                      <Flag className="h-3 w-4 fill-current" />
                      United Kingdom
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 md:ml-auto">
              <ImportButton />
              <ExportButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
