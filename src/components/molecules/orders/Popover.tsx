'use client'

import React from 'react'
import { CalendarIcon, Download, FileText, Trash2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { Line, PurchaseOrder, Document } from '@/store/modules/purchaseorder/types'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { updatePurchaseOrderAsync, deleteLineDocumentAsync } from '@/store/modules/purchaseorder/thunks'
import { selectUpdateLoading } from '@/store/modules/purchaseorder/selectors'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
// import { useDispatch, useSelector } from 'react-redux'
import { selectDeletingDocument } from '@/store/modules/purchaseorder/selectors'
import DocumentUploadDialog from '@/components/organism/orders/create/orderSlug/DocumentUploadDialog'; // From your reference (adjust path if needed)
import { getPurchaseOrderByIdAsync, addLineDocumentAsync } from '@/store/modules/purchaseorder/thunks'; // Add getPurchaseOrderByIdAsync
import { DocumentUpload } from '@/types/order'; // From your reference (for dialog submit type)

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

interface OrderEditModalProps {
  isOpen: boolean
  setIsOpen: (value: boolean) => void
  line: Line | null
  order: PurchaseOrder | null
}

interface FormData {
  position: string
  date: string
  quantity: number
  netPrice: number
  discountPercentage: number
  notes: string
  reason: string
  reference1: string
  reference2: string
  items: string
}

export default function OrderEditModal({
  isOpen,
  setIsOpen,
  line,
  order
}: OrderEditModalProps) {
  const dispatch = useAppDispatch()
  const updateLoading = useAppSelector(selectUpdateLoading)
  const deletingDocument = useAppSelector(selectDeletingDocument)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = React.useState(false)
  const [documentToDelete, setDocumentToDelete] = React.useState<string | null>(null)

  const [formData, setFormData] = useState<FormData>({
    position: '',
    date: '',
    quantity: 0,
    netPrice: 0,
    discountPercentage: 0,
    notes: '',
    reason: '',
    reference1: '',
    reference2: '',
    items: '',
  })


  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'order' | 'line'>('line');
  const [currentLineId, setCurrentLineId] = useState<string | null>(null);

  const [localOrder, setLocalOrder] = useState<PurchaseOrder | null>(order);
  const [localLine, setLocalLine] = useState<Line | null>(line);

  // Format date function
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  // Initialize form data when line changes
  // Initialize form data when line changes
  useEffect(() => {
    if (line && order) {
      setLocalOrder(order);
      setLocalLine(line);
      setFormData({
        position: line?.position ?? '',
        date: line?.deliverySchedule?.[0]?.date || '',
        quantity: line?.deliverySchedule?.[0]?.quantity || 0,
        netPrice: line?.prices?.netPrice || 0,
        discountPercentage: line?.prices?.discountPercentage || 0,
        notes: line?.notes?.join(', ') || '',
        reason: '',
        reference1: order?.reference1 || '',
        reference2: order?.reference2 || '',
        items: line?.item?.name || '',
      });
      // Set current line ID for upload
      setCurrentLineId(line._id || '');
    }
  }, [line, order]);


  // Function to open upload dialog (called on button click)
  const handleOpenUploadDialog = () => {
    if (!localOrder || !localLine) {
      toast.error('Missing order or line data');
      return;
    }
    setUploadMode('line');
    setCurrentLineId(localLine._id || '');
    setIsUploadOpen(true);
  };




  // Submit callback for upload dialog (uploads directly, unlike create)
  const handleUploadSubmit = async (newDoc: DocumentUpload) => {
    if (!localOrder?._id || !currentLineId) {
      toast.error('Missing order or line ID');
      return;
    }

    try {
      const docFormData = new FormData();
      docFormData.append('document', newDoc.file);
      docFormData.append('type', newDoc.type);
      docFormData.append('name', newDoc.name);
      docFormData.append('description', newDoc.description);

      // Upload directly via thunk
      await dispatch(addLineDocumentAsync({
        orderId: localOrder._id,
        lineId: currentLineId,
        formData: docFormData
      })).unwrap();

      // Refetch order to update localLine.documents
      const refreshedOrder = await dispatch(getPurchaseOrderByIdAsync(localOrder._id)).unwrap();
      setLocalOrder(refreshedOrder);

      // Find and update localLine with new documents
      const updatedLine = refreshedOrder.lines.find(l => l._id === currentLineId);
      if (updatedLine) {
        setLocalLine(updatedLine);
      }

      // toast.success('Document uploaded successfully!');
    } catch (error) {
      toast.error(String(error));
    }

    setIsUploadOpen(false);
    setCurrentLineId(null);
  };


  const formatFileSize = (size?: number) => {
    if (!size) return '';
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
    return `${Math.round(size / (1024 * 1024))} Mb`;
  }

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      // Create a temporary <a> element
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = name;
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
    if (!documentToDelete || !order || !line) {
      toast.error('Missing data for deletion')
      return
    }

    try {
      await dispatch(
        deleteLineDocumentAsync({
          orderId: order._id,
          lineId: line._id || '', // Use line._id if available, otherwise fallback
          documentId: documentToDelete
        })
      ).unwrap()

      toast.success('Document deleted successfully!')
      setDeleteConfirmOpen(false)
      setDocumentToDelete(null)
    } catch (error) {
      toast.error(String(error), {
        autoClose: 3000,
        position: 'top-right'
      })
    }
  }

  // Handle input changes
  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'netPrice' || name === 'discountPercentage' ? Number(value) : value
    }))
  }

  // Handle date selection
  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setFormData(prev => ({
        ...prev,
        date: date.toISOString()
      }))
    }
  }

  // Handle save
  const handleSave = async () => {
    if (!line || !order || !order?._id) {
      toast.error('Missing order data')
      return
    }

    try {
      // Create a deep copy of the order object
      const updatedOrder = JSON.parse(JSON.stringify(order))

      // Find the line index to update
      const lineIndex = updatedOrder.lines.findIndex((l: Line) => l.position === line.position)

      if (lineIndex === -1) {
        toast.error('Line not found in order')
        return
      }

      // Create a deep copy of the line to avoid mutation issues
      const updatedLine = JSON.parse(JSON.stringify(updatedOrder.lines[lineIndex]))

      // Update the line properties
      updatedLine.position = formData.position

      // Update delivery schedule safely
      if (updatedLine.deliverySchedule && updatedLine.deliverySchedule.length > 0) {
        updatedLine.deliverySchedule[0] = {
          ...updatedLine.deliverySchedule[0],
          date: formData.date,
          quantity: formData.quantity
        }
      } else {
        updatedLine.deliverySchedule = [{
          date: formData.date,
          quantity: formData.quantity,
          location: '',
          status: ''
        }]
      }

      // Update prices safely
      updatedLine.prices = {
        ...updatedLine.prices,
        netPrice: formData.netPrice,
        discountPercentage: formData.discountPercentage,
      }

      // Update notes safely
      const notesArray = formData.notes.split(',').map(note => note.trim())
      // Add reason to notes if provided
      if (formData.reason) {
        notesArray.push(`Change reason: ${formData.reason}`)
      }

      updatedLine.notes = notesArray

      updatedLine.items = formData.items


      updatedOrder.reference1 = formData.reference1
      updatedOrder.reference2 = formData.reference2

      // Replace the line in the order
      updatedOrder.lines[lineIndex] = updatedLine

      // Dispatch update action
      await dispatch(updatePurchaseOrderAsync({
        id: order._id,
        updateData: updatedOrder
      })).unwrap()

      toast.success('Order updated successfully!')
      setIsOpen(false)
    } catch (error) {
      toast.error(String(error), {
        autoClose: 3000,
        position: 'top-right'
      })
    }
  }

  return (
    <>
      {isOpen && (
        <div className='element fixed inset-0 flex justify-end overflow-scroll bg-black bg-opacity-50 z-50'>
          <div className='popover element h-full w-[650px] overflow-scroll rounded-t-3xl px-8 py-4 text-blue-900 shadow-lg lg:mr-20 lg:mt-10'>
            <div className='flex h-full flex-col'>
              {/* Header */}
              <div className='border-b p-6'>
                <h2 className='text-xl font-semibold text-blue-900'>
                  Stel Wadjingy Voor
                </h2>
                <p className='mt-2 text-sm text-blue-900'>
                  shop online worldwide, and they appreciate updates on messages their online purchase. Sending order update text messages builds trust in the purchase process and leads to long-lasting relationships between your brand and customers.
                </p>
              </div>

              {/* Tabs */}
              <Tabs defaultValue='order-line' className='flex-1'>
                <TabsList className='w-full justify-center rounded-full border-b bg-white h-14 p-0'>
                  <TabsTrigger
                    value='order-line'
                    className='rounded-none border-b-2 border-transparent px-4 md:px-24 py-3 text-blue-900 data-[state=active]:rounded-full data-[state=active]:border-blue-900 data-[state=active]:bg-blue-900 data-[state=active]:text-white'
                  >
                    Order Line
                  </TabsTrigger>
                  <TabsTrigger
                    value='additional'
                    className='rounded-none border-b-2 border-transparent px-4 md:px-20 py-3 text-blue-900 data-[state=active]:rounded-full data-[state=active]:border-blue-900 data-[state=active]:bg-blue-900 data-[state=active]:text-white'
                  >
                    Additional Order Line
                  </TabsTrigger>
                </TabsList>

                <TabsContent value='order-line' className='space-y-6 px-4 py-2'>
                  {/* Reason Section */}
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium'>Reason</Label>
                    <input
                      name="reason"
                      value={formData.reason}
                      onChange={handleInputChange}
                      placeholder='What is reason for the change?'
                      className='w-full rounded-lg p-3'
                    />
                  </div>

                  {/* Delivery Section */}
                  <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                      <Label className='text-sm font-medium'>Delivery</Label>
                      <div className='flex gap-2'>
                        <Button
                          className='rounded-full bg-blue-900 pb-1 text-lg'
                          size='icon'
                          onClick={() => setFormData(prev => ({ ...prev, quantity: Math.max(0, prev.quantity - 1) }))}
                        >
                          −
                        </Button>
                        <Button
                          className='rounded-full bg-blue-900 pb-1 text-lg'
                          size='icon'
                          onClick={() => setFormData(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-3'>
                      <div className=''>
                        <Label className='text-xs text-blue-900'>
                          Position
                        </Label>
                        <input
                          name="position"
                          value={formData.position}
                          onChange={handleInputChange}
                          className='mt-1 w-full rounded-lg p-2 lg:w-44'
                        />
                      </div>
                      <div>
                        <Label className='rounded-lg text-xs text-blue-900'>
                          Date
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant='outline'
                              className={cn(
                                'mt-1 w-full justify-start text-left font-normal'
                              )}
                            >
                              <CalendarIcon className='mr-2 h-4 w-4' />
                              {formData.date ? formatDate(formData.date) : 'Select date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className='w-auto p-0'>
                            <Calendar
                              mode="single"
                              selected={formData.date ? new Date(formData.date) : undefined}
                              onSelect={handleDateSelect}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div>
                        <Label className='text-xs text-blue-900'>
                          Quantity
                        </Label>
                        <div className='mt-1 flex gap-2'>
                          <input
                            name="quantity"
                            type="number"
                            value={formData.quantity}
                            onChange={handleInputChange}
                            className='rounded-lg p-2'
                            placeholder='PEC'
                          />
                          <div className='rounded bg-gray-100 px-3 py-2 text-sm lg:hidden'>
                            PEC
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price Section */}
                  <div className='space-y-4'>
                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
                      <div>
                        <Label className='text-xs text-blue-900'>Price</Label>
                        <div className='mt-1 flex gap-2'>
                          <div className='relative'>
                            <input
                              name="netPrice"
                              type="number"
                              value={formData.netPrice}
                              onChange={handleInputChange}
                              className='rounded-lg p-2 pl-6'
                            />
                            <span className='absolute left-3 top-2.5 text-gray-800'>$</span>
                          </div>
                          <div className='rounded bg-gray-100 px-1 py-2  text-xs text-gray-800'>
                            {line?.prices?.priceUnitOfMeasureIso || ''} / PEC
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label className='text-xs text-blue-900'>
                          Discount
                        </Label>
                        <div className='mt-1 flex gap-2'>
                          <input
                            name="discountPercentage"
                            type="number"
                            value={formData.discountPercentage}
                            onChange={handleInputChange}
                            className='rounded-lg p-2'
                          />
                          <div className='rounded bg-gray-100 px-3 py-2 text-sm text-gray-800'>
                            %
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Note Section */}
                  <div className='space-y-2'>
                    <Label className='text-sm font-medium'>Note</Label>
                    <input
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className='w-full rounded-lg p-3'
                    />
                  </div>



                  {/* Purchase Order Line and Reference 1 */}
                  <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>

                    <div className='space-y-2'>
                      <Label className='text-sm font-medium'>Reference 1</Label>
                      <input
                        name="reference1"
                        value={formData.reference1}
                        onChange={handleInputChange}
                        placeholder='Enter Reference 1'
                        className='w-full rounded-lg p-3'
                      />
                    </div>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium'>Reference 2</Label>
                      <input
                        name="reference2"
                        value={formData.reference2}
                        onChange={handleInputChange}
                        placeholder='Enter Reference 2'
                        className='w-full rounded-lg p-3'
                      />
                    </div>
                  </div>

                  {/* Reference 2 and Sales Order Line */}
                  <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>

                    <div className='space-y-2'>
                      <Label className='text-sm font-medium'>Items</Label>
                      <input
                        name="items"
                        value={formData.items}
                        onChange={handleInputChange}
                        placeholder='Enter Items'
                        className='w-full rounded-lg p-3'
                      />
                    </div>
                  </div>



                  {/* First Delivery and Net Price 1 */}


                  {/* First Delivery and Net Price 2 */}

                </TabsContent>

                <TabsContent value='additional' className='space-y-6 px-4 py-2'>
                  {/* Documents Section - Updated to match OrderDetail */}
                  <div className='space-y-4'>
                    <h3 className='text-sm font-medium text-blue-900'>Line Documents</h3>
                    {localLine?.documents && localLine.documents.length > 0 ? (
                      <div className='space-y-2'>
                        {localLine.documents.map((doc: Document) => (
                          <div
                            key={doc._id}
                            className="group relative flex items-center justify-between px-3 py-2 rounded-xl transition-shadow 
             border border-gray-300 border-b-0 hover:shadow-lg overflow-hidden"
                          >
                            {/* Gradient bottom border (clipped inside rounded corners) */}
                            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-gray-300 via-white to-gray-300" />

                            <div className="flex items-center space-x-3">
                              <div className="p-1 rounded-lg border border-gray-300 bg-white">
                                <FileText className="h-5 w-5 text-gray-500 group-hover:text-blue-700" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-700 truncate group-hover:text-blue-700">
                                  {doc.name}
                                </p>
                                <p className="text-xs text-gray-500 group-hover:text-blue-700">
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


                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4">
                        <p className="text-sm text-gray-500">No documents available for this line.</p>
                      </div>
                    )}
                  </div>

                  <div className='pt-4 border-t-2'>
                    <Button
                      onClick={handleOpenUploadDialog}
                      className='w-full rounded-full bg-gray-100 text-blue-900 border border-gray-300 border-b-0 py-3 flex items-center justify-center gap-2 text-sm font-medium'
                      variant='outline'
                    >
                      <Upload className='h-4 w-4 ' /> {/* Rotate for up arrow */}
                      Upload Document
                    </Button>
                  </div>
                  {/* You can add other additional content here if needed */}
                </TabsContent>
              </Tabs>

              {/* Footer */}
              <div className='flex justify-end gap-3 border-t-2 p-4'>
                <Button variant='outline' onClick={() => setIsOpen(false)} disabled={updateLoading}>
                  Cancel
                </Button>
                <Button
                  className='bg-blue-900 hover:shadow-xl'
                  onClick={handleSave}
                  disabled={updateLoading}
                >
                  {updateLoading ? 'Saving...' : 'Save'}
                </Button>
              </div>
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
          <DocumentUploadDialog
            isOpen={isUploadOpen}
            onClose={() => setIsUploadOpen(false)}
            onSubmit={handleUploadSubmit}
            mode={uploadMode}
            lineIndex={null} // Not needed for edit; we use lineId instead
          />
        </div>
      )}
    </>
  )
}