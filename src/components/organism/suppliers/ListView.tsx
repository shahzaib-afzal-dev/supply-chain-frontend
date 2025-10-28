"use client"
import { useState, useEffect, useMemo } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check, EllipsisVertical, Plus, X } from "lucide-react"
import { Label } from "@/components/ui/label"
// import Image from "next/image"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useRouter } from "next/navigation"
import MenuPopover from "../MenuPopover"
// import pksvg from "@/assets/shipment/overview/flags/Pak.svg"
// import CHsvg from "@/assets/shipment/overview/flags/CH.svg"
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectFilteredSuppliersByPriority } from '@/store/modules/suppliers/selectors'
import { updateSupplierUserPriorityAsync } from '@/store/modules/suppliers/thunks'
import { Supplier } from '@/store/modules/suppliers/types'
import { toast } from 'react-toastify'
import { useSupplierFilter } from '@/contexts/SupplierFilterContext'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import UserDetailModal from "../dashboard/team/UserDetailModal"
import UserDetailModal, { UserDetailModalProps } from "../dashboard/team/UserDetailModal"

export interface SupplierItem {
  vendorId: string
  vendor: {
    name: string
    logo: string
  }
  contactName: string
  contactEmail: string
  contactPhone: string
  address: string
  category: string
  // country: {
  //   primary: string
  //   secondary: string
  // }
  country: string
  additionalInfo: string
  uniqueKey: string
}

interface EditableSuppliersListViewProps {
  initialSuppliers?: SupplierItem[]
  onAddSupplier?: (supplier: SupplierItem) => void
  title?: string
  onUpdateSupplier?: (index: number, supplier: SupplierItem) => void
}

export default function EditableSuppliersListView({
  // initialSuppliers = [], // Provide default empty array
  onAddSupplier,
  title = "Legenda",
  onUpdateSupplier,
}: EditableSuppliersListViewProps) {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { searchTerm, statusFilter, countryFilter } = useSupplierFilter()
  const [isUserDetailModalOpen, setIsUserDetailModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserDetailModalProps['user'] | null>(null)

  // Get filtered suppliers from Redux store based on priority and filters
  const prioritySuppliers = useAppSelector((state) =>
    selectFilteredSuppliersByPriority(
      state,
      title === "Legenda" ? "Legenda" : title === "Priority 1" ? "Legenda" : title,
      searchTerm,
      statusFilter || '',
      countryFilter || ''
    )
  )


  const handleDetailsClick = (supplier: SupplierItem) => {
    const userDetail = {
      id: supplier.uniqueKey || supplier.vendorId,
      name: supplier.contactName.split(' ')[0] || supplier.contactName,
      lastName: supplier.contactName.split(' ').slice(1).join(' ') || '',
      email: supplier.contactEmail,
      position: supplier.category,
      role: supplier.category, // You can change this to a static value like 'supplier' if needed
      date: 'N/A', // Replace with actual join date if available in your Supplier data
      profileImage: supplier.vendor.logo,
      phoneNumber: supplier.contactPhone,
      address: supplier.address,
      facebook: '', // Add if you have social links in Supplier data
      personalPhone: supplier.contactPhone // Reuse phone if no separate personal phone
    }
    setSelectedUser(userDetail)
    setIsUserDetailModalOpen(true)
  }

  // Function to handle priority update
  const handlePriorityUpdate = async (supplier: Supplier, newPriority: string) => {
    try {
      const userId = supplier.supplierUsers[0]?._id
      if (!userId) {
        toast.error('User ID not found')
        return
      }

      await dispatch(updateSupplierUserPriorityAsync({ userId, priority: newPriority })).unwrap()
      toast.success('Priority updated successfully')
    } catch (error) {
      toast.error('Failed to update priority')
      console.error('Priority update error:', error)
    }
  }

  // Convert API suppliers to SupplierItem format
  const [suppliers, setSuppliers] = useState<SupplierItem[]>([])
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingSupplier, setEditingSupplier] = useState<SupplierItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Suppliers are loaded at page level, just set loading to false
  useEffect(() => {
    setLoading(false)
  }, [])

  // Convert API suppliers to SupplierItem format using useMemo to prevent infinite re-renders
  const convertedSuppliers = useMemo(() => {
    if (!prioritySuppliers || prioritySuppliers.length === 0) {
      return []
    }

    return prioritySuppliers.map((supplier: Supplier) => ({
      vendorId: supplier.accountCode || supplier._id,
      vendor: {
        name: supplier.companyName,
        logo: supplier.supplierUsers[0]?.profileImage || `https://avatar.iran.liara.run/public/${supplier.companyName.length + 30}`,
      },
      contactName: supplier.supplierUsers[0]?.name || supplier.defaultOrderContact,
      contactEmail: supplier.supplierUsers[0]?.email || supplier.defaultOrderContact,
      contactPhone: supplier.supplierUsers[0]?.phoneNumber || '+49 323 232 ...',
      address: `${supplier.city}, ${supplier.state}, ${supplier.country}`,
      category: supplier.supplierUsers[0]?.position || 'Supplier',
      country: supplier.country,
      additionalInfo: supplier.notes || 'Reliable partner...',
      uniqueKey: supplier.uniqueKey || supplier.supplierUsers[0]?._id || supplier._id,
    }))
  }, [prioritySuppliers])

  // Update suppliers when convertedSuppliers change
  useEffect(() => {
    setSuppliers(convertedSuppliers)
  }, [convertedSuppliers])

  // Form state for new product
  const [newSupplier, setNewSupplier] = useState<SupplierItem>({
    vendorId: "1001",
    vendor: {
      name: "FoamTech Ltd.",
      logo: "",
    },
    contactName: "",
    contactEmail: "li@ft.com",
    contactPhone: "+49 323 232 ...",
    address: "Colton road, Nz",
    category: "Colton road, Nz",
    additionalInfo: "Reliable partner...",
    country: 'Pakistan',
    uniqueKey: `new-supplier-${Date.now()}`,
  })

  // Function to open popover with default values
  const openAddPopover = () => {
    setNewSupplier({
      vendorId: "1001",
      vendor: {
        name: "FoamTech Ltd.",
        logo: "",
      },
      contactName: "",
      contactEmail: "li@ft.com",
      contactPhone: "+49 323 232 ...",
      address: "Colton road, Nz",
      category: "Colton road, Nz",
      additionalInfo: "Reliable partner...",
      country: 'Pakistan',
      uniqueKey: `new-supplier-${Date.now()}`,
    })
    setIsPopoverOpen(true)
  }

  // Function to handle form input changes for new product
  const handleInputChange = (field: string, value: string) => {
    if (field === "accountable.name") {
      setNewSupplier({
        ...newSupplier,
        vendor: {
          ...newSupplier.vendor,
          name: value,
          logo: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
        },
      })
    } else if (field === "country") {
      setNewSupplier({
        ...newSupplier,
        country: value,
      })
    } else if (field === "type.status") {
      setNewSupplier({
        ...newSupplier,
        category: value,
      })
    } else {
      setNewSupplier({
        ...newSupplier,
        [field]: value,
      })
    }
  }

  // Function to add the new product
  const addNewProduct = () => {
    if (!newSupplier.vendor.name || !newSupplier.contactName || !newSupplier.contactPhone) {
      return
    }
    console.log(newSupplier)
    // newSupplier.country.primary='pk'
    // newSupplier.country.secondary='cn'
    setSuppliers([...suppliers, newSupplier])

    if (onAddSupplier) {
      onAddSupplier(newSupplier)
    }

    setIsPopoverOpen(false)
  }

  // Function to start editing a product
  const startEditing = (index: number) => {
    setEditingIndex(index)
    setEditingSupplier({ ...suppliers[index] })
  }

  // Function to cancel editing
  const cancelEditing = () => {
    setEditingIndex(null)
    setEditingSupplier(null)
  }

  // Function to save edited product
  const saveEditing = () => {
    if (editingIndex !== null && editingSupplier) {
      const updatedSuppliers = [...suppliers]
      updatedSuppliers[editingIndex] = editingSupplier
      setSuppliers(updatedSuppliers)

      if (onUpdateSupplier) {
        onUpdateSupplier(editingIndex, editingSupplier)
      }

      setEditingIndex(null)
      setEditingSupplier(null)
    }
  }

  // Function to handle editing changes
  const handleEditChange = (field: string, value: string) => {
    if (!editingSupplier) return

    if (field === "vendor.name") {
      setEditingSupplier({
        ...editingSupplier,
        vendor: {
          ...editingSupplier.vendor,
          name: value,
          logo: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
        },
      })
    } else if (field === "country") {
      setEditingSupplier({
        ...editingSupplier,
        country: value,
      })
    } else {
      setEditingSupplier({
        ...editingSupplier,
        [field]: value,
      })
    }
  }

  return (
    <div className="relative mt-12">
      <div
        className={`absolute -top-10 left-0 ${title == "Priority 1" ? "itemsPending" : title == "Priority 2" ? "itemUnderApproval" : "itemProcessed"} rounded-t-lg px-6 py-2 z-10`}
      >
        <span className="font-medium text-white">{title}</span>
      </div>

      <Table>
        <TableHeader className="sideBar text-white">
          <TableRow>
            <TableHead className="text-white py-5 pl-4 whitespace-nowrap rounded-tl-xl">VENDOR ID</TableHead>
            <TableHead className="text-white whitespace-nowrap">VENDOR</TableHead>
            <TableHead className="text-white whitespace-nowrap">CONTACT NAME</TableHead>
            <TableHead className="text-white whitespace-nowrap">CONTACT EMAIL</TableHead>
            <TableHead className="text-white whitespace-nowrap">CONTACT PHONE</TableHead>
            <TableHead className="text-white whitespace-nowrap">ADDRESS</TableHead>
            <TableHead className="text-white whitespace-nowrap">CATEGORY</TableHead>
            <TableHead className="text-white whitespace-nowrap">COUNTRY</TableHead>
            <TableHead className="text-white whitespace-nowrap">PRIORITY</TableHead>
            <TableHead className="text-white ">ADDITIONAL INFORMATION</TableHead>
            <TableHead className="text-white whitespace-nowrap rounded-tr-xl"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={10} className="text-center py-8">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading suppliers...</span>
                </div>
              </TableCell>
            </TableRow>
          ) : suppliers && suppliers.length > 0 ? (
            suppliers.map((supplier, index) => (
              <TableRow
                key={supplier.uniqueKey}
                className={cn(
                  "h-[72px]",
                  index % 2 === 0 ? "bg-purple-50" : "bg-blue-50",
                  editingIndex === index ? "bg-blue-100" : "hover:cursor-pointer",
                )}
                onDoubleClick={(e) => {
                  e.preventDefault()
                  startEditing(index)
                }}
                onClick={() => router.push(`/suppliers/detail`, { scroll: false })}
              >
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.vendorId}
                      onChange={(e) => handleEditChange("vendorId", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.vendorId
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.contactName}
                      onChange={(e) => handleEditChange("contactName", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={supplier.vendor.logo || `https://avatar.iran.liara.run/public/${index + 30}`}
                        />
                        <AvatarFallback>{supplier.contactName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{supplier.contactName}</span>
                        {/* <span className="text-xs text-muted-foreground">{supplier.vendor.name}</span> */}
                      </div>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.vendor.name}
                      onChange={(e) => handleEditChange("vendor.name", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.vendor.name
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="email"
                      value={editingSupplier.contactEmail}
                      onChange={(e) => handleEditChange("contactEmail", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.contactEmail
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.contactPhone}
                      onChange={(e) => handleEditChange("contactPhone", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.contactPhone
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.address}
                      onChange={(e) => handleEditChange("address", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.address
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.category}
                      onChange={(e) => handleEditChange("category", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.category
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {/* {supplier.country.primary && (
                      <Image src={supplier.country.primary || "/placeholder.svg"} alt="flag" width={20} height={20} />
                    )}
                    {supplier.country.secondary && <span className="mx-1">{">"}</span>}
                    {supplier.country.secondary && (
                      <Image src={supplier.country.secondary || "/placeholder.svg"} alt="flag" />
                    )} */}
                    <div>{supplier.country}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={prioritySuppliers.find(p => p.accountCode === supplier.vendorId)?.supplierUsers[0]?.priority || 'Legenda'}
                    onValueChange={(value) => {
                      const originalSupplier = prioritySuppliers.find(p => p.accountCode === supplier.vendorId)
                      if (originalSupplier) {
                        handlePriorityUpdate(originalSupplier, value)
                      }
                    }}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Legenda">Legenda</SelectItem>
                      <SelectItem value="Priority 2">Priority 2</SelectItem>
                      <SelectItem value="Priority 3">Priority 3</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="w-12">
                  {editingIndex === index && editingSupplier ? (
                    <input
                      type="text"
                      value={editingSupplier.additionalInfo}
                      onChange={(e) => handleEditChange("additionalInfo", e.target.value)}
                      className="w-full p-1 border rounded"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    supplier.additionalInfo
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingSupplier ? (
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          saveEditing()
                        }}
                        className="p-1 bg-green-100 rounded hover:bg-green-200"
                      >
                        <Check className="h-4 w-4 text-green-600" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          cancelEditing()
                        }}
                        className="p-1 bg-red-100 rounded hover:bg-red-200"
                      >
                        <X className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  ) : (
                    // <MenuPopover trigger={
                    // <Button variant="ghost" size="icon">
                    //   <EllipsisVertical className="h-4 w-4 text-gray-600" />
                    // </Button>
                    // }
                    // />
                    <MenuPopover
                      trigger={
                        <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                          <EllipsisVertical className="h-4 w-4 text-gray-600" />
                        </Button>
                      }
                      open={isMenuOpen}
                      onOpenChange={setIsMenuOpen}
                      onDetails={() => {
                        handleDetailsClick(supplier)
                        setIsMenuOpen(false) // Force close the popover when opening the modal
                      }}
                      onEdit={() => startEditing(index)}
                      onDelete={() => { /* Add delete logic if needed, e.g., remove from suppliers array */ }}
                      userRole="supplier"
                      isConditionallyRendered={true}
                    />
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={10} className="text-center py-4">
                No suppliers found. Add a new supplier using the button below.
              </TableCell>
            </TableRow>
          )}
          {/* Add New Line Button Row */}
          <TableRow className={cn("h-[72px] bg-purple-50")}>
            <TableCell colSpan={8}></TableCell>
            <TableCell colSpan={2} className="p-0">
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    onClick={openAddPopover}
                    className="w-full h-12 bg-green-400 hover:bg-green-500 text-white rounded-lg flex items-center justify-center gap-2"
                  >
                    <Plus className="h-5 w-5" />
                    Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='element productdevelopmentpopup overflow-y-scroll min-h-52 w-[400px] h-[500px] rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]'
                  align='end'
                >
                  <div className="flex flex-col space-y-4">
                    <div className='flex items-center justify-between p-1 '>
                      <h1>Add New line Information</h1>
                      <X
                        className='hover:cursor-pointer'
                        onClick={() => setIsPopoverOpen(false)}
                      />
                    </div>

                    <div className="grid gap-3 px-4">
                      <div className="space-y-1">
                        <Label htmlFor="vendorId" className="text-right text-sm">
                          Vendor ID
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="vendorId"
                            type="text"
                            value={newSupplier.vendorId}
                            onChange={(e) => handleInputChange("vendorId", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="1001"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="vendor" className="text-right text-sm">
                          Vendor
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="vendor"
                            type="text"
                            value={newSupplier.vendor.name}
                            onChange={(e) => handleInputChange("vendor.name", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="FoamTech Ltd."
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="contactName" className="text-right text-sm">
                          Contact Name
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="contactName"
                            type="text"
                            value={newSupplier.contactName}
                            onChange={(e) => handleInputChange("contactName", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="Laura Smits"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="contactEmail" className="text-right text-sm">
                          Contact Email
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="contactEmail"
                            type="email"
                            value={newSupplier.contactEmail}
                            onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="li@ft.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="contactPhone" className="text-right text-sm">
                          Contact Phone
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="contactPhone"
                            type="text"
                            value={newSupplier.contactPhone}
                            onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="+49 323 232 ..."
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="address" className="text-right text-sm">
                          Address
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="address"
                            type="text"
                            value={newSupplier.address}
                            onChange={(e) => handleInputChange("address", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="Colton road, Nz"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="category" className="text-right text-sm">
                          Category
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="category"
                            type="text"
                            value={newSupplier.category}
                            onChange={(e) => handleInputChange("category", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="Electronics"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="additionalInfo" className="text-right text-sm">
                          Additional Info
                        </Label>
                        <div className="col-span-3">
                          <input
                            id="additionalInfo"
                            type="text"
                            value={newSupplier.additionalInfo}
                            onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                            placeholder="Reliable partner..."
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <Button className="rounded-full bg-transparent text-blue-950" size="sm" onClick={() => setIsPopoverOpen(false)}>
                        Cancel
                      </Button>
                      <Button size="sm" className="rounded-full" onClick={addNewProduct}>
                        Save Supplier
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>


      <UserDetailModal
        isOpen={isUserDetailModalOpen}
        onClose={() => setIsUserDetailModalOpen(false)}
        user={selectedUser}
      />
    </div>
  )
}
