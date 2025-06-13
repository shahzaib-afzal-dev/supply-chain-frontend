'use client'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ArrowLeftRight,
  AudioLines,
  ChevronRight,
  Equal,
  Filter,
  Flag,
  GripVertical,
  MoreHorizontal,
  PenSquare,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import Image from 'next/image'
import { useState } from 'react'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
import ImportButton from '../Import'
import ExportButton from '../Export'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'

export default function TaskListViewHeader() {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [columns, setColumns] = useState([
    // { id: "vendor-id", name: "Vendor ID", visible: true },
    { id: 'CreatedBy', name: 'Created By', visible: true },
    { id: 'Assigned', name: 'Assigned By', visible: true },
    { id: 'Reference1', name: 'Reference 1', visible: true },
    { id: 'Reference2', name: 'Reference 2', visible: true },
    { id: 'TaskTyoe', name: 'Task Type', visible: true },
    { id: 'CreatedAt', name: 'Created At', visible: true },
    { id: 'Date', name: 'Due Date', visible: true },
    { id: 'Priority', name: 'Priority', visible: true }
  ])
  const [activeFilters, setActiveFilters] = useState([
    { id: 'REFERENCE1', name: 'REFERENCE 1' },
    { id: 'REFERENCE2', name: 'REFERENCE 2' },
    { id: 'CONTAINER', name: 'CONTAINER Nr' },
    { id: 'STATUS', name: 'STATUS' }
  ])

  const removeFilter = (filterId: string) => {
    setActiveFilters(activeFilters.filter(filter => filter.id !== filterId))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
  }

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(
      columns.map(col =>
        col.id === columnId ? { ...col, visible: !col.visible } : col
      )
    )
  }
  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
        name: newColumnName,
        visible: true
      }
      setColumns([...columns, newColumn])
      setNewColumnName('')
      setShowAddInput(false)
    }
  }
  const removeColumn = (columnId: string) => {
    setColumns(columns.filter(col => col.id !== columnId))
  }
  return (
    <div className='sideBar space-y-4 rounded-xl p-5'>
      {/* Top Navigation Bar */}
      <div className='element flex flex-col items-center justify-between gap-1 overflow-x-scroll md:flex-row'>
        <div className='flex flex-col gap-2 md:flex-row'>
          <div className='flex flex-col gap-2 md:flex-row'>
            <Button
              variant='outline'
              className='h-10 gap-2 bg-white text-sm font-medium hover:bg-gray-50'
            >
              {/* <SplitSquareHorizontal className="h-4 w-4" /> */}
              <AudioLines />
              Task - Dashboard
            </Button>

            <Popover
              open={isColumnPopoverOpen}
              onOpenChange={setIsColumnPopoverOpen}
            >
              <PopoverTrigger asChild>
                <Button variant='outline' className='gap-2'>
                  <Table2 className='h-4 w-4' />
                  Select Columns
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                align='start'
              >
                <div className='p-4'>
                  <div className='mb-4 flex items-center justify-between'>
                    <h3 className='font-semibold'>Displayed columns</h3>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='h-6 w-6 rounded-full'
                      onClick={() => setIsColumnPopoverOpen(false)}
                    >
                      <X className='h-4 w-4 text-[#012F53]' />
                    </Button>
                  </div>

                  <div className='space-y-2'>
                    {columns.map(column => (
                      <div key={column.id}>
                        <Image
                          src={HorizrontalLine}
                          alt=''
                          className='mb-1 h-1 w-full text-gray-800'
                        />
                        <div
                          key={column.id}
                          className={
                            `flex cursor-pointer items-center space-x-3 rounded bg-transparent p-1`
                            // ${column.visible ? "bg-white" : "bg-gray-300  opacity-60"}
                          }
                          onClick={() => toggleColumnVisibility(column.id)}
                        >
                          <GripVertical className='h-4 w-4' />
                          <Label
                            className={`flex-1 cursor-pointer text-sm font-medium ${
                              column.visible
                                ? 'text-[#012F53]'
                                : 'text-gray-500'
                            }`}
                          >
                            {column.name}
                          </Label>
                          {/* <div
                                                  className={`w-3 h-3 rounded-full border-2 ${
                                                    column.visible ? "bg-blue-600 border-blue-600" : "border-gray-400"
                                                  }`}
                                                /> */}
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-6 w-6 hover:bg-red-100'
                            onClick={e => {
                              e.stopPropagation()
                              removeColumn(column.id)
                            }}
                          >
                            <X className='h-3 w-3 text-[#012F53]' />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <div className='pt-2'>
                      {showAddInput ? (
                        <div className='flex gap-3'>
                          <input
                            value={newColumnName}
                            onChange={e => setNewColumnName(e.target.value)}
                            placeholder='Enter column name'
                            className='rounded-md bg-white px-2 text-sm'
                            // onKeyPress={(e) => e.key === "Enter" && addNewColumn()}
                          />
                          <Button
                            size='sm'
                            onClick={addNewColumn}
                            disabled={!newColumnName.trim()}
                          >
                            <Plus className='h-3 w-3' />
                          </Button>
                          <Button
                            size='sm'
                            variant='outline'
                            onClick={() => {
                              setShowAddInput(false)
                              setNewColumnName('')
                            }}
                          >
                            <X className='h-3 w-3' />
                          </Button>
                        </div>
                      ) : (
                        // <Button
                        //   variant="outline"
                        //   className="p-2 w-full h-auto bg-gray-100 text-sm"
                        //   onClick={() => setShowAddInput(true)}
                        // >
                        //   <div className='flex gap-10 items-center'> + Add column <ChevronRight/> </div>
                        // </Button>
                        <Button
                          variant='outline'
                          className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
                          onClick={() => setShowAddInput(true)}
                        >
                          <div className='flex items-center gap-2'>
                            <Plus className='h-4 w-4' />
                            <span>Add column</span>
                          </div>
                          <ChevronRight className='h-4 w-4' />
                        </Button>
                      )}
                    </div>

                    <div className='flex justify-end gap-1 pt-6'>
                      <Button
                        // variant="outline"
                        size='sm'
                        className='rounded-full border-gray-300 bg-transparent px-6 py-2 text-gray-700 hover:shadow-none'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        size='sm'
                        className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        Apply Filter
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className='flex gap-1 md:gap-2'>
            {/* <Button
              variant='outline'
              className='h-10 gap-2 md:w-[160px] bg-white text-sm font-medium hover:bg-gray-50'
            >
              <PenSquare className='h-4 w-4' />
              Add Task
            </Button> */}
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant='outline'>
                  <PenSquare className='mr-1 h-4 w-4' />
                  Add Task
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='productdevelopmentpopup h-fit w-80 overflow-y-scroll p-0 text-[#012F53] md:h-[600px] md:w-96'
                align='center'
              >
                <div className='p-4'>
                  <div className='mb-6 flex items-center justify-between'>
                    <h3 className='font-semibold'>Add Task</h3>
                    <Button
                      variant='link'
                      className='h-auto p-0 text-sm text-blue-950'
                      onClick={() => setIsPopoverOpen(false)}
                    >
                      <X className='h-4 w-4' />
                    </Button>
                  </div>

                  <div className='space-y-4'>
                    {/* Filter By Name */}
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Created By
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Created By'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Assigned To
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Assigned To'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Reference 1
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Reference 1'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Reference 2
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Reference 2'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Task Type
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Task Type'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Created At
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Created At'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Due Date
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Due Date'
                      />
                    </div>
                    <div>
                      <Label className='mb-2 block text-sm font-medium'>
                        Priority
                      </Label>
                      <input
                        className='w-full rounded-lg bg-white p-2 pl-4'
                        placeholder='Enter Priority'
                      />
                    </div>
                    <Image
                      src={HorizrontalLine}
                      alt=''
                      className='h-1 w-full text-gray-800'
                    />
                    {/* Action Buttons */}
                    <div className='flex items-center justify-between pt-0'>
                      <Button
                        className='sideBar w-full rounded-lg px-6 py-2 text-white'
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        Save & Continue
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Select>
              <SelectTrigger className='w-[150px] bg-white'>
                <SelectValue placeholder='Filter By Priority' />
              </SelectTrigger>
              <SelectContent className='productdevelopmentpopup hover:cursor-pointer'>
                <SelectItem value='cat1'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-4 w-4 fill-current text-[#19A600]' /> Low
                  </div>{' '}
                </SelectItem>
                <SelectItem value='cat2'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-4 w-4 fill-current text-[#D97E00]' />{' '}
                    Medium
                  </div>
                </SelectItem>
                <SelectItem value='cat3'>
                  <div className='flex items-center gap-2'>
                    <Flag className='h-4 w-4 fill-current text-[#BD0000]' />{' '}
                    High
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='element ml-auto mt-1 flex items-center gap-1 md:mt-0 md:gap-2'>
          <Button
            variant='ghost'
            size='icon'
            className='h-10 w-10 bg-white hover:bg-gray-50'
          >
            <Search className='h-4 w-4' />
          </Button>

          <Select defaultValue='100'>
            <SelectTrigger className='h-10 w-[140px] bg-white text-sm font-medium'>
              <div className='flex w-full items-center justify-between'>
                100 Per Page
                {/* <ChevronDown className="h-3.5 w-3.5 opacity-50" /> */}
              </div>
            </SelectTrigger>
            <SelectContent className='productdevelopmentpopup'>
              <SelectItem value='50'>50 Per Page</SelectItem>
              <SelectItem value='100'>100 Per Page</SelectItem>
              <SelectItem value='200'>200 Per Page</SelectItem>
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant='outline'>
                <Filter className='mr-2 h-4 w-4' />
                Filter
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
              align='center'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Advanced Filters</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-600'
                  >
                    + Add More Filters
                  </Button>
                </div>

                <div className='space-y-4'>
                  {/* Filter By Name */}
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      Select Type
                    </Label>
                    <Select>
                      <SelectTrigger className='rounded-lg bg-white'>
                        <SelectValue placeholder='Select' />
                        {/* <ChevronDown className="h-4 w-4" /> */}
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='name1'>Supplier Name 1</SelectItem>
                        <SelectItem value='name2'>Supplier Name 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      Reference 1
                    </Label>
                    <input
                      className='w-full rounded-lg bg-white p-2 pl-4'
                      placeholder='Enter Reference 1'
                    />
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      Reference 2
                    </Label>
                    <input
                      className='w-full rounded-lg bg-white p-2 pl-4'
                      placeholder='Enter Reference 2'
                    />
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      CONTAINER Nr
                    </Label>
                    <input
                      className='w-full rounded-lg bg-white p-2 pl-4'
                      placeholder='Enter CONTAINER Nr'
                    />
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      BL NUMBER
                    </Label>
                    <input
                      className='w-full rounded-lg bg-white p-2 pl-4'
                      placeholder='Enter BL NUMBER'
                    />
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      STATUS
                    </Label>
                    <input
                      className='w-full rounded-lg bg-white p-2 pl-4'
                      placeholder='Enter STATUS'
                    />
                  </div>

                  {/* Active Filters */}
                  {activeFilters.length > 0 && (
                    <div className='border-t border-gray-300 pt-1'>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mb-4 h-1 w-full text-gray-800'
                      />
                      <Label className='mb-3 block text-sm font-medium'>
                        Active Filters
                      </Label>
                      <div className='flex flex-wrap gap-2'>
                        {activeFilters.map(filter => (
                          <div
                            key={filter.id}
                            className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                          >
                            <span>{filter.name}</span>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-4 w-4 rounded-full hover:bg-blue-200'
                              onClick={() => removeFilter(filter.id)}
                            >
                              <X className='h-3 w-3' />
                            </Button>
                          </div>
                        ))}
                      </div>
                      <Image
                        src={HorizrontalLine}
                        alt=''
                        className='mt-4 h-1 w-full text-gray-800'
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className='flex items-center justify-between pt-6'>
                    <Button
                      variant='link'
                      className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                      onClick={clearAllFilters}
                    >
                      <Trash2 className='h-4 w-4' />
                      Clear All Filters
                    </Button>
                    <Button className='sideBar rounded-lg px-6 py-2 text-white'>
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Popover
            open={isSharePopoverOpen}
            onOpenChange={setIsSharePopoverOpen}
          >
            <PopoverTrigger asChild>
              <Button variant='outline'>
                <Share2 className='h-4 w-4' />
                share
                {/* <ChevronDown className='h-4 w-4' /> */}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
              align='end'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Share Drive Links</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-950'
                    onClick={() => setIsSharePopoverOpen(false)}
                  >
                    <X />
                  </Button>
                </div>

                <div className='space-y-4'>
                  {/* Filter By Name */}
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      Select Drive
                    </Label>
                    <Select defaultValue='google'>
                      <SelectTrigger className='rounded-lg bg-white'>
                        <SelectValue>
                          {/* <div className='flex items-center gap-2'>
                                          <Flag className='h-4 w-4 fill-current' />
                                          United State
                                        </div> */}
                        </SelectValue>
                        {/* <ChevronDown className="h-4 w-4" /> */}
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='google'>
                          <div className='flex items-center gap-2'>
                            {/* <Flag className='h-4 w-4 fill-current' /> */}
                            <Image src={googlesvg} alt='' className='h-4 w-4' />
                            Google Drive
                          </div>
                        </SelectItem>
                        <SelectItem value='one'>
                          <div className='flex items-center gap-2'>
                            <Image src={onesvg} alt='' className='h-4 w-4' />
                            One Drive
                          </div>
                        </SelectItem>
                        <SelectItem value='drop'>
                          <div className='flex items-center gap-2'>
                            <Image
                              src={dropboxsvg}
                              alt=''
                              className='h-4 w-4'
                            />
                            Dropbox
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='h-1 w-full text-gray-800'
                  />

                  {/* Action Buttons */}
                  <div
                    className='flex items-center justify-end gap-2 pt-2'
                    onClick={() => setIsSharePopoverOpen(false)}
                  >
                    <Button className='sideBar w-full rounded-full px-4 py-2 text-white'>
                      Save & Continue
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Popover open={isMenuPopoverOpen} onOpenChange={setIsMenuPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant='outline'>
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
              align='end'
            >
              <div className='p-4'>
                <div className='mb-6 flex items-center justify-between'>
                  <h3 className='font-semibold'>Customize</h3>
                  <Button
                    variant='link'
                    className='h-auto p-0 text-sm text-blue-950'
                    onClick={() => setIsMenuPopoverOpen(false)}
                  >
                    <X />
                  </Button>
                </div>

                <div className='space-y-4'>
                  {/* Filter By Name */}
                  <div>
                    <Label className='mb-2 block text-sm font-medium'>
                      TITLE
                    </Label>
                    <input
                      className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                      placeholder='My Reminders'
                    />
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-bold'>
                      SHOW TAB
                    </Label>
                    {[
                      'By Events',
                      'With Dates',
                      'Assigned by Me',
                      'By Type',
                      'By Location',
                      'By REFERENCE 1',
                      'By REFERENCE 2'
                    ].map((val, index) => (
                      <div key={index} className='flex items-center gap-2'>
                        <Equal className='h-4 w-4' />
                        <Checkbox className='h-4 w-4' title='By Events' />
                        <Label className='text-sm'>{val}</Label>
                      </div>
                    ))}
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-bold'>
                      SHOW BY REFERENCES
                    </Label>
                    {['By Material', 'By CONTAINER Nr', 'By BL NUMBER'].map(
                      (val, index) => (
                        <div key={index} className='flex items-center gap-2'>
                          <Equal className='h-4 w-4' />
                          <Checkbox className='h-4 w-4' title='By Events' />
                          <Label className='text-sm'>{val}</Label>
                        </div>
                      )
                    )}
                  </div>
                  <div>
                    <Label className='mb-2 block text-sm font-bold'>
                      SHOW BY Columns
                    </Label>
                    {[
                      'By ETD/POL',
                      'By ETA/POD',
                      'By RECIPIENT',
                      'By CARRIER'
                    ].map((val, index) => (
                      <div key={index} className='flex items-center gap-2'>
                        <Equal className='h-4 w-4' />
                        <Checkbox className='h-4 w-4' title='By Events' />
                        <Label className='text-sm'>{val}</Label>
                      </div>
                    ))}
                  </div>

                  <Image
                    src={HorizrontalLine}
                    alt=''
                    className='h-1 w-full text-gray-800'
                  />

                  {/* Action Buttons */}
                  <div className='flex items-center justify-end pt-0'>
                    <Button
                      className='sideBar w-full rounded-full px-4 py-2 text-white'
                      onClick={() => setIsMenuPopoverOpen(false)}
                    >
                      Save & Continue
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className='element flex flex-col items-center justify-between gap-1 overflow-scroll md:flex-row'>
        <div className='flex flex-col items-center gap-2 md:flex-row'>
          <Tabs
            defaultValue='close'
            className='w-[170px] rounded-full bg-gray-50 pb-1 shadow-lg'
          >
            <TabsList className='grid w-full grid-cols-2 rounded-full bg-gray-50 px-2'>
              <TabsTrigger
                value='close'
                className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Close
              </TabsTrigger>
              <TabsTrigger
                value='open'
                className='rounded-full px-8 py-2 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
              >
                Open
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <input
              placeholder='Search by keyword'
              className='h-10 w-[170px] rounded-3xl bg-white pl-9 text-sm'
            />
          </div>

          <Select defaultValue='us'>
            <SelectTrigger className='w-[150px] rounded-3xl bg-white'>
              <SelectValue></SelectValue>
            </SelectTrigger>
            <SelectContent className='productdevelopmentpopup'>
              <SelectItem value='us'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  United State
                </div>
              </SelectItem>
              <SelectItem value='ch'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  China
                </div>
              </SelectItem>
              <SelectItem value='ca'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  Canada
                </div>
              </SelectItem>
              <SelectItem value='gr'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  Germany
                </div>
              </SelectItem>
              <SelectItem value='uk'>
                <div className='flex items-center gap-2'>
                  <Flag className='h-3 w-4 fill-current' />
                  United Kingdom
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant='outline'
            className='h-10 gap-2 bg-white text-sm font-medium hover:bg-gray-50'
          >
            Promotion/NOOS
            <ArrowLeftRight className='h-3.5 w-3.5' />
          </Button>
        </div>

        <div className='flex items-center space-x-2'>
          <ImportButton />
          <ExportButton />
          {/* <Button className='importExportBtn text-blue-900'>
            <FileDown className='mr-2 h-4 w-4' />
            Import
          </Button>
          <Button className='importExportBtn text-blue-900'>
            <FileUp className='mr-2 h-4 w-4' />
            Export
          </Button> */}
        </div>
      </div>
    </div>
  )
}
