/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import React, { useState, useRef, useEffect } from "react"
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
    CaseUpper,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
// import { Input } from "@/components/ui/input"
import Image from "next/image"
import EmojiPicker from "emoji-picker-react"
import FileUploadModal from "../../product-development/boardView/FileUploadModal"
import productsvg from '@/assets/productDevelopment/productImage.svg'
import productsvg2 from '@/assets/productDevelopment/productImage2.svg'
import productsvg3 from '@/assets/productDevelopment/productImage3.svg'
import InsertModal from "../../product-development/boardView/InsertModal"
import MentionSuggestions from "../../product-development/boardView/MentionSuggestions"
import SharedLinkComponent from "../../product-development/boardView/sharedLink"
import MenuPopover from "../../MenuPopover"
import AttachFile from "../../orders/AttachFile"
import SharePopoverInput from "@/components/molecules/orders/create/SharePopoverInput"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Item, MaterialItem, AttributesItem, SupplierItem } from '@/store/modules/items/types'

interface ItemDetailModalProps {
    isOpen: boolean
    onClose: () => void
    item: Item
    onItemUpdate: (updatedItem: Item) => void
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

const isMaterialItem = (item: Item): item is MaterialItem => item.type === "Material"
const isAttributesItem = (item: Item): item is AttributesItem => item.type === "Attributes"
const isSupplierItem = (item: Item): item is SupplierItem => item.type === "Supplier"

export default function ItemDetailModal({ isOpen, onClose, item, onItemUpdate }: ItemDetailModalProps) {
    const [localItem, setLocalItem] = useState<Item>({
        ...item,
        itemStatus: item.itemStatus, // Ensure itemStatus is always set
    });
    const [commentText, setCommentText] = useState("")
    const [activeTab, setActiveTab] = useState<"comments" | "activity">("activity")
    const [showComments, setShowComments] = useState(false)
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)
    const [showFileUploadModal, setShowFileUploadModal] = useState(false)
    const [attachments, setAttachments] = useState<Attachment[]>([])
    const [showInsertModal, setShowInsertModal] = useState(false)
    const [showMentionSuggestions, setShowMentionSuggestions] = useState(false)
    const [mentionQuery, setMentionQuery] = useState("")
    const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 })
    const [mentionStartIndex, setMentionStartIndex] = useState(0)
    const modalRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const emojiPickerRef = useRef<HTMLDivElement>(null)
    const smileButtonRef = useRef<HTMLButtonElement>(null)
    const textareaRef = useRef<HTMLTextAreaElement>(null)
    const [comments, setComments] = useState<Comment[]>([
        {
            id: "1",
            user: { name: "Stephan Pieters", avatar: "https://avatar.iran.liara.run/public/25", initials: "SP" },
            date: "19 Jan",
            text: "Yes this is him. He also did rotary print but not sure if he wants to do that now. Is this one still there?",
            likes: 0,
        },
        {
            id: "2",
            user: { name: "Laura Smits", avatar: "https://avatar.iran.liara.run/public/17", initials: "SA" },
            date: "19 Jan",
            text: "We also sent all sizes in the mix, so we also have the confection the samples",
            likes: 0,
        },
        {
            id: "3",
            user: { name: "Stephan Pieters", avatar: "https://avatar.iran.liara.run/public/25", initials: "SP" },
            date: "19 Jan",
            text: "Yes this is him. He also did rotary print",
            likes: 0,
        },
        {
            id: "4",
            user: { name: "Stephan Pieters", avatar: "https://avatar.iran.liara.run/public/25", initials: "SP" },
            date: "19 Jan",
            text: "https://drive.google.com/drive/folders/15wgggzA7G-3icDdqZX4i8iJgxagf3ByR",
            likes: 0,
        },
        {
            id: "5",
            user: { name: "Laura Smits", avatar: "https://avatar.iran.liara.run/public/17", initials: "SA" },
            date: "19 Jan",
            text: "We also sent all sizes in the mix, so we also have the confection the samples",
            likes: 0,
        },
    ])

    // Handle emoji selection
    const handleEmojiSelect = (emojiData: { emoji: string }) => {
        setCommentText((prev) => prev + emojiData.emoji)
        setShowEmojiPicker(false)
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
        // const updatedItem = { ...localItem, attachments: [...(localItem.attachments || []), ...newAttachments] }
        // setLocalItem(updatedItem)
        // Batched update, not calling onItemUpdate here
    }

    // Update local item when prop changes
    useEffect(() => {
        if (item) {
            setLocalItem({
                ...item,
                itemStatus: item.itemStatus, // Fallback to 'pending' if undefined
            });
        }
    }, [item]);

    // Click outside handler for emoji picker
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
        const newComment = {
            id: `${comments.length + 1}`,
            user: { name: "Laura Smits", avatar: "https://avatar.iran.liara.run/public/17", initials: "SA" },
            date: "19 Jan",
            text: commentText,
            likes: 0,
        }
        setComments([...comments, newComment])
        const updatedItem = {
            ...localItem,
            // comments: [...(localItem.commments || []), commentText],
            // commentCount: (localItem.commentCount || 0) + 1,
        }
        setLocalItem(updatedItem)
        setCommentText("")
        // Batched update, not calling onItemUpdate here
    }

    const handleItemNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalItem({ ...localItem, itemNumber: e.target.value })
    }

    const handleMarkAsProcessed = () => {
        const updatedItem = { ...localItem, itemStatus: "Processed" }
        setLocalItem(updatedItem)
        onItemUpdate(updatedItem)
        onClose()
    }

    const handleInsertContent = (type: string, content?: string) => {
        if (content) {
            const textarea = textareaRef.current
            const start = textarea?.selectionStart || 0
            const end = textarea?.selectionEnd || 0
            const newText = commentText.substring(0, start) + content + commentText.substring(end)
            setCommentText(newText)
            setTimeout(() => {
                textarea?.focus()
                const newPosition = start + content.length
                textarea?.setSelectionRange(newPosition, newPosition)
            }, 0)
        } else if (type === "emoji") {
            setShowEmojiPicker(true)
        }
    }

    const handleMentionSelect = (user: { name: string }) => {
        const beforeMention = commentText.substring(0, mentionStartIndex)
        const afterMention = commentText.substring(mentionStartIndex + mentionQuery.length + 1)
        const newText = `${beforeMention}@${user.name} ${afterMention}`
        setCommentText(newText)
        setShowMentionSuggestions(false)
        setTimeout(() => {
            if (textareaRef.current) {
                textareaRef.current.focus()
                const newPosition = mentionStartIndex + user.name.length + 2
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
        const cursorPosition = e.target.selectionStart
        const textBeforeCursor = newText.substring(0, cursorPosition)
        const lastAtSymbol = textBeforeCursor.lastIndexOf("@")
        if (lastAtSymbol !== -1) {
            const textAfterAt = textBeforeCursor.substring(lastAtSymbol + 1)
            const hasSpaceAfterQuery = /\s/.test(textAfterAt)
            if (!hasSpaceAfterQuery) {
                setMentionQuery(textAfterAt)
                setMentionStartIndex(lastAtSymbol)
                setShowMentionSuggestions(true)
                if (textareaRef.current) {
                    const { offsetLeft, offsetTop, scrollTop } = textareaRef.current
                    setMentionPosition({ top: offsetTop - scrollTop + 60, left: offsetLeft + 40 })
                }
            } else {
                setShowMentionSuggestions(false)
            }
        } else {
            setShowMentionSuggestions(false)
        }
    }

    const handleLikeComment = (commentId: string) => {
        setComments(comments.map((comment) =>
            comment.id === commentId ? { ...comment, likes: comment.likes + 1 } : comment
        ))
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-red-500 text-white'
            case 'Under Approval':
                return 'bg-yellow-100 text-yellow-700'
            case 'Processed':
                return 'bg-green-100 text-green-700'
            default:
                return 'bg-red-500 text-white'
        }
    }

    const handleMaterialChange = (key: string, value: string) => {
        if (isMaterialItem(localItem)) {
            setLocalItem({
                ...localItem,
                material: {
                    ...localItem.material,
                    [key]: value
                }
            })
        }
    }

    const handleAttributesChange = (section: string, key: string, value: string) => {
        if (isAttributesItem(localItem)) {
            setLocalItem({
                ...localItem,
                attributes: {
                    ...localItem.attributes,
                    [section]: {
                        ...localItem.attributes[section as keyof AttributesItem],
                        [key]: value
                    }
                }
            })
        }
    }

    const handleSupplierChange = (key: string, value: string) => {
        if (isSupplierItem(localItem)) {
            setLocalItem({
                ...localItem,
                supplier: {
                    ...localItem.supplier,
                    [key]: value
                }
            })
        }
    }

    if (!isOpen) return null

    const sampleImages = [productsvg, productsvg2, productsvg3]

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
                            onClick={handleMarkAsProcessed}
                        >
                            <span className="text-sm">Mark as done</span>
                        </Button>
                    </div>
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                            <ThumbsUp className="h-5 w-5" />
                        </Button>
                        <AttachFile
                            trigger={
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                                    <Paperclip className="h-5 w-5" />
                                </Button>
                            }
                        />
                        <SharePopoverInput
                            trigger={
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                                    <LinkIcon className="h-5 w-5" />
                                </Button>
                            }
                        />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                            <Maximize2 className="h-5 w-5" />
                        </Button>
                        <MenuPopover
                            trigger={
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                                    <MoreHorizontal className="h-5 w-5" />
                                </Button>
                            }
                        />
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
                    <div className="p-6">
                        {/* Item visibility */}
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500 flex gap-1 items-center">
                                    <Lock className="text-black h-3 w-3" /> This item is visible to employees
                                </span>
                            </div>
                            <div className="text-xs cursor-pointer rounded-md">Disclose</div>
                        </div>
                        {/* Item Number */}
                        <div className="mb-6">
                            <input
                                className="border-none bg-[#EEEEEE] p-0 text-lg w-full font-medium text-blue-800 focus-visible:ring-0"
                                value={localItem?.itemNumber || ""}
                                onChange={handleItemNumberChange}
                                placeholder="Item Number"
                            />
                        </div>
                        {/* Shared Link */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Shared Link</h3>
                            <SharedLinkComponent />
                        </div>
                        {/* Status */}
                        <div className="mb-6"> <h3 className="mb-2 text-sm font-medium text-gray-700">Status</h3> <div className="flex items-center gap-2 rounded-xl border bg-white p-3"> <Select value={localItem.itemStatus} onValueChange={value => setLocalItem({ ...localItem, itemStatus: value })} > <SelectTrigger className={`inline-flex w-fit min-w-0 items-center rounded-full border-none px-3 py-1 text-sm focus:ring-0 ${getStatusColor(localItem.itemStatus)}`} > <SelectValue placeholder="Pending" /> </SelectTrigger> <SelectContent> <SelectItem value="pending">Pending</SelectItem> <SelectItem value="Under Approval">Under Approval</SelectItem> <SelectItem value="Processed">Processed</SelectItem> </SelectContent> </Select> </div> </div>
                        {/* Item Details - Broken into sections for better design */}
                        {isMaterialItem(localItem) && (
                            <>
                                {/* Basic Material Info */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Basic Material Info</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MATNR:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MATNR}
                                                onChange={(e) => handleMaterialChange('MATNR', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MTART:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MTART}
                                                onChange={(e) => handleMaterialChange('MTART', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MATKL:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MATKL}
                                                onChange={(e) => handleMaterialChange('MATKL', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">BISMT:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.BISMT}
                                                onChange={(e) => handleMaterialChange('BISMT', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">GROES:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.GROES}
                                                onChange={(e) => handleMaterialChange('GROES', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">PROD_ID:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.PROD_ID}
                                                onChange={(e) => handleMaterialChange('PROD_ID', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Change History */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Change History</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LAEDA:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.LAEDA}
                                                onChange={(e) => handleMaterialChange('LAEDA', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LVORM:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.LVORM}
                                                onChange={(e) => handleMaterialChange('LVORM', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Units and Weights */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Units and Weights</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MEINS:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MEINS}
                                                onChange={(e) => handleMaterialChange('MEINS', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">BRGEW:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.BRGEW}
                                                onChange={(e) => handleMaterialChange('BRGEW', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">NTGEW:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.NTGEW}
                                                onChange={(e) => handleMaterialChange('NTGEW', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">GEWEI:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.GEWEI}
                                                onChange={(e) => handleMaterialChange('GEWEI', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">VOLUM:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.VOLUM}
                                                onChange={(e) => handleMaterialChange('VOLUM', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">VOLEH:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.VOLEH}
                                                onChange={(e) => handleMaterialChange('VOLEH', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Dimensions */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Dimensions</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LAENG:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.LAENG}
                                                onChange={(e) => handleMaterialChange('LAENG', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">BREIT:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.BREIT}
                                                onChange={(e) => handleMaterialChange('BREIT', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">HOEHE:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                type="number"
                                                value={localItem.material.HOEHE ?? ''}
                                                onChange={(e) => handleMaterialChange('HOEHE', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MEABM:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MEABM}
                                                onChange={(e) => handleMaterialChange('MEABM', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Other */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Other</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MSTAE:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MSTAE}
                                                onChange={(e) => handleMaterialChange('MSTAE', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MSTAV:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MSTAV}
                                                onChange={(e) => handleMaterialChange('MSTAV', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MSTDE:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MSTDE}
                                                onChange={(e) => handleMaterialChange('MSTDE', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">MSTDV:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.MSTDV}
                                                onChange={(e) => handleMaterialChange('MSTDV', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">EAN11:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.EAN11}
                                                onChange={(e) => handleMaterialChange('EAN11', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">XCHPF:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.material.XCHPF}
                                                onChange={(e) => handleMaterialChange('XCHPF', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* System Info */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">System Info</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_ACTIVE:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_ACTIVE}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_ACTIVE: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_USER:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_USER}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_USER: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_HANDLER:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_HANDLER}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_HANDLER: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_DTINS:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_DTINS}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_DTINS: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_DTUPD:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_DTUPD}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_DTUPD: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                        {isAttributesItem(localItem) && (
                            <>
                                {/* EDI_DC40 */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">EDI_DC40</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.EDI_DC40.value1}
                                                onChange={(e) => handleAttributesChange('EDI_DC40', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.EDI_DC40.value2}
                                                onChange={(e) => handleAttributesChange('EDI_DC40', 'value2', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value3:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.EDI_DC40.value3}
                                                onChange={(e) => handleAttributesChange('EDI_DC40', 'value3', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* E1LFA1M */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">E1LFA1M</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M.value1}
                                                onChange={(e) => handleAttributesChange('E1LFA1M', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M.value2}
                                                onChange={(e) => handleAttributesChange('E1LFA1M', 'value2', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value3:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M.value3}
                                                onChange={(e) => handleAttributesChange('E1LFA1M', 'value3', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* E1LFA1M_E1LFB1M */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">E1LFA1M_E1LFB1M</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFB1M.value1}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFB1M', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFB1M.value2}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFB1M', 'value2', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value3:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFB1M.value3}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFB1M', 'value3', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* E1LFA1M_E1LFM1M */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">E1LFA1M_E1LFM1M</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFM1M.value1}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFM1M', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFM1M.value2}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFM1M', 'value2', e.target.value)}
                                            />
                                        </div>
                                
                                    </div>
                                </div>
                                {/* E1LFA1M_E1LFASM */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">E1LFA1M_E1LFASM</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFASM.value1}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFASM', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFASM.value2}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFASM', 'value2', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value3:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFASM.value3}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFASM', 'value3', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* E1LFA1M_E1LFBKM */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">E1LFA1M_E1LFBKM</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFBKM.value1}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFBKM', 'value1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFBKM.value2}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFBKM', 'value2', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">Value3:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.attributes.E1LFA1M_E1LFBKM.value3}
                                                onChange={(e) => handleAttributesChange('E1LFA1M_E1LFBKM', 'value3', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                        {isSupplierItem(localItem) && (
                            <>
                                {/* Basic Supplier Info */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Basic Supplier Info</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">KUNNR:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.KUNNR}
                                                onChange={(e) => handleSupplierChange('KUNNR', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LIFNR:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.LIFNR}
                                                onChange={(e) => handleSupplierChange('LIFNR', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">KTOKD:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.KTOKD}
                                                onChange={(e) => handleSupplierChange('KTOKD', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">NAME1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.NAME1}
                                                onChange={(e) => handleSupplierChange('NAME1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">NAME2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.NAME2}
                                                onChange={(e) => handleSupplierChange('NAME2', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Location */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Location</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LAND1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.LAND1}
                                                onChange={(e) => handleSupplierChange('LAND1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">ORT01:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.ORT01}
                                                onChange={(e) => handleSupplierChange('ORT01', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">PSTLZ:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.PSTLZ}
                                                onChange={(e) => handleSupplierChange('PSTLZ', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">REGIO:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.REGIO}
                                                onChange={(e) => handleSupplierChange('REGIO', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">STRAS:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.STRAS}
                                                onChange={(e) => handleSupplierChange('STRAS', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Tax and Status */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Tax and Status</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">STCEG:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.STCEG}
                                                onChange={(e) => handleSupplierChange('STCEG', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">STKZN:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.STKZN}
                                                onChange={(e) => handleSupplierChange('STKZN', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">AUFSD:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.AUFSD}
                                                onChange={(e) => handleSupplierChange('AUFSD', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">LIFSD:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.LIFSD}
                                                onChange={(e) => handleSupplierChange('LIFSD', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Contact */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">Contact</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">TELF1:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.TELF1}
                                                onChange={(e) => handleSupplierChange('TELF1', e.target.value)}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">TELF2:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.supplier.TELF2}
                                                onChange={(e) => handleSupplierChange('TELF2', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* System Info */}
                                <div className="mb-6">
                                    <h3 className="mb-2 text-sm font-medium text-gray-700">System Info</h3>
                                    <div className="space-y-2 rounded-xl border bg-white p-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_ACTIVE:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_ACTIVE}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_ACTIVE: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_HANDLER:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_HANDLER}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_HANDLER: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-32 text-sm font-medium">SYS_DTINS:</span>
                                            <input
                                                className="flex-1 h-10 py-2 px-3 border rounded-md"
                                                value={localItem.SYS_DTINS}
                                                onChange={(e) => setLocalItem({ ...localItem, SYS_DTINS: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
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
                {/* Comment section */}
                <div className="border-t bg-white p-4">
                    {showComments && (
                        <div className="overflow-y-scroll h-80">
                            <div className="mb-4">
                                <div className="flex border-b">
                                    <button
                                        className={`px-4 py-2 text-sm font-medium ${activeTab === "comments"
                                            ? "text-blue-600 border-b-2 border-blue-600"
                                            : "text-gray-500 hover:text-gray-700"
                                            }`}
                                        onClick={() => setActiveTab("comments")}
                                    >
                                        Comments
                                    </button>
                                    <button
                                        className={`px-4 py-2 text-sm font-medium ${activeTab === "activity"
                                            ? "text-blue-600 border-b-2 border-blue-600"
                                            : "text-gray-500 hover:text-gray-700"
                                            }`}
                                        onClick={() => setActiveTab("activity")}
                                    >
                                        All activity
                                    </button>
                                </div>
                            </div>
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
                                ref={textareaRef}
                            />
                            <div className="flex items-center justify-between border border-t-slate-500">
                                <div className="flex items-center gap-2 pt-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowInsertModal(true)}>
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
                            <InsertModal
                                isOpen={showInsertModal}
                                onClose={() => setShowInsertModal(false)}
                                onInsert={handleInsertContent}
                            />
                            {showMentionSuggestions && (
                                <MentionSuggestions query={mentionQuery} onSelect={handleMentionSelect} position={mentionPosition} />
                            )}
                            {showEmojiPicker && (
                                <div className="absolute bottom-[100px] z-50" ref={emojiPickerRef}>
                                    <EmojiPicker onEmojiClick={handleEmojiSelect} searchPlaceholder="Search" />
                                </div>
                            )}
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