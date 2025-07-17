// import {
//   ChevronLeft,
//   ChevronRight,
//   Edit,
//   FileText,
//   MoreVertical
// } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import Image from 'next/image'
// import userIcon from '@/assets/dashboard/network/userIcon.svg'
// import MenuPopover from '../../MenuPopover'

// export default function ConnectionsTable() {
//   const suppliers = [
//     {
//       id: 1,
//       name: 'Dummy supplier (Royal Home Brands)',
//       accountCode: '40000',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 2,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 3,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 4,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 5,
//       name: 'Dummy supplier (Royal Home Brands)',
//       accountCode: '40000',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 6,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 7,
//       name: 'Dummy supplier (Royal Home Brands)',
//       accountCode: '40000',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 8,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 9,
//       name: 'Dummy supplier (Royal Home Brands)',
//       accountCode: '40000',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 10,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 11,
//       name: 'Dummy supplier (Royal Home Brands)',
//       accountCode: '40000',
//       date: 'July 5, 2024'
//     },
//     {
//       id: 12,
//       name: 'Dummy supplier2 (Royal Home Brands)',
//       accountCode: '543433',
//       date: 'July 5, 2024'
//     }
//   ]

//   return (
//     <div className='min-h-screen w-full bg-gray-50'>
//       <div className='container mx-auto px-4 py-8'>
//         <h1 className='mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6'>
//           Connections
//         </h1>

//         <div className='profileSettingbox relative rounded-3xl p-0 shadow-sm md:p-5'>
//           {/* Table container with horizontal scroll for mobile */}
//           <div className='overflow-x-auto'>
//             {/* Header */}
//             <div className='mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white'>
//               <div className='w-8'>
//                 <Edit className='h-4 w-4' />
//               </div>
//               <div className='flex-1 font-medium'>Company</div>
//               <div className='w-32 font-medium'>Account code</div>
//               <div className='w-48 font-medium'>Default order contact</div>
//               <div className='w-32 font-medium'>Connected</div>
//               <div className='w-10'></div>
//             </div>

//             {/* Table body */}
//             <div className='min-w-[700px]'>
//               {suppliers.map(supplier => (
//                 <div
//                   key={supplier.id}
//                   className='mb-1 rounded-lg bg-white hover:bg-gray-50'
//                 >
//                   <div className='flex items-center px-5 py-4'>
//                     <div className='w-8'>
//                       <Edit className='h-4 w-4' />
//                     </div>
//                     <div className='flex flex-1 items-center gap-2'>
//                       <div className='flex h-6 w-6 items-center justify-center rounded border text-[#0a3356]'>
//                         <FileText size={14}/>
//                       </div>
//                       <span className='text-sm'>{supplier.name}</span>
//                     </div>
//                     <div className='w-32 text-sm'>{supplier.accountCode}</div>
//                     <div className='w-48 text-sm'></div>
//                     <div className='w-32 text-sm text-gray-500'>
//                       {supplier.date}
//                     </div>
//                     <div className='w-10'>
//                       <MenuPopover trigger={
//                         <Button variant='ghost' size='icon' className='h-8 w-8'>
//                         <MoreVertical size={16} />
//                       </Button>
//                       }/>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//         {/* Pagination - made responsive */}
//         <div className='flex justify-between'>
//           <div className='bottom-4 mb-2 ml-10 flex justify-start md:mb-4'>
//             <button className='sideBar flex h-10 w-10 items-center justify-center rounded-full shadow-lg'>
//               <Image src={userIcon} alt='User Icon' width={20} height={20} />
//             </button>
//           </div>
//           <div className='flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5'>
//             <div className='flex items-center gap-2'>
//               <span className='text-gray-500'>Items per page:</span>
//               <div className='relative'>
//                 <select className='appearance-none bg-transparent py-1 pl-2 pr-6 focus:outline-none'>
//                   <option>10</option>
//                   <option>20</option>
//                   <option>50</option>
//                 </select>
//                 <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center'>
//                   <svg
//                     className='h-4 w-4 text-gray-500'
//                     fill='none'
//                     viewBox='0 0 24 24'
//                     stroke='currentColor'
//                   >
//                     <path
//                       strokeLinecap='round'
//                       strokeLinejoin='round'
//                       strokeWidth={2}
//                       d='M19 9l-7 7-7-7'
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>

//             <div className='flex items-center'>
//               <Button
//                 variant='ghost'
//                 size='icon'
//                 className='h-8 w-8 text-gray-500'
//               >
//                 <ChevronLeft size={16} />
//               </Button>
//               <Button
//                 variant='ghost'
//                 size='icon'
//                 className='h-8 w-8 text-gray-500'
//               >
//                 <ChevronRight size={16} />
//               </Button>
//             </div>
//           </div>
//         </div>
//         {/* Floating Action Button */}
//       </div>
//     </div>
//   )
// }



"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Edit, FileText, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import userIcon from "@/assets/dashboard/network/userIcon.svg"
import MenuPopover from "../../MenuPopover"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

interface Supplier {
  id: number
  name: string
  accountCode: string
  date: string
  defaultOrderContact?: string
}

export default function ConnectionsTable() {
  // State for suppliers data
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: 1,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 2,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 3,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 4,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 5,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 6,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 7,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 8,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 9,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 10,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 11,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
    {
      id: 12,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      defaultOrderContact: "",
    },
  ])

  // State for edit modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null)

  // State for add modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newSupplier, setNewSupplier] = useState<Omit<Supplier, "id">>({
    name: "",
    accountCode: "",
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    defaultOrderContact: "",
  })

  // Function to open edit modal
  const handleEditClick = (supplier: Supplier) => {
    setCurrentSupplier(supplier)
    setIsEditModalOpen(true)
  }

  // Function to save edited supplier
  const handleSaveEdit = () => {
    if (currentSupplier) {
      setSuppliers(suppliers.map((s) => (s.id === currentSupplier.id ? currentSupplier : s)))
      setIsEditModalOpen(false)
      setCurrentSupplier(null)
    }
  }

  // Function to open add modal
  const handleAddClick = () => {
    setIsAddModalOpen(true)
  }

  // Function to save new supplier
  const handleSaveAdd = () => {
    const newId = Math.max(...suppliers.map((s) => s.id)) + 1
    setSuppliers([...suppliers, { id: newId, ...newSupplier }])
    setIsAddModalOpen(false)
    setNewSupplier({
      name: "",
      accountCode: "",
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      defaultOrderContact: "",
    })
  }

  // Function to delete supplier
  const handleDelete = (id: number) => {
    setSuppliers(suppliers.filter((s) => s.id !== id))
  }

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6">Connections</h1>
        <div className="profileSettingbox relative rounded-3xl p-0 shadow-sm md:p-5">
          {/* Table container with horizontal scroll for mobile */}
          <div className="overflow-x-auto">
            {/* Header */}
            <div className="mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white">
              <div className="w-8">
                <Edit className="h-4 w-4" />
              </div>
              <div className="flex-1 font-medium">Company</div>
              <div className="w-32 font-medium">Account code</div>
              <div className="w-48 font-medium">Default order contact</div>
              <div className="w-32 font-medium">Connected</div>
              <div className="w-10"></div>
            </div>
            {/* Table body */}
            <div className="min-w-[700px]">
              {suppliers.map((supplier) => (
                <div key={supplier.id} className="mb-1 rounded-lg bg-white hover:bg-gray-50">
                  <div className="flex items-center px-5 py-4">
                    <div className="w-8">
                      <Edit className="h-4 w-4 cursor-pointer" onClick={() => handleEditClick(supplier)} />
                    </div>
                    <div className="flex flex-1 items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded border text-[#0a3356]">
                        <FileText size={14} />
                      </div>
                      <span className="text-sm">{supplier.name}</span>
                    </div>
                    <div className="w-32 text-sm">{supplier.accountCode}</div>
                    <div className="w-48 text-sm">{supplier.defaultOrderContact}</div>
                    <div className="w-32 text-sm text-gray-500">{supplier.date}</div>
                    <div className="w-10">
                      <MenuPopover
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical size={16} />
                          </Button>
                        }
                        onDelete={() => handleDelete(supplier.id)}
                        onEdit={() => handleEditClick(supplier)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Pagination - made responsive */}
        <div className="flex justify-between">
          <div className="bottom-4 mb-2 ml-10 flex justify-start md:mb-4">
            <button
              className="sideBar flex h-10 w-10 items-center justify-center rounded-full shadow-lg"
              onClick={handleAddClick}
            >
              <Image src={userIcon || "/placeholder.svg"} alt="User Icon" width={20} height={20} />
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Items per page:</span>
              <div className="relative">
                <select className="appearance-none bg-transparent py-1 pl-2 pr-6 focus:outline-none">
                  <option>10</option>
                  <option>20</option>
                  <option>50</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
                  <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                <ChevronLeft size={16} />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Connection Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Connection</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="company" className="text-right">
                Company
              </Label>
              <input
                id="company"
                value={currentSupplier?.name || ""}
                onChange={(e) =>
                  setCurrentSupplier(currentSupplier ? { ...currentSupplier, name: e.target.value } : null)
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="accountCode" className="text-right">
                Account Code
              </Label>
              <input
                id="accountCode"
                value={currentSupplier?.accountCode || ""}
                onChange={(e) =>
                  setCurrentSupplier(currentSupplier ? { ...currentSupplier, accountCode: e.target.value } : null)
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="defaultContact" className="text-right">
                Default Contact
              </Label>
              <input
                id="defaultContact"
                value={currentSupplier?.defaultOrderContact || ""}
                onChange={(e) =>
                  setCurrentSupplier(
                    currentSupplier ? { ...currentSupplier, defaultOrderContact: e.target.value } : null,
                  )
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Connection Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Connection</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new-company" className="text-right">
                Company
              </Label>
              <input
                id="new-company"
                value={newSupplier.name}
                onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new-accountCode" className="text-right">
                Account Code
              </Label>
              <input
                id="new-accountCode"
                value={newSupplier.accountCode}
                onChange={(e) => setNewSupplier({ ...newSupplier, accountCode: e.target.value })}
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new-defaultContact" className="text-right">
                Default Contact
              </Label>
              <input
                id="new-defaultContact"
                value={newSupplier.defaultOrderContact || ""}
                onChange={(e) => setNewSupplier({ ...newSupplier, defaultOrderContact: e.target.value })}
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveAdd}>Add Connection</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
