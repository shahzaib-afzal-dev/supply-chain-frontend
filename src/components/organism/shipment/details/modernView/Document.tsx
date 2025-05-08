/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import type React from 'react'

import { useState, useRef } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  ArrowUpFromLine,
  FileText,
  ImageIcon,
  MoreVertical,
  Video,
  Filter,
  Bookmark,
  Download,
  Trash,
  Share2,
  SquarePen,
  Archive,
  Database,
  Equal,
  Upload
} from 'lucide-react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FilterPopover } from '@/components/filterPopover'
// import SharedLinkComponent from '@/components/organism/product-development/boardView/sharedLink'
import DriveDropdown from './sharedLinkDropdown'

export default function FileDashboard() {
  const [files, setFiles] = useState(fileData)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const filterButtonRef = useRef<HTMLButtonElement>(null)
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false)
  const [filterButtonPosition, setFilterButtonPosition] = useState({
    top: 0,
    right: 0
  })
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  )
  const [selectedDrives, setSelectedDrives] = useState({})

  const handleDriveSelect = (id: any, drive: any) => {
    console.log(selectedDrives)
    setSelectedDrives(prev => ({
      ...prev,
      [id]: drive
    }))
  }

  const toggleDropdown = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setOpenDropdownIndex(openDropdownIndex === index ? null : index)
  }
  // const [activeFilters, setActiveFilters] = useState<FilterValues>({
  //   search: "",
  //   documentType: "",
  //   uploadedBy: "",
  //   quickFilter: "Invoice",
  // })

  //  // Filter files based on active filters
  //  const filteredFiles = files.filter((file) => {
  //   const matchesSearch = activeFilters.search
  //     ? file.name.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
  //       file.shipment.toLowerCase().includes(activeFilters.search.toLowerCase())
  //     : true

  //   const matchesType = activeFilters.documentType ? file.type === activeFilters.documentType : true

  //   const matchesQuickFilter = activeFilters.quickFilter
  //     ? file.type.toLowerCase().includes(activeFilters.quickFilter.toLowerCase())
  //     : true

  //   return matchesSearch && matchesType && matchesQuickFilter
  // })

  // Handle file upload
  const handleFileUpload = (uploadedFiles: FileList | null) => {
    if (!uploadedFiles) return

    const newFiles = Array.from(uploadedFiles).map(file => {
      // Create a new file entry
      return {
        name: file.name,
        type: getFileType(file.name),
        shipment: 'SF35749',
        container: 'All Containers',
        uploadedAt: new Date()
          .toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })
          .toUpperCase(),
        size: formatFileSize(file.size)
      }
    })

    setFiles([...newFiles, ...files])
    toast.success(`${newFiles.length} file(s) have been uploaded successfully.`)
  }

  // Determine file type based on extension
  const getFileType = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase()

    if (['pdf', 'doc', 'docx', 'txt'].includes(ext || '')) {
      return 'Document'
    } else if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext || '')) {
      return 'Image'
    } else if (['mp4', 'mov', 'avi', 'webm'].includes(ext || '')) {
      return 'Video'
    } else if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext || '')) {
      return 'Archive'
    } else {
      return 'Other'
    }
  }

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
    else return (bytes / 1048576).toFixed(1) + ' MB'
  }

  // // Handle checkbox selection
  // const handleCheckboxChange = (fileName: string) => {
  //   setSelectedFiles((prev) => {
  //     if (prev.includes(fileName)) {
  //       return prev.filter((name) => name !== fileName)
  //     } else {
  //       return [...prev, fileName]
  //     }
  //   })
  // }

  // Handle select all checkboxes
  // const handleSelectAll = () => {
  //   if (selectedFiles.length === files.length) {
  //     setSelectedFiles([])
  //   } else {
  //     setSelectedFiles(files.map((file) => file.name))
  //   }
  // }

  // Handle file deletion
  const handleDeleteFile = (fileName: string) => {
    setFiles(files.filter(file => file.name !== fileName))
    setSelectedFiles(selectedFiles.filter(name => name !== fileName))
    toast.info(`${fileName} has been deleted.`)
  }

  // Handle drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const handleFilter = () =>
    // filters: FilterValues
    {
      // setActiveFilters(filters)
      toast.success('Filters applied successfully')
    }

  const toggleFilterPopover = () => {
    if (!filterPopoverOpen && filterButtonRef.current) {
      const rect = filterButtonRef.current.getBoundingClientRect()
      setFilterButtonPosition({
        top: rect.bottom + window.scrollY + 10,
        right: window.innerWidth - rect.right - window.scrollX
      })
    }
    setFilterPopoverOpen(!filterPopoverOpen)
  }

  const handleClearFilters = () => {
    // setActiveFilters({
    //   search: "",
    //   documentType: "",
    //   uploadedBy: "",
    //   quickFilter: "Invoice",
    // })
    toast.success('Filters cleared')
  }

  return (
    <>
      <div className='ml-4 text-blue-950'>
        <h1 className='text-lg font-bold'>Documents</h1>
        <p>All of your files and documents are displayed here</p>
      </div>
      {/* bg-gradient-to-br from-sky-50 to-fuchsia-50 */}
      <div className='flex flex-col gap-3 py-6 lg:flex-row'>
        <ToastContainer
          position='top-right'
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        {/* Left Column */}
        <div className='w-full space-y-6 lg:w-2/3'>
          {/* Upload Area */}
          <Card className='shipmentTransportSummaryContainer bg-white/80 backdrop-blur-sm'>
            <CardContent className='p-6'>
              <div
                className={`flex flex-col items-center justify-center border-2 border-dashed p-6 ${isDragging ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-slate-50/50'} cursor-pointer rounded-lg`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <input
                  type='file'
                  ref={fileInputRef}
                  className='hidden'
                  multiple
                  onChange={e => handleFileUpload(e.target.files)}
                />
                <div className='mb-4 rounded-full bg-slate-200 p-4'>
                  <ArrowUpFromLine className='h-6 w-6 text-slate-600' />
                </div>
                <p className='text-center text-slate-500'>
                  Click to upload or drag and drop
                  <br />
                  Document- Max 20Mb
                </p>
              </div>

              {files.length > 0 && (
                <div className='mt-4 flex items-center justify-between rounded-lg border border-slate-100 bg-white p-3'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-blue-900 p-2 text-white'>
                      <FileText className='h-4 w-4' />
                    </div>
                    <div>
                      <p className='text-sm font-medium'>{files[0].name}</p>
                      <p className='text-xs text-slate-500'>
                        {files[0].size || '68K 26/27MB'}
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon'>
                        <MoreVertical className='h-5 w-5' />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        onClick={() =>
                          toast.info(`Downloading ${files[0].name}`)
                        }
                      >
                        <Download className='mr-2 h-4 w-4' />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => toast.info(`Sharing ${files[0].name}`)}
                      >
                        <Share2 className='mr-2 h-4 w-4' />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleDeleteFile(files[0].name)}
                        className='text-red-500'
                      >
                        <Trash className='mr-2 h-4 w-4' />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )}
            </CardContent>
          </Card>
          <div className='shipmentTransportSummaryContainer rounded-xl bg-white/80 p-3 backdrop-blur-sm'>
            <div>Shared Link</div>
            <div className='flex items-center rounded-xl border bg-white px-1 py-1'>
              <div className='flex flex-1 items-center px-3 py-2'>
                <svg
                  className='mr-2 h-5 w-5 text-gray-400'
                  xmlns='http://www.w3.org/2000/svg'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' />
                  <path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' />
                </svg>
                <input
                  className='w-full px-1 py-1 text-sm text-gray-500'
                  placeholder='https://drive.google.com/file/d/1LDRlyZaZTF-b...'
                />
              </div>
              <DriveDropdown />
            </div>
          </div>

          {/* Files Table */}
          <Card className='shipmentTransportSummaryContainer bg-white/80 backdrop-blur-sm'>
            <CardContent className='p-0'>
              <Table>
                <TableHeader className='shipmentDocumentTable rounded-xl bg-blue-950 text-white'>
                  <TableRow>
                    <TableHead className='w-12 rounded-l-xl border-b-0'>
                      <SquarePen size={16} className='text-white' />
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <div className='flex items-center justify-center'>
                        {/* <FileText className="h-5 w-5" /> */}
                        <span className='text-center text-white'>NAME</span>
                      </div>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='text-white'>TYPE</span>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='text-white'>SHIPMENT</span>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='whitespace-nowrap text-white'>
                        CONTAINER
                      </span>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='whitespace-nowrap text-white'>
                        UPLOADED AT
                      </span>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='whitespace-nowrap text-white'>
                        UPLOADED FILE
                      </span>
                    </TableHead>
                    <TableHead className='border-b-0'>
                      <span className='whitespace-nowrap text-white'>
                        SHARED LINK
                      </span>
                    </TableHead>
                    <TableHead className='rounded-r-xl border-b-0 text-right'>
                      <Button
                        ref={filterButtonRef}
                        variant='ghost'
                        size='icon'
                        className='filter-button text-white'
                        onClick={toggleFilterPopover}
                      >
                        <Filter className='h-5 w-5' />
                      </Button>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {files.map((file, index) => (
                    <TableRow
                      key={index}
                      className='bg-white hover:cursor-pointer hover:bg-slate-50'
                    >
                      <TableCell className='w-12'>
                        <SquarePen
                          size={14}
                          className='text-gray-500 hover:cursor-pointer'
                        />
                      </TableCell>
                      <TableCell>
                        <div className='flex items-center gap-2'>
                          <FileText className='h-5 w-5 text-blue-900' />
                          <span className='text-xs'>{file.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className='whitespace-nowrap text-xs text-slate-600'>
                        {file.type}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant='outline'
                          className='bg-blue-50 text-blue-800 hover:bg-blue-50'
                        >
                          {file.shipment}
                        </Badge>
                      </TableCell>
                      <TableCell className='whitespace-nowrap text-xs text-slate-600'>
                        {file.container}
                      </TableCell>
                      <TableCell className='text-xs text-slate-600'>
                        {file.uploadedAt}
                      </TableCell>
                      <TableCell className='relative text-xs text-slate-600'>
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
                      <TableCell className='text-xs text-slate-600'>
                        {/* {file.uploadedAt} */}
                        <DriveDropdown
                          onSelect={drive => handleDriveSelect(index, drive)}
                        />
                      </TableCell>

                      <TableCell className='text-right'>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant='ghost' size='icon'>
                              <MoreVertical className='h-5 w-5' />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align='end'>
                            <DropdownMenuItem
                              onClick={() =>
                                toast.info(`Downloading ${file.name}`)
                              }
                            >
                              <Download className='mr-2 h-4 w-4' />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => toast.info(`Sharing ${file.name}`)}
                            >
                              <Share2 className='mr-2 h-4 w-4' />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => handleDeleteFile(file.name)}
                              className='text-red-500'
                            >
                              <Trash className='mr-2 h-4 w-4' />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className='shipmentTransportSummaryContainer w-full space-y-6 rounded-lg lg:w-1/3'>
          {/* Memory Usage */}
          <Card className='border-none bg-transparent shadow-none'>
            <CardHeader className='pb-2'>
              <div className='flex items-center justify-between'>
                <CardTitle className='font-medium text-blue-950'>
                  Memory
                </CardTitle>
                <span className='text-sm font-medium text-gray-700'>
                  80% Fulled
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className='mt-8 flex flex-row items-center justify-between'>
                <div className='relative flex items-center justify-center'>
                  <div className='absolute flex flex-col items-center justify-center'>
                    <div className='mb-2 rounded-full border border-black p-1'>
                      <Database className='h-5 w-5 text-slate-700' />
                    </div>
                    <div className='text-center'>
                      <p className='text-xl font-bold'>140.6 GB</p>
                      <p className='text-xs text-slate-500'>of 256 GB</p>
                    </div>
                  </div>
                  <div className='h-44 w-44'>
                    <svg viewBox='0 0 100 100' className='h-full w-full'>
                      {/* Background circle */}
                      <circle
                        cx='50'
                        cy='50'
                        r='40'
                        fill='none'
                        stroke='#ffffff'
                        strokeWidth='12'
                      />

                      {/* Cyan segment (Documents) */}
                      <circle
                        cx='50'
                        cy='50'
                        r='40'
                        fill='none'
                        stroke='#00d2ff'
                        strokeWidth='12'
                        strokeDasharray='90 251'
                        strokeDashoffset='0'
                        transform='rotate(-90 50 50)'
                      />

                      {/* Purple segment (Images) */}
                      <circle
                        cx='50'
                        cy='50'
                        r='40'
                        fill='none'
                        stroke='#6c5ce7'
                        strokeWidth='12'
                        strokeDasharray='35 251'
                        strokeDashoffset='-93'
                        transform='rotate(-90 50 50)'
                      />

                      {/* Red segment (Video) */}
                      <circle
                        cx='50'
                        cy='50'
                        r='40'
                        fill='none'
                        stroke='#ff3b30'
                        strokeWidth='12'
                        strokeDasharray='30 251'
                        strokeDashoffset='-165'
                        transform='rotate(-90 50 50)'
                      />

                      {/* Orange segment (ZIP) */}
                      <circle
                        cx='50'
                        cy='50'
                        r='40'
                        fill='none'
                        stroke='#ff9500'
                        strokeWidth='12'
                        strokeDasharray='33 251'
                        strokeDashoffset='-130'
                        transform='rotate(-90 50 50)'
                      />
                    </svg>
                  </div>
                </div>

                <div className='ml-8 space-y-4'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-[#00d2ff] p-1.5 text-white'>
                      <FileText className='h-5 w-5' />
                    </div>
                    <span className='text-base'>Documents</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-[#6c5ce7] p-1.5 text-white'>
                      <ImageIcon className='h-5 w-5' />
                    </div>
                    <span className='text-base'>Image</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-[#ff3b30] p-1.5 text-white'>
                      <Video className='h-5 w-5' />
                    </div>
                    <span className='text-base'>Video</span>
                  </div>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg bg-[#ff9500] p-1.5 text-white'>
                      <Archive className='h-5 w-5' />
                    </div>
                    <span className='text-base'>ZIP</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Find Items */}
          <Card className='border-none bg-transparent backdrop-blur-sm'>
            <CardHeader className='pb-2'>
              <CardTitle className='text-blue-950'>Find Items</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              {[1, 2, 3].map(item => (
                <div
                  key={item}
                  className='flex items-center justify-between rounded-2xl border bg-white p-3'
                >
                  <div className='flex items-center gap-3'>
                    <div className='rounded-lg border bg-white fill-current p-2 text-blue-500'>
                      <FileText className='h-6 w-6' />
                    </div>
                    <div>
                      <p className='whitespace-nowrap text-sm'>
                        Campaign Analysis - Q3.docx
                      </p>
                      <p className='text-xs text-slate-500'>
                        2.7 MB · Document
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='ghost' size='icon'>
                        <MoreVertical className='h-5 w-5' />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem
                        onClick={() =>
                          toast.info('Downloading Campaign Analysis')
                        }
                      >
                        <Download className='mr-2 h-4 w-4' />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          toast.success('Campaign Analysis bookmarked')
                        }
                      >
                        <Bookmark className='mr-2 h-4 w-4' />
                        Bookmark
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => toast.info('Sharing Campaign Analysis')}
                      >
                        <Share2 className='mr-2 h-4 w-4' />
                        Share
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Activities */}
          <Card className='border-none bg-transparent backdrop-blur-sm'>
            <CardHeader className='pb-2'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-blue-950'>Activities</CardTitle>
                <span className='text-sm text-purple-500'>Today</span>
              </div>
            </CardHeader>
            <CardContent className='space-y-4'>
              {activities.map((activity, index) => (
                <div key={index} className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={activity.avatar} alt='User' />
                      <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                    <p className='text-sm'>
                      <span className='font-medium'>{activity.user}</span>{' '}
                      {activity.action}
                    </p>
                  </div>
                  <span className='text-xs text-slate-500'>
                    {activity.time}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <FilterPopover
          isOpen={filterPopoverOpen}
          position={filterButtonPosition}
          onClose={() => setFilterPopoverOpen(false)}
          onFilter={handleFilter}
          onClear={handleClearFilters}
        />
      </div>
    </>
  )
}

const fileData = [
  {
    name: 'WEGVOERING.pdf',
    type: 'Financial Invoice',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'MAY 01, 2024',
    size: '68K 26/27MB'
  },
  {
    name: 'UTR.pdf',
    type: 'Customs Import',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'JUN 15, 2024'
  },
  {
    name: 'UTR-PROVISIONAL',
    type: 'Customs duties',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'DEC 14, 2024'
  },
  {
    name: 'Gasmeet_rapport.png',
    type: 'Financial Invoice',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'SEP 23, 2024'
  },
  {
    name: 'x.png',
    type: 'Customs duties',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'JAN 03, 2024'
  },
  {
    name: 'IMCR001_Bill.pdf',
    type: 'Gas measurement',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'MAR 11, 2024'
  },
  {
    name: 'Gasmeet_rapport.png',
    type: 'Other',
    shipment: 'SF35749',
    container: 'All Containers',
    uploadedAt: 'JAN 03, 2024'
  },
  {
    name: 'IMCR001_Bill.pdf',
    type: 'Delivery order',
    shipment: 'SF35149',
    container: 'All Containers',
    uploadedAt: 'SEP 23, 2024'
  },
  {
    name: '3D motions. Rar',
    type: 'Financial Invoice',
    shipment: 'SF35149',
    container: 'All Containers',
    uploadedAt: 'APR 14, 2024'
  },
  {
    name: 'UTR.pdf',
    type: 'Packing list',
    shipment: 'SF35149',
    container: 'All Containers',
    uploadedAt: 'JAN 03, 2024'
  }
]

const activities = [
  {
    user: 'You',
    action: 'added Home Icons story',
    time: '12:16',
    avatar: 'https://avatar.iran.liara.run/public/34'
  },
  {
    user: 'Ms. alia dost',
    action: 'added Captions',
    time: '20:13',
    avatar: 'https://avatar.iran.liara.run/public/35'
  },
  {
    user: 'Akbar',
    action: 'added File name',
    time: '18:04',
    avatar: 'https://avatar.iran.liara.run/public/36'
  },
  {
    user: 'You',
    action: 'Downloaded Captions',
    time: '17:47',
    avatar: 'https://avatar.iran.liara.run/public/37'
  },
  {
    user: 'Sima_g',
    action: 'added Comments',
    time: '15:12',
    avatar: 'https://avatar.iran.liara.run/public/38'
  },
  {
    user: 'You',
    action: 'added Security icons',
    time: '15:03',
    avatar: 'https://avatar.iran.liara.run/public/39'
  }
]
