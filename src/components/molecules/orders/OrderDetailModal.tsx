/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import type React from 'react'
import { useState, useRef, useEffect } from 'react'
import {
  X,
  ThumbsUp,
  Paperclip,
  LinkIcon,
  Maximize2,
  MoreHorizontal,
  ChevronRight,
  Plus,
  AtSign,
  Smile,
  Lock,
  // ChevronDown,
  // PackageCheck,
  CaseUpper,
  Flag
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
// import Image from "next/image"
// import { toast } from 'react-toastify'
import dayjs from 'dayjs'
import EmojiPicker from 'emoji-picker-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import MenuPopover from '../../organism/MenuPopover'
import AttachFile from '../../organism/orders/AttachFile'
import SharePopoverInput from '@/components/molecules/orders/create/SharePopoverInput'
// import UpdatePriorityDialog from "../../organism/orders/UpdatePriorityDialog"
import FileUploadModal from '../../organism/product-development/boardView/FileUploadModal'
import InsertModal from '../../organism/product-development/boardView/InsertModal'
import MentionSuggestions from '../../organism/product-development/boardView/MentionSuggestions'
import SharedLinkComponent from '../../organism/product-development/boardView/sharedLink'
// Add these imports at the top of OrderDetailModal
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface OrderDetailModalProps {
  isOpen: boolean
  onClose: () => void
  order: any
  onOrderUpdate: (updatedOrder: any) => void
}

interface Comment {
  id: string
  user: {
    name: string
    avatar: string
    initials: string
  }
  date: string
  text: string
  likes: number
}

interface Attachment {
  id: string
  name: string
  size: number
  type: string
  url: string
}

export default function OrderDetailModal({
  isOpen,
  onClose,
  order,
  onOrderUpdate
}: OrderDetailModalProps) {
  const [localOrder, setLocalOrder] = useState(order)
  // const [showFilterOptions] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const [commentText, setCommentText] = useState('')
  // const [scrollPosition, setScrollPosition] = useState(0)
  const contentRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState<'comments' | 'activity'>(
    'activity'
  )
  const [showComments, setShowComments] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showFileUploadModal, setShowFileUploadModal] = useState(false)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const emojiPickerRef = useRef<HTMLDivElement>(null)
  const smileButtonRef = useRef<HTMLButtonElement>(null)
  const [showInsertModal, setShowInsertModal] = useState(false)
  // const [priorityDialogOpen, setPriorityDialogOpen] = useState(false)

  // Mention suggestions state
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false)
  const [mentionQuery, setMentionQuery] = useState('')
  const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 })
  const [mentionStartIndex, setMentionStartIndex] = useState(0)

  //   const [selectedPriority, setSelectedPriority] = useState(localOrder?.priority || 'p1')
  // const [selectedStatus, setSelectedStatus] = useState(localOrder?.status || 'In Progress')
  // const [showPriorityDropdown, setShowPriorityDropdown] = useState(false)
  // const [showStatusDropdown, setShowStatusDropdown] = useState(false)

  // Sample comments data
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      user: {
        name: 'Stephan Pieters',
        avatar: 'https://avatar.iran.liara.run/public/25',
        initials: 'SP'
      },
      date: '19 Jan',
      text: 'This order needs priority attention due to upcoming deadline',
      likes: 0
    },
    {
      id: '2',
      user: {
        name: 'Laura Smits',
        avatar: 'https://avatar.iran.liara.run/public/17',
        initials: 'SA'
      },
      date: '19 Jan',
      text: 'We need to confirm the shipping details with the supplier',
      likes: 0
    }
  ])

  // Handle emoji selection
  const handleEmojiSelect = (emojiData: any) => {
    setCommentText(prev => prev + emojiData.emoji)
    setShowEmojiPicker(false)
  }

  // Handle file selection
  const handleFileSelect = (files: File[]) => {
    const newAttachments = files.map(file => ({
      id: Math.random().toString(36).substring(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file)
    }))

    setAttachments([...attachments, ...newAttachments])
    setShowFileUploadModal(false)

    // Update local order only (no immediate API call)
    const updatedOrder = {
      ...localOrder,
      attachments: [...(localOrder.attachments || []), ...newAttachments]
    }

    setLocalOrder(updatedOrder)
    // Removed: onOrderUpdate(updatedOrder) – now batched on Mark as done
  }

  // Update local order when the order prop changes
  useEffect(() => {
    if (order) {
      setLocalOrder(order)
    }
  }, [order])

  // Track scroll position
  // useEffect(() => {
  //   const handleScroll = () => {
  //     if (contentRef.current) {
  //       setScrollPosition(contentRef.current.scrollTop)
  //     }
  //   }

  //   const contentElement = contentRef.current
  //   if (contentElement) {
  //     contentElement.addEventListener("scroll", handleScroll)
  //   }

  //   return () => {
  //     if (contentElement) {
  //       contentElement.removeEventListener("scroll", handleScroll)
  //     }
  //   }
  // }, [isOpen])

  // Add click outside handler for emoji picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node) &&
        smileButtonRef.current &&
        !smileButtonRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSave = () => {
    if (!commentText.trim()) return

    // Add the new comment
    const newComment = {
      id: `${comments.length + 1}`,
      user: {
        name: 'Current User',
        avatar: 'https://avatar.iran.liara.run/public/17',
        initials: 'CU'
      },
      date: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short'
      }),
      text: commentText,
      likes: 0
    }

    setComments([...comments, newComment])

    // Update local order only (no immediate API call)
    const updatedOrder = {
      ...localOrder,
      comments: [...(localOrder.comments || []), commentText],
      commentCount: (localOrder.commentCount || 0) + 1
    }

    setLocalOrder(updatedOrder)
    setCommentText('')
    // Removed: onOrderUpdate(updatedOrder) – now batched on Mark as done
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalOrder({ ...localOrder, title: e.target.value })
  }

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setLocalOrder({ ...localOrder, description: e.target.value })
  }

  const handleInsertContent = (type: string, content?: string) => {
    if (content) {
      // Get cursor position
      const textarea = document.querySelector('textarea') as HTMLTextAreaElement
      const start = textarea?.selectionStart || 0
      const end = textarea?.selectionEnd || 0

      // Insert content at cursor position
      const newText =
        commentText.substring(0, start) + content + commentText.substring(end)
      setCommentText(newText)

      // Focus back on textarea and set cursor position after inserted content
      setTimeout(() => {
        textarea?.focus()
        const newPosition = start + content.length
        textarea?.setSelectionRange(newPosition, newPosition)
      }, 0)
    } else if (type === 'emoji') {
      setShowEmojiPicker(true)
    }
  }

  const handleMentionSelect = (user: any) => {
    // Replace the @query with the selected user's name
    const beforeMention = commentText.substring(0, mentionStartIndex)
    const afterMention = commentText.substring(
      mentionStartIndex + mentionQuery.length + 1
    )
    const newText = `${beforeMention}@${user.name} ${afterMention}`

    setCommentText(newText)
    setShowMentionSuggestions(false)

    // Focus back on textarea and set cursor position after the inserted mention
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus()
        const newPosition = mentionStartIndex + user.name.length + 2 // +2 for @ and space
        textareaRef.current.setSelectionRange(newPosition, newPosition)
      }
    }, 0)
  }

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    setCommentText(newText)
    if (!showComments) {
      setShowComments(true)
    }

    // Check for @ mentions
    const cursorPosition = e.target.selectionStart
    const textBeforeCursor = newText.substring(0, cursorPosition)
    const lastAtSymbol = textBeforeCursor.lastIndexOf('@')

    if (lastAtSymbol !== -1) {
      const textAfterAt = textBeforeCursor.substring(lastAtSymbol + 1)
      const hasSpaceAfterQuery = /\s/.test(textAfterAt)

      if (!hasSpaceAfterQuery) {
        // Show mention suggestions
        setMentionQuery(textAfterAt)
        setMentionStartIndex(lastAtSymbol)
        setShowMentionSuggestions(true)

        // Calculate position for the suggestions dropdown
        if (textareaRef.current) {
          const { offsetLeft, offsetTop, scrollTop } = textareaRef.current
          setMentionPosition({
            top: offsetTop - scrollTop + 60,
            left: offsetLeft + 40
          })
        }
      } else {
        setShowMentionSuggestions(false)
      }
    } else {
      setShowMentionSuggestions(false)
    }
  }

  const handleLikeComment = (commentId: string) => {
    setComments(
      comments.map(comment => {
        if (comment.id === commentId) {
          return { ...comment, likes: comment.likes + 1 }
        }
        return comment
      })
    )
  }

  // Add this new function (after handleLikeComment or similar)
  const handleMarkAsDone = () => {
    // Call the parent's update function with all batched changes
    onOrderUpdate(localOrder)
    // Close the modal (optional, but matches "done" behavior)
    onClose()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Issued':
        return 'bg-gray-100 text-gray-700'
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-700' // Existing yellow for in-progress
      case 'Confirmed':
        return 'bg-blue-100 text-blue-700'
      case 'Rejected':
        return 'bg-red-100 text-red-700'
      case 'Completed':
        return 'bg-green-100 text-green-700' // Existing green, adjusted from "Delivered"
      case 'Cancelled':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-yellow-100 text-yellow-700' // Fallback to yellow
    }
  }

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 bg-black/50' onClick={onClose}>
      <div
        ref={modalRef}
        className='absolute right-0 top-0 flex h-full w-full max-w-[700px] flex-col bg-[#EEEEEE] shadow-xl transition-transform duration-300 ease-in-out'
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className='flex items-center justify-between border-b bg-[#DDDDDD] p-4'>
          <div className='flex items-center gap-2'>
            <Button
              variant='default'
              className='flex items-center gap-1 rounded-md bg-[#012F53] text-white hover:bg-[#012F53]/90'
              onClick={handleMarkAsDone} // Added this
            >
              <span className='text-sm'>Mark as done</span>
            </Button>
          </div>
          <div className='flex items-center gap-1'>
            <Button
              variant='ghost'
              size='icon'
              className='h-8 w-8 text-gray-500'
            >
              <ThumbsUp className='h-5 w-5' />
            </Button>
            <AttachFile
              trigger={
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8 text-gray-500'
                  onClick={() => setShowFileUploadModal(true)}
                >
                  <Paperclip className='h-5 w-5' />
                </Button>
              }
            />
            <SharePopoverInput
              trigger={
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8 text-gray-500'
                >
                  <LinkIcon className='h-5 w-5' />
                </Button>
              }
            />
            <Button
              variant='ghost'
              size='icon'
              className='h-8 w-8 text-gray-500'
            >
              <Maximize2 className='h-5 w-5' />
            </Button>
            <MenuPopover
              trigger={
                <Button
                  variant='ghost'
                  size='icon'
                  className='h-8 w-8 text-gray-500'
                >
                  <MoreHorizontal className='h-5 w-5' />
                </Button>
              }
            />
            <Button
              variant='ghost'
              size='icon'
              className='h-8 w-8 text-gray-500'
              onClick={onClose}
            >
              <ChevronRight className='h-5 w-5' />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className='relative flex-1 overflow-y-auto p-0'
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#E5E7EB transparent'
          }}
          onClick={() => setShowComments(false)}
        >
          <div className='p-6'>
            {/* Order visibility */}
            <div className='mb-4 flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <span className='flex items-center gap-1 text-xs text-gray-500'>
                  <Lock className='h-3 w-3 text-black' /> This order is visible
                  to employees
                </span>
              </div>
              <div className='cursor-pointer rounded-md text-xs'>Disclose</div>
            </div>

            {/* Title */}
            <div className='mb-6'>
              <input
                className='w-full border-none bg-[#EEEEEE] p-0 text-lg font-medium text-blue-800 focus-visible:ring-0'
                value={localOrder?.reference1 || ''}
                onChange={handleTitleChange}
                placeholder='Order title'
              />
              <p className='mt-1 text-sm text-gray-600'>
                {localOrder?.reference2 || ''}
              </p>
            </div>

            {/* Shared Link */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Shared Link
              </h3>
              <SharedLinkComponent />
            </div>

            {/* Priority */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Priority
              </h3>
              <div className='flex items-center justify-start gap-6 rounded-xl border bg-white p-3'>
                <div className='flex items-center'>
                  <div className='productBoardResponBtn flex items-center gap-2 rounded-full border p-2 px-4 hover:cursor-pointer'>
                    <Badge
                      variant='secondary'
                      className={cn(
                        'flex h-6 w-12 gap-1 rounded-sm',
                        localOrder.priority === 'p1'
                          ? 'border-red-400 bg-red-100 text-red-700'
                          : localOrder.priority === 'p2'
                            ? 'border-orange-400 bg-orange-100 text-orange-700'
                            : 'border-blue-400 bg-blue-100 text-blue-700'
                      )}
                    >
                      <Flag size={12} className='fill-current' />
                      {localOrder.priority?.toUpperCase() || 'P1'}
                    </Badge>
                  </div>
                </div>

                {/* Replaced the static div with Select dropdown */}
                <Select
                  value={localOrder.priority}
                  onValueChange={value =>
                    setLocalOrder({
                      ...localOrder,
                      priority: value as 'p1' | 'p2' | 'p3'
                    })
                  }
                >
                  <SelectTrigger className='productBoardResponBtn2 w-[180px] rounded-full border px-4 py-2 hover:cursor-pointer'>
                    <SelectValue placeholder='Update Priority' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='p1'>P1 - High</SelectItem>
                    <SelectItem value='p2'>P2 - Medium</SelectItem>
                    <SelectItem value='p3'>P3 - Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Status */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>Status</h3>
              <div className='flex items-center gap-2 rounded-xl border bg-white p-3'>
                <Select
                  value={localOrder.status || 'In Progress'}
                  onValueChange={value =>
                    setLocalOrder({ ...localOrder, status: value })
                  }
                >
                  <SelectTrigger
                    className={`inline-flex w-fit min-w-0 items-center rounded-full border-none px-3 py-1 text-sm focus:ring-0 ${getStatusColor(localOrder.status || 'In Progress')}`}
                  >
                    <span className='mr-1'>•</span>
                    <SelectValue placeholder='In Progress' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='Issued'>Issued</SelectItem>
                    <SelectItem value='In Progress'>In Progress</SelectItem>
                    <SelectItem value='Confirmed'>Confirmed</SelectItem>
                    <SelectItem value='Rejected'>Rejected</SelectItem>
                    <SelectItem value='Completed'>Completed</SelectItem>
                    <SelectItem value='Cancelled'>Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Buyer Information */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>Buyer</h3>
              <div className='flex items-center justify-start gap-6 rounded-xl border bg-white p-3'>
                <div className='flex items-center'>
                  <Avatar className='h-6 w-6'>
                    <AvatarImage
                      src={
                        localOrder?.createdBy?.avatar ||
                        'https://avatar.iran.liara.run/public/25'
                      }
                    />
                    <AvatarFallback>
                      {localOrder?.createdBy?.initials || 'BP'}
                    </AvatarFallback>
                  </Avatar>
                  <span className='ml-2 text-sm'>
                    {localOrder?.createdBy?.name || 'Unknown Buyer'}
                  </span>
                </div>
                <Button
                  variant='ghost'
                  size='icon'
                  className='ml-auto h-6 w-6 hover:cursor-pointer'
                >
                  <X className='h-8 w-8' />
                </Button>
              </div>
            </div>

            {/* Supplier Information */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Supplier
              </h3>
              <div className='flex items-center justify-start gap-6 rounded-xl border bg-white p-3'>
                <div className='flex items-center'>
                  <Avatar className='h-6 w-6'>
                    <AvatarImage
                      src={
                        localOrder?.supplierId?.avatar ||
                        'https://avatar.iran.liara.run/public/25'
                      }
                    />
                    <AvatarFallback>
                      {localOrder?.supplierId?.initials || 'SP'}
                    </AvatarFallback>
                  </Avatar>
                  <span className='ml-2 text-sm'>
                    {localOrder?.supplierId?.name || 'Unknown Supplier'}
                  </span>
                </div>
                <Button
                  variant='ghost'
                  size='icon'
                  className='ml-auto h-6 w-6 hover:cursor-pointer'
                >
                  <X className='h-8 w-8' />
                </Button>
              </div>
            </div>

            {/* Order Dates */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Order Dates
              </h3>
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-xl border bg-white p-3'>
                  <span className='text-xs text-gray-500'>Created</span>
                  <p className='text-sm'>
                    {new Date(localOrder?.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className='rounded-xl border bg-white p-3'>
                  <span className='text-xs text-gray-500'>
                    Expected Delivery
                  </span>
                  <p className='text-sm'>
                    {dayjs(
                      localOrder?.lines[0]?.deliverySchedule[0]?.date ||
                        'Not specified'
                    ).format('DD MMM YYYY')}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Order Items
              </h3>
              <div className='rounded-xl border bg-white p-3'>
                {localOrder?.lines?.map((line: any, index: number) => (
                  <div
                    key={index}
                    className='flex items-center justify-between border-b py-2 last:border-b-0'
                  >
                    <div>
                      <p className='text-sm font-medium'>
                        {line.item?.name || 'Unnamed Item'}
                      </p>
                      <p className='text-xs text-gray-500'>
                        Quantity: {line.deliverySchedule[0]?.quantity}
                      </p>
                    </div>
                    <p className='text-sm'>${line.prices.netPrice || '0.00'}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className='mb-6'>
              <h3 className='mb-2 text-sm font-medium text-gray-700'>
                Description
              </h3>
              <Textarea
                placeholder='Order description'
                className='min-h-[50px] resize-none rounded-xl'
                value={localOrder?.description || ''}
                onChange={handleDescriptionChange}
              />
            </div>

            {/* Attachments */}
            {attachments.length > 0 && (
              <div className='mb-6'>
                <h3 className='mb-2 text-sm font-medium text-gray-700'>
                  Attachments
                </h3>
                <div className='space-y-2'>
                  {attachments.map(attachment => (
                    <div
                      key={attachment.id}
                      className='flex items-center rounded-md border bg-white p-2'
                    >
                      <Paperclip className='mr-2 h-4 w-4 text-gray-400' />
                      <span className='flex-1 truncate text-sm'>
                        {attachment.name}
                      </span>
                      <span className='mr-2 text-xs text-gray-500'>
                        {Math.round(attachment.size / 1024)} KB
                      </span>
                      <Button variant='ghost' size='sm' className='h-6 w-6 p-0'>
                        <X className='h-3 w-3' />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add order item button */}
            <div className='mb-6'>
              <Button
                variant='default'
                className='mb-4 flex items-center gap-1 rounded-md bg-[#012F53] text-white hover:bg-[#012F53]/90'
              >
                <Plus className='h-4 w-4' />
                <span>Add item</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Comment section - fixed at bottom */}
        <div className='border-t bg-white p-4'>
          {/* Show comments section when chat is focused */}
          {showComments && (
            <div className='h-80 overflow-y-scroll'>
              {/* Comments and Activity Tabs */}
              <div className='mb-4'>
                <div className='flex border-b'>
                  <button
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === 'comments'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    onClick={() => setActiveTab('comments')}
                  >
                    Comments
                  </button>
                  <button
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === 'activity'
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    onClick={() => setActiveTab('activity')}
                  >
                    All activity
                  </button>
                </div>
              </div>

              {/* Comments List */}
              <div className='space-y-4'>
                {comments.map(comment => (
                  <div key={comment.id} className='flex gap-3 pb-3'>
                    <Avatar className='h-8 w-8'>
                      <AvatarImage src={comment.user.avatar} />
                      <AvatarFallback>{comment.user.initials}</AvatarFallback>
                    </Avatar>
                    <div className='flex-1'>
                      <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                          <span className='text-sm font-medium'>
                            {comment.user.name}
                          </span>
                          <span className='text-xs text-gray-500'>
                            • {comment.date}
                          </span>
                        </div>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='h-6 w-6 p-0'
                          onClick={() => handleLikeComment(comment.id)}
                        >
                          <ThumbsUp className='h-4 w-4 text-gray-500' />
                        </Button>
                      </div>
                      <p className='mt-1 text-sm text-gray-700'>
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className='relative flex items-start gap-3'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src='https://avatar.iran.liara.run/public/17' />
              <AvatarFallback>CU</AvatarFallback>
            </Avatar>
            <div className='flex-1 rounded-b-xl rounded-t-3xl bg-gray-200 p-2'>
              <Textarea
                placeholder='Type here'
                className='mb-2 min-h-[60px] resize-none bg-gray-200 px-4'
                value={commentText}
                onChange={handleCommentChange}
                ref={textareaRef}
              />
              <div className='flex items-center justify-between border border-t-slate-500'>
                <div className='flex items-center gap-2 pt-2'>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8'
                    onClick={() => setShowInsertModal(true)}
                  >
                    <Plus className='h-4 w-4' />
                  </Button>
                  <Button variant='ghost' size='icon' className='h-8 w-8'>
                    <CaseUpper className='h-4 w-4' />
                  </Button>
                  <Button variant='ghost' size='icon' className='h-8 w-8'>
                    <AtSign className='h-4 w-4' />
                  </Button>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8'
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    ref={smileButtonRef}
                  >
                    <Smile className='h-4 w-4' />
                  </Button>
                  <Button
                    variant='ghost'
                    size='icon'
                    className='h-8 w-8'
                    onClick={() => setShowFileUploadModal(true)}
                  >
                    <Paperclip className='h-4 w-4' />
                  </Button>
                </div>
                <div className='flex gap-2 pt-2'>
                  <Button
                    variant='outline'
                    className='text-sm'
                    onClick={onClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant='default'
                    className='bg-[#012F53] text-white hover:bg-[#012F53]/90'
                    onClick={handleSave}
                  >
                    Send
                  </Button>
                </div>
              </div>

              {/* Insert Modal */}
              <InsertModal
                isOpen={showInsertModal}
                onClose={() => setShowInsertModal(false)}
                onInsert={handleInsertContent}
              />

              {/* Mention Suggestions */}
              {showMentionSuggestions && (
                <MentionSuggestions
                  query={mentionQuery}
                  onSelect={handleMentionSelect}
                  position={mentionPosition}
                />
              )}

              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div
                  className='absolute bottom-[100px] z-50'
                  ref={emojiPickerRef}
                >
                  <EmojiPicker
                    onEmojiClick={handleEmojiSelect}
                    searchPlaceholder='Search'
                  />
                </div>
              )}
              {/* File Upload Modal */}
              <FileUploadModal
                isOpen={showFileUploadModal}
                onClose={() => setShowFileUploadModal(false)}
                onFileSelect={handleFileSelect}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Priority Update Dialog */}
      {/* <UpdatePriorityDialog
        open={priorityDialogOpen}
        onOpenChange={setPriorityDialogOpen}
        currentPriority={localOrder.priority || "p1"}
        onPriorityChange={handlePriorityUpdate}
        updating={false}
      /> */}
    </div>
  )
}
