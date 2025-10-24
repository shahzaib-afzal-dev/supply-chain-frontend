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
import FileUploadModal from "../boardView/FileUploadModal"  // Reuse if exists, or create
import productsvg from '@/assets/productDevelopment/productImage.svg'
import productsvg2 from '@/assets/productDevelopment/productImage2.svg'
import productsvg3 from '@/assets/productDevelopment/productImage3.svg'
import InsertModal from "../boardView/InsertModal"  // Reuse
import MentionSuggestions from "../boardView/MentionSuggestions"  // Reuse
import MenuPopover from "../../MenuPopover"  // Adjust path
import AttachFile from "../../orders/AttachFile"  // Adjust
import SharePopoverInput from "@/components/molecules/orders/create/SharePopoverInput"  // Adjust
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { Label } from "@/components/ui/label"
import { useAppDispatch } from '@/store/hooks'
import { updateProductDevelopmentAsync, getProductDevelopmentsAsync } from '@/store/modules/product/thunks'
import { toast } from 'react-toastify'
import { ProductItem } from "../editable-product-list-view"
import { Doc } from '@/store/modules/product/types'
import { getCountries } from '@/utils/locationData';
import { Flag } from 'lucide-react';
// import { formatDate } from '@/utils/Calculations'; 
import { useSelector } from 'react-redux';
import { getSuppliersAsync } from '@/store/modules/suppliers/thunks';
import { selectSuppliers } from '@/store/modules/suppliers/selectors';
import { SupplierUser } from '@/store/modules/suppliers/types';


interface ProductDetailModalProps {
    isOpen: boolean
    onClose: () => void
    product: ProductItem
    onProductUpdate: (updatedProduct: ProductItem) => void
}

interface Comment {
    id: string
    user: { name: string; avatar: string; initials: string }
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

export default function ProductDetailModal({ isOpen, onClose, product, onProductUpdate }: ProductDetailModalProps) {
    const [localProduct, setLocalProduct] = useState<ProductItem & { vendorId: string }>({
        ...product,
        description: product.description || '',
        notes: product.notes || '',
        progress: product.progress || 0,
        documents: product.documents || [],
        createdBy: product.createdBy || '',
        companyId: product.companyId || '',
        createdAt: product.createdAt || '',
        updatedAt: product.updatedAt || '',
        vendorId: product.vendorId || '',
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
    const emojiPickerRef = useRef<HTMLDivElement>(null)
    const smileButtonRef = useRef<HTMLButtonElement>(null)
    const textareaRef = useRef<HTMLTextAreaElement>(null)
    const [updating, setUpdating] = useState(false)
    const dispatch = useAppDispatch()
    const [availableCountries, setAvailableCountries] = useState<{ id: string; name: string }[]>([]);


    const suppliers = useSelector(selectSuppliers);

    interface ExtendedSupplierUser extends SupplierUser {
        companyName: string;
    }

    const allUsers: ExtendedSupplierUser[] = suppliers.flatMap(supplier =>
        supplier.supplierUsers.map(user => ({ ...user, companyName: supplier.companyName }))
    );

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




    useEffect(() => {
        const countries = getCountries();
        setAvailableCountries(countries);
    }, []);

    useEffect(() => {
        if (isOpen) {
            dispatch(getSuppliersAsync({ page: 1, limit: 100 }));
            console.log(selectSuppliers)
        }
    }, [isOpen, dispatch]);


    useEffect(() => {
        if (allUsers.length > 0 && localProduct.name && !localProduct.vendorId) {
            const matchingUser = allUsers.find(u => u.name === localProduct.name);
            if (matchingUser) {
                setLocalProduct(prev => ({ ...prev, vendorId: matchingUser._id }));
            }
        }
    }, [allUsers, localProduct.name, localProduct.vendorId]);

    // Handle emoji selection
    const handleEmojiSelect = (emojiData: { emoji: string }) => {
        setCommentText((prev) => prev + emojiData.emoji)
        setShowEmojiPicker(false)
    }

    const formatDateForInput = (dateString: string): string => {
        if (!dateString) return '';

        try {
            // If it's in DD-MM-YYYY format, convert to YYYY-MM-DD for input
            if (dateString.includes('-') && dateString.length === 10) {
                const [day, month, year] = dateString.split('-');
                if (day.length === 2 && month.length === 2 && year.length === 4) {
                    return `${year}-${month}-${day}`;
                }
            }

            // If it's an ISO string or other format, try to parse it
            const date = new Date(dateString);
            if (!isNaN(date.getTime())) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            }

            return '';
        } catch {
            return '';
        }
    };

    const formatDateForBackend = (dateString: string): string => {
        if (!dateString) return '';

        try {
            // Convert from YYYY-MM-DD (input format) to DD-MM-YYYY for storage
            // This matches what your backend seems to expect based on the error
            if (dateString.includes('-') && dateString.length === 10) {
                const [year, month, day] = dateString.split('-');
                return `${day}-${month}-${year}`;
            }
            return dateString;
        } catch {
            return dateString;
        }
    };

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
        // Update localProduct attachments if needed, but since it's not in ProductItem, perhaps add to documents or separate
    }

    // Update local product when prop changes
    useEffect(() => {
        if (product) {
            setLocalProduct({
                ...product,
                description: product.description || '',
                notes: product.notes || '',
                progress: product.progress || 0,
                documents: product.documents || [],
                createdBy: product.createdBy || '',
                companyId: product.companyId || '',
                createdAt: product.createdAt || '',
                updatedAt: product.updatedAt || '',
            })
        }
    }, [product])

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

    const handleSaveComment = () => {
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

    const handleFieldChange = (field: keyof ProductItem, value: string | number) => {
        setLocalProduct({ ...localProduct, [field]: value })
    }

    const handleAccountableChange = (field: keyof ProductItem['accountable'], value: string) => {
        setLocalProduct({
            ...localProduct,
            accountable: {
                ...localProduct.accountable,
                [field]: value,
                avatar: field === 'name' && value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : localProduct.accountable.avatar
            }
        })
    }

    const handleSave = async () => {
        if (!localProduct._id) return
        setUpdating(true)
        try {
            // Convert deadline to proper format for backend
            let formattedDeadline = '';
            if (localProduct.deadline) {
                try {
                    // If it's already in DD-MM-YYYY format, convert to ISO
                    if (localProduct.deadline.includes('-') && localProduct.deadline.length === 10) {
                        const [day, month, year] = localProduct.deadline.split('-');
                        // Create proper Date object and convert to ISO string
                        const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
                        if (!isNaN(date.getTime())) {
                            formattedDeadline = date.toISOString();
                        } else {
                            formattedDeadline = localProduct.deadline;
                        }
                    } else {
                        // Try to parse as is
                        const date = new Date(localProduct.deadline);
                        if (!isNaN(date.getTime())) {
                            formattedDeadline = date.toISOString();
                        } else {
                            formattedDeadline = localProduct.deadline;
                        }
                    }
                } catch (error) {
                    console.error('Error formatting deadline:', error);
                    formattedDeadline = localProduct.deadline;
                }
            }

            const payload = {
                vendor: localProduct.name,
                destinationCountry: localProduct.country,
                brand: localProduct.brand,
                originalSamplesAvailable: localProduct.originalSamples as 'Yes' | 'No' | 'Partial',
                retailOrOnline: localProduct.retailOrOnline as 'Retail' | 'Online' | 'Both',
                accountable: localProduct.accountable.name,
                status: localProduct.status as 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled',
                reference1: localProduct.reference1,
                reference2: localProduct.reference2,
                deadline: formattedDeadline, // Use the properly formatted deadline
                type: localProduct.type as 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices',
                description: localProduct.description,
                notes: localProduct.notes,
                progress: localProduct.progress,
            }

            console.log('Sending payload:', payload); // For debugging

            await dispatch(updateProductDevelopmentAsync({ id: localProduct._id, payload })).unwrap()
            toast.success('Product updated successfully!', { autoClose: 3000, position: 'top-right' })
            // Refresh list
            await dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
            onProductUpdate(localProduct)
            onClose()
        } catch (error: unknown) {
            let errorMessage = 'Failed to update product. Please try again.'
            if (error instanceof Error) errorMessage = error.message
            else if (typeof error === 'string') errorMessage = error
            else if (error && typeof error === 'object' && 'message' in error) errorMessage = (error as { message: string }).message
            toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
        } finally {
            setUpdating(false)
        }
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
                const newPosition = start + (content?.length || 0)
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

    if (!isOpen) return null

    const sampleImages = [productsvg, productsvg2, productsvg3]

    return (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose}>
            <div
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
                            onClick={handleSave}
                            disabled={updating}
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
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Product visibility */}
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 flex gap-1 items-center">
                                <Lock className="text-black h-3 w-3" /> This product is visible to employees
                            </span>
                        </div>
                        <div className="text-xs cursor-pointer rounded-md">Disclose</div>
                    </div>
                    {/* Basic Info */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Basic Info</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Vendor:</span>
                                <Select
                                    value={localProduct.vendorId || localProduct.name}  // Use vendorId if set (user _id), fallback to name for old data
                                    onValueChange={(value) => {
                                        const selectedUser = allUsers.find(u => u._id === value);
                                        if (selectedUser) {
                                            setLocalProduct({
                                                ...localProduct,
                                                vendorId: value,  // Set the user _id
                                                name: selectedUser.name  // Set name to user.name for display/compatibility
                                            });
                                        }
                                    }}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select vendor user" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allUsers.map((user) => (
                                            <SelectItem key={user._id} value={user._id}>
                                                {user.name} - {user.companyName} ({user.priority})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Destination Country:</span>
                                <Select
                                    value={localProduct.country}
                                    onValueChange={(value) => handleFieldChange("country", value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                    <SelectContent className="productdevelopmentpopup">
                                        {availableCountries.map((countryItem) => (
                                            <SelectItem key={countryItem.id} value={countryItem.id}>
                                                <div className="flex items-center gap-2">
                                                    <Flag className="h-3 w-4 fill-current" />
                                                    {countryItem.name}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Brand:</span>
                                <input
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.brand}
                                    onChange={(e) => handleFieldChange("brand", e.target.value)}
                                    placeholder="Enter Brand"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Original Samples:</span>
                                <Select
                                    value={localProduct.originalSamples}
                                    onValueChange={(value) => handleFieldChange("originalSamples", value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Yes">Yes</SelectItem>
                                        <SelectItem value="No">No</SelectItem>
                                        <SelectItem value="Partial">Partial</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Retail/Online:</span>
                                <Select
                                    value={localProduct.retailOrOnline}
                                    onValueChange={(value) => handleFieldChange("retailOrOnline", value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Retail">Retail</SelectItem>
                                        <SelectItem value="Online">Online</SelectItem>
                                        <SelectItem value="Both">Both</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    {/* Responsible */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Responsible</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Accountable:</span>
                                <input
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.accountable.name}
                                    onChange={(e) => handleAccountableChange('name', e.target.value)}
                                    placeholder="Person Name"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Department:</span>
                                <input
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.accountable.department}
                                    onChange={(e) => handleAccountableChange('department', e.target.value)}
                                    placeholder="Department"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Status and Type */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Status and Type</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Status:</span>
                                <Select
                                    value={localProduct.status}
                                    onValueChange={(value) => handleFieldChange("status", value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                        <SelectItem value="In Progress">In Progress</SelectItem>
                                        <SelectItem value="Completed">Completed</SelectItem>
                                        <SelectItem value="On Hold">On Hold</SelectItem>
                                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Type:</span>
                                <Select
                                    value={localProduct.type}
                                    onValueChange={(value) => handleFieldChange("type", value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Legenda">Legenda</SelectItem>
                                        <SelectItem value="Priority 1">Priority 1</SelectItem>
                                        <SelectItem value="Priority 2">Priority 2</SelectItem>
                                        <SelectItem value="Priority 3">Priority 3</SelectItem>
                                        <SelectItem value="Priority 4">Priority 4</SelectItem>
                                        <SelectItem value="Priority 5">Priority 5</SelectItem>
                                        <SelectItem value="Priority 6">Priority 6</SelectItem>
                                        <SelectItem value="Worked out but Prices">Worked out but Prices</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    {/* References */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">References</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Reference 1:</span>
                                <input
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.reference1}
                                    onChange={(e) => handleFieldChange("reference1", e.target.value)}
                                    placeholder="Enter Reference 1"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Reference 2:</span>
                                <input
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.reference2}
                                    onChange={(e) => handleFieldChange("reference2", e.target.value)}
                                    placeholder="Enter Reference 2"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Deadline and Progress */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Deadline and Progress</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Deadline:</span>
                                <input
                                    type="date"
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={formatDateForInput(localProduct.deadline)}
                                    onChange={(e) => handleFieldChange("deadline", formatDateForBackend(e.target.value))}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Progress:</span>
                                <input
                                    type="number"
                                    className="flex-1 h-10 py-2 px-3 border rounded-md"
                                    value={localProduct.progress}
                                    onChange={(e) => handleFieldChange("progress", parseInt(e.target.value) || 0)}
                                    min={0}
                                    max={100}
                                    placeholder="0-100"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Description and Notes */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Description and Notes</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium">Description:</span>
                                <Textarea
                                    value={localProduct.description || ''}
                                    onChange={(e) => handleFieldChange("description", e.target.value)}
                                    placeholder="Enter description"
                                    className="min-h-[100px]"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium">Notes:</span>
                                <Textarea
                                    value={localProduct.notes || ''}
                                    onChange={(e) => handleFieldChange("notes", e.target.value)}
                                    placeholder="Enter notes"
                                    className="min-h-[100px]"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Documents */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">Documents</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            {localProduct.documents?.map((doc: Doc) => (
                                <div key={doc._id} className="flex items-center gap-2">
                                    <span className="w-32 text-sm font-medium truncate">{doc.name}</span>
                                    <span className="text-sm text-gray-500">({doc.type})</span>
                                    <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                        View
                                    </a>
                                </div>
                            )) || <p>No documents</p>}
                            <Button variant="outline" className="mt-2">
                                <Plus className="h-4 w-4 mr-2" /> Add Document
                            </Button>
                        </div>
                    </div>
                    {/* System Info (read-only) */}
                    {/* System Info (read-only) */}
                    <div className="mb-6">
                        <h3 className="mb-2 text-sm font-medium text-gray-700">System Info</h3>
                        <div className="space-y-2 rounded-xl border bg-white p-3">
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Created By:</span>
                                <span className="flex-1 text-sm">
                                    {typeof localProduct.createdBy === 'string'
                                        ? localProduct.createdBy
                                        : (localProduct.createdBy as any)?.email || 'N/A'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Company ID:</span>
                                <span className="flex-1 text-sm">
                                    {typeof localProduct.companyId === 'string'
                                        ? localProduct.companyId
                                        : (localProduct.companyId as any)?._id || 'N/A'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Created At:</span>
                                <span className="flex-1 text-sm">
                                    {localProduct.createdAt ? new Date(localProduct.createdAt).toLocaleString() : 'N/A'}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-32 text-sm font-medium">Updated At:</span>
                                <span className="flex-1 text-sm">
                                    {localProduct.updatedAt ? new Date(localProduct.updatedAt).toLocaleString() : 'N/A'}
                                </span>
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
                {/* Comment section - fixed at bottom */}
                <div className="border-t bg-white p-4">
                    {showComments && (
                        <div className="overflow-y-scroll h-80">
                            {/* Comments and Activity Tabs */}
                            <div className="mb-4 ">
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
                            <div className="flex items-center justify-between border border-t-slate-500 ">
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
                                        onClick={handleSaveComment}
                                    >
                                        Send
                                    </Button>
                                </div>
                            </div>
                            {/* Modals - Reuse */}
                            <InsertModal isOpen={showInsertModal} onClose={() => setShowInsertModal(false)} onInsert={handleInsertContent} />
                            {showMentionSuggestions && <MentionSuggestions query={mentionQuery} onSelect={handleMentionSelect} position={mentionPosition} />}
                            {showEmojiPicker && (
                                <div className="absolute bottom-[100px] z-50" ref={emojiPickerRef}>
                                    <EmojiPicker onEmojiClick={handleEmojiSelect} searchPlaceholder="Search" />
                                </div>
                            )}
                            <FileUploadModal isOpen={showFileUploadModal} onClose={() => setShowFileUploadModal(false)} onFileSelect={handleFileSelect} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}