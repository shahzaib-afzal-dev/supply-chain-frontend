'use client'
import { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Check, Package, Plus, X } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

export interface ProductItem {
  name: string
  accountable: {
    name: string
    avatar: string
    department: string
  }
  type: {
    status: string
  }
  reference1: string
  reference2: {
    etd: string
    code: string
  }
  country: string
  brand: string
  originalSamples: string
  retailOrOnline: string
}

interface EditableProductListViewProps {
  initialProducts?: ProductItem[]
  onAddProduct?: (product: ProductItem) => void
  title?: string
  onUpdateProduct?: (index: number, product: ProductItem) => void
}

export default function EditableProductListView({
  initialProducts = [], // Provide default empty array
  onAddProduct,
  title = 'Legenda',
  onUpdateProduct
}: EditableProductListViewProps) {
  const [products, setProducts] = useState<ProductItem[]>(initialProducts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

  // Form state for new product
  const [newProduct, setNewProduct] = useState<ProductItem>({
    name: '',
    accountable: {
      name: '',
      avatar: '',
      department: 'Ocean Electronic'
    },
    type: {
      status: 'Pending'
    },
    reference1: '',
    reference2: {
      etd: '',
      code: '92072 XPR-0108-0063'
    },
    country: '',
    brand: '',
    originalSamples: '',
    retailOrOnline: ''
  })

  // Function to open dialog with default values
  const openAddDialog = () => {
    setNewProduct({
      name: '',
      accountable: {
        name: '',
        avatar: '',
        department: 'Ocean Electronic'
      },
      type: {
        status: 'Pending'
      },
      reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
      reference2: {
        etd: new Date()
          .toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          })
          .replace(/\//g, '-'),
        code: '92072 XPR-0108-0063'
      },
      country: 'USA',
      brand: '',
      originalSamples: '',
      retailOrOnline: ''
    })
    setIsDialogOpen(true)
  }

  // Function to handle form input changes for new product
  const handleInputChange = (field: string, value: string) => {
    if (field === 'accountable.name') {
      setNewProduct({
        ...newProduct,
        accountable: {
          ...newProduct.accountable,
          name: value,
          avatar: value
            ? `https://avatar.iran.liara.run/public/${value.length + 30}`
            : ''
        }
      })
    } else if (field === 'reference2.etd') {
      setNewProduct({
        ...newProduct,
        reference2: {
          ...newProduct.reference2,
          etd: value
        }
      })
    } else if (field === 'type.status') {
      setNewProduct({
        ...newProduct,
        type: {
          status: value
        }
      })
    } else {
      setNewProduct({
        ...newProduct,
        [field]: value
      })
    }
  }

  // Function to add the new product
  const addNewProduct = () => {
    if (
      !newProduct.name ||
      !newProduct.accountable.name ||
      !newProduct.reference1
    ) {
      return
    }

    setProducts([...products, newProduct])

    if (onAddProduct) {
      onAddProduct(newProduct)
    }

    setIsDialogOpen(false)
  }

  // Function to start editing a product
  const startEditing = (index: number) => {
    setEditingIndex(index)
    setEditingProduct({ ...products[index] })
  }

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

    if (field === 'accountable.name') {
      setEditingProduct({
        ...editingProduct,
        accountable: {
          ...editingProduct.accountable,
          name: value,
          avatar: value
            ? `https://avatar.iran.liara.run/public/${value.length + 30}`
            : ''
        }
      })
    } else if (field === 'reference2.etd') {
      setEditingProduct({
        ...editingProduct,
        reference2: {
          ...editingProduct.reference2,
          etd: value
        }
      })
    } else if (field === 'type.status') {
      setEditingProduct({
        ...editingProduct,
        type: {
          status: value
        }
      })
    } else {
      setEditingProduct({
        ...editingProduct,
        [field]: value
      })
    }
  }

  return (
    <div className='relative mt-12'>
      <div
        className={`absolute -top-10 left-0 ${title == 'Legenda' ? 'bg-[#FF5C5C]' : title == 'Priority 1' ? 'bg-[#7874FF]' : 'bg-[#FFA646]'} z-10 rounded-t-lg px-6 py-2`}
      >
        <span className='font-medium text-white'>{title}</span>
      </div>

      <Table>
        <TableHeader className='sideBar text-white'>
          <TableRow>
            <TableHead className='whitespace-nowrap rounded-tl-xl py-5 pl-8 text-white'>
              NAME
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              ACCOUNTABLE
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              VERVALDATUM
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>TYPE</TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='whitespace-nowrap rounded-tr-xl text-white'>
              REFERENCE 2
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products && products.length > 0 ? (
            // Map through products if they exist
            products.map((product, index) => (
              <TableRow
                key={`${product.reference1}-${index}`}
                className={cn(
                  'h-[72px]',
                  index % 2 === 0 ? 'bg-purple-50' : 'bg-blue-50',
                  editingIndex === index
                    ? 'bg-blue-100'
                    : 'hover:cursor-pointer'
                )}
                onDoubleClick={e => {
                  e.preventDefault()
                  startEditing(index)
                }}
              >
                <TableCell>
                  {editingIndex === index && editingProduct ? (
                    <input
                      type='text'
                      value={editingProduct.name}
                      onChange={e => handleEditChange('name', e.target.value)}
                      className='w-full rounded border p-1'
                      onClick={e => e.stopPropagation()}
                    />
                  ) : (
                    <div className='whitespace-nowrap text-sm'>
                      {product.name}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {editingIndex === index && editingProduct ? (
                    <input
                      type='text'
                      value={editingProduct.accountable.name}
                      onChange={e =>
                        handleEditChange('accountable.name', e.target.value)
                      }
                      className='w-full rounded border p-1'
                      onClick={e => e.stopPropagation()}
                    />
                  ) : (
                    <div className='flex items-center gap-2 whitespace-nowrap'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage src={product.accountable.avatar} />
                        <AvatarFallback>
                          {product.accountable.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-sm font-medium'>
                          {product.accountable.name}
                        </span>
                        <span className='text-xs text-muted-foreground'>
                          {product.accountable.department}
                        </span>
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
                      value={editingProduct.type.status}
                      onChange={e =>
                        handleEditChange('type.status', e.target.value)
                      }
                      className='w-full rounded border p-1'
                      onClick={e => e.stopPropagation()}
                    >
                      <option value='InProgress'>InProgress</option>
                      <option value='Pending'>Pending</option>
                      <option value='Completed'>Completed</option>
                    </select>
                  ) : (
                    <Badge
                      variant='outline'
                      className='rounded-md border-amber-300 bg-amber-100 px-2 py-1 text-amber-800'
                    >
                      <span className='text-xs'>• </span>
                      {product.type.status}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className='font-medium'>
                  {editingIndex === index && editingProduct ? (
                    <input
                      type='text'
                      value={editingProduct.reference1}
                      onChange={e =>
                        handleEditChange('reference1', e.target.value)
                      }
                      className='w-full rounded border p-1'
                      onClick={e => e.stopPropagation()}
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
                        value={editingProduct.reference2.etd}
                        onChange={e =>
                          handleEditChange('reference2.etd', e.target.value)
                        }
                        className='w-full rounded border p-1'
                        onClick={e => e.stopPropagation()}
                      />
                      <div className='flex gap-1'>
                        <button
                          onClick={e => {
                            e.stopPropagation()
                            saveEditing()
                          }}
                          className='rounded bg-green-100 p-1 hover:bg-green-200'
                        >
                          <Check className='h-4 w-4 text-green-600' />
                        </button>
                        <button
                          onClick={e => {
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
                        ETD {product.reference2.etd} NAC
                      </span>
                      <span className='text-xs text-muted-foreground'>
                        {product.reference2.code}
                      </span>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            // Show a message if no products exist
            <TableRow>
              <TableCell colSpan={6} className='py-4 text-center'>
                No products found. Add a new product using the button below.
              </TableCell>
            </TableRow>
          )}
          {/* Add New Line Button Row */}
          <TableRow className={cn('h-[72px] bg-purple-50')}>
            <TableCell colSpan={5}></TableCell>
            <TableCell colSpan={1} className='p-0'>
              <Popover open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <PopoverTrigger asChild>
                  <Button
                    onClick={openAddDialog}
                    className='flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-400 text-white hover:bg-green-500'
                  >
                    <Plus className='h-5 w-5' />
                    Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg'
                  align='start'
                >
                  <div className='flex items-center justify-between p-1 px-4'>
                    <h1>Add New line Information</h1>
                    <X
                      className='hover:cursor-pointer'
                      onClick={() => setIsDialogOpen(false)}
                    />
                  </div>
                  <div className='grid gap-4 px-4 py-4'>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='vendor'
                        className='text-sm font-medium text-[#012F53]'
                      >
                        Vendor
                      </Label>
                      <Select
                        defaultValue={newProduct.name}
                        onValueChange={value =>
                          handleInputChange('name', value)
                        }
                      >
                        <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                          <SelectValue placeholder='Select vendor' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Guangzhou Textile, Ltd'>
                            Guangzhou Textile, Ltd
                          </SelectItem>
                          <SelectItem value='Shanghai Electronics Co.'>
                            Shanghai Electronics Co.
                          </SelectItem>
                          <SelectItem value='Shenzhen Tech Ltd'>
                            Shenzhen Tech Ltd
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='destinationCountry'
                        className='text-sm font-medium text-[#012F53]'
                      >
                        Destination Country
                      </Label>
                      <Select
                        defaultValue={newProduct.country}
                        onValueChange={value =>
                          handleInputChange('country', value)
                        }
                      >
                        <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                          <div className='flex items-center gap-2'>
                            {/* {newProduct.country === "USA" && (
                              <span className="inline-block w-5">🇺🇸</span>
                            )} */}
                            <SelectValue placeholder='Select country' />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='USA'>
                            <div className='flex items-center gap-2'>
                              <span>🇺🇸</span>
                              <span>United State</span>
                            </div>
                          </SelectItem>
                          <SelectItem value='Canada'>
                            <div className='flex items-center gap-2'>
                              <span>🇨🇦</span>
                              <span>Canada</span>
                            </div>
                          </SelectItem>
                          <SelectItem value='United Kingdom'>
                            <div className='flex items-center gap-2'>
                              <span>🇬🇧</span>
                              <span>United Kingdom</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='brand'
                        className='text-sm font-medium text-[#012F53]'
                      >
                        Brand
                      </Label>
                      <input
                        id='brand'
                        type='text'
                        value={newProduct.brand}
                        onChange={e =>
                          handleInputChange('brand', e.target.value)
                        }
                        className='w-full rounded-lg border bg-white p-2'
                        placeholder='Enter Brand'
                      />
                    </div>
                    <div className='grid grid-cols-2 gap-4'>
                      <div className='space-y-1'>
                        <Label
                          htmlFor='originalSamples'
                          className='text-sm font-medium text-[#012F53]'
                        >
                          Original Samples Available
                        </Label>
                        <Select
                          defaultValue={newProduct.originalSamples}
                          onValueChange={value =>
                            handleInputChange('originalSamples', value)
                          }
                        >
                          <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='Yes'>Yes</SelectItem>
                            <SelectItem value='No'>No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className='space-y-1'>
                        <Label
                          htmlFor='retailOrOnline'
                          className='text-sm font-medium text-[#012F53]'
                        >
                          Retail or Online
                        </Label>
                        <Select
                          defaultValue={newProduct.retailOrOnline}
                          onValueChange={value =>
                            handleInputChange('retailOrOnline', value)
                          }
                        >
                          <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value='Online'>Online</SelectItem>
                            <SelectItem value='Retail'>Retail</SelectItem>
                            <SelectItem value='Both'>Both</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='accountable'
                        className='text-sm font-medium text-[#012F53]'
                      >
                        Accountable
                      </Label>
                      <input
                        id='accountable'
                        type='text'
                        value={newProduct.accountable.name}
                        onChange={e =>
                          handleInputChange('accountable.name', e.target.value)
                        }
                        className='w-full rounded-lg border bg-white p-2'
                        placeholder='Person Name'
                      />
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='status'
                        className='text-sm font-medium text-[#012F53]'
                      >
                        Status
                      </Label>
                      <Select
                        defaultValue={newProduct.type.status}
                        onValueChange={value =>
                          handleInputChange('type.status', value)
                        }
                      >
                        <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                          <SelectValue placeholder='Select Status' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='InProgress'>InProgress</SelectItem>
                          <SelectItem value='Pending'>Pending</SelectItem>
                          <SelectItem value='Completed'>Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='reference1'
                        className='text-right text-[#012F53]'
                      >
                        Reference 1
                      </Label>
                      <div className='col-span-3'>
                        <input
                          id='reference1'
                          type='text'
                          value={newProduct.reference1}
                          onChange={e =>
                            handleInputChange('reference1', e.target.value)
                          }
                          className='w-full rounded-lg border p-2'
                          placeholder='Enter Reference 1'
                        />
                      </div>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='reference2'
                        className='text-right text-[#012F53]'
                      >
                        Reference 2
                      </Label>
                      <div className='col-span-3'>
                        <input
                          id='reference2'
                          type='text'
                          value={newProduct.reference2.code}
                          onChange={e =>
                            handleInputChange('reference2', e.target.value)
                          }
                          className='w-full rounded-lg border p-2'
                          placeholder='Enter Reference 2'
                        />
                      </div>
                    </div>
                    <div className='space-y-1'>
                      <Label
                        htmlFor='etd'
                        className='text-right text-[#012F53]'
                      >
                        Deadline
                      </Label>
                      <div className='col-span-3'>
                        <input
                          id='etd'
                          type='text'
                          value={newProduct.reference2.etd}
                          onChange={e =>
                            handleInputChange('reference2.etd', e.target.value)
                          }
                          className='w-full rounded-lg border p-2'
                          placeholder='Enter Deadline'
                        />
                      </div>
                    </div>
                  </div>
                  <div className='flex justify-end'>
                    <div className='rounded-full bg-white p-1'>
                      <Button
                        variant='outline'
                        className='rounded-full border-none'
                        onClick={() => setIsDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button className='rounded-full' onClick={addNewProduct}>
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}

// "use client"
// import { useEffect, useRef, useState } from "react"
// import type React from "react"

// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Button } from "@/components/ui/button"
// import { cn } from "@/lib/utils"
// import { Check, GripVertical, Package, Plus, X } from "lucide-react"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { Label } from "@/components/ui/label"

// // Add drag styles
// const dragStyles = `
//   .dragging-row {
//     opacity: 0.5;
//     box-shadow: 0 0 0 2px #3b82f6;
//     position: relative;
//     z-index: 10;
//   }

//   .drop-indicator {
//     height: 4px;
//     background-color: #3b82f6;
//     margin: -2px 0;
//     border-radius: 2px;
//     position: relative;
//     z-index: 20;
//   }

//   .drop-target-table {
//     outline: 2px dashed #3b82f6;
//     outline-offset: 4px;
//   }

//   .touch-dragging {
//     position: absolute;
//     z-index: 100;
//     pointer-events: none;
//     opacity: 0.8;
//     transform: scale(0.95);
//     transition: none;
//     box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//   }
// `

// // Global state to track dragged product across different table instances
// type DraggedProductState = {
//   product: ProductItem | null
//   sourceTableId: string | null
//   sourceIndex: number | null
// }

// const globalDragState: DraggedProductState = {
//   product: null,
//   sourceTableId: null,
//   sourceIndex: null,
// }

// export interface ProductItem {
//   id?: string // Add an id field for tracking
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
// }

// interface EditableProductListViewProps {
//   initialProducts?: ProductItem[]
//   onAddProduct?: (product: ProductItem) => void
//   title?: string
//   onUpdateProduct?: (index: number, product: ProductItem) => void
//   tableId?: string // Unique identifier for this table instance
//   onProductDraggedOut?: (product: ProductItem, index: number) => void // Called when a product is dragged out
//   onProductDraggedIn?: (product: ProductItem, targetIndex: number) => void // Called when a product is dragged in
// }

// export default function EditableProductListView({
//   initialProducts = [], // Provide default empty array
//   onAddProduct,
//   title = "Legenda",
//   onUpdateProduct,
//   tableId = "default", // Default table ID
//   onProductDraggedOut,
//   onProductDraggedIn,
// }: EditableProductListViewProps) {
//   const [products, setProducts] = useState<ProductItem[]>(initialProducts)
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [editingIndex, setEditingIndex] = useState<number | null>(null)
//   const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)

//   // Drag and drop states
//   const [draggedRowIndex, setDraggedRowIndex] = useState<number | null>(null)
//   const [dragOverRowIndex, setDragOverRowIndex] = useState<number | null>(null)
//   const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)
//   const [isDropTarget, setIsDropTarget] = useState(false)

//   // Touch drag states
//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchRow, setTouchRow] = useState<HTMLElement | null>(null)
//   const [touchRowClone, setTouchRowClone] = useState<HTMLElement | null>(null)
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
//   })

//   // Cleanup for touch dragging
//   useEffect(() => {
//     return () => {
//       if (touchTimeoutRef.current) {
//         clearTimeout(touchTimeoutRef.current)
//       }

//       // Safely remove the clone if it exists and is a child of document.body
//       if (touchRowClone && document.body.contains(touchRowClone)) {
//         document.body.removeChild(touchRowClone)
//       }
//     }
//   }, [touchRowClone])

//   // Generate a unique ID for a product if it doesn't have one
//   const ensureProductId = (product: ProductItem): ProductItem => {
//     if (!product.id) {
//       return {
//         ...product,
//         id: Math.random().toString(36).substring(2, 9),
//       }
//     }
//     return product
//   }

//   // Make sure all products have IDs
//   useEffect(() => {
//     setProducts(products.map(ensureProductId))
//   }, [])

//   // Function to handle drag start
//   const handleDragStart = (e: React.DragEvent, index: number) => {
//     if (editingIndex !== null) return // Don't allow dragging while editing

//     const product = products[index]

//     // Set data for transfer
//     e.dataTransfer.setData("application/json", JSON.stringify(ensureProductId(product)))
//     e.dataTransfer.setData("text/plain", product.name)
//     e.dataTransfer.setData("sourceTableId", tableId)
//     e.dataTransfer.setData("sourceIndex", index.toString())
//     e.dataTransfer.effectAllowed = "move"

//     // Update global state
//     globalDragState.product = product
//     globalDragState.sourceTableId = tableId
//     globalDragState.sourceIndex = index

//     // Update local state
//     setDraggedRowIndex(index)

//     // Add visual feedback after a short delay
//     setTimeout(() => {
//       const row = document.getElementById(`product-row-${tableId}-${index}`)
//       if (row) {
//         row.classList.add("dragging-row")
//       }
//     }, 0)
//   }

//   // Function to handle drag over
//   const handleDragOver = (e: React.DragEvent) => {
//     e.preventDefault()

//     // If we're dragging from the same table, or if there's a valid product being dragged
//     if (
//       (globalDragState.sourceTableId === tableId && globalDragState.product) ||
//       (globalDragState.sourceTableId !== tableId && globalDragState.product)
//     ) {
//       e.dataTransfer.dropEffect = "move"
//       setIsDropTarget(true)
//     }
//   }

//   // Function to handle drag over a row
//   const handleDragOverRow = (e: React.DragEvent, index: number) => {
//     e.preventDefault()

//     // Don't show drop indicator if dragging over the same row
//     if (draggedRowIndex === index && globalDragState.sourceTableId === tableId) return

//     setDragOverRowIndex(index)

//     // Determine if we're dragging over the top or bottom half of the row
//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? "top" : "bottom"
//     setDragOverPosition(position)
//   }

//   // Function to handle drag leave
//   const handleDragLeave = (e: React.DragEvent) => {
//     // Only reset if we're leaving the table, not just moving between rows
//     if (!e.currentTarget.contains(e.relatedTarget as Node)) {
//       setDragOverRowIndex(null)
//       setDragOverPosition(null)
//       setIsDropTarget(false)
//     }
//   }

//   // Function to handle drop
//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault()

//     try {
//       // Get the dropped product data
//       const productData = e.dataTransfer.getData("application/json")
//       if (!productData) return

//       const droppedProduct = JSON.parse(productData) as ProductItem
//       const sourceTableId = e.dataTransfer.getData("sourceTableId")
//       const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"), 10)

//       // If dropping in the same table, reorder
//       if (sourceTableId === tableId) {
//         // Don't do anything if dropping on the same position
//         if (
//           sourceIndex === dragOverRowIndex ||
//           (sourceIndex === dragOverRowIndex - 1 && dragOverPosition === "bottom") ||
//           (sourceIndex === dragOverRowIndex + 1 && dragOverPosition === "top")
//         ) {
//           resetDragState()
//           return
//         }

//         // Create a new array without the dragged item
//         const newProducts = [...products]
//         newProducts.splice(sourceIndex, 1)

//         // Determine the insert position
//         let insertIndex = dragOverRowIndex
//         if (dragOverRowIndex !== null) {
//           // Adjust index if we removed an item before the drop position
//           if (sourceIndex < dragOverRowIndex) {
//             insertIndex--
//           }

//           // Adjust based on top/bottom position
//           if (dragOverPosition === "bottom") {
//             insertIndex++
//           }
//         } else {
//           // If not dropping on a specific row, add to the end
//           insertIndex = newProducts.length
//         }

//         // Insert at the new position
//         newProducts.splice(insertIndex, 0, droppedProduct)
//         setProducts(newProducts)

//         // Notify parent if needed
//         if (onUpdateProduct) {
//           onUpdateProduct(insertIndex, droppedProduct)
//         }
//       }
//       // If dropping from another table
//       else if (globalDragState.product) {
//         // Determine the insert position
//         let insertIndex = dragOverRowIndex !== null ? dragOverRowIndex : products.length

//         // Adjust based on top/bottom position
//         if (dragOverPosition === "bottom" && dragOverRowIndex !== null) {
//           insertIndex++
//         }

//         // Insert the product
//         const newProducts = [...products]
//         newProducts.splice(insertIndex, 0, droppedProduct)
//         setProducts(newProducts)

//         // Notify parent that a product was dragged in
//         if (onProductDraggedIn) {
//           onProductDraggedIn(droppedProduct, insertIndex)
//         }

//         // Notify the source table that a product was dragged out
//         if (sourceTableId !== tableId && onProductDraggedOut && globalDragState.sourceIndex !== null) {
//           onProductDraggedOut(droppedProduct, globalDragState.sourceIndex)
//         }
//       }
//     } catch (error) {
//       console.error("Error handling drop:", error)
//     }

//     resetDragState()
//   }

//   // Function to handle drag end
//   const handleDragEnd = () => {
//     resetDragState()
//   }

//   // Reset all drag state
//   const resetDragState = () => {
//     // Reset global state
//     globalDragState.product = null
//     globalDragState.sourceTableId = null
//     globalDragState.sourceIndex = null

//     // Reset local state
//     setDraggedRowIndex(null)
//     setDragOverRowIndex(null)
//     setDragOverPosition(null)
//     setIsDropTarget(false)

//     // Reset styles
//     document.querySelectorAll(".dragging-row").forEach((el) => {
//       el.classList.remove("dragging-row")
//     })

//     document.querySelectorAll(".drop-target-table").forEach((el) => {
//       el.classList.remove("drop-target-table")
//     })
//   }

//   // Touch handlers
//   const handleTouchStart = (e: React.TouchEvent, index: number) => {
//     if (editingIndex !== null) return // Don't allow dragging while editing

//     const touch = e.touches[0]
//     const row = e.currentTarget as HTMLElement
//     const rect = row.getBoundingClientRect()

//     // Store the offset of the touch within the row
//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top,
//     })

//     // Reset touch move counter
//     touchMoveCountRef.current = 0

//     // Set a timeout to start dragging after a short hold
//     touchTimeoutRef.current = setTimeout(() => {
//       const product = products[index]

//       // Update global state
//       globalDragState.product = ensureProductId(product)
//       globalDragState.sourceTableId = tableId
//       globalDragState.sourceIndex = index

//       setTouchDragging(true)
//       setDraggedRowIndex(index)
//       setTouchRow(row)

//       // Create a clone of the row for dragging
//       const clone = row.cloneNode(true) as HTMLElement
//       clone.classList.add("touch-dragging")
//       clone.style.width = `${rect.width}px`
//       clone.style.left = `${touch.clientX - touchOffset.x}px`
//       clone.style.top = `${touch.clientY - touchOffset.y}px`
//       document.body.appendChild(clone)
//       setTouchRowClone(clone)

//       // Add visual feedback to the original row
//       row.classList.add("dragging-row")
//     }, 300) // 300ms hold to start dragging
//   }

//   const handleTouchMove = (e: React.TouchEvent) => {
//     // Increment the move counter
//     touchMoveCountRef.current += 1

//     // If we've moved significantly before the drag starts, cancel the timeout
//     if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//       return
//     }

//     if (!touchDragging || !touchRowClone) return

//     // Prevent scrolling when dragging
//     e.preventDefault()

//     const touch = e.touches[0]
//     setTouchPosition({
//       x: touch.clientX,
//       y: touch.clientY,
//     })

//     // Move the clone with the touch
//     touchRowClone.style.left = `${touch.clientX - touchOffset.x}px`
//     touchRowClone.style.top = `${touch.clientY - touchOffset.y}px`

//     // Find elements under the touch point
//     const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)

//     // Find if we're over a row or table
//     let rowElement = null
//     let tableElement = null

//     for (const element of elementsUnderTouch) {
//       // Check for product row
//       if (element.classList.contains("product-row") && element !== touchRow) {
//         rowElement = element as HTMLElement
//         break
//       }

//       // Check for table
//       if (element.classList.contains("product-table")) {
//         tableElement = element as HTMLElement
//         break
//       }
//     }

//     // Reset all states first
//     setDragOverRowIndex(null)
//     setDragOverPosition(null)
//     setIsDropTarget(false)

//     // Remove highlight from all tables
//     document.querySelectorAll(".product-table").forEach((table) => {
//       table.classList.remove("drop-target-table")
//     })

//     // If over a row, determine position
//     if (rowElement) {
//       const rowId = rowElement.id
//       const match = rowId.match(/product-row-(.+)-(\d+)/)

//       if (match) {
//         const targetTableId = match[1]
//         const rowIndex = Number.parseInt(match[2], 10)

//         const rect = rowElement.getBoundingClientRect()
//         const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"

//         setDragOverRowIndex(rowIndex)
//         setDragOverPosition(position)

//         // Highlight the table this row belongs to
//         const table = rowElement.closest(".product-table")
//         if (table) {
//           table.classList.add("drop-target-table")
//           setIsDropTarget(true)
//         }
//       }
//     }
//     // If over a table but not a row
//     else if (tableElement) {
//       tableElement.classList.add("drop-target-table")
//       setIsDropTarget(true)
//     }
//   }

//   const handleTouchEnd = (e: React.TouchEvent) => {
//     // Clear the timeout if touch ends before dragging starts
//     if (touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//     }

//     if (!touchDragging) return

//     // Find the element under the touch point
//     const touch = e.changedTouches[0]
//     const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)

//     let targetTableId = null
//     let targetRowIndex = null
//     let targetPosition = null

//     // Find if we're over a row or table
//     for (const element of elementsUnderTouch) {
//       // Check for product row
//       if (element.classList.contains("product-row") && element !== touchRow) {
//         const rowId = element.id
//         const match = rowId.match(/product-row-(.+)-(\d+)/)

//         if (match) {
//           targetTableId = match[1]
//           targetRowIndex = Number.parseInt(match[2], 10)

//           const rect = element.getBoundingClientRect()
//           targetPosition = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"
//           break
//         }
//       }

//       // Check for table
//       if (element.classList.contains("product-table")) {
//         const tableId = element.getAttribute("data-table-id")
//         if (tableId) {
//           targetTableId = tableId
//           break
//         }
//       }
//     }

//     // Handle the drop if we have a target
//     if (targetTableId && globalDragState.product) {
//       // If dropping in the same table
//       if (targetTableId === tableId) {
//         const sourceIndex = globalDragState.sourceIndex

//         if (sourceIndex !== null && targetRowIndex !== null) {
//           // Don't do anything if dropping on the same position
//           if (
//             sourceIndex === targetRowIndex ||
//             (sourceIndex === targetRowIndex - 1 && targetPosition === "bottom") ||
//             (sourceIndex === targetRowIndex + 1 && targetPosition === "top")
//           ) {
//             resetTouchDragState()
//             return
//           }

//           // Create a new array without the dragged item
//           const newProducts = [...products]
//           newProducts.splice(sourceIndex, 1)

//           // Determine the insert position
//           let insertIndex = targetRowIndex

//           // Adjust index if we removed an item before the drop position
//           if (sourceIndex < targetRowIndex) {
//             insertIndex--
//           }

//           // Adjust based on top/bottom position
//           if (targetPosition === "bottom") {
//             insertIndex++
//           }

//           // Insert at the new position
//           newProducts.splice(insertIndex, 0, globalDragState.product)
//           setProducts(newProducts)

//           // Notify parent if needed
//           if (onUpdateProduct) {
//             onUpdateProduct(insertIndex, globalDragState.product)
//           }
//         }
//       }
//       // If dropping to a different table
//       else if (targetTableId !== tableId) {
//         // This will be handled by the target table's event handlers
//         // We just need to remove the item from this table
//         if (globalDragState.sourceTableId === tableId && globalDragState.sourceIndex !== null) {
//           const newProducts = [...products]
//           newProducts.splice(globalDragState.sourceIndex, 1)
//           setProducts(newProducts)

//           // Notify parent that a product was dragged out
//           if (onProductDraggedOut) {
//             onProductDraggedOut(globalDragState.product, globalDragState.sourceIndex)
//           }
//         }
//       }
//     }

//     resetTouchDragState()
//   }

//   const resetTouchDragState = () => {
//     // Clean up
//     if (touchRow) {
//       touchRow.classList.remove("dragging-row")
//     }

//     // Safely remove the clone if it exists and is a child of document.body
//     if (touchRowClone && document.body.contains(touchRowClone)) {
//       document.body.removeChild(touchRowClone)
//       setTouchRowClone(null)
//     }

//     // Remove highlight from all tables
//     document.querySelectorAll(".product-table").forEach((table) => {
//       table.classList.remove("drop-target-table")
//     })

//     // Reset all states
//     setTouchDragging(false)
//     setTouchRow(null)
//     setDraggedRowIndex(null)
//     setDragOverRowIndex(null)
//     setDragOverPosition(null)
//     setIsDropTarget(false)

//     // Reset global state
//     globalDragState.product = null
//     globalDragState.sourceTableId = null
//     globalDragState.sourceIndex = null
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
//         className={`absolute -top-10 left-0 ${title == "Legenda" ? "bg-[#FF5C5C]" : title == "Priority 1" ? "bg-[#7874FF]" : "bg-[#FFA646]"} rounded-t-lg px-6 py-2 z-10`}
//       >
//         <span className="font-medium text-white">{title}</span>
//       </div>

//       <div
//         className={`product-table ${isDropTarget ? "drop-target-table" : ""}`}
//         data-table-id={tableId}
//         onDragOver={handleDragOver}
//         onDragLeave={handleDragLeave}
//         onDrop={handleDrop}
//       >
//         <Table>
//           <TableHeader className="sideBar text-white">
//             <TableRow>
//               <TableHead className="text-white py-5 pl-8 whitespace-nowrap rounded-tl-xl w-8"></TableHead>
//               <TableHead className="text-white py-5 pl-8 whitespace-nowrap">NAME</TableHead>
//               <TableHead className="text-white whitespace-nowrap">ACCOUNTABLE</TableHead>
//               <TableHead className="text-white whitespace-nowrap">VERVALDATUM</TableHead>
//               <TableHead className="text-white whitespace-nowrap">TYPE</TableHead>
//               <TableHead className="text-white whitespace-nowrap">REFERENCE 1</TableHead>
//               <TableHead className="text-white whitespace-nowrap rounded-tr-xl">REFERENCE 2</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {products && products.length > 0 ? (
//               // Map through products if they exist
//               products.map((product, index) => (
//                 <>
//                   {/* Drop indicator above row */}
//                   {dragOverRowIndex === index && dragOverPosition === "top" && (
//                     <tr>
//                       <td colSpan={7} className="p-0">
//                         <div className="drop-indicator"></div>
//                       </td>
//                     </tr>
//                   )}

//                   <TableRow
//                     key={`${product.reference1}-${index}`}
//                     id={`product-row-${tableId}-${index}`}
//                     className={cn(
//                       "h-[72px] product-row",
//                       index % 2 === 0 ? "bg-purple-50" : "bg-blue-50",
//                       editingIndex === index ? "bg-blue-100" : "hover:cursor-pointer",
//                       draggedRowIndex === index ? "dragging-row" : "",
//                     )}
//                     draggable={editingIndex !== index}
//                     onDragStart={(e) => handleDragStart(e, index)}
//                     onDragOver={(e) => handleDragOverRow(e, index)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={(e) => handleTouchStart(e, index)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                     onDoubleClick={(e) => {
//                       if (!touchDragging) {
//                         e.preventDefault()
//                         startEditing(index)
//                       }
//                     }}
//                   >
//                     <TableCell className="w-8">
//                       <div className="flex items-center justify-center cursor-grab">
//                         <GripVertical className="h-5 w-5 text-gray-400" />
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       {editingIndex === index && editingProduct ? (
//                         <input
//                           type="text"
//                           value={editingProduct.name}
//                           onChange={(e) => handleEditChange("name", e.target.value)}
//                           className="w-full p-1 border rounded"
//                           onClick={(e) => e.stopPropagation()}
//                         />
//                       ) : (
//                         <div className="whitespace-nowrap text-sm">{product.name}</div>
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       {editingIndex === index && editingProduct ? (
//                         <input
//                           type="text"
//                           value={editingProduct.accountable.name}
//                           onChange={(e) => handleEditChange("accountable.name", e.target.value)}
//                           className="w-full p-1 border rounded"
//                           onClick={(e) => e.stopPropagation()}
//                         />
//                       ) : (
//                         <div className="flex items-center gap-2 whitespace-nowrap">
//                           <Avatar className="h-8 w-8">
//                             <AvatarImage src={product.accountable.avatar || "/placeholder.svg"} />
//                             <AvatarFallback>{product.accountable.name.charAt(0)}</AvatarFallback>
//                           </Avatar>
//                           <div className="flex flex-col">
//                             <span className="text-sm font-medium">{product.accountable.name}</span>
//                             <span className="text-xs text-muted-foreground">{product.accountable.department}</span>
//                           </div>
//                         </div>
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       <div className="flex justify-center">
//                         <Package className="h-6 w-6 text-blue-950" />
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       {editingIndex === index && editingProduct ? (
//                         <select
//                           value={editingProduct.type.status}
//                           onChange={(e) => handleEditChange("type.status", e.target.value)}
//                           className="w-full p-1 border rounded"
//                           onClick={(e) => e.stopPropagation()}
//                         >
//                           <option value="InProgress">InProgress</option>
//                           <option value="Pending">Pending</option>
//                           <option value="Completed">Completed</option>
//                         </select>
//                       ) : (
//                         <Badge
//                           variant="outline"
//                           className="bg-amber-100 text-amber-800 border-amber-300 rounded-md px-2 py-1"
//                         >
//                           <span className="text-xs">• </span>
//                           {product.type.status}
//                         </Badge>
//                       )}
//                     </TableCell>
//                     <TableCell className="font-medium">
//                       {editingIndex === index && editingProduct ? (
//                         <input
//                           type="text"
//                           value={editingProduct.reference1}
//                           onChange={(e) => handleEditChange("reference1", e.target.value)}
//                           className="w-full p-1 border rounded"
//                           onClick={(e) => e.stopPropagation()}
//                         />
//                       ) : (
//                         product.reference1
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       {editingIndex === index && editingProduct ? (
//                         <div className="flex items-center gap-2">
//                           <input
//                             type="text"
//                             value={editingProduct.reference2.etd}
//                             onChange={(e) => handleEditChange("reference2.etd", e.target.value)}
//                             className="w-full p-1 border rounded"
//                             onClick={(e) => e.stopPropagation()}
//                           />
//                           <div className="flex gap-1">
//                             <button
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 saveEditing()
//                               }}
//                               className="p-1 bg-green-100 rounded hover:bg-green-200"
//                             >
//                               <Check className="h-4 w-4 text-green-600" />
//                             </button>
//                             <button
//                               onClick={(e) => {
//                                 e.stopPropagation()
//                                 cancelEditing()
//                               }}
//                               className="p-1 bg-red-100 rounded hover:bg-red-200"
//                             >
//                               <X className="h-4 w-4 text-red-600" />
//                             </button>
//                           </div>
//                         </div>
//                       ) : (
//                         <div className="flex flex-col whitespace-nowrap">
//                           <span className="text-sm">ETD {product.reference2.etd} NAC</span>
//                           <span className="text-xs text-muted-foreground">&nbsp;NAC</span>
//                           <span className="text-xs text-muted-foreground">{product.reference2.code}</span>
//                         </div>
//                       )}
//                     </TableCell>
//                   </TableRow>

//                   {/* Drop indicator below row */}
//                   {dragOverRowIndex === index && dragOverPosition === "bottom" && (
//                     <tr>
//                       <td colSpan={7} className="p-0">
//                         <div className="drop-indicator"></div>
//                       </td>
//                     </tr>
//                   )}
//                 </>
//               ))
//             ) : (
//               // Show a message if no products exist
//               <TableRow>
//                 <TableCell colSpan={7} className="text-center py-4">
//                   No products found. Add a new product using the button below.
//                 </TableCell>
//               </TableRow>
//             )}
//             {/* Add New Line Button Row */}
//             <TableRow className={cn("h-[72px] bg-purple-50")}>
//               <TableCell colSpan={6}></TableCell>
//               <TableCell colSpan={1} className="p-0">
//                 <Button
//                   onClick={openAddDialog}
//                   className="w-full h-12 bg-green-400 hover:bg-green-500 text-white rounded-lg flex items-center justify-center gap-2"
//                 >
//                   <Plus className="h-5 w-5" />
//                   Add New Line
//                 </Button>
//               </TableCell>
//             </TableRow>
//           </TableBody>
//         </Table>
//       </div>

//       {/* Add Product Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-[500px]">
//           <DialogHeader>
//             <DialogTitle>Add New Product</DialogTitle>
//             <DialogDescription>
//               Fill in the details for the new product line. Click save when you are done.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="name" className="text-right">
//                 Name
//               </Label>
//               <div className="col-span-3">
//                 <input
//                   id="name"
//                   type="text"
//                   value={newProduct.name}
//                   onChange={(e) => handleInputChange("name", e.target.value)}
//                   className="w-full p-2 border rounded"
//                   placeholder="RFQ RHB Start..."
//                 />
//               </div>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="accountable" className="text-right">
//                 Accountable
//               </Label>
//               <div className="col-span-3">
//                 <input
//                   id="accountable"
//                   type="text"
//                   value={newProduct.accountable.name}
//                   onChange={(e) => handleInputChange("accountable.name", e.target.value)}
//                   className="w-full p-2 border rounded"
//                   placeholder="Person name"
//                 />
//               </div>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="status" className="text-right">
//                 Status
//               </Label>
//               <div className="col-span-3">
//                 <select
//                   id="status"
//                   value={newProduct.type.status}
//                   onChange={(e) => handleInputChange("type.status", e.target.value)}
//                   className="w-full p-2 border rounded"
//                 >
//                   <option value="">Select status</option>
//                   <option value="InProgress">InProgress</option>
//                   <option value="Pending">Pending</option>
//                   <option value="Completed">Completed</option>
//                 </select>
//               </div>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="reference1" className="text-right">
//                 Reference 1
//               </Label>
//               <div className="col-span-3">
//                 <input
//                   id="reference1"
//                   type="text"
//                   value={newProduct.reference1}
//                   onChange={(e) => handleInputChange("reference1", e.target.value)}
//                   className="w-full p-2 border rounded"
//                   placeholder="RHB2412NL"
//                 />
//               </div>
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="etd" className="text-right">
//                 ETD Date
//               </Label>
//               <div className="col-span-3">
//                 <input
//                   id="etd"
//                   type="text"
//                   value={newProduct.reference2.etd}
//                   onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
//                   className="w-full p-2 border rounded"
//                   placeholder="DD-MM-YYYY"
//                 />
//               </div>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={addNewProduct}>Save Product</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }
