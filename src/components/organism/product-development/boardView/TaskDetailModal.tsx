/* eslint-disable @typescript-eslint/no-explicit-any */

"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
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
  ChevronDown,
  PackageCheck,
  CaseUpper,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"
import EmojiPicker from "emoji-picker-react"
import FileUploadModal from "./FileUploadModal"
// import gDriveSvg from '@/assets/productDevelopment/googleDrive.svg'
// import oDriveSvg from '@/assets/productDevelopment/oneDrive.svg'
import productsvg from '@/assets/productDevelopment/productImage.svg'
import productsvg2 from '@/assets/productDevelopment/productImage2.svg'
import productsvg3 from '@/assets/productDevelopment/productImage3.svg'
import InsertModal from "./InsertModal"
import MentionSuggestions from "./MentionSuggestions"
import SharedLinkComponent from "./sharedLink"
// import SharePopover from "@/components/molecules/orders/create/SharePopover"
import MenuPopover from "../../MenuPopover"
import AttachFile from "../../orders/AttachFile"
import SharePopoverInput from "@/components/molecules/orders/create/SharePopoverInput"

interface TaskDetailModalProps {
  isOpen: boolean
  onClose: () => void
  task: any
  onTaskUpdate: (updatedTask: any) => void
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

export default function TaskDetailModal({ isOpen, onClose, task, onTaskUpdate }: TaskDetailModalProps) {
  const [localTask, setLocalTask] = useState(task)
  const [showFilterOptions] = useState(false) //setShowFilterOptions
  const modalRef = useRef<HTMLDivElement>(null)
  const [commentText, setCommentText] = useState("")
  const [scrollPosition, setScrollPosition] = useState(0)
  const contentRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState<"comments" | "activity">("activity")
  const [showComments, setShowComments] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showFileUploadModal, setShowFileUploadModal] = useState(false)
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const emojiPickerRef = useRef<HTMLDivElement>(null)
  const smileButtonRef = useRef<HTMLButtonElement>(null)
  // const paperclipButtonRef = useRef<HTMLButtonElement>(null)
  const [showInsertModal, setShowInsertModal] = useState(false)

    // Mention suggestions state
    const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false)
  const [mentionQuery, setMentionQuery] = useState("")
  const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 })
  const [mentionStartIndex, setMentionStartIndex] = useState(0)

  // Sample comments data
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      user: {
        name: "Stephan Pieters",
        avatar: "https://avatar.iran.liara.run/public/25",
        initials: "SP",
      },
      date: "19 Jan",
      text: "Yes this is him. He also did rotary print but not sure if he wants to do that now. Is this one still there?",
      likes: 0,
    },
    {
      id: "2",
      user: {
        name: "Laura Smits",
        avatar: "https://avatar.iran.liara.run/public/17",
        initials: "SA",
      },
      date: "19 Jan",
      text: "We also sent all sizes in the mix, so we also have the confection the samples",
      likes: 0,
    },
    {
      id: "3",
      user: {
        name: "Stephan Pieters",
        avatar: "https://avatar.iran.liara.run/public/25",
        initials: "SP",
      },
      date: "19 Jan",
      text: "Yes this is him. He also did rotary print",
      likes: 0,
    },
    {
      id: "4",
      user: {
        name: "Stephan Pieters",
        avatar: "https://avatar.iran.liara.run/public/25",
        initials: "SP",
      },
      date: "19 Jan",
      text: "https://drive.google.com/drive/folders/15wgggzA7G-3icDdqZX4i8iJgxagf3ByR",
      likes: 0,
    },
    {
      id: "5",
      user: {
        name: "Laura Smits",
        avatar: "https://avatar.iran.liara.run/public/17",
        initials: "SA",
      },
      date: "19 Jan",
      text: "We also sent all sizes in the mix, so we also have the confection the samples",
      likes: 0,
    },
  ])

  // Handle emoji selection
  const handleEmojiSelect = (emojiData: any) => {
    setCommentText((prev) => prev + emojiData.emoji)
    setShowEmojiPicker(false)
    console.log(scrollPosition,showFilterOptions)
  }

  // Handle file selection
  const handleFileSelect = (files: File[]) => {
    const newAttachments = files.map((file) => ({
      id: Math.random().toString(36).substring(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file),
    }))

    setAttachments([...attachments, ...newAttachments])
    setShowFileUploadModal(false)

    // Update task with new attachments
    const updatedTask = {
      ...localTask,
      attachments: [...(localTask.attachments || []), ...newAttachments],
    }

    setLocalTask(updatedTask)
    onTaskUpdate(updatedTask)
  }

  // Update local task when the task prop changes
  useEffect(() => {
    if (task) {
      setLocalTask(task)
    }
  }, [task])

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        setScrollPosition(contentRef.current.scrollTop)
      }
    }

    const contentElement = contentRef.current
    if (contentElement) {
      contentElement.addEventListener("scroll", handleScroll)
    }

    return () => {
      if (contentElement) {
        contentElement.removeEventListener("scroll", handleScroll)
      }
    }
  }, [isOpen])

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

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleSave = () => {
    if (!commentText.trim()) return

    // Add the new comment
    const newComment = {
      id: `${comments.length + 1}`,
      user: {
        name: "Laura Smits",
        avatar: "https://avatar.iran.liara.run/public/17",
        initials: "SA",
      },
      date: "19 Jan",
      text: commentText,
      likes: 0,
    }

    setComments([...comments, newComment])

    // Update task with new comment
    const updatedTask = {
      ...localTask,
      comments: [...(localTask.comments || []), commentText],
      commentCount: (localTask.commentCount || 0) + 1,
    }

    setLocalTask(updatedTask)
    setCommentText("")
    onTaskUpdate(updatedTask)
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalTask({ ...localTask, title: e.target.value })
  }

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setLocalTask({ ...localTask, description: e.target.value })
  }

  const handleMarkAsDone = () => {
    const updatedTask = { ...localTask, status: "done" }
    setLocalTask(updatedTask)
    onTaskUpdate(updatedTask)
    onClose()
  }

  const handleInsertContent = (type: string, content?: string) => {
    if (content) {
      // Get cursor position
      const textarea = document.querySelector("textarea") as HTMLTextAreaElement
      const start = textarea?.selectionStart || 0
      const end = textarea?.selectionEnd || 0

      // Insert content at cursor position
      const newText = commentText.substring(0, start) + content + commentText.substring(end)
      setCommentText(newText)

      // Focus back on textarea and set cursor position after inserted content
      setTimeout(() => {
        textarea?.focus()
        const newPosition = start + content.length
        textarea?.setSelectionRange(newPosition, newPosition)
      }, 0)
    } else if (type === "emoji") {
      setShowEmojiPicker(true)
    }
  }

  const handleMentionSelect = (user: any) => {
    // Replace the @query with the selected user's name
    const beforeMention = commentText.substring(0, mentionStartIndex)
    const afterMention = commentText.substring(mentionStartIndex + mentionQuery.length + 1)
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

  // const handleAddFilter = (filter: string) => {
  //   const currentFilters = localTask.filters || []
  //   if (!currentFilters.includes(filter)) {
  //     setLocalTask({ ...localTask, filters: [...currentFilters, filter] })
  //   }
  //   setShowFilterOptions(false)
  // }

  // const handleRemoveFilter = (filter: string) => {
  //   const currentFilters = localTask.filters || []
  //   setLocalTask({
  //     ...localTask,
  //     filters: currentFilters.filter((f: string) => f !== filter),
  //   })
  // }

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    // setCommentText(newText)
    setCommentText(e.target.value)
    if (!showComments) {
      setShowComments(true)
    }

    // Check for @ mentions
    const cursorPosition = e.target.selectionStart
    const textBeforeCursor = newText.substring(0, cursorPosition)
    const lastAtSymbol = textBeforeCursor.lastIndexOf("@")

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
          // const textBeforeAtLength = textareaRef.current.value.substring(0, lastAtSymbol).length

          // This is a simplified calculation - in a real app, you'd need to calculate
          // the exact position based on text measurements
          setMentionPosition({
            top: offsetTop - scrollTop + 60, // Adjust based on your layout
            left: offsetLeft + 40, // Adjust based on your layout
          })
        }
      } else {
        setShowMentionSuggestions(false)
      }
    } else {
      setShowMentionSuggestions(false)
    }
  }

  const handleRemoveProject = (project: string) => {
    const currentProjects = localTask.projects || []
    setLocalTask({
      ...localTask,
      projects: currentProjects.filter((p: string) => p !== project),
    })
  }

  const handleLikeComment = (commentId: string) => {
    setComments(
      comments.map((comment) => {
        if (comment.id === commentId) {
          return { ...comment, likes: comment.likes + 1 }
        }
        return comment
      }),
    )
  }

  if (!isOpen) return null

  // Sample images for the gallery
  const sampleImages = [
    productsvg,
    productsvg2,
    productsvg3
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose}>
      <div
        ref={modalRef}
        className="absolute right-0 top-0 h-full w-full max-w-[700px] bg-[#EEEEEE] shadow-xl transition-transform duration-300 ease-in-out flex flex-col"
        style={{ transform: isOpen ? "translateX(0)" : "translateX(100%)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b p-4 bg-[#DDDDDD]">
          <div className="flex items-center gap-2">
            <Button
              variant="default"
              className="flex items-center gap-1 bg-[#012F53] text-white hover:bg-[#012F53]/90 rounded-md"
              onClick={handleMarkAsDone}
            >
              <span className="text-sm">Mark as done</span>
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
              <ThumbsUp className="h-5 w-5" />
            </Button>
            <AttachFile trigger={
              <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-gray-500"
              // onClick={() => setShowFileUploadModal(true)}
              // ref={paperclipButtonRef}
            >
              <Paperclip className="h-5 w-5" />
            </Button>
            }/>
            <SharePopoverInput trigger={
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
              <LinkIcon className="h-5 w-5" />
            </Button>
            }/>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
              <Maximize2 className="h-5 w-5" />
            </Button>
            <MenuPopover trigger={
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
            }/>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500" onClick={onClose}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="flex-1 overflow-y-auto p-0 relative"
          style={{ scrollbarWidth: "thin", scrollbarColor: "#E5E7EB transparent" }}
          onClick={() => setShowComments(false)}
        >
          {/* <div className="flex gap-3 px-5 pt-4">
            <div className="flex gap-1 items-center cursor-pointer">
              <Image src={gDriveSvg} width={24} height={24} alt="Google Drive" />
              <span>Open with Google drive</span>
            </div>
            <div className="flex gap-1 items-center cursor-pointer">
              <Image src={oDriveSvg} width={24} height={24} alt="One Drive" />
              <span>Open with One drive</span>
            </div>
          </div> */}
          <div className="p-6">
            {/* Task visibility */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 flex gap-1 items-center">
                  <Lock className=" text-black h-3 w-3" /> This task is visible to employees
                </span>
              </div>
              <div className="text-xs cursor-pointer rounded-md">Disclose</div>
            </div>

            {/* Title */}
            <div className="mb-6">
              <input
                className="border-none bg-[#EEEEEE] p-0 text-lg w-full font-medium text-blue-800 focus-visible:ring-0"
                value={localTask?.title || ""}
                onChange={handleTitleChange}
                placeholder="Task title"
              />
            </div>

            {/* Shared Link */}
            <div className="mb-6">
            <h3 className="mb-2 text-sm font-medium text-gray-700">Shared Link</h3>
              <SharedLinkComponent/>
            </div>

            {/* Responsible */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Responsible</h3>
              <div className="flex justify-start items-center gap-6 bg-white border rounded-xl p-3">
                <div className="flex items-center ">
                  <div className="flex rounded-full hover:cursor-pointer border p-2 px-4 items-center gap-2 productBoardResponBtn">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={localTask?.assignee?.avatar || "https://avatar.iran.liara.run/public/25"} />
                      <AvatarFallback>{localTask?.assignee?.initials || "SA"}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-white">{localTask?.assignee?.name || "Laura Smits"}</span>
                    
                  </div>
                  <Button variant="ghost" size="icon" className="ml-auto h-6 w-6 hover:cursor-pointer">
                      <X className="h-8 w-8" />
                    </Button>
                </div>
                
                <div className="rounded-full border py-2 px-4 productBoardResponBtn2 hover:cursor-pointer">
                  <div className="flex items-center gap-2 ">
                    <span className="text-sm">Recently assigned</span>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Expiry date */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Expiry date</h3>
              <div className="flex items-center gap-2 p-3 bg-white border rounded-xl">
                <PackageCheck className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-500">No expiration date</span>
              </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Projects</h3>
              <div className="flex flex-wrap gap-2 bg-white border rounded-xl p-3">
                {(localTask?.projects || ["Product development Prio 2"]).map((project: string, index: number) => (
                  <div key={index} className="flex items-center gap-1 rounded-full productBoardResponBtn2 px-3 py-1">
                    <div className="h-2 w-2 rounded-full bg-pink-500"></div>
                    <span className="text-sm">{project}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 p-0"
                      onClick={() => handleRemoveProject(project)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="flex items-center text-white gap-1 rounded-xl productBoardResponBtn">
                  <span>Add to projects</span>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Dependencies */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Dependencies</h3>
              <div className="p-3 bg-white text-white rounded-xl border">
                <Button variant="outline" size="sm" className="flex productBoardResponBtn items-center gap-1 rounded-xl">
                  <span>Add dependencies</span>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Filters */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Filters</h3>

              <div className="flex flex-wrap items-center gap-2 p-3 bg-white rounded-xl border">
                <span className="text-xs text-gray-500 pr-4">Filter Types</span>
                <Button className="bg-[#36820070] text-[#116500] hover:bg-[#36820065] cursor-pointer px-3 hover:shadow-none rounded-xl">
                  Requests with Inquiry
                </Button>
                <Button className="bg-[#82000070] text-[#650800] hover:bg-[#82000065] cursor-pointer px-3 hover:shadow-none rounded-xl">
                  Urgent
                </Button>
                <Button className="bg-[#23008270] text-[#290065] hover:bg-[#23008265] cursor-pointer px-3 hover:shadow-none rounded-xl">
                  Low Priority
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-xl">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="mb-2 text-sm font-medium text-gray-700">Description</h3>
              <Textarea
                placeholder="What is this task about?"
                className="min-h-[50px] resize-none rounded-xl"
                value={localTask?.description || ""}
                onChange={handleDescriptionChange}
              />
            </div>

            {/* Attachments */}
            {attachments.length > 0 && (
              <div className="mb-6">
                <h3 className="mb-2 text-sm font-medium text-gray-700">Attachments</h3>
                <div className="space-y-2">
                  {attachments.map((attachment) => (
                    <div key={attachment.id} className="flex items-center p-2 bg-white rounded-md border">
                      <Paperclip className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm flex-1 truncate">{attachment.name}</span>
                      <span className="text-xs text-gray-500 mr-2">{Math.round(attachment.size / 1024)} KB</span>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add subtask and images */}
            <div className="mb-6">
              <Button
                variant="default"
                className="flex items-center gap-1 bg-[#012F53] text-white hover:bg-[#012F53]/90 rounded-md mb-4"
              >
                <Plus className="h-4 w-4" />
                <span>Add subtask</span>
              </Button>

              {/* Image gallery */}
              <div className="flex gap-2">
                {sampleImages.map((img, index) => (
                  <div key={index} className="h-16 w-16 rounded-md overflow-hidden border border-gray-200">
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`Gallery image ${index + 1}`}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
                <Button variant="outline" className="h-16 w-16 flex items-center justify-center">
                  <Plus className="h-6 w-6 text-gray-400" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Comment section - fixed at bottom */}
        <div className="border-t bg-white p-4">
          {/* Show comments section when chat is focused */}

          {showComments && (
            <div className="overflow-y-scroll h-80">
              {/* Comments and Activity Tabs */}
              <div className="mb-4 ">
                <div className="flex border-b">
                  <button
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === "comments"
                        ? "text-blue-600 border-b-2 border-blue-600"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                    onClick={() => setActiveTab("comments")}
                  >
                    Comments
                  </button>
                  <button
                    className={`px-4 py-2 text-sm font-medium ${
                      activeTab === "activity"
                        ? "text-blue-600 border-b-2 border-blue-600"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                    onClick={() => setActiveTab("activity")}
                  >
                    All activity
                  </button>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3 pb-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.user.avatar} />
                      <AvatarFallback>{comment.user.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{comment.user.name}</span>
                          <span className="text-xs text-gray-500">• {comment.date}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleLikeComment(comment.id)}
                        >
                          <ThumbsUp className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add some space at the bottom to ensure content is scrollable past the fixed chat input */}
          {/* <div className="h-32"></div> */}
          <div className="flex items-start gap-3 relative">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://avatar.iran.liara.run/public/17" />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
            <div className="flex-1 bg-gray-200 p-2 rounded-t-3xl rounded-b-xl">
              <Textarea
                placeholder="Type here"
                className="mb-2 min-h-[60px] resize-none bg-gray-200 px-4"
                value={commentText}
                onChange={handleCommentChange}
              />
              <div className="flex items-center justify-between border border-t-slate-500 ">
                <div className="flex items-center gap-2 pt-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8"  onClick={() => setShowInsertModal(true)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <CaseUpper className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <AtSign className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    ref={smileButtonRef}
                  >
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowFileUploadModal(true)}>
                    <Paperclip className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="text-sm" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    className="bg-[#012F53] text-white hover:bg-[#012F53]/90"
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
                <MentionSuggestions query={mentionQuery} onSelect={handleMentionSelect} position={mentionPosition} />
              )}

              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div className="absolute bottom-[100px] z-50" ref={emojiPickerRef}>
                  <EmojiPicker onEmojiClick={handleEmojiSelect} searchPlaceholder="Search" />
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

      
    </div>
  )
}
