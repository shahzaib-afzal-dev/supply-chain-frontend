'use client'

import ActionsMenu from '@/components/molecules/orders/SideBarAction'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ChevronDown, FileText, Download, Trash2 } from 'lucide-react'
import React, { useEffect } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PurchaseOrder, Document } from '@/store/modules/purchaseorder/types'
import { useDispatch, useSelector } from 'react-redux'
import { getPurchaseOrderDocumentsAsync } from '@/store/modules/purchaseorder/thunks'
import { selectOrderDocuments, selectDocumentsLoading, selectDocumentsError } from '@/store/modules/purchaseorder/selectors'
import { AppDispatch } from '@/store'
import { deletePurchaseOrderDocumentAsync } from '@/store/modules/purchaseorder/thunks'
import { selectDeletingDocument } from '@/store/modules/purchaseorder/selectors'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
// import { selectDeleteError } from '@/store/modules/purchaseorder/selectors'
import { getMessagesAsync } from '@/store/modules/messages/thunks'
import { selectMessages, selectMessagesLoading, selectMessagesError, selectMessagesPagination } from '@/store/modules/messages/selectors'
import { Message } from '@/store/modules/messages/types'

interface OrderProgressProps {
  currentStep: number
  order?: PurchaseOrder | null
  entityType?: 'order' | 'shipment'
  entityId?: string
}

// File icon component based on file type
// const FileIcon = ({ type, className }: { type: string; className?: string }) => {
//   const lowerType = type.toLowerCase()

//   if (lowerType.includes('pdf')) {
//     return <FileText className={className} />
//   } else if (lowerType.includes('image') || lowerType.includes('jpg') || lowerType.includes('png')) {
//     return <ImageIcon className={className} />
//   } else {
//     return <File className={className} />
//   }
// }

const formatFileSize = (size?: number) => {
  if (!size) return '';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${Math.round(size / (1024 * 1024))} Mb`;
}

export default function Orderdetail({
  // currentStep,
  entityType,
  entityId,
  order
}: OrderProgressProps) {
  const effectiveEntityId = entityId ?? order?._id
  const [activeTab, setActiveTab] = React.useState('messages')
  const dispatch = useDispatch<AppDispatch>()
  const documents = useSelector(selectOrderDocuments)
  const documentsLoading = useSelector(selectDocumentsLoading)
  const documentsError = useSelector(selectDocumentsError)
  const deletingDocument = useSelector(selectDeletingDocument)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [documentToDelete, setDocumentToDelete] = React.useState<string | null>(null)
  const messagesData = useSelector(selectMessages)
  const messagesLoading = useSelector(selectMessagesLoading)
  const messagesError = useSelector(selectMessagesError)
  const messagesPagination = useSelector(selectMessagesPagination)
  // const deleteError = useSelector(selectDeleteError)

  // const messages = [
  //   {
  //     id: 1,
  //     avatar: 'https://avatar.iran.liara.run/public/15',
  //     message:
  //       'Automate order updates, including templates to jumpstart your SMS marketing campaign',
  //     initials: 'JD'
  //   },
  //   {
  //     id: 2,
  //     avatar: 'https://avatar.iran.liara.run/public/16',
  //     message:
  //       'Automate order updates, including templates to jumpstart your SMS marketing campaign',
  //     initials: 'AS'
  //   },
  //   {
  //     id: 3,
  //     avatar: 'https://avatar.iran.liara.run/public/17',
  //     message:
  //       'Automate order updates, including templates to jumpstart your SMS marketing campaign',
  //     initials: 'RB'
  //   }
  // ]

  // Load documents when documents tab is active
  useEffect(() => {
  if (activeTab === 'documents' && order?._id) {
    dispatch(getPurchaseOrderDocumentsAsync(order._id))
  }
  if (activeTab === 'messages' && effectiveEntityId) {
    dispatch(getMessagesAsync({
  entityType: entityType || 'order',
  entityId: effectiveEntityId!,
  page: 1,
  limit: messagesPagination?.limit || 10,
  sort: 'newest'
}))
  }
}, [activeTab, effectiveEntityId, entityType, dispatch, order?._id, messagesPagination?.limit])

  if (!order?._id) {
    return <div>No order ID available for uploads</div>
  }

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      // Create a temporary <a> element
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = name; // Suggested filename
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Clean up the blob URL
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 100);
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Download failed. Please try again.');
    }
  };


  const handleDeleteDocument = (documentId: string) => {
    setDocumentToDelete(documentId) // Store the document ID
    setDeleteConfirmOpen(true) // Open the modal
  }

  const confirmDelete = async () => {
    if (!order?._id || !documentToDelete) return // Safety check
    try {
      await dispatch(
        deletePurchaseOrderDocumentAsync({ orderId: order._id, documentId: documentToDelete })
      ).unwrap()
      setDeleteConfirmOpen(false) // Close modal on success
      setDocumentToDelete(null) // Clear document ID
      toast.success('Document deleted successfully') // Show success message
    } catch (err) {
      console.error('Delete error:', err)
      toast.error(err as string || 'Failed to delete document') // Show error
    }
  }

  return (
    <div className='w-full p-4'>
      <div className='grid grid-cols-1 lg:grid-cols-12 lg:gap-6'>
        <div className='col-span-2 space-y-2 rounded-3xl bg-white p-6 text-center shadow-sm'>
          <ActionsMenu orderId={order._id} />
        </div>
        <div
          className='col-span-6 h-full w-full rounded-[5%] bg-gradient-radial from-[#7fecff] via-[#e6e6ff] to-[#ffd6ff] bg-[length:160%_120%] bg-center bg-no-repeat px-8 py-10 pl-14 shadow-sm'
        >
          <div className='grid grid-cols-3 gap-8'>
            <div className='space-y-8'>
              <h2 className='text-sm font-semibold text-gray-900'>Details</h2>
              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>Destination</h3>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.addressLines?.join(', ')}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.city}, {order?.destination?.postalCode}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.destination?.countryName} (
                  {order?.destination?.countryCodeIso2})
                </p>
              </div>
              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>Incoterms</h3>
                <p className='text-sm text-gray-600'>
                  {order?.terms}, {order?.destination?.postalCode}
                </p>
              </div>
              <div className='space-y-2'>
                <h3 className='text-sm font-medium text-gray-900'>Payment Terms</h3>
              </div>
            </div>
            <div className='space-y-2'>
              <h2 className='mb-8 text-sm font-semibold text-gray-900'>Buyer</h2>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.names?.join(', ') ?? order?.buyerParty?.name ?? ''}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.addressLines?.join(', ')}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.city}{' '}
                {order?.buyerParty?.address?.postalCode}
              </p>
              <p className='text-sm text-gray-600'>
                {order?.buyerParty?.address?.countryName}
              </p>
            </div>
            <div className='space-y-4 sm:space-y-8'>
              <h2 className='text-sm font-semibold text-gray-900'>Supplier</h2>
              <div className='space-y-2'>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.names?.[0] ?? ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.names?.[1] ?? ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.address?.addressLines?.[0]}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.buyerParty?.address?.addressLines?.[1]}
                </p>
                <p className='text-sm text-gray-600'>NL</p>
                <p className='text-sm font-medium text-gray-900'>Supplier Premises</p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.names?.join(', ') ?? order?.supplierParty?.name ?? ''}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.addressLines?.join(', ')}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.city}{' '}
                  {order?.supplierParty?.address?.postalCode}
                </p>
                <p className='text-sm text-gray-600'>
                  {order?.supplierParty?.address?.countryName}
                </p>
              </div>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-gray-900'>Incoterms Code</p>
              </div>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-gray-900'>Payment Terms Code</p>
              </div>
            </div>
          </div>
        </div>
        <div className='col-span-4 mx-auto w-full rounded-3xl bg-gradient-to-r from-purple-100 to-pink-100 p-6 shadow-sm'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='outline'
                className='button mb-6 flex w-full justify-between rounded-xl py-2 bg-white shadow-sm hover:bg-gray-50 text-sm font-medium text-gray-900'
              >
                {/* Show All Activities */}
                {activeTab === 'messages' ? 'Show All Activities' : 'Show All Documents'}
                <ChevronDown className='ml-2 h-4 w-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className='w-full rounded-3xl bg-white shadow-sm '
              style={{ width: 'var(--radix-dropdown-menu-trigger-width)' }}
            >
              <DropdownMenuItem
                className='text-sm font-medium text-gray-900 hover:bg-gray-50 focus:bg-gray-50 rounded-full px-4 py-2'
                onSelect={(e) => { e.preventDefault(); setActiveTab('messages') }}
              >
                Show All Activities
              </DropdownMenuItem>
              <DropdownMenuItem
                className='text-sm font-medium text-gray-900 hover:bg-gray-50 focus:bg-gray-50 rounded-full px-4 py-2'
                onSelect={(e) => { e.preventDefault(); setActiveTab('documents') }}
              >
                Show All Documents
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {activeTab === 'messages' ? (
            <div className='max-h-64 overflow-y-auto space-y-6 rounded-xl'>
              {messagesLoading ? (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">Loading messages...</p>
                </div>
              ) : messagesError ? (
                <div className="text-center py-4">
                  <p className="text-sm text-red-500">Error loading messages: {messagesError}</p>
                </div>
              ) : !messagesData || messagesData.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">No messages available yet.</p>
                </div>
              ) : (
                <>
                  {messagesData.map((message: Message, index) => {
                    const sender = typeof message.senderId === 'object' ? message.senderId : null;
                    const initials = sender?.name ? sender.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '??';
                    const avatarUrl = `https://avatar.iran.liara.run/public/${index + 1}`; // Placeholder like dummies; adjust if you have real avatars
                    return (
                      <div key={`${message._id || 'msg'}-${index}`} className='flex items-start gap-3'>
                        <Avatar className='h-10 w-10'>
                          <AvatarImage src={avatarUrl} alt='User avatar' />
                          <AvatarFallback>{initials}</AvatarFallback>
                        </Avatar>
                        <div className='max-w-md rounded-2xl rounded-tl-sm bg-white p-4 shadow-sm'>
                          <p className='text-sm leading-relaxed text-gray-700'>
                            {message.content}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                  {messagesPagination?.hasNextPage && (
                    <Button
                      onClick={() => dispatch(getMessagesAsync({
                        entityType: 'order',
                        entityId: order._id,
                        page: (messagesPagination?.page || 1) + 1,
                        limit: messagesPagination?.limit || 10,
                        sort: 'newest'
                      }))}
                      className='mt-4 w-full'
                    >
                      Load More
                    </Button>
                  )}
                </>
              )
              }

            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-2 rounded-xl">
              {documentsLoading ? (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">Loading documents...</p>
                </div>
              ) : documentsError ? (
                <div className="text-center py-4">
                  <p className="text-sm text-red-500">Error loading documents: {documentsError}</p>
                </div>
              ) : !documents || documents.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">No documents available yet.</p>
                </div>
              ) : (
                documents.map((doc: Document, index) => (
                  <div
                    key={`${doc._id || doc.url || doc.name || 'doc'}-${index}`}
                    className="group flex items-center border border-gray-300  bg-white justify-between px-3 py-1 rounded-xl hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-1 rounded-lg border border-gray-300">
                        <FileText
                          // type={doc.type || doc.fileExtension || ''}
                          className="h-5 w-5 text-gray-400 group-hover:text-blue-700"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 truncate group-hover:text-blue-700">
                          {doc.name}
                        </p>
                        <p className="text-xs text-gray-400 group-hover:text-blue-700">
                          {formatFileSize(doc.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownload(doc.url, doc.name)}
                        className="text-gray-400 group-hover:text-blue-700 hover:bg-transparent"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteDocument(doc._id)}
                        className={`${deletingDocument
                          ? 'text-gray-400 cursor-not-allowed'
                          : 'text-gray-400 group-hover:text-blue-700 hover:bg-transparent'
                          }`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deletingDocument}
        title="Confirm Document Deletion"
        description="Are you sure you want to delete this document? This action cannot be undone."
      />
    </div>
  )
}