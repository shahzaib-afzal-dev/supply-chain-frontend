'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Edit, MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import MenuPopover from '../../MenuPopover'
import eye from '@/assets/auth/eye.svg'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import { inviteUserAsync } from '@/store/modules/user/thunks'
import { toast, ToastContainer } from 'react-toastify'

interface Supplier {
  id: number
  name: string
  lastName: string
  isCompanyAdmin: boolean
  email: string
  position: string
  date: string
}

export default function TeamConnectionsTable() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  // State for suppliers data
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: 1,
      name: 'Dummy supplier (Royal Home Brands)',
      position: '40000',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 2,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 3,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 4,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 5,
      name: 'Dummy supplier (Royal Home Brands)',
      position: '40000',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 6,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 7,
      name: 'Dummy supplier (Royal Home Brands)',
      position: '40000',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 8,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 9,
      name: 'Dummy supplier (Royal Home Brands)',
      position: '40000',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 10,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 11,
      name: 'Dummy supplier (Royal Home Brands)',
      position: '40000',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    },
    {
      id: 12,
      name: 'Dummy supplier2 (Royal Home Brands)',
      position: '543433',
      date: 'July 5, 2024',
      email: '',
      lastName: '',
      isCompanyAdmin: false
    }
  ])

  // State for edit modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null)

  // State for add modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newSupplier, setNewSupplier] = useState<Omit<Supplier, 'id'>>({
    name: '',
    // accountCode: "",
    email: '',
    lastName: '',
    isCompanyAdmin: false,
    position: '',
    date: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  })
  const [inviting, setInviting] = useState(false)

  const handleInviteUser = async () => {
    if (
      !newSupplier.name ||
      !newSupplier.lastName ||
      !newSupplier.email ||
      !password
    ) {
      toast.error('Please fill in all required fields')
      return
    }

    if (!user?.companyId) {
      toast.error('You need to create a company first')
      return
    }

    setInviting(true)
    try {
      const result = await dispatch(
        inviteUserAsync({
          email: newSupplier.email,
          name: `${newSupplier.name} ${newSupplier.lastName}`,
          role: newSupplier.isCompanyAdmin ? 'company_admin' : 'buyer',
          position: newSupplier.position || '',
          companyId: user.companyId,
          password: password
          // phoneNumber: '' // Add if you have this field
        })
      ).unwrap()

      if (result.success) {
        toast.success('User invited successfully!')

        // Add the new user to the local state
        const newId = Math.max(...suppliers.map(s => s.id)) + 1
        setSuppliers([
          ...suppliers,
          {
            id: newId,
            ...newSupplier,
            name: `${newSupplier.name} ${newSupplier.lastName}`
          }
        ])

        setIsAddModalOpen(false)
        setNewSupplier({
          name: '',
          lastName: '',
          email: '',
          position: '',
          isCompanyAdmin: false,
          date: new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
          })
        })
      }
    } catch {
      toast.error('Failed to invite user')
    } finally {
      setInviting(false)
    }
  }

  // Function to open edit modal
  const handleEditClick = (supplier: Supplier) => {
    setCurrentSupplier(supplier)
    setIsEditModalOpen(true)
  }

  // Function to save edited supplier
  const handleSaveEdit = () => {
    if (currentSupplier) {
      setSuppliers(
        suppliers.map(s => (s.id === currentSupplier.id ? currentSupplier : s))
      )
      setIsEditModalOpen(false)
      setCurrentSupplier(null)
    }
  }

  // Function to open add modal
  const handleAddClick = () => {
    setIsAddModalOpen(true)
  }

  // Function to save new supplier
  // const handleSaveAdd = () => {
  //   const newId = Math.max(...suppliers.map((s) => s.id)) + 1
  //   setSuppliers([...suppliers, { id: newId, ...newSupplier }])
  //   setIsAddModalOpen(false)
  //   setNewSupplier({
  //     name: "",
  //     accountCode: "",
  //     email:"",
  //     lastName: "",
  //     isCompanyAdmin: false,
  //     date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
  //   })
  // }
  const handleCheckboxChange = (checked: boolean) => {
    setNewSupplier(prev => ({
      ...prev,
      isCompanyAdmin: checked
    }))
  }

  // Function to delete supplier
  const handleDelete = (id: number) => {
    setSuppliers(suppliers.filter(s => s.id !== id))
  }

  return (
    <div className='min-h-screen w-full bg-gray-50'>
      <ToastContainer position='top-right' autoClose={3000} />
      <div className='container mx-auto px-4 py-8'>
        <h1 className='mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6'>
          Connections
        </h1>
        <div className='profileSettingbox relative rounded-3xl p-0 shadow-sm md:p-5'>
          {/* Table container with horizontal scroll for mobile */}
          <div className='overflow-x-auto'>
            {/* Header */}
            <div className='mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white'>
              <div className='w-8'>
                <Edit className='h-4 w-4' />
              </div>
              <div className='ml-4 flex-1 font-medium'>Name</div>
              <div className='w-44 font-medium'>Position</div>
              <div className='w-32 font-medium'>Connected</div>
              <div className='w-10'></div>
            </div>
            {/* Table body */}
            <div className='min-w-[700px]'>
              {suppliers.map((supplier, index) => (
                <div
                  key={supplier.id}
                  className='mb-1 rounded-lg bg-white hover:bg-gray-50'
                >
                  <div className='flex items-center px-5 py-4'>
                    <div className='w-8'>
                      <Edit
                        className='h-4 w-4 cursor-pointer text-gray-600'
                        onClick={() => handleEditClick(supplier)}
                      />
                    </div>
                    <div className='ml-4 flex flex-1 items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-[#0a3356] text-white'>
                        <Avatar className='h-8 w-8'>
                          <AvatarImage
                            src={`https://avatar.iran.liara.run/public/3${index}`}
                            alt='avatar'
                          />
                          <AvatarFallback>
                            {supplier.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <span className='text-sm'>{supplier.name}</span>
                    </div>
                    <div className='w-44 text-sm'>{supplier.position}</div>
                    <div className='w-32 text-sm text-gray-500'>
                      {supplier.date}
                    </div>
                    <div className='w-10'>
                      <MenuPopover
                        trigger={
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-8 w-8'
                          >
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
        <div className='flex justify-between'>
          <div className='bottom-4 mb-2 ml-10 flex justify-start md:mb-4'>
            <button
              className='sideBar flex h-10 w-10 items-center justify-center rounded-full shadow-lg'
              onClick={handleAddClick}
            >
              <Image
                src={userIcon || '/placeholder.svg'}
                alt='User Icon'
                width={20}
                height={20}
              />
            </button>
          </div>
          <div className='flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5'>
            <div className='flex items-center gap-2'>
              <span className='text-gray-500'>Items per page:</span>
              <div className='relative'>
                <select className='appearance-none bg-transparent py-1 pl-2 pr-6 focus:outline-none'>
                  <option>10</option>
                  <option>20</option>
                  <option>50</option>
                </select>
                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center'>
                  <svg
                    className='h-4 w-4 text-gray-500'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 9l-7 7-7-7'
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className='flex items-center'>
              <Button
                variant='ghost'
                size='icon'
                className='h-8 w-8 text-gray-500'
              >
                <ChevronLeft size={16} />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-8 w-8 text-gray-500'
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Connection Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className='overflow-hidden border-none p-0 sm:max-w-md'>
          {/* Custom header with dark blue background */}
          <div className='bg-slate-800 px-6 py-4'>
            <DialogHeader>
              <DialogTitle className='text-lg font-medium text-white'>
                Edit Connection
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className='grid gap-4 py-4 pr-4'>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='name' className='text-right'>
                First Name
              </Label>
              <input
                id='name'
                value={currentSupplier?.name || ''}
                onChange={e =>
                  setCurrentSupplier(
                    currentSupplier
                      ? { ...currentSupplier, name: e.target.value }
                      : null
                  )
                }
                className='col-span-3 rounded-lg border p-2'
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='lastname' className='text-right'>
                Last Name
              </Label>
              <input
                id='lastname'
                value={currentSupplier?.lastName || ''}
                onChange={e =>
                  setCurrentSupplier(
                    currentSupplier
                      ? { ...currentSupplier, lastName: e.target.value }
                      : null
                  )
                }
                className='col-span-3 rounded-lg border p-2'
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='position' className='text-right'>
                Position
              </Label>
              <input
                id='position'
                value={currentSupplier?.position || ''}
                onChange={e =>
                  setCurrentSupplier(
                    currentSupplier
                      ? { ...currentSupplier, position: e.target.value }
                      : null
                  )
                }
                className='col-span-3 rounded-lg border p-2'
              />
            </div>
            <div className='flex items-center space-x-2 pl-4 pt-2'>
              <Checkbox
                id='companyAdmin'
                checked={currentSupplier?.isCompanyAdmin}
                onCheckedChange={() => {
                  setCurrentSupplier(
                    currentSupplier
                      ? {
                          ...currentSupplier,
                          isCompanyAdmin: !currentSupplier?.isCompanyAdmin
                        }
                      : null
                  )
                }}
                className='border-gray-400'
              />
              <Label
                htmlFor='companyAdmin'
                className='cursor-pointer text-sm font-normal text-gray-600'
              >
                Company admin
              </Label>
            </div>
          </div>
          <DialogFooter className='px-4 pb-4'>
            <Button variant='outline' onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className='overflow-hidden border-none p-0 sm:max-w-lg'>
          {/* Custom header with dark blue background */}
          <div className='bg-slate-800 px-6 py-4'>
            <DialogHeader>
              <DialogTitle className='text-lg font-medium text-white'>
                Invite a team member
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Modal body */}
          <div className='bg-gray-100 px-6 py-6'>
            <p className='mb-6 text-sm leading-relaxed text-gray-600'>
              Who would you like to join your team on OneSCP?
            </p>

            <div className='grid grid-cols-1 gap-4'>
              {/* Email address field */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='email'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  Email address <span className='text-red-500'>*</span>
                </Label>
                <div className='col-span-8'>
                  <input
                    id='email'
                    type='email'
                    placeholder='Enter Email address'
                    value={newSupplier.email}
                    onChange={e =>
                      setNewSupplier({ ...newSupplier, email: e.target.value })
                    }
                    className='w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-400'
                  />
                </div>
              </div>

              {/* First name field */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='firstName'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  First name <span className='text-red-500'>*</span>
                </Label>
                <div className='col-span-8'>
                  <input
                    id='firstName'
                    value={newSupplier.name}
                    placeholder='Enter First name'
                    onChange={e =>
                      setNewSupplier({ ...newSupplier, name: e.target.value })
                    }
                    className='w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-400'
                  />
                </div>
              </div>

              {/* Last name field */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='lastName'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  Last name <span className='text-red-500'>*</span>
                </Label>
                <div className='col-span-8'>
                  <input
                    id='lastName'
                    type='text'
                    placeholder='Enter Last name'
                    value={newSupplier.lastName}
                    onChange={e =>
                      setNewSupplier({
                        ...newSupplier,
                        lastName: e.target.value
                      })
                    }
                    className='w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-400'
                    required
                  />
                </div>
              </div>

              {/* Position field */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='position'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  Position <span className='text-red-500'>*</span>
                </Label>
                <div className='col-span-8'>
                  <Select
                    value={newSupplier.position}
                    onValueChange={value =>
                      setNewSupplier({ ...newSupplier, position: value })
                    }
                  >
                    <SelectTrigger className='w-full rounded-lg border-gray-300 bg-white p-2 text-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-200'>
                      <SelectValue placeholder='Select Position' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Buyer'>Buyer</SelectItem>
                      <SelectItem value='Supplier'>Supplier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Password field */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='password'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  Password <span className='text-red-500'>*</span>
                </Label>
                <div className='relative col-span-8'>
                  <input
                    id='password'
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter Password'
                    value={password}
                    onChange={e => {
                      setPassword(e.target.value)
                      if (passwordError) setPasswordError('')
                    }}
                    className='w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-400'
                    required
                  />
                  <Image
                    src={eye}
                    className='absolute right-3 top-3 cursor-pointer'
                    alt='Toggle password visibility'
                    width={16}
                    height={16}
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>
              </div>

              {/* Company admin checkbox */}
              <div className='grid grid-cols-12 items-center gap-4'>
                <div className='col-span-4'></div> {/* Empty spacer */}
                <div className='col-span-8 flex items-center space-x-2'>
                  <Checkbox
                    id='companyAdmin'
                    checked={newSupplier.isCompanyAdmin}
                    onCheckedChange={handleCheckboxChange}
                    className='border-gray-400'
                  />
                  <Label
                    htmlFor='companyAdmin'
                    className='cursor-pointer text-sm font-normal text-gray-600'
                  >
                    Company admin
                  </Label>
                </div>
              </div>

              {passwordError && (
                <div className='grid grid-cols-12 gap-4'>
                  <div className='col-span-4'></div> {/* Empty spacer */}
                  <div className='col-span-8'>
                    <p className='text-sm text-red-500'>{passwordError}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className='mt-8 flex justify-end gap-3'>
              <Button
                variant='outline'
                onClick={() => setIsAddModalOpen(false)}
                className='border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50'
              >
                Cancel
              </Button>
              <Button
                onClick={handleInviteUser}
                className='bg-slate-800 text-white hover:bg-slate-900'
                disabled={
                  inviting ||
                  !newSupplier.name ||
                  !newSupplier.lastName ||
                  !newSupplier.email ||
                  !password
                }
              >
                {inviting ? 'Sending...' : 'Send invite'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
