'use client'

import { useState, useEffect } from 'react'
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
// import { Checkbox } from '@/components/ui/checkbox'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectUser,
  selectUsers,
  selectUserLoading
} from '@/store/modules/user/selectors'
import {
  inviteUserAsync,
  fetchUsersByCompanyAsync,
  updateProfileAsync,
  deleteUserAsync
} from '@/store/modules/user/thunks'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import UserDetailModal from './UserDetailModal'

// import dynamic from 'next/dynamic'

// // Lazy load heavy deps
// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

interface Supplier {
  id: string
  name: string
  lastName: string
  // isCompanyAdmin: boolean
  email: string
  position: string
  role?: string
  date: string
  profileImage?: string
  phoneNumber?: string
  address?: string
  facebook?: string
  personalPhone?: string
}

export default function TeamConnectionsTable() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const users = useAppSelector(selectUsers) // Get users from Redux
  const allowedRoles = ['super_admin', 'company_admin']
  const canEdit = user && allowedRoles.includes(user.role)
  const loading = useAppSelector(selectUserLoading)
  // const error = useAppSelector(selectUserError);

  // State for suppliers data
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [editing, setEditing] = useState(false)
  // State for edit modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null)

  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [addErrors, setAddErrors] = useState<Record<string, string>>({});
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  // State for user detail modal
  const [isUserDetailModalOpen, setIsUserDetailModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<Supplier | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)


  // State for add modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newSupplier, setNewSupplier] = useState<Omit<Supplier, 'id'>>({
    name: '',
    email: '',
    lastName: '',
    // isCompanyAdmin: false,
    role: '',
    position: '',
    date: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  })
  const [inviting, setInviting] = useState(false)

  // Fetch users on component mount
  useEffect(() => {
    console.log('Fetching users for company:', user?.companyId)
    if (user?.companyId) {
      dispatch(fetchUsersByCompanyAsync(user.companyId))
    }
  }, [dispatch, user?.companyId])

  // Update suppliers state when users change
  useEffect(() => {
    if (users) {
      console.log('Fetched users:', users)
      const mappedSuppliers: Supplier[] = users.map(u => ({
        id: u.id, // Generate temporary ID for local state
        name: u.name.split(' ')[0] || u.name, // First name
        lastName: u.name.split(' ')[1] || '', // Last name
        // isCompanyAdmin: u.role === 'company_admin',
        email: u.email,
        position: u.position || 'N/A',
        role: u.role,
        date: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        }), // Use actual date if available in API
        profileImage: u.profileImage || undefined,
        phoneNumber: u.phoneNumber || undefined,
        address: '', // Not available in User type
        facebook: u.linkedinLink || undefined, // Using linkedinLink as Facebook placeholder
        personalPhone: u.phoneNumber || undefined
      }))
      setSuppliers(mappedSuppliers)
    }
  }, [users])

  // Handle errors
  // useEffect(() => {
  //   if (error) {
  //     toast.error(error);
  //   }
  // }, [error]);

  const handleInviteUser = async () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email validation regex

    if (!newSupplier.name) {
      newErrors['firstName'] = 'First name is required';
    }
    if (!newSupplier.lastName) {
      newErrors['lastName'] = 'Last name is required';
    }
    if (!newSupplier.email) {
      newErrors['email'] = 'Email is required';
    } else if (!emailRegex.test(newSupplier.email)) {
      newErrors['email'] = 'Invalid email format';
    }
    if (!newSupplier.role) {
      newErrors['role'] = 'Role is required';
    }
    if (!password) {
      newErrors['password'] = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setAddErrors(newErrors);
      toast.error('Please fill in all required fields correctly');
      return;
    }

    setAddErrors({}); // Clear errors if valid

    if (!user?.companyId) {
      toast.error('You need to create a company first');
      return;
    }

    setInviting(true);
    try {
      const result = await dispatch(
        inviteUserAsync({
          email: newSupplier.email,
          name: `${newSupplier.name} ${newSupplier.lastName}`,
          role: newSupplier.role ?? '',
          position: newSupplier.role ?? '',
          companyId: user.companyId,
          password: password
        })
      ).unwrap();

      if (result.success) {
        toast.success('User invited successfully!');
        dispatch(fetchUsersByCompanyAsync(user.companyId));
        setIsAddModalOpen(false);
        setNewSupplier({
          name: '',
          lastName: '',
          email: '',
          role: '',
          position: '',
          date: new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
          })
        });
        setPassword('');
      }
    } catch {
      toast.error('Failed to invite user');
    } finally {
      setInviting(false);
    }
  };

  const handleDetailsClick = (supplier: Supplier) => {
    setSelectedUser(supplier)
    setIsUserDetailModalOpen(true)
  }

  const handleEditClick = (supplier: Supplier) => {
    setCurrentSupplier(supplier)
    setIsEditModalOpen(true)
  }

  const handleSaveEdit = async () => {
    if (!currentSupplier || !user?.companyId) return;

    const newErrors: Record<string, string> = {};

    if (!currentSupplier.name) {
      newErrors['firstName'] = 'First name is required';
    }
    if (!currentSupplier.lastName) {
      newErrors['lastName'] = 'Last name is required';
    }
    if (!currentSupplier.role) {
      newErrors['role'] = 'Role is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setEditErrors(newErrors);
      toast.error('Please fill in all required fields');
      return;
    }

    setEditErrors({}); // Clear errors if valid

    setEditing(true);
    try {
      const formData = new FormData();
      formData.append(
        'name',
        `${currentSupplier.name} ${currentSupplier.lastName}`.trim()
      );
      formData.append('position', currentSupplier.position);

      const resultAction = await dispatch(
        updateProfileAsync({
          id: currentSupplier.id,
          formData
        })
      );

      if (updateProfileAsync.fulfilled.match(resultAction)) {
        toast.success('User updated successfully!');
        dispatch(fetchUsersByCompanyAsync(user.companyId));
        setIsEditModalOpen(false);
        setCurrentSupplier(null);
      } else {
        toast.error('Failed to update user');
      }
    } catch {
      toast.error('Failed to update user');
    } finally {
      setEditing(false);
    }
  };
  const handleAddClick = () => {
    setIsAddModalOpen(true)
  }

  // const handleCheckboxChange = (checked: boolean) => {
  //   setNewSupplier(prev => ({
  //     ...prev,
  //     isCompanyAdmin: checked
  //   }))
  // }
  const handleDeleteClick = (id: string) => {
    setUserToDelete(id)
    setDeleteConfirmOpen(true)
  }
  const handleDelete = async (id: string) => {
    setDeleting(true)
    try {
      const result = await dispatch(deleteUserAsync(id)).unwrap()
      if (result.success) {
        toast.success('User deleted successfully')
        // Refresh the user list
        if (user?.companyId) {
          dispatch(fetchUsersByCompanyAsync(user.companyId))
        }
      }
    } catch (error) {
      toast.error(error as string)
    } finally {
      setDeleting(false)
    }
  }

  const confirmDelete = async () => {
    if (userToDelete) {
      await handleDelete(userToDelete)
      setDeleteConfirmOpen(false)
      setUserToDelete(null)
    }
  }

  return (
    <div className='min-h-screen w-full bg-gray-50'>
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
      <div className='container mx-auto px-4 py-8'>
        <h1 className='mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6'>
          Connections
        </h1>
        <div className='profileSettingbox relative rounded-3xl p-0 shadow-sm md:p-5'>
          {loading && <p>Loading users...</p>}
          <div className='element overflow-x-auto'>
            <div className='mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white'>
              {canEdit && (
                <div className='w-8'>
                  <Edit className='h-4 w-4' />
                </div>
              )}
              <div className='ml-4 flex-1 font-medium'>Name</div>
              <div className='w-44 font-medium'>Position</div>
              <div className='w-32 font-medium'>Connected</div>
              <div className='w-10'></div>
            </div>
            <div className='min-w-[700px]'>
              {suppliers.map((supplier, index) => (
                <div
                  key={supplier.id}
                  className='mb-1 rounded-lg bg-white hover:bg-gray-50'
                >
                  <div className='flex items-center px-5 py-4'>
                    {canEdit && (
                      <div className='w-8'>
                        <Edit
                          className='h-4 w-4 cursor-pointer text-gray-600'
                          onClick={() => handleEditClick(supplier)}
                        />
                      </div>
                    )}
                    <div className='ml-4 flex flex-1 items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-[#0a3356] text-white'>
                        <Avatar className='h-8 w-8'>
                          <AvatarImage
                            src={
                              supplier.profileImage ||
                              `https://avatar.iran.liara.run/public/3${index}`
                            }
                            alt='avatar'
                          />
                          <AvatarFallback>
                            {supplier.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <span className='text-sm'>
                        {supplier.name} {supplier.lastName}
                      </span>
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
                        open={isMenuOpen}
                        onOpenChange={setIsMenuOpen}
                        onDelete={() => {
                          handleDeleteClick(supplier.id)
                          setIsMenuOpen(false) // Force close the popover when opening the delete confirm
                        }}
                        onEdit={() => {
                          handleEditClick(supplier)
                          setIsMenuOpen(false) // Force close the popover when opening the edit modal
                        }}
                        onDetails={() => {
                          handleDetailsClick(supplier)
                          setIsMenuOpen(false) // Force close the popover when opening the detail modal
                        }}
                        userRole={user?.role}
                        isConditionallyRendered={true}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Pagination and Add Button */}
        <div className='flex justify-between'>
          {canEdit && (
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
          )}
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
              <div className='col-span-3'>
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
                  className={`w-full rounded-lg border p-2 ${editErrors['firstName'] ? 'border-red-500' : 'border-gray-300'}`}
                />
                {editErrors['firstName'] && <p className='text-sm text-red-500 mt-1'>{editErrors['firstName']}</p>}
              </div>
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='lastname' className='text-right'>
                Last Name
              </Label>
              <div className='col-span-3'>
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
                  className={`w-full rounded-lg border p-2 ${editErrors['lastName'] ? 'border-red-500' : 'border-gray-300'}`}
                />
                {editErrors['lastName'] && <p className='text-sm text-red-500 mt-1'>{editErrors['lastName']}</p>}
              </div>
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='role' className='text-right'>
                Role
              </Label>
              <div className='col-span-3'>
                <Select
                  value={currentSupplier?.role || ''}
                  onValueChange={value =>
                    setCurrentSupplier(
                      currentSupplier
                        ? { ...currentSupplier, role: value, position: value }
                        : null
                    )
                  }
                >
                  <SelectTrigger className={`w-full rounded-lg bg-white p-2 text-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-200 ${editErrors['role'] ? 'border-red-500' : 'border-gray-300'}`}>
                    <SelectValue placeholder='Select Role' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='buyer'>Buyer</SelectItem>
                    <SelectItem value='supplier'>Supplier</SelectItem>
                    <SelectItem value='company_admin'>Company Admin</SelectItem>
                  </SelectContent>
                </Select>
                {editErrors['role'] && <p className='text-sm text-red-500 mt-1'>{editErrors['role']}</p>}
              </div>
            </div>
          </div>
          <DialogFooter className='px-4 pb-4'>
            <Button variant='outline' onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>
              {editing ? 'Saving...' : 'Save changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Connection Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className='overflow-hidden border-none p-0 sm:max-w-lg'>
          <div className='bg-slate-800 px-6 py-4'>
            <DialogHeader>
              <DialogTitle className='text-lg font-medium text-white'>
                Invite a team member
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className='bg-gray-100 px-6 py-6'>
            <p className='mb-6 text-sm leading-relaxed text-gray-600'>
              Who would you like to join your team on OneSCP?
            </p>
            <div className='grid grid-cols-1 gap-4'>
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
                    className={`w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-400 ${addErrors['email'] ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addErrors['email'] && <p className='text-sm text-red-500 mt-1'>{addErrors['email']}</p>}
                </div>
              </div>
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
                    className={`w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-400 ${addErrors['firstName'] ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addErrors['firstName'] && <p className='text-sm text-red-500 mt-1'>{addErrors['firstName']}</p>}
                </div>
              </div>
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
                    className={`w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-400 ${addErrors['lastName'] ? 'border-red-500' : 'border-gray-300'}`}
                    required
                  />
                  {addErrors['lastName'] && <p className='text-sm text-red-500 mt-1'>{addErrors['lastName']}</p>}
                </div>
              </div>
              <div className='grid grid-cols-12 items-center gap-4'>
                <Label
                  htmlFor='position'
                  className='col-span-4 text-sm font-medium text-gray-700'
                >
                  Role <span className='text-red-500'>*</span>
                </Label>
                <div className='col-span-8'>
                  <Select
                    value={newSupplier.role}
                    onValueChange={value =>
                      setNewSupplier({ ...newSupplier, role: value, position: value })
                    }
                  >
                    <SelectTrigger className={`w-full rounded-lg bg-white p-2 text-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-200 ${addErrors['role'] ? 'border-red-500' : 'border-gray-300'}`}>
                      <SelectValue placeholder='Select Role' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='buyer'>Buyer</SelectItem>
                      <SelectItem value='supplier'>Supplier</SelectItem>
                      <SelectItem value='company_admin'>Company Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  {addErrors['role'] && <p className='text-sm text-red-500 mt-1'>{addErrors['role']}</p>}
                </div>
              </div>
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
                    className={`w-full rounded-lg border px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-400 ${addErrors['password'] ? 'border-red-500' : 'border-gray-300'}`}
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
                  {addErrors['password'] && <p className='text-sm text-red-500 mt-1'>{addErrors['password']}</p>}
                </div>
              </div>
              {passwordError && (
                <div className='grid grid-cols-12 gap-4'>
                  <div className='col-span-4'></div>
                  <div className='col-span-8'>
                    <p className='text-sm text-red-500'>{passwordError}</p>
                  </div>
                </div>
              )}
            </div>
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
                  !newSupplier.role ||
                  !password
                }
              >
                {inviting ? 'Sending...' : 'Send invite'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      {/* Delete Confirmation Dialog */}
      {/* <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className='overflow-hidden border-none p-0 sm:max-w-md'>
          <div className='bg-slate-800 px-6 py-4'>
            <DialogHeader>
              <DialogTitle className='text-lg font-medium text-white'>
                Confirm Deletion
              </DialogTitle>
            </DialogHeader>
          </div>
          <div className='px-6 py-4'>
            <p className='text-gray-600'>
              Are you sure you want to delete this user? This action cannot be
              undone.
            </p>
          </div>
          <DialogFooter className='px-4 pb-4'>
            <Button
              variant='outline'
              onClick={() => setDeleteConfirmOpen(false)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDelete}
              className='bg-red-600 text-white hover:bg-red-700'
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deleting}
        title='Confirm User Deletion'
        description='Are you sure you want to delete this user? This action cannot be undone.'
      />

      {/* User Detail Modal */}
      <UserDetailModal
        isOpen={isUserDetailModalOpen}
        onClose={() => setIsUserDetailModalOpen(false)}
        user={selectedUser}
      />
    </div>
  )
}
