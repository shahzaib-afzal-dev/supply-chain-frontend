'use client'

import { useState, useEffect } from 'react'
import { useDebounce } from '@/hooks/useDebounce'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  searchCompaniesAsync,
  type Company
} from '@/store/modules/connections/thunks'
import {
  createConnectionAsync,
  type CreateConnectionRequest
} from '@/store/modules/connections/thunks'
import {
  getConnectionsAsync,
  deleteConnectionAsync
} from '@/store/modules/connections/thunks'
import {
  selectSearchResults,
  selectSearchLoading,
  selectSearchError,
  selectCreatingConnection,
  selectConnections,
  // selectConnectionsLoading,
  selectPagination,
  selectDeletingConnection

  // selectCreateConnectionError
} from '@/store/modules/connections/selectors'
// import {selectUser} from '@/store/modules/user/selectors'
import {
  ChevronLeft,
  ChevronRight,
  Edit,
  FileText,
  MoreVertical,
  Search,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import userIcon from '@/assets/dashboard/network/userIcon.svg'
import MenuPopover from '../../MenuPopover'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { selectUser } from '@/store/modules/user/selectors'

interface Supplier {
  id: string
  name: string
  accountCode: string
  date: string
  defaultOrderContact?: string
  status?: string
}

import { toast } from 'react-toastify'

export default function ConnectionsTable() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  const allowedRoles = ['super_admin', 'company_admin']
  const canEdit = user && allowedRoles.includes(user.role)
  const searchResults = useAppSelector(selectSearchResults)
  const loading = useAppSelector(selectSearchLoading)
  const error = useAppSelector(selectSearchError)
  const creatingConnection = useAppSelector(selectCreatingConnection)
  const connections = useAppSelector(selectConnections)
  const deletingConnection = useAppSelector(selectDeletingConnection)
  // const connectionsLoading = useAppSelector(selectConnectionsLoading)
  // const connectionsError = useAppSelector(selectConnectionsError)
  const pagination = useAppSelector(selectPagination)

  // Add state for pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  // State for edit modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null)

  // State for add modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [addModalSearchQuery, setAddModalSearchQuery] = useState('')
  const debouncedAddModalSearchQuery = useDebounce(addModalSearchQuery, 500)
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [connectionToDelete, setConnectionToDelete] = useState<string | null>(
    null
  )
  const [deleting, setDeleting] = useState(false)

  // Handle page change
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
  }

  // Handle items per page change
  const handleItemsPerPageChange = (newLimit: number) => {
    setItemsPerPage(newLimit)
    setCurrentPage(1) // Reset to first page when changing items per page
  }

  // const createConnectionError = useAppSelector(selectCreateConnectionError)
  // const user = useAppSelector(selectUser)

  const suppliers: Supplier[] = connections.map(conn => ({
    id: conn._id,
    name: conn.connectedCompany.name,
    accountCode: conn.accountCode,
    date: new Date(conn.connectedDate).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }),
    defaultOrderContact: conn.defaultOrderContact,
    status: conn.status
  }))

  useEffect(() => {
    dispatch(getConnectionsAsync({ page: currentPage, limit: itemsPerPage }))
  }, [currentPage, itemsPerPage, dispatch])

  // Handle search in add modal
  useEffect(() => {
    if (debouncedAddModalSearchQuery && isAddModalOpen) {
      dispatch(searchCompaniesAsync(debouncedAddModalSearchQuery))
      setShowSearchResults(true)
    } else {
      setShowSearchResults(false)
    }
  }, [debouncedAddModalSearchQuery, isAddModalOpen, dispatch])

  const handleAddModalSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setAddModalSearchQuery(e.target.value)
  }

  const clearAddModalSearch = () => {
    setAddModalSearchQuery('')
    setShowSearchResults(false)
  }

  // const handleConnect = (company: Company) => {
  //   // Here you would typically make an API call to connect with the company
  //   console.log('Connecting with:', company)
  //   // For demo purposes, we'll just add it to the suppliers list
  //   const newSupplier: Supplier = {
  //     id: Math.max(...suppliers.map(s => s.id)) + 1,
  //     name: company.name,
  //     accountCode: 'NEW', // You might want to get this from the API response
  //     date: new Date().toLocaleDateString('en-US', {
  //       month: 'long',
  //       day: 'numeric',
  //       year: 'numeric'
  //     }),
  //     defaultOrderContact: company.users?.[0]?.email || ''
  //   }

  //   setSuppliers([...suppliers, newSupplier])
  //   setIsAddModalOpen(false)
  //   setAddModalSearchQuery('')
  // }

  // Function to open edit modal

  //   const handleConnect = async (company: Company, userEmail?: string) => {
  //   try {
  //     const connectionData: CreateConnectionRequest = {
  //       targetCompany: company._id,
  //       connectionType: 'supplier',
  //       accountCode: '11111', // You can modify this as needed
  //       defaultOrderContact: userEmail || company.users[0]?.email || '',
  //       notes: 'Connection request' // You can modify this as needed
  //     };

  //     const result = await dispatch(createConnectionAsync(connectionData)).unwrap();

  //     if (result.success) {
  //       // Add the new connection to your local state
  //       const newSupplier: Supplier = {
  //         id: result.data._id, // Note: This might need adjustment
  //         name: result.data.connectedCompany.name,
  //         accountCode: result.data.accountCode,
  //         date: new Date(result.data.connectedDate).toLocaleDateString('en-US', {
  //           month: 'long',
  //           day: 'numeric',
  //           year: 'numeric'
  //         }),
  //         defaultOrderContact: result.data.defaultOrderContact

  //       };

  //       setSuppliers([...suppliers, newSupplier]);
  //       setIsAddModalOpen(false);
  //       setAddModalSearchQuery('');
  //     }
  //   } catch (error) {
  //     console.error('Failed to create connection:', error);
  //     // Error is already handled by the slice
  //   }
  // };

  const handleConnect = async (company: Company, userEmail?: string) => {
    try {
      const connectionData: CreateConnectionRequest = {
        targetCompany: company._id,
        connectionType: 'supplier',
        accountCode: '11111',
        defaultOrderContact: userEmail || company.users[0]?.email || '',
        notes: 'Connection request'
      }

      const result = await dispatch(
        createConnectionAsync(connectionData)
      ).unwrap()

      if (result.success) {
        toast.success('Connection Created Successfully!', {
          autoClose: 3000,
          position: 'top-right'
        })
        // Refresh the connections list
        dispatch(
          getConnectionsAsync({ page: currentPage, limit: itemsPerPage })
        )
        setIsAddModalOpen(false)
        setAddModalSearchQuery('')
      }
    } catch (error) {
      toast.error(String(error), {
        autoClose: 3000,
        position: 'top-right'
      })
      console.error('Failed to create connection:', error)
    }
  }

  const handleEditClick = (supplier: Supplier) => {
    setCurrentSupplier(supplier)
    setIsEditModalOpen(true)
  }

  // Function to save edited supplier
  const handleSaveEdit = () => {
    // if (currentSupplier) {
    //   setSuppliers(
    //     suppliers.map(s => (s.id === currentSupplier.id ? currentSupplier : s))
    //   )
    //   setIsEditModalOpen(false)
    //   setCurrentSupplier(null)
    // }
  }

  // Function to open add modal
  const handleAddClick = () => {
    setIsAddModalOpen(true)
    setAddModalSearchQuery('')
    setShowSearchResults(false)
  }

  // Function to delete supplier
  // const handleDelete = (id: string) => {
  //   // setSuppliers(suppliers.filter(s => s.id !== id))

  //   console.log('Delete supplier with id:', id)
  // }

  //   const handleDelete = async (id: string) => {
  //   try {
  //     const result = await dispatch(deleteConnectionAsync(id)).unwrap();
  //     if (result.success) {
  //       toast.success('Connection deleted successfully', {
  //         autoClose: 3000,
  //         position: 'top-right'
  //       });
  //       // Refresh the connections list
  //       dispatch(getConnectionsAsync({ page: currentPage, limit: itemsPerPage }));
  //     }
  //   } catch (error) {
  //     toast.error('Failed to delete connection. Please try again.', {
  //       autoClose: 3000,
  //       position: 'top-right'
  //     });
  //     console.error('Failed to delete connection:', error);
  //   }
  // };

  const handleDelete = (id: string) => {
    setConnectionToDelete(id)
    setDeleteConfirmOpen(true)
  }

  const confirmDeleteConnection = async () => {
    if (!connectionToDelete) return

    try {
      setDeleting(true)
      const result = await dispatch(
        deleteConnectionAsync(connectionToDelete)
      ).unwrap()

      if (result.success) {
        toast.success('Connection deleted successfully', {
          autoClose: 3000,
          position: 'top-right'
        })
        // Refresh the connections list
        dispatch(
          getConnectionsAsync({ page: currentPage, limit: itemsPerPage })
        )
      }
    } catch (error) {
      toast.error('Failed to delete connection. Please try again.', {
        autoClose: 3000,
        position: 'top-right'
      })
      console.error('Failed to delete connection:', error)
    } finally {
      setDeleting(false)
      setDeleteConfirmOpen(false)
      setConnectionToDelete(null)
    }
  }

  return (
    <div className='min-h-screen w-full bg-gray-50'>
      <div className='container mx-auto px-4 py-8'>
        <h1 className='mb-2 ml-2 text-xl font-semibold text-[#0a3356] md:ml-6'>
          Connections
        </h1>
        <div className='profileSettingbox relative rounded-3xl bg-slate-400 p-0 shadow-sm md:p-5'>
          {/* Table container with horizontal scroll for mobile */}
          <div className='element overflow-x-auto'>
            {/* Header */}
            <div className='mb-3 flex min-w-[700px] items-center rounded-xl bg-[#012F53] px-5 py-4 text-white'>
              {canEdit && (
                <div className='w-8'>
                  <Edit className='h-4 w-4' />
                </div>
              )}
              <div className='flex-1 font-medium'>Company</div>
              <div className='w-32 font-medium'>Account code</div>
              <div className='w-72 font-medium'>Default order contact</div>
              <div className='w-32 font-medium'>Connected</div>
              <div className='w-32 font-medium'>Status</div>
              <div className='w-10'></div>
            </div>
            {/* Table body */}
            <div className='min-w-[700px]'>
              {suppliers.map(supplier => (
                <div
                  key={supplier.id}
                  className='mb-1 rounded-lg bg-white hover:bg-gray-50'
                >
                  <div className='flex items-center px-5 py-4'>
                    {canEdit && (
                      <div className='w-8'>
                        <Edit
                          className='h-4 w-4 cursor-pointer'
                          onClick={() => handleEditClick(supplier)}
                        />
                      </div>
                    )}
                    <div className='flex flex-1 items-center gap-2'>
                      <div className='flex h-6 w-6 items-center justify-center rounded border text-[#0a3356]'>
                        <FileText size={14} />
                      </div>
                      <span className='text-sm'>{supplier.name}</span>
                    </div>
                    <div className='w-32 text-sm'>{supplier.accountCode}</div>
                    <div className='w-72 text-sm'>
                      {supplier.defaultOrderContact}
                    </div>
                    <div className='w-32 text-sm text-gray-500'>
                      {supplier.date}
                    </div>
                    <div className='w-32 text-sm text-gray-500'>
                      {supplier.status}
                    </div>
                    <div className='w-10'>
                      <MenuPopover
                        trigger={
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-8 w-8'
                            disabled={deletingConnection}
                          >
                            <MoreVertical size={16} />
                          </Button>
                        }
                        onDelete={() => handleDelete(supplier.id)}
                        onEdit={() => handleEditClick(supplier)}
                        isDeleting={deletingConnection}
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
          {/* <div className='flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5'>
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
          </div> */}
          <div className='flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-sm md:justify-end md:px-5'>
            <div className='flex items-center gap-2'>
              <span className='text-gray-500'>Items per page:</span>
              <div className='relative'>
                <select
                  value={itemsPerPage}
                  onChange={e =>
                    handleItemsPerPageChange(Number(e.target.value))
                  }
                  className='appearance-none bg-transparent py-1 pl-2 pr-6 focus:outline-none'
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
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
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={!pagination?.hasPrevPage}
              >
                <ChevronLeft size={16} />
              </Button>
              <span className='mx-2 text-gray-500'>
                Page {currentPage} of {pagination?.totalPages || 1}
              </span>
              <Button
                variant='ghost'
                size='icon'
                className='h-8 w-8 text-gray-500'
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!pagination?.hasNextPage}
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
          <div className='grid gap-4 py-4 pr-2'>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='company' className='text-right'>
                Company
              </Label>
              <input
                id='company'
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
              <Label htmlFor='accountCode' className='text-right'>
                Account Code
              </Label>
              <input
                id='accountCode'
                value={currentSupplier?.accountCode || ''}
                onChange={e =>
                  setCurrentSupplier(
                    currentSupplier
                      ? { ...currentSupplier, accountCode: e.target.value }
                      : null
                  )
                }
                className='col-span-3 rounded-lg border p-2'
              />
            </div>
            <div className='grid grid-cols-4 items-center gap-4'>
              <Label htmlFor='defaultContact' className='text-right'>
                Default Contact
              </Label>
              <input
                id='defaultContact'
                value={currentSupplier?.defaultOrderContact || ''}
                onChange={e =>
                  setCurrentSupplier(
                    currentSupplier
                      ? {
                        ...currentSupplier,
                        defaultOrderContact: e.target.value
                      }
                      : null
                  )
                }
                className='col-span-3 rounded-lg border p-2'
              />
            </div>
          </div>
          <DialogFooter className='px-2 pb-2'>
            <Button variant='outline' onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Connection Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className='overflow-hidden border-none p-0 sm:max-w-md'>
          {/* Custom header with dark blue background */}
          <div className='bg-slate-800 px-6 py-4'>
            <DialogHeader>
              <DialogTitle className='text-lg font-medium text-white'>
                Connect with a supplier
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Modal body */}
          <div className='bg-gray-100 px-6 py-6'>
            <p className='mb-6 text-sm leading-relaxed text-gray-600'>
              Connecting allows you to communicate and exchange data through
              ONESCP.
            </p>

            <div className='space-y-1'>
              <Label
                htmlFor='supplier-search'
                className='font-medium text-gray-700'
              >
                Supplier
              </Label>
              <div className='relative'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                <input
                  id='supplier-search'
                  type='text'
                  placeholder='Search by name, company name or location'
                  value={addModalSearchQuery}
                  onChange={handleAddModalSearchChange}
                  className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-10 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
                />
                {addModalSearchQuery && (
                  <X
                    className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform cursor-pointer text-gray-400'
                    onClick={clearAddModalSearch}
                  />
                )}
              </div>

              {/* Search Results in Add Modal */}
              {showSearchResults && (
                <div className='mt-2 h-[220px] overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg'>
                  {loading ? (
                    <div className='p-4 text-center text-gray-500'>Loading...</div>
                  ) : error ? (
                    <div className='p-4 text-center text-red-500'>{error}</div>
                  ) : searchResults && searchResults.length > 0 ? (
                    <ul>
                      {searchResults.map(company => (
                        <li
                          key={company._id}
                          className='border-b border-gray-100 last:border-b-0'
                        >
                          <div className='p-3'>
                            <div className='text-sm text-gray-700'>{company.name}</div>
                            {company.users && company.users.length > 0 ? (
                              <div className='mt-2 space-y-2'>
                                {company.users.map(user => (
                                  <div
                                    key={user.email}
                                    className='flex items-center justify-between hover:bg-gray-50'
                                  >
                                    <div className='text-sm text-gray-500'>
                                      {user.name} • {user.email}
                                    </div>
                                    <Button
                                      size='sm'
                                      onClick={() => handleConnect(company, user.email)}
                                      className='bg-slate-800 text-white hover:bg-slate-900'
                                      disabled={creatingConnection}
                                    >
                                      {creatingConnection ? 'Connecting...' : 'Connect'}
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className='mt-2 text-sm text-gray-500'>
                                No users available for {company.name}
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className='p-4 text-center text-gray-500'>No companies found</div>
                  )}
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
                onClick={() => setIsAddModalOpen(false)}
                className='bg-slate-800 text-white hover:bg-slate-900'
              >
                Save as draft
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDeleteConnection}
        deleting={deleting}
        title='Confirm Connection Deletion'
        description='Are you sure you want to delete this connection? This action cannot be undone.'
      />
    </div>
  )
}
