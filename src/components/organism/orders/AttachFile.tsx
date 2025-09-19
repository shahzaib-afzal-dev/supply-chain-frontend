'use client'

import { useState, useRef, type DragEvent, type ChangeEvent } from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  X,
  Download,
  Upload,
  CheckCircle,
  AlertCircle,
  FileText,
  Trash2,
  RefreshCcw,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Exportsvg from '@/assets/export.svg'
import Input from '@/components/ui/Input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useAppDispatch } from '@/store/hooks'
import { addPurchaseOrderDocumentAsync } from '@/store/modules/purchaseorder/thunks'
import { DocumentUpload } from '@/types/order'
import { toast } from 'react-toastify'

type UploadStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error'

interface AttachTrigger {
  trigger: React.ReactNode
  align?: 'start' | 'center' | 'end'
}

interface AttachFileProps extends AttachTrigger {
  orderId?: string
}

export default function AttachFile({ trigger, align = 'end', orderId }: AttachFileProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState('')
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>('idle')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dispatch = useAppDispatch()

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (uploadStatus === 'idle') {
      setUploadStatus('dragging')
    }
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (uploadStatus === 'dragging') {
      setUploadStatus('idle')
    }
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const validateFile = (selectedFile: File): boolean => {
    const validTypes = [
      'application/pdf',
      'application/msword', // .doc
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
      'application/vnd.ms-excel', // .xls
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'text/csv', // .csv
      'image/jpeg',
      'image/png'
    ];


    if (!validTypes.includes(selectedFile.type)) {
      toast.error('Invalid file type. Please use PDF, DOC, DOCX, JPG, or PNG')
      return false
    }

    if (selectedFile.size > 500 * 1024 * 1024) {
      toast.error('File size exceeds 500MB limit')
      return false
    }

    return true
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setUploadStatus('idle')

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).filter(validateFile)
      if (newFiles.length > 0) {
        setFiles(prev => [...prev, ...newFiles])
      }
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).filter(validateFile)
      if (newFiles.length > 0) {
        setFiles(prev => [...prev, ...newFiles])
      }
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (!type || files.length === 0) {
      toast.error('Please select a type and at least one file')
      return
    }


    if (!orderId) {
      toast.error('Order ID is required to upload documents')
      return
    }

    setUploadStatus('uploading')
    setUploadProgress(0)
    setErrorMessage('')

    let progress = 0
    const increment = 100 / files.length

    try {
      for (const file of files) {
        const newDoc: DocumentUpload = {
          name: name || file.name,
          description,
          type,
          file
        }
        const docFormData = new FormData()
        docFormData.append('document', newDoc.file)
        docFormData.append('type', newDoc.type)
        docFormData.append('name', newDoc.name)
        docFormData.append('description', newDoc.description)
        await dispatch(addPurchaseOrderDocumentAsync({ id: orderId, formData: docFormData })).unwrap()
        progress += increment
        setUploadProgress(Math.min(Math.round(progress), 100))
      }
      setUploadStatus('success')
      toast.success('All documents uploaded successfully!')
      setIsOpen(false)
      resetUpload()
    } catch (error) {
      setUploadStatus('error')
      setErrorMessage(String(error))
      toast.error(String(error))
    }
  }

  const resetUpload = () => {
    setFiles([])
    setName('')
    setDescription('')
    setType('')
    setUploadStatus('idle')
    setUploadProgress(0)
    setErrorMessage('')
  }

  return (
    <div className='justify-center flex'>
      <Popover open={isOpen} onOpenChange={(open) => {
        setIsOpen(open)
        if (!open) resetUpload()
      }}>
        <PopoverTrigger asChild>
          {trigger}
        </PopoverTrigger>
        <PopoverContent
          className='productdevelopmentpopup w-98 p-0 max-h-[60vh] overflow-y-auto'
          align={align}
        >
          <div className='w-full px-6 py-3 pb-4'>
            <div className='flex w-full items-center justify-between'>
              <div className='w-full'>
                <div className='mb-2 flex w-full items-center justify-between'>
                  <h3 className='text-lg font-semibold text-gray-900'>
                    Attach File
                  </h3>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-6 w-6 rounded-sm'
                    onClick={() => setIsOpen(false)}
                  >
                    <X className='h-4 w-4' />
                  </Button>
                </div>
                <p className='mt-1 text-sm text-gray-500'>
                  Make sure the file format must be .pdf, .doc, .docx, .jpg or .png
                </p>
              </div>
            </div>
          </div>

          <div className='px-6'>
            <div className='grid gap-4 mb-4'>
              <div className='grid gap-2'>
                <Label htmlFor='name'>Name (Optional)</Label>
                <Input
                  label=''
                  id='name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder='Document name'
                />
              </div>

              <div className='grid gap-2'>
                <Label htmlFor='description'>Description (Optional)</Label>
                <Textarea
                  id='description'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder='Document description'
                />
              </div>

              <div className='grid gap-2'>
                <Label htmlFor='type'>Type *</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger>
                    <SelectValue placeholder='Select document type' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Invoice'>Invoice</SelectItem>
                    <SelectItem value='Shipping'>Shipping</SelectItem>
                    <SelectItem value='Contract'>Contract</SelectItem>
                    <SelectItem value='General'>General</SelectItem>
                    <SelectItem value='Custom Clearance'>Custom Clearance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className='px-6 pb-4'>
            {/* Upload Area */}
            <div
              className={cn(
                'rounded-lg border-2 border-dashed p-8 text-center transition-colors',
                uploadStatus === 'dragging' ? 'border-blue-500 bg-blue-50' : 'border-gray-400',
                uploadStatus === 'idle' ? 'hover:cursor-pointer' : '',
                (uploadStatus === 'uploading' ||
                  uploadStatus === 'success' ||
                  uploadStatus === 'error') &&
                'border-gray-300 bg-gray-50/50'
              )}
              {...(uploadStatus === 'idle'
                ? {
                  onDragEnter: handleDragEnter,
                  onDragLeave: handleDragLeave,
                  onDragOver: handleDragOver,
                  onDrop: handleDrop,
                  onClick: handleBrowseClick
                }
                : {})}
            >
              <input
                type='file'
                ref={fileInputRef}
                onChange={handleFileChange}
                accept='.pdf,.doc,.docx,.jpg,.png'
                multiple
                className='hidden'
              />

              {uploadStatus === 'idle' && (
                <div className='flex flex-col items-center space-y-1'>
                  <Image src={Exportsvg} alt='' className='h-16 w-16' />
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Drag & Drop
                    </p>
                    <p className='text-xs text-gray-500'>
                      Maximum file size 500MB. Accepted formats: PDF, DOC, DOCX, JPG, PNG
                    </p>
                  </div>
                </div>
              )}

              {uploadStatus === 'dragging' && (
                <div className='flex flex-col items-center space-y-3'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500'>
                    <div className='flex h-6 w-6 items-center justify-center rounded-full bg-white'>
                      <Download className='h-3 w-3 text-blue-500' />
                    </div>
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-blue-600'>
                      Drop your file here
                    </p>
                  </div>
                </div>
              )}

              {uploadStatus === 'uploading' && (
                <div className='flex flex-col items-center space-y-3'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500'>
                    <div className='flex h-6 w-6 items-center justify-center rounded-full bg-white'>
                      <Upload className='h-3 w-3 text-blue-500' />
                    </div>
                  </div>
                  <div className='w-full space-y-2'>
                    <div className='flex justify-between text-xs'>
                      <span className='truncate font-medium text-gray-900'>
                        Uploading files...
                      </span>
                      <span className='text-gray-500'>{uploadProgress}%</span>
                    </div>
                    <div className='h-1 w-full rounded-full bg-gray-200'>
                      <div
                        className='h-1 rounded-full bg-blue-500'
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {uploadStatus === 'success' && (
                <div className='flex flex-col items-center space-y-3'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-green-500'>
                    <CheckCircle className='h-6 w-6 text-white' />
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Upload Complete
                    </p>
                    <p className='truncate text-xs text-gray-500'>
                      All files uploaded successfully
                    </p>
                    <Button
                      variant='link'
                      className='h-auto p-0 text-xs text-blue-500'
                      onClick={(e) => {
                        e.stopPropagation()
                        resetUpload()
                      }}
                    >
                      Upload more files
                    </Button>
                  </div>
                </div>
              )}

              {uploadStatus === 'error' && (
                <div className='flex flex-col items-center space-y-3'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-red-500'>
                    <AlertCircle className='h-6 w-6 text-white' />
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Upload Failed
                    </p>
                    <p className='text-xs text-red-500'>{errorMessage}</p>
                    <Button
                      variant='link'
                      className='h-auto p-0 text-xs text-blue-500'
                      onClick={(e) => {
                        e.stopPropagation()
                        resetUpload()
                      }}
                    >
                      Try again
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {uploadStatus === 'idle' && files.length > 0 && (
            <div className='px-6 pb-3'>
              {files.map((file, index) => (
                <div key={index} className='mt-4 flex items-center justify-between rounded-lg border border-slate-100 bg-white/50 px-3 py-2'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-blue-900 p-2 text-white'>
                      <FileText className='h-4 w-4' />
                    </div>
                    <div>
                      <p className='text-sm font-medium'>
                        {file.name}
                      </p>
                      <p className='text-xs text-slate-500'>{Math.round(file.size / 1024 / 1024)} Mb</p>
                    </div>
                  </div>
                  <div className='flex items-center gap-2'>
                    <RefreshCcw className='h-4 w-4' />
                    <Trash2 className='h-4 w-4 cursor-pointer' onClick={() => removeFile(index)} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Import Button */}
          <div className='p-6 pt-0'>
            <Button
              className='sideBar w-full text-white hover:bg-blue-700'
              disabled={files.length === 0 || !type || uploadStatus === 'uploading'}
              onClick={handleUpload}
            >
              <Upload className='mr-2 h-4 w-4' />
              {uploadStatus === 'uploading' ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}