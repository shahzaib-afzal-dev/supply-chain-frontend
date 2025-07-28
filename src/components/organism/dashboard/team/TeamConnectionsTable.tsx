"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Edit, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import userIcon from "@/assets/dashboard/network/userIcon.svg"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import MenuPopover from "../../MenuPopover"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

interface Supplier {
  id: number
  name: string
  lastName: string
  isCompanyAdmin: boolean
  email: string
  accountCode: string
  date: string
}

export default function TeamConnectionsTable() {
  // State for suppliers data
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: 1,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 2,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 3,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 4,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 5,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 6,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 7,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 8,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 9,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 10,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 11,
      name: "Dummy supplier (Royal Home Brands)",
      accountCode: "40000",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
    },
    {
      id: 12,
      name: "Dummy supplier2 (Royal Home Brands)",
      accountCode: "543433",
      date: "July 5, 2024",
      email:"",
      lastName: "",
      isCompanyAdmin: false,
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
    email:"",
    lastName:"",
    isCompanyAdmin: false,
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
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
      email:"",
      lastName: "",
      isCompanyAdmin: false,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    })
  }
    const handleCheckboxChange = (checked: boolean) => {
    setNewSupplier((prev) => ({
      ...prev,
      isCompanyAdmin: checked,
    }))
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
              <div className="ml-4 flex-1 font-medium">Name</div>
              <div className="w-44 font-medium">Position</div>
              <div className="w-32 font-medium">Connected</div>
              <div className="w-10"></div>
            </div>
            {/* Table body */}
            <div className="min-w-[700px]">
              {suppliers.map((supplier, index) => (
                <div key={supplier.id} className="mb-1 rounded-lg bg-white hover:bg-gray-50">
                  <div className="flex items-center px-5 py-4">
                    <div className="w-8">
                      <Edit
                        className="h-4 w-4 text-gray-600 cursor-pointer"
                        onClick={() => handleEditClick(supplier)}
                      />
                    </div>
                    <div className="ml-4 flex flex-1 items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded bg-[#0a3356] text-white">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`https://avatar.iran.liara.run/public/3${index}`} alt="avatar" />
                          <AvatarFallback>{supplier.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <span className="text-sm">{supplier.name}</span>
                    </div>
                    <div className="w-44 text-sm">{supplier.accountCode}</div>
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
        <DialogContent className="sm:max-w-md p-0 overflow-hidden border-none">
          {/* Custom header with dark blue background */}
          <div className="bg-slate-800 px-6 py-4">
            <DialogHeader>
              <DialogTitle className="text-white text-lg font-medium">Edit Connection</DialogTitle>
            </DialogHeader>
          </div>
          <div className="grid gap-4 py-4 pr-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                First Name
              </Label>
              <input
                id="name"
                value={currentSupplier?.name || ""}
                onChange={(e) =>
                  setCurrentSupplier(currentSupplier ? { ...currentSupplier, name: e.target.value } : null)
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lastname" className="text-right">
                Last Name
              </Label>
              <input
                id="lastname"
                value={currentSupplier?.lastName || ""}
                onChange={(e) =>
                  setCurrentSupplier(currentSupplier ? { ...currentSupplier, lastName: e.target.value } : null)
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="position" className="text-right">
                Position
              </Label>
              <input
                id="position"
                value={currentSupplier?.accountCode || ""}
                onChange={(e) =>
                  setCurrentSupplier(currentSupplier ? { ...currentSupplier, accountCode: e.target.value } : null)
                }
                className="col-span-3 border p-2 rounded-lg"
              />
            </div>
            <div className="flex items-center space-x-2 pt-2 pl-4">
                <Checkbox
                  id="companyAdmin"
                  checked={currentSupplier?.isCompanyAdmin}
                  onCheckedChange={()=>{
                    setCurrentSupplier(currentSupplier?{...currentSupplier, isCompanyAdmin: !currentSupplier?.isCompanyAdmin}:null)
                  }}
                  className="border-gray-400"
                />
                <Label htmlFor="companyAdmin" className="text-gray-600 text-sm font-normal cursor-pointer">
                  Company admin
                </Label>
              </div>
          </div>
          <DialogFooter className="px-4 pb-4">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden border-none">
          {/* Custom header with dark blue background */}
          <div className="bg-slate-800 px-6 py-4">
            <DialogHeader>
              <DialogTitle className="text-white text-lg font-medium">Invite a team member</DialogTitle>
            </DialogHeader>
          </div>

          {/* Modal body */}
          <div className="px-6 py-6 bg-gray-100">
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Who would you like to join your team on OneSCP?
            </p>

            <div className="space-y-5">
              {/* Email address field */}
              <div className="space-y-2 flex gap-2 items-center justify-between">
                <Label htmlFor="email" className="text-gray-700 font-medium text-sm whitespace-nowrap mt-2">
                  Email address
                </Label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter Email address"
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
                  className="bg-white border-gray-300 placeholder:text-gray-400 p-1 rounded-lg w-full"
                />
              </div>

              {/* First name field */}
              <div className="space-y-2 flex gap-5 items-center">
                <Label htmlFor="firstName" className="text-gray-700 font-medium text-sm mt-2 whitespace-nowrap">
                  First name <span className="text-red-500">*</span>
                </Label>
                <input
                id="new-name"
                value={newSupplier.name}
                placeholder="Enter Name"
                onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                className="bg-white border-gray-300 placeholder:text-gray-400 p-1 rounded-lg w-full"
              />
              </div>

              {/* Last name field */}
              <div className="space-y-2 flex gap-5 items-center">
                <Label htmlFor="lastName" className="text-gray-700 font-medium text-sm mt-2 whitespace-nowrap">
                  Last name <span className="text-red-500">*</span>
                </Label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Enter Last name"
                  value={newSupplier.lastName}
                  onChange={(e) => setNewSupplier({...newSupplier, lastName: e.target.value})}
                  className="bg-white border-gray-300 placeholder:text-gray-400 p-1 rounded-lg w-full"
                  required
                />
              </div>

              {/* Company admin checkbox */}
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox
                  id="companyAdmin"
                  checked={newSupplier.isCompanyAdmin}
                  onCheckedChange={handleCheckboxChange}
                  className="border-gray-400"
                />
                <Label htmlFor="companyAdmin" className="text-gray-600 text-sm font-normal cursor-pointer">
                  Company admin
                </Label>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 mt-8">
              <Button
                variant="outline"
                 onClick={() => setIsAddModalOpen(false)}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveAdd}
                className="bg-slate-800 hover:bg-slate-900 text-white"
                // disabled={!formData.firstName || !formData.lastName}
              >
                Send invite
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
