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
  FileDown
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import ImportSvg from '@/assets/import.svg'

type UploadStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error'

export default function ImportButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>('idle')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setUploadStatus('dragging')
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setUploadStatus('idle')
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const validateFile = (file: File): boolean => {
    // Check file type
    if (!file.name.toLowerCase().endsWith('.csv')) {
      setErrorMessage('Only CSV files are allowed')
      return false
    }

    // Check file size (4MB max)
    if (file.size > 4 * 1024 * 1024) {
      setErrorMessage('File size exceeds 4MB limit')
      return false
    }

    return true
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setUploadStatus('idle')

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0]
      if (validateFile(droppedFile)) {
        setFile(droppedFile)
        uploadFile(droppedFile)
      } else {
        setUploadStatus('error')
      }
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0]
      if (validateFile(selectedFile)) {
        setFile(selectedFile)
        uploadFile(selectedFile)
      } else {
        setUploadStatus('error')
      }
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const uploadFile = (file: File) => {
    setUploadStatus('uploading')
    setUploadProgress(0)
    setErrorMessage('')
console.log(file)
    // Simulate file upload with progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploadStatus('success')
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const handleUrlUpload = () => {
    if (!url) {
      setErrorMessage('Please enter a URL')
      return
    }

    setUploadStatus('uploading')
    setUploadProgress(0)

    // Simulate URL upload
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploadStatus('success')
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const resetUpload = () => {
    setFile(null)
    setUploadStatus('idle')
    setUploadProgress(0)
    setErrorMessage('')
  }

  return (
    <div className='justify-cente flex'>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          {/* <Button>Import</Button> */}
          <Button className='importExportBtn text-blue-950'>
            <FileDown className='mr-2 h-4 w-4' />
            Import
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-96 p-0 productdevelopmentpopup' align='end'>
          <div className='py-3 px-6 pb-4'>
            <div className='flex items-center justify-between'>
              <div className='w-full'>
                <div className='flex items-center mb-2 justify-between'>
                  <h3 className='text-lg font-semibold text-gray-900'>
                    Import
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
                  Upload a CSV to import customer data to your CMS.
                </p>
              </div>
            </div>
          </div>

          <div className='px-6 pb-4'>
            {/* Upload Area */}
            <div
              className={cn(
                'rounded-lg border-2 border-dashed p-8 text-center transition-colors hover:cursor-pointer',
                uploadStatus === 'dragging'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-400 ',
                (uploadStatus === 'uploading' ||
                  uploadStatus === 'success' ||
                  uploadStatus === 'error') &&
                  'border-gray-300 bg-gray-50/50'
              )}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={uploadStatus === 'idle' ? handleBrowseClick : undefined}
            >
              <input
                type='file'
                ref={fileInputRef}
                onChange={handleFileChange}
                accept='.csv'
                className='hidden'
              />

              {uploadStatus === 'idle' && (
                <div className='flex flex-col items-center space-y-3'>
                  {/* <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500'>
                    <div className='flex h-6 w-6 items-center justify-center rounded-full bg-white'>
                      <Download className='h-3 w-3 text-blue-500' />
                    </div>
                  </div> */}
                  <Image src={ImportSvg} alt='' className='h-16 w-16'/>
                  <div className='space-y-1'>
                    <p className='text-sm font-medium text-gray-900'>
                      Drag CSV here
                    </p>
                    <p className='text-xs text-gray-500'>
                      or, click to browse (4 MB max)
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
                      Drop your CSV file here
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
                        {file ? file.name : 'Uploading...'}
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
                      {file ? file.name : 'File'} uploaded successfully
                    </p>
                    <Button
                      variant='link'
                      className='h-auto p-0 text-xs text-blue-500'
                      onClick={e => {
                        e.stopPropagation()
                        resetUpload()
                      }}
                    >
                      Upload another file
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
                      onClick={e => {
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

            {uploadStatus === 'idle' && (
              <p className='mt-2 text-center text-xs text-gray-500'>
                Some data formats, such as dates, numbers, may not be recognized
              </p>
            )}
          </div>

          {/* Divider */}
          {uploadStatus === 'idle' && (
            <>
              <div className='px-6 pb-3'>
                <div className='relative'>
                  <div className='absolute inset-0 flex items-center'>
                    <span className='w-full border-t border-gray-200' />
                  </div>
                  <div className='relative flex justify-center text-xs uppercase'>
                    <span className='bg-transparent px-2 text-gray-500'>Or</span>
                  </div>
                </div>
              </div>

              {/* URL Upload */}
              <div className='px-6 pb-3'>
                <div className='space-y-2'>
                  <p className='text-sm font-medium text-gray-900'>
                    Upload from URL
                  </p>
                  <div className='flex space-x-2'>
                    <div className='flex flex-1'>
                      <span className='inline-flex items-center rounded-l-md border border-r-0 border-gray-300 bg-gray-50 px-2 text-xs text-gray-500'>
                        http://
                      </span>
                      <input
                        type='text'
                        placeholder='www.dropbox.com/file/...'
                        value={url}
                        onChange={e => setUrl(e.target.value)}
                        className='rounded-l-none border-l-0 bg-gray-50 border text-xs w-full rounded-r-lg focus:border-blue-500 focus:ring-blue-500'
                      />
                    </div>
                    <Button
                      variant='outline'
                      size='sm'
                      className='border-blue-200 text-xs text-blue-600 hover:bg-blue-50'
                      onClick={handleUrlUpload}
                    >
                      Upload
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Import Button */}
          <div className='p-6 pt-0'>
            <Button
              className='w-full sideBar text-white hover:bg-blue-700'
              disabled={uploadStatus !== 'success'}
              onClick={() => {
                // Handle import logic here
                setIsOpen(false)
                resetUpload()
              }}
            >
              <Download className='mr-2 h-4 w-4' />
              Import
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
