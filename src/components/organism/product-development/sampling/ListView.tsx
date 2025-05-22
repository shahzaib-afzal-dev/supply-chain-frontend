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
import { Check, Ellipsis, Equal, Plus, Upload, X } from 'lucide-react'
import { Label } from '@/components/ui/label'
import LinkSvg from '@/assets/productDevelopment/Link.svg'
import Image from 'next/image'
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
}

interface SamplingListViewProps {
  initialProducts?: ProductItem[]
  onAddProduct?: (product: ProductItem) => void
  title?: string
  onUpdateProduct?: (index: number, product: ProductItem) => void
}

export default function SamplingListView({
  initialProducts = [], // Provide default empty array
  onAddProduct,
  title = 'Legenda',
  onUpdateProduct
}: SamplingListViewProps) {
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
    }
  })
  // const [isOpen, setIsOpen] = useState(false)
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  )

  const toggleDropdown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setOpenDropdownIndex(openDropdownIndex === index ? null : index)
  }

  // const toggleDropdown = () => {
  //   setIsOpen(!isOpen)
  // }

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
      }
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
            <TableHead className='text-ce whitespace-nowrap text-white'>
              TYPE
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              REFERENCE 1
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              REFERENCE 2
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              FILE UPLOAD
            </TableHead>
            <TableHead className='whitespace-nowrap text-white'>
              Drive link
            </TableHead>
            <TableHead className='whitespace-nowrap rounded-tr-xl text-white'></TableHead>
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
                {/* <TableCell>
                  <div className="flex justify-center">
                    <Package className="h-6 w-6 text-blue-950" />
                  </div>
                </TableCell> */}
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
                      className='rounded-md border-red-300 bg-[#85000033] px-2 py-1 text-[#D10000]'
                    >
                      <span className='pr-1 text-xs'>• </span>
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
                <TableCell className='relative'>
                  <Button
                    onClick={e => toggleDropdown(index, e)}
                    className='samplingUploadBtn flex w-fit items-center justify-start gap-2 rounded-2xl px-3 py-1 text-xs text-white'
                  >
                    <Upload className='h-4 w-4 text-white' />
                    Upload
                  </Button>

                  {/* Upload Dropdown - Fixed positioning */}
                  {openDropdownIndex === index && (
                    <div className='absolute -left-44 z-50 mt-2'>
                      <div className='w-[300px] rounded-lg bg-[#E3E3E37D] p-4 shadow-2xl'>
                        {/* Upload Options */}
                        <div className='mb-4 flex w-fit gap-2 p-1'>
                          <div className='flex gap-2 rounded-full bg-white p-1'>
                            <button className='flex-1 whitespace-nowrap rounded-full bg-[#f0f0f0] px-4 py-2 text-xs font-medium text-[#333]'>
                              Upload picture
                            </button>
                            <button className='flex-1 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium text-[#333] hover:bg-[#f0f0f0]'>
                              Upload File
                            </button>
                          </div>
                          <button className='flex-1 whitespace-nowrap rounded-full border-2 border-white bg-[#f0f0f0] px-3 py-1 text-xs font-medium text-[#333] hover:bg-white'>
                            <Equal className='h-4 w-4' />
                          </button>
                        </div>

                        {/* Upload Area */}
                        <div className='relative'>
                          <div
                            className='relative overflow-hidden rounded-lg border-4 border-transparent'
                            style={{
                              background:
                                'linear-gradient(to bottom right, white, white) padding-box, linear-gradient(90deg, #0088ff, #ff0055, #6600ff) border-box'
                            }}
                          >
                            <div className='flex flex-col items-center justify-center bg-white p-8'>
                              <div className='mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-[#f0f0f0]'>
                                <div className='relative'>
                                  <div className='flex h-10 w-8 items-center justify-center rounded-sm bg-[#d0d0d0]'>
                                    <div className='h-7 w-5 rounded-sm bg-[#e0e0e0]'></div>
                                  </div>
                                  <div className='absolute -bottom-2 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#4169e1]'>
                                    <svg
                                      xmlns='http://www.w3.org/2000/svg'
                                      width='12'
                                      height='12'
                                      viewBox='0 0 24 24'
                                      fill='none'
                                      stroke='white'
                                      strokeWidth='2'
                                      strokeLinecap='round'
                                      strokeLinejoin='round'
                                    >
                                      <path d='m12 19 7-7-7-7'></path>
                                      <path d='M19 12H5'></path>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <div className='flex justify-center'>
                    {/* <Link className="h-5 w-5 text-blue-950" /> */}
                    <Image src={LinkSvg} alt='link logo' />
                  </div>
                </TableCell>
                <TableCell>
                  <div className='simpleBtn flex w-fit justify-end rounded-full'>
                    <Ellipsis className='h-4 w-4 text-blue-950' />
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            // Show a message if no products exist
            <TableRow>
              <TableCell colSpan={7} className='py-4 text-center'>
                No products found. Add a new product using the button below.
              </TableCell>
            </TableRow>
          )}
          {/* Add New Line Button Row */}
          <TableRow className={cn('h-[72px] bg-purple-50')}>
            <TableCell colSpan={6}></TableCell>
            {/* <TableCell colSpan={2} className="p-0">
              <Button
                onClick={openAddDialog}
                className="w-full h-12 bg-green-400 hover:bg-green-500 text-white rounded-lg flex items-center justify-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Add New Line
              </Button>
            </TableCell> */}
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
                  className='element productdevelopmentpopup mr-44 min-h-52 w-[400px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]'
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
                        Name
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
                    {/* <div className='space-y-1'>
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
                                </div> */}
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

      {/* Add Product Dialog */}
      {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
            <DialogDescription>
              Fill in the details for the new product line. Click save when you are done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <div className="col-span-3">
                <input
                  id="name"
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="RFQ RHB Start..."
                />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="accountable" className="text-right">
                Accountable
              </Label>
              <div className="col-span-3">
                <input
                  id="accountable"
                  type="text"
                  value={newProduct.accountable.name}
                  onChange={(e) => handleInputChange("accountable.name", e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="Person name"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right">
                Status
              </Label>
              <div className="col-span-3">
                <select
                  id="status"
                  value={newProduct.type.status}
                  onChange={(e) => handleInputChange("type.status", e.target.value)}
                  className="w-full p-2 border rounded"
                >
                  <option value="">Select status</option>
                  <option value="InProgress">InProgress</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="reference1" className="text-right">
                Reference 1
              </Label>
              <div className="col-span-3">
                <input
                  id="reference1"
                  type="text"
                  value={newProduct.reference1}
                  onChange={(e) => handleInputChange("reference1", e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="RHB2412NL"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="etd" className="text-right">
                ETD Date
              </Label>
              <div className="col-span-3">
                <input
                  id="etd"
                  type="text"
                  value={newProduct.reference2.etd}
                  onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="DD-MM-YYYY"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={addNewProduct}>Save Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
    </div>
  )
}
