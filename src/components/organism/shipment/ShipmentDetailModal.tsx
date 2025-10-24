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
import Image from "next/image"
import EmojiPicker from "emoji-picker-react"
import FileUploadModal from "../../organism/product-development/boardView/FileUploadModal"
import productsvg from '@/assets/productDevelopment/productImage.svg'
import productsvg2 from '@/assets/productDevelopment/productImage2.svg'
import productsvg3 from '@/assets/productDevelopment/productImage3.svg'
import InsertModal from "../../organism/product-development/boardView/InsertModal"
import MentionSuggestions from "../../organism/product-development/boardView/MentionSuggestions"
import SharedLinkComponent from "../../organism/product-development/boardView/sharedLink"
import MenuPopover from "../../organism/MenuPopover"
import AttachFile from "../../organism/orders/AttachFile"
// import { selectUser } from "@/store/modules/user/selectors"
// import { useAppSelector } from "@/store/hooks"
import SharePopoverInput from "@/components/molecules/orders/create/SharePopoverInput"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Shipment } from '@/store/modules/shipments/types'  // Adjust path if needed
// import { toast } from "react-toastify"

interface ShipmentDetailModalProps {
    isOpen: boolean
    onClose: () => void
    shipment: Shipment
    onShipmentUpdate: (updatedShipment: Shipment) => void
    updating?: boolean;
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

export default function ShipmentDetailModal({ isOpen, onClose, shipment, onShipmentUpdate, updating = false }: ShipmentDetailModalProps) {
    const [localShipment, setLocalShipment] = useState<Shipment>({
        ...shipment,
        status: shipment.status || 'Pending',  // Ensure status is always set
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
    // const User = useAppSelector(selectUser)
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
    }

    // Update local shipment when prop changes
    useEffect(() => {
        if (shipment) {
            setLocalShipment({
                ...shipment,
                status: (shipment.status || 'Pending') as 'Delivered' | 'In Transit' | 'Pending' | 'Cancelled',
            });
        }
    }, [shipment]);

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
        setCommentText("")
    }

    const handleSaveShipment = () => {

        // if (User?.role !== 'buyer' && User?.role !== 'supplier') {

        //     toast.error("Only users with role 'buyer' or 'supplier' can mark shipments as delivered.");
        //     return;
        // }

        onShipmentUpdate(localShipment);
        onClose();
    };

    // const handleMarkAsProcessed = () => {
    //     const updatedShipment = { ...localShipment, status: "Delivered" }
    //     setLocalShipment(updatedShipment)
    //     onShipmentUpdate(updatedShipment)
    //     onClose()
    // }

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
            const hasSpaceAfterAfterQuery = /\s/.test(textAfterAt)
            if (!hasSpaceAfterAfterQuery) {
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
            case 'Pending':
                return 'bg-red-500 text-white'
            case 'In Transit':
                return 'bg-yellow-100 text-yellow-700'
            case 'Delivered':
                return 'bg-green-100 text-green-700'
            default:
                return 'bg-red-500 text-white'
        }
    }

    const handleChange = (key: keyof Shipment, value: string) => {
        setLocalShipment(prev => ({
            ...prev,
            [key]: key === 'status' ? value as 'Delivered' | 'In Transit' | 'Pending' | 'Cancelled' : value
        }));
    }

    const handlePurchaseOrderChange = (key: string, value: string) => {
        setLocalShipment({
            ...localShipment,
            purchaseOrder: {
                ...localShipment.purchaseOrder!,
                [key]: value
            }
        })
    }

    const handlePartyChange = (party: 'buyerParty' | 'supplierParty', key: string, value: string) => {
        setLocalShipment({
            ...localShipment,
            purchaseOrder: {
                ...localShipment.purchaseOrder!,
                [party]: {
                    ...localShipment.purchaseOrder![party]!,
                    [key]: value
                }
            }
        })
    }

    const handleItemChange = (index: number, key: string, value: string) => {
        const updatedItems = [...(localShipment.items || [])]
        updatedItems[index] = {
            ...updatedItems[index],
            [key]: value
        }
        setLocalShipment({
            ...localShipment,
            items: updatedItems
        })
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
                            onClick={handleSaveShipment}
                        //   disabled={updating || (User?.role !== 'buyer' && User?.role !== 'supplier')}
                        >
                            <span className="text-sm">{updating ? 'Saving...' : 'Save Changes'}</span>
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
                        {/* Shipment visibility */}
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500 flex gap-1 items-center">
                                    <Lock className="text-black h-3 w-3" /> This shipment is visible to employees
                                </span>
                            </div>
                            <div className="text-xs cursor-pointer rounded-md">Disclose</div>
                        </div>
                        {/* Shipment ID */}
                        <div className="mb-6">
                            <input
                                className="border-none bg-[#EEEEEE] p-0 text-lg w-full font-medium text-blue-800 focus-visible:ring-0"
                                value={localShipment._id || ""}
                                readOnly
                                placeholder="Shipment ID"
                            />
                        </div>
                        {/* Shared Link */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Shared Link</h3>
                            <SharedLinkComponent />
                        </div>
                        {/* Status */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Status</h3>
                            <div className="flex items-center gap-2 rounded-xl border bg-white p-3">
                                <Select value={localShipment.status} onValueChange={value => handleChange('status', value)} >
                                    <SelectTrigger className={`inline-flex w-fit min-w-0 items-center rounded-full border-none px-3 py-1 text-sm focus:ring-0 ${getStatusColor(localShipment.status)}`} >
                                        <SelectValue placeholder="Pending" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                        <SelectItem value="In Transit">In Transit</SelectItem>
                                        <SelectItem value="Delivered">Delivered</SelectItem>
                                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        {/* Basic Info */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Basic Info</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Type:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.type || ""}
                                        onChange={(e) => handleChange('type', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Shipment Number:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.shipmentNumber || ""}
                                        onChange={(e) => handleChange('shipmentNumber', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Cargo:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.cargo || ""}
                                        onChange={(e) => handleChange('cargo', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Forwarder:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.forwarder || ""}
                                        onChange={(e) => handleChange('forwarder', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">BL Number:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.blNumber || ""}
                                        onChange={(e) => handleChange('blNumber', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Air Waybill:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.airWaybill || ""}
                                        onChange={(e) => handleChange('airWaybill', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Number of Pieces:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        type="number"
                                        value={localShipment.numberOfPieces || 0}
                                        onChange={(e) => handleChange('numberOfPieces', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Purchase Order Info */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Purchase Order Info</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Reference 1:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.reference1 || ""}
                                        onChange={(e) => handlePurchaseOrderChange('reference1', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Reference 2:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.reference2 || ""}
                                        onChange={(e) => handlePurchaseOrderChange('reference2', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">PO Number:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.purchaseOrderNumber || ""}
                                        onChange={(e) => handlePurchaseOrderChange('purchaseOrderNumber', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Carrier:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.carrier || ""}
                                        onChange={(e) => handlePurchaseOrderChange('carrier', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Parties */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Parties</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Supplier Flag:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.supplierParty?.flag || ""}
                                        onChange={(e) => handlePartyChange('supplierParty', 'flag', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Buyer Flag:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.purchaseOrder?.buyerParty?.flag || ""}
                                        onChange={(e) => handlePartyChange('buyerParty', 'flag', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Dates & Locations */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Dates & Locations</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Dispatched At:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        type="date"
                                        value={localShipment.dispatchedAt ? new Date(localShipment.dispatchedAt).toISOString().split('T')[0] : ""}
                                        onChange={(e) => handleChange('dispatchedAt', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Scheduled Delivery:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        type="date"
                                        value={localShipment.scheduledDeliveryDate ? new Date(localShipment.scheduledDeliveryDate).toISOString().split('T')[0] : ""}
                                        onChange={(e) => handleChange('scheduledDeliveryDate', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Departure From:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.departureFrom || ""}
                                        onChange={(e) => handleChange('departureFrom', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Final Destination:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.finalDestination || ""}
                                        onChange={(e) => handleChange('finalDestination', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Carrier */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Carrier</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Carrier:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.carrier || ""}
                                        onChange={(e) => handleChange('carrier', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Items (assuming array; editable for first item as example) */}
                        <div className="mb-6">
                            <h3 className="mb-2 text-sm font-medium text-gray-700">Items (First Item Example)</h3>
                            <div className="space-y-2 rounded-xl border bg-white p-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Item ID:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.items?.[0]?.itemId || ""}
                                        onChange={(e) => handleItemChange(0, 'itemId', e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium">Description:</span>
                                    <input
                                        className="flex-1 h-10 py-2 px-3 border rounded-md"
                                        value={localShipment.items?.[0]?.description || ""}
                                        onChange={(e) => handleItemChange(0, 'description', e.target.value)}
                                    />
                                </div>
                            </div>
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