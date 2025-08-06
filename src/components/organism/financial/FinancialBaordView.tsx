/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { ChevronRight, CirclePlus, Ellipsis, Plus, X } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { useEffect, useRef, useState, useMemo } from "react"
import Image from "next/image"
import paksvg from "@/assets/shipment/overview/flags/Pak.svg"
import chsvg from "@/assets/shipment/overview/flags/CH.svg"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import TaskDetailModal from "../product-development/boardView/TaskDetailModal"
import MenuPopover from "../MenuPopover"

// Define supplier interface
interface Transaction {
  id: string
  vendor: {
    name: string
    avatar: string
    company: string
  }
  recipient: {
    primary: string
    secondary: string
  }
  paymentTerm: string
  transferredAmount: string
  originalAmount: string
  dueAmount: string
  depositAmount: string
  balanceAmount: string
  reference1: string
  reference2: string
  maturityDate: string
}

// Define column and card types
interface CardData {
  id: string
  bgColor: string
  borderColor: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
  // Add financial transaction data
  vendor: {
    name: string
    avatar: string
    company: string
  }
  recipient: {
    primary: string
    secondary: string
    primaryFlag: any
    secondaryFlag: any
  }
  paymentTerm: string
  transferredAmount: string
  originalAmount: string
  dueAmount: string
  depositAmount: string
  balanceAmount: string
  reference1: string
  reference2: string
  maturityDate: string
  completionPercentage: string
}

interface ColumnData {
  id: string
  title: string
  bgColor: string
  borderColor: string
  cards: CardData[]
}

type TransportType = "AllTransactions" | "InTransit" | "Confirmed"

// Props interface for the component
interface FinancialBoardViewProps {
  searchTerm: string
  filters: any
  transactions: any[]
  setTransactions: (transactions: any[]) => void
}

export default function FinancialBoardView({
  searchTerm,
  filters,
  transactions,
  setTransactions,
}: FinancialBoardViewProps) {
  // Convert transactions to board format and apply filters
  const convertTransactionToCard = (transaction: any, columnId: string): CardData => {
    const columnColors = {
      priority1: { bgColor: "bg-[#f25c54]", borderColor: "border-[#f25c54]" },
      priority2: { bgColor: "bg-[#8a7fde]", borderColor: "border-[#8a7fde]" },
      priority3: { bgColor: "bg-[#ffc107]", borderColor: "border-[#ffc107]" },
    }

    const colors = columnColors[columnId as keyof typeof columnColors] || columnColors.priority1

    return {
      id: transaction.id,
      bgColor: "bg-white",
      borderColor: colors.borderColor,
      title: `${transaction.vendor.name} Transaction`,
      date: new Date()
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
        .replace(/,/, "")
        .toUpperCase(),
      status: transaction.transferredAmount?.status === "completed" ? "Completed" : "In Progress",
      statusColor: "bg-[#71CD43]",
      avatar: transaction.vendor.image || "https://avatar.iran.liara.run/public/33",
      vendor: {
        name: transaction.vendor.name,
        avatar: transaction.vendor.image || "https://avatar.iran.liara.run/public/33",
        company: "Ocean Electronic",
      },
      recipient: {
        primary: transaction.from || "PAK",
        secondary: transaction.to || "CH",
        primaryFlag: transaction.fromFlag || paksvg,
        secondaryFlag: transaction.toFlag || chsvg,
      },
      paymentTerm: transaction.paymentTerm || "90 DAYS OA",
      transferredAmount:
        typeof transaction.transferredAmount === "object"
          ? transaction.transferredAmount.value
          : transaction.transferredAmount || "€ 0",
      originalAmount: transaction.originalAmount || "€ 0",
      dueAmount:
        typeof transaction.dueAmount === "object" ? transaction.dueAmount.value : transaction.dueAmount || "€ 0",
      depositAmount: transaction.depositAmount || "€ 0",
      balanceAmount: transaction.balanceAmount || "€ 0",
      reference1: transaction.reference || transaction.reference1?.code || "REF001",
      reference2: transaction.reference2 || "ETD 30-05-2024 NAC",
      maturityDate: transaction.maturityDate || "0",
      completionPercentage: "75 out of 100 Completed",
    }
  }

  // Filter transactions based on search term and filters
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      // Search term filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        const matchesSearch =
          transaction.vendor.name.toLowerCase().includes(searchLower) ||
          transaction.paymentTerm?.toLowerCase().includes(searchLower) ||
          transaction.reference?.toLowerCase().includes(searchLower) ||
          transaction.reference2?.toLowerCase().includes(searchLower) ||
          transaction.originalAmount?.toLowerCase().includes(searchLower) ||
          transaction.from?.toLowerCase().includes(searchLower) ||
          transaction.to?.toLowerCase().includes(searchLower)

        if (!matchesSearch) return false
      }

      // Vendor filter
      if (filters.vendor && !transaction.vendor.name.toLowerCase().includes(filters.vendor.toLowerCase())) {
        return false
      }

      // Payment term filter
      if (filters.paymentTerm && !transaction.paymentTerm?.toLowerCase().includes(filters.paymentTerm.toLowerCase())) {
        return false
      }

      // Reference filters
      if (filters.reference1 && !transaction.reference?.toLowerCase().includes(filters.reference1.toLowerCase())) {
        return false
      }

      // Recipient filters
      if (filters.recipient?.from && transaction.from !== filters.recipient.from) {
        return false
      }
      if (filters.recipient?.to && transaction.to !== filters.recipient.to) {
        return false
      }

      // Original amount filter
      if (filters.originalAmount && !transaction.originalAmount?.includes(filters.originalAmount)) {
        return false
      }

      // Maturity date filter
      if (filters.maturityDate && transaction.maturityDate !== filters.maturityDate) {
        return false
      }

      return true
    })
  }, [transactions, searchTerm, filters])

  // Distribute filtered transactions across columns
  const [columns, setColumns] = useState<ColumnData[]>([
    {
      id: "priority1",
      title: "All Transactions",
      bgColor: "bg-[#f25c54]",
      borderColor: "border-[#f25c54]",
      cards: [],
    },
    {
      id: "priority2",
      title: "In Transit",
      bgColor: "bg-[#8a7fde]",
      borderColor: "border-[#8a7fde]",
      cards: [],
    },
    {
      id: "priority3",
      title: "Confirmed",
      bgColor: "bg-[#ffc107]",
      borderColor: "border-[#ffc107]",
      cards: [],
    },
  ])

  // Update columns when filtered transactions change
  useEffect(() => {
    const updatedColumns = [...columns]

    // Clear existing cards
    updatedColumns.forEach((column) => {
      column.cards = []
    })

    // Distribute transactions across columns
    filteredTransactions.forEach((transaction, index) => {
      const columnIndex = index % 3 // Distribute evenly across 3 columns
      const columnId = updatedColumns[columnIndex].id
      const card = convertTransactionToCard(transaction, columnId)
      updatedColumns[columnIndex].cards.push(card)
    })

    setColumns(updatedColumns)
  }, [filteredTransactions, columns])

  // Modal state for double-click functionality
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null)

  // Drag and drop state
  const [draggedCard, setDraggedCard] = useState<{
    cardId: string
    columnId: string
    index: number
  } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag state
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef(0)

  // State for popover and new supplier
  const [activePopoverColumn, setActivePopoverColumn] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newTransaction, setNewTransaction] = useState<Transaction>({
    id: "",
    vendor: {
      name: "Laura Smits",
      avatar: "https://avatar.iran.liara.run/public/33",
      company: "",
    },
    recipient: {
      primary: "PAK",
      secondary: "CH",
    },
    paymentTerm: "90 DAYS OA",
    transferredAmount: "€ 500",
    originalAmount: "€ 1000",
    dueAmount: "€ 0",
    depositAmount: "€ 200",
    balanceAmount: "€ 500",
    reference1: "RHB2412NL",
    reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
    maturityDate: "-30",
  })

  const [activeType, setActiveType] = useState<TransportType>("AllTransactions")

  // Double-click handler
  const handleDoubleClick = (card: CardData) => {
    setSelectedCard(card)
    setIsModalOpen(true)
  }

  // Convert card data to task format for modal
  const convertCardToTask = (card: CardData) => {
    return {
      id: card.id,
      title: card.title,
      description: `${card.vendor.name} - ${card.paymentTerm}`,
      status: card.status || "In Progress",
      priority: "Medium",
      assignee: card.vendor.name,
      dueDate: card.date,
      tags: [card.recipient.primary, card.recipient.secondary],
      // Financial specific fields
      vendor: card.vendor,
      recipient: card.recipient,
      paymentTerm: card.paymentTerm,
      transferredAmount: card.transferredAmount,
      originalAmount: card.originalAmount,
      dueAmount: card.dueAmount,
      depositAmount: card.depositAmount,
      balanceAmount: card.balanceAmount,
      reference1: card.reference1,
      reference2: card.reference2,
      maturityDate: card.maturityDate,
      completionPercentage: card.completionPercentage,
    }
  }

  // Handle task update from modal
  const handleTaskUpdate = (updatedTask: any) => {
    if (!selectedCard) return
    setColumns((prevColumns) => {
      const newColumns = [...prevColumns]
      // Find the column and card to update
      for (let columnIndex = 0; columnIndex < newColumns.length; columnIndex++) {
        const cardIndex = newColumns[columnIndex].cards.findIndex((card) => card.id === selectedCard.id)
        if (cardIndex !== -1) {
          // Update the card with task data
          newColumns[columnIndex].cards[cardIndex] = {
            ...newColumns[columnIndex].cards[cardIndex],
            title: updatedTask.title,
            status: updatedTask.status,
            vendor: {
              ...newColumns[columnIndex].cards[cardIndex].vendor,
              name: updatedTask.assignee || newColumns[columnIndex].cards[cardIndex].vendor.name,
            },
            // Update other fields if they exist in the task
            ...(updatedTask.paymentTerm && { paymentTerm: updatedTask.paymentTerm }),
            ...(updatedTask.transferredAmount && { transferredAmount: updatedTask.transferredAmount }),
            ...(updatedTask.originalAmount && { originalAmount: updatedTask.originalAmount }),
            ...(updatedTask.dueAmount && { dueAmount: updatedTask.dueAmount }),
            ...(updatedTask.depositAmount && { depositAmount: updatedTask.depositAmount }),
            ...(updatedTask.balanceAmount && { balanceAmount: updatedTask.balanceAmount }),
            ...(updatedTask.reference1 && { reference1: updatedTask.reference1 }),
            ...(updatedTask.reference2 && { reference2: updatedTask.reference2 }),
            ...(updatedTask.maturityDate && { maturityDate: updatedTask.maturityDate }),
            ...(updatedTask.completionPercentage && { completionPercentage: updatedTask.completionPercentage }),
          }
          break
        }
      }
      return newColumns
    })
    setIsModalOpen(false)
    setSelectedCard(null)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedCard(null)
  }

  // CSS styles for drag and drop
  useEffect(() => {
    const styleElement = document.createElement("style")
    styleElement.textContent = `
      .dragging {
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        border: 2px solid #3b82f6;
        transform: scale(1.02);
        z-index: 50;
      }
      
      .card-drop-indicator {
        height: 4px;
        background-color: #3b82f6;
        border-radius: 2px;
        margin: 8px 0;
        transition: all 0.2s ease;
      }
      .touch-dragging {
        position: absolute;
        z-index: 100;
        pointer-events: none;
        opacity: 0.8;
        transform: scale(0.95);
        transition: none;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      }
      .column-highlight {
        background-color: rgba(59, 130, 246, 0.1);
        border-radius: 8px;
        transition: all 0.2s ease;
      }
    `
    document.head.appendChild(styleElement)
    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])

  // Clean up touch drag elements on unmount
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      // Safely remove the clone if it exists and is a child of document.body
      if (touchCardClone && document.body.contains(touchCardClone)) {
        document.body.removeChild(touchCardClone)
      }
    }
  }, [touchCardClone])

  const buttons = [
    { type: "AllTransactions", label: "All Transactions" },
    { type: "InTransit", label: "In Transit" },
    { type: "Confirmed", label: "Confirmed" },
  ] as const

  // Function to handle form input changes for new supplier
  const handleInputChange = (field: string, value: string) => {
    if (field === "vendor.name") {
      setNewTransaction({
        ...newTransaction,
        vendor: {
          ...newTransaction.vendor,
          name: value,
          avatar: value
            ? `https://avatar.iran.liara.run/public/${value.length + 30}`
            : "https://avatar.iran.liara.run/public/33",
        },
      })
    } else if (field === "vendor.company") {
      setNewTransaction({
        ...newTransaction,
        vendor: {
          ...newTransaction.vendor,
          company: value,
        },
      })
    } else if (field === "recipient.primary") {
      setNewTransaction({
        ...newTransaction,
        recipient: {
          ...newTransaction.recipient,
          primary: value,
        },
      })
    } else if (field === "recipient.secondary") {
      setNewTransaction({
        ...newTransaction,
        recipient: {
          ...newTransaction.recipient,
          secondary: value,
        },
      })
    } else {
      setNewTransaction({
        ...newTransaction,
        [field]: value,
      })
    }
  }

  // Function to add the new supplier
  const addNewTransaction = () => {
    if (!newTransaction.vendor.name || !newTransaction.reference1) {
      return
    }

    setIsSubmitting(true)

    // Create a new transaction in the main transactions array
    const newTransactionData = {
      id: (transactions.length + 1).toString(),
      vendor: {
        name: newTransaction.vendor.name,
        image: newTransaction.vendor.avatar,
      },
      recipient: { name: newTransaction.recipient.primary, flag: "🇳🇱" },
      from: newTransaction.recipient.primary,
      to: newTransaction.recipient.secondary,
      fromFlag: paksvg,
      toFlag: chsvg,
      reference1: { flag: "🇩🇪", code: "GR" },
      reference: newTransaction.reference1,
      reference2: newTransaction.reference2,
      reference3: "",
      paymentTerm: newTransaction.paymentTerm,
      originalAmount: newTransaction.originalAmount,
      depositAmount: newTransaction.depositAmount,
      transferredAmount: { value: newTransaction.transferredAmount, status: "pending" },
      dueAmount: { value: newTransaction.dueAmount, status: "pending" },
      balanceAmount: newTransaction.balanceAmount,
      maturityDate: newTransaction.maturityDate,
    }

    // Update the main transactions array
    setTransactions([...transactions, newTransactionData])

    // Reset form and states
    setIsSubmitting(false)
    setActivePopoverColumn(null)
  }

  // Function to open popover for a specific column
  const openAddPopover = (columnId: string) => {
    setActivePopoverColumn(columnId)
    setNewTransaction({
      id: "",
      vendor: {
        name: "Laura Smits",
        avatar: "https://avatar.iran.liara.run/public/33",
        company: "",
      },
      recipient: {
        primary: "PAK",
        secondary: "CH",
      },
      paymentTerm: "90 DAYS OA",
      transferredAmount: "€ 500",
      originalAmount: "€ 1000",
      dueAmount: "€ 0",
      depositAmount: "€ 200",
      balanceAmount: "€ 500",
      reference1: "RHB2412NL",
      reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
      maturityDate: "-30",
    })
  }

  // Function to handle drag start
  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string, index: number) => {
    // Set the data to be transferred
    e.dataTransfer.setData("cardId", cardId)
    e.dataTransfer.setData("sourceColumnId", columnId)
    e.dataTransfer.setData("sourceIndex", index.toString())
    // Set the drag effect
    e.dataTransfer.effectAllowed = "move"
    // Update state to track which card is being dragged
    setDraggedCard({ cardId, columnId, index })
    // Set a timeout to add a class to the dragged element for visual feedback
    setTimeout(() => {
      const element = document.getElementById(`card-${cardId}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  // Function to handle drag over a column
  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

  // Function to handle drag over a card
  const handleDragOverCard = (e: React.DragEvent, cardId: string, columnId: string) => {
    e.preventDefault()
    if (draggedCard?.cardId === cardId) return
    setDragOverCardId(cardId)
    // Determine if we're dragging over the top or bottom half of the card
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
    // Find all cards in the column and adjust their positions
    const column = document.querySelector(`[data-column-id="${columnId}"]`)
    if (column) {
      const cards = column.querySelectorAll(".draggable-card")
      cards.forEach((card) => {
        const cardElement = card as HTMLElement
        const cardId = cardElement.id.replace("card-", "")
        if (draggedCard && cardId !== draggedCard.cardId) {
          // Reset any previous transformations
          cardElement.style.transform = "translateY(0)"
          // If this is the card we're hovering over, apply transformation
          if (cardId === dragOverCardId) {
            if (position === "top") {
              cardElement.style.transform = "translateY(10px)"
            }
          }
        }
      })
    }
  }

  // Function to handle drag leave
  const handleDragLeave = () => {
    setDragOverCardId(null)
    setDragOverPosition(null)
    // Reset transformations for all cards
    const cards = document.querySelectorAll(".draggable-card")
    cards.forEach((card) => {
      const cardElement = card as HTMLElement
      cardElement.style.transform = "translateY(0)"
    })
  }

  // Function to handle drop
  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()
    const cardId = e.dataTransfer.getData("cardId")
    const sourceColumnId = e.dataTransfer.getData("sourceColumnId")
    // Move the card from source column to target column
    setColumns((prevColumns) => {
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnData[]
      // Find the source and target columns
      const sourceColumnIndex = newColumns.findIndex((col) => col.id === sourceColumnId)
      const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)
      if (sourceColumnIndex === -1 || targetColumnIndex === -1) {
        return prevColumns
      }
      // Find the card in the source column
      const cardIndex = newColumns[sourceColumnIndex].cards.findIndex((card) => card.id === cardId)
      if (cardIndex === -1) {
        return prevColumns
      }
      // Remove the card from the source column
      const [movedCard] = newColumns[sourceColumnIndex].cards.splice(cardIndex, 1)
      // Update the border color to match the new column
      movedCard.borderColor = newColumns[targetColumnIndex].borderColor
      // If we're dropping on a specific card, find its position
      if (dragOverCardId) {
        const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex((card) => card.id === dragOverCardId)
        if (targetCardIndex !== -1) {
          // Insert before or after the target card based on drop position
          const insertIndex = dragOverPosition === "top" ? targetCardIndex : targetCardIndex + 1
          newColumns[targetColumnIndex].cards.splice(insertIndex, 0, movedCard)
        } else {
          // Fallback: add to the end of the column
          newColumns[targetColumnIndex].cards.push(movedCard)
        }
      } else {
        // If not dropping on a specific card, add to the end of the column
        newColumns[targetColumnIndex].cards.push(movedCard)
      }
      return newColumns
    })
    // Reset drag states
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  // Function to handle drag end
  const handleDragEnd = () => {
    // Reset opacity and transformations for all cards
    const cards = document.querySelectorAll(".draggable-card")
    cards.forEach((card) => {
      const cardElement = card as HTMLElement
      cardElement.style.opacity = "1"
      cardElement.style.transform = "translateY(0)"
      cardElement.classList.remove("dragging")
    })
    // Reset drag states
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  // Touch event handlers
  const handleTouchStart = (e: React.TouchEvent, cardId: string, columnId: string, index: number) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()
    // Store the offset of the touch within the card
    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })
    // Store source column and index for later use
    setTouchSourceColumnId(columnId)
    setTouchSourceIndex(index)
    // Reset touch move counter
    touchMoveCountRef.current = 0
    // Set a timeout to start dragging after a short hold
    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedCard({ cardId, columnId, index })
      setTouchCard(card)
      // Create a clone of the card for dragging
      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchCardClone(clone)
      // Add visual feedback to the original card
      card.style.opacity = "0.4"
    }, 200) // 200ms hold to start dragging
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    // Increment the move counter
    touchMoveCountRef.current += 1
    // If we've moved significantly before the drag starts, cancel the timeout
    if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
      return
    }
    if (!touchDragging || !touchCardClone) return
    // Prevent scrolling when dragging
    e.preventDefault()
    const touch = e.touches[0]
    // Move the clone with the touch
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`
    // Find the element under the touch point (excluding the clone)
    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    // Find if we're over a card or column
    let cardElement = null
    let columnElement = null
    for (const element of elementsUnderTouch) {
      // Check for draggable card
      if (element.classList.contains("draggable-card") && element !== touchCard) {
        cardElement = element as HTMLElement
        break
      }
      // Check for column
      if (element.hasAttribute("data-column-id")) {
        columnElement = element as HTMLElement
        break
      }
    }
    // If we didn't find a column directly, look for a parent column
    if (!columnElement && cardElement) {
      const closestColumn = cardElement.closest("[data-column-id]") as HTMLElement
      if (closestColumn) {
        columnElement = closestColumn
      }
    }
    // Reset all states first
    setDragOverCardId(null)
    setDragOverPosition(null)
    setDragOverColumn(null)
    // Remove highlight from all columns
    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-highlight")
    })
    // If over a card, determine position
    if (cardElement) {
      const cardId = cardElement.id.replace("card-", "")
      const rect = cardElement.getBoundingClientRect()
      const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"
      setDragOverCardId(cardId)
      setDragOverPosition(position)
      // Find the column this card belongs to
      const column = cardElement.closest("[data-column-id]") as HTMLElement
      if (column) {
        const columnId = column.getAttribute("data-column-id")
        setDragOverColumn(columnId)
        column.classList.add("column-highlight")
      }
    }
    // If over a column but not a card
    else if (columnElement) {
      const columnId = columnElement.getAttribute("data-column-id")
      setDragOverColumn(columnId)
      columnElement.classList.add("column-highlight")
    }
  }

  const handleTouchEnd = () => {
    // Clear the timeout if touch ends before dragging starts
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }
    if (!touchDragging) return
    // Handle the drop if we have a target column
    if (dragOverColumn) {
      const targetColumnId = dragOverColumn
      // Move the card in the state
      setColumns((prevColumns) => {
        const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnData[]
        // Find the source and target columns
        const sourceColumnIndex = newColumns.findIndex((col) => col.id === touchSourceColumnId)
        const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)
        if (sourceColumnIndex === -1 || targetColumnIndex === -1 || touchSourceIndex === null) {
          return prevColumns
        }
        // Find the card in the source column
        const cardIndex = touchSourceIndex
        if (cardIndex < 0 || cardIndex >= newColumns[sourceColumnIndex].cards.length) {
          return prevColumns
        }
        // Remove the card from the source column
        const [movedCard] = newColumns[sourceColumnIndex].cards.splice(cardIndex, 1)
        // Update the border color to match the new column
        movedCard.borderColor = newColumns[targetColumnIndex].borderColor
        // If we're dropping on a specific card, find its position
        if (dragOverCardId) {
          const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex((card) => card.id === dragOverCardId)
          if (targetCardIndex !== -1) {
            // Insert before or after the target card based on drop position
            const insertIndex = dragOverPosition === "top" ? targetCardIndex : targetCardIndex + 1
            newColumns[targetColumnIndex].cards.splice(insertIndex, 0, movedCard)
          } else {
            // Fallback: add to the end of the column
            newColumns[targetColumnIndex].cards.push(movedCard)
          }
        } else {
          // If not dropping on a specific card, add to the end of the column
          newColumns[targetColumnIndex].cards.push(movedCard)
        }
        return newColumns
      })
    }
    // Clean up
    if (touchCard) {
      touchCard.style.opacity = "1"
    }
    // Safely remove the clone if it exists and is a child of document.body
    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
      setTouchCardClone(null)
    }
    // Remove highlight from all columns
    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-highlight")
    })
    // Reset all states
    setTouchDragging(false)
    setTouchCard(null)
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
    setTouchSourceColumnId(null)
    setTouchSourceIndex(null)
    // Reset transformations for all cards
    const cards = document.querySelectorAll(".draggable-card")
    cards.forEach((card) => {
      const cardElement = card as HTMLElement
      cardElement.style.transform = "translateY(0)"
      cardElement.classList.remove("dragging")
    })
  }

  return (
    <div className="min-h-screen bg-[#f5f9fc] p-2">
      <div className="mb-0 flex flex-col justify-between md:flex-row md:items-center">
        <div className=""></div>
        <div className="shipmentTabsContainer flex flex-col md:flex-row w-full rounded-lg items-center md:w-fit gap-1 md:rounded-full border px-2 py-1 shadow-md">
          {buttons.map(({ type, label }) => (
            <div key={type} className={`flex gap-1 pt-1`}>
              <Button
                key={type}
                className={`rounded-full px-4 ${
                  activeType === type ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"
                } ${type !== "Confirmed" ? "border-r" : ""}`}
                onClick={() => setActiveType(type)}
              >
                {type == "AllTransactions" ? <CirclePlus className="mr-2 h-4 w-4" /> : <></>}
                {label}
              </Button>
              {type !== "Confirmed" ? <Image src={tabBorderSvg || "/placeholder.svg"} alt="logo" /> : ""}
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-auto mx-auto">
        <div className="mb-2 overflow-hidden border-none">
          <Tabs defaultValue="material" className="w-full">
            <TabsContent value="material" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {columns.map((column) => (
                  <div
                    key={column.id}
                    data-column-id={column.id}
                    onDragOver={(e) => handleDragOver(e, column.id)}
                    onDrop={(e) => handleDrop(e, column.id)}
                    className={`${dragOverColumn === column.id ? "column-highlight" : ""}`}
                  >
                    <div className={`ml-2 w-fit rounded-t-[20px] ${column.bgColor} px-4 py-2 font-medium text-white`}>
                      {column.title}
                    </div>
                    {column.cards.map((card, cardIndex) => (
                      <Card
                        key={card.id}
                        id={card.id}
                        bgColor={card.bgColor}
                        borderColor={card.borderColor}
                        title={card.title}
                        date={card.date}
                        status={card.status}
                        statusColor={card.statusColor}
                        avatar={card.avatar}
                        vendor={card.vendor}
                        recipient={card.recipient}
                        paymentTerm={card.paymentTerm}
                        transferredAmount={card.transferredAmount}
                        originalAmount={card.originalAmount}
                        dueAmount={card.dueAmount}
                        depositAmount={card.depositAmount}
                        balanceAmount={card.balanceAmount}
                        reference1={card.reference1}
                        reference2={card.reference2}
                        maturityDate={card.maturityDate}
                        completionPercentage={card.completionPercentage}
                        index={cardIndex}
                        columnId={column.id}
                        onDragStart={handleDragStart}
                        onDragOver={handleDragOverCard}
                        onDragLeave={handleDragLeave}
                        onDragEnd={handleDragEnd}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onDoubleClick={handleDoubleClick}
                        isDragging={draggedCard?.cardId === card.id}
                        isOver={dragOverCardId === card.id}
                        overPosition={dragOverPosition}
                      />
                    ))}
                    <div className="mt-4 flex w-full justify-end px-1">
                      <Popover
                        open={activePopoverColumn === column.id}
                        onOpenChange={(open) => {
                          if (!open && !isSubmitting) {
                            setActivePopoverColumn(null)
                          }
                        }}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            onClick={() => openAddPopover(column.id)}
                            className={`${column.title == "All Transactions" ? "itemGridPending" : column.title == "In Transit" ? "itemGridUnderApproval" : "itemGridProcessed"} h-8 w-full rounded-full text-xs`}
                          >
                            <Plus className="mr-1 h-4 w-4" /> Add New Line
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="element productdevelopmentpopup h-[500px] min-h-52 w-[400px] overflow-y-scroll rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]"
                          align="end"
                        >
                          <div className="flex flex-col space-y-4 px-4">
                            <div className="flex items-center justify-between">
                              <h3 className="text-lg font-medium">Add New Transaction</h3>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setActivePopoverColumn(null)}
                                className="h-6 w-6 rounded-full p-0"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                            <p className="text-sm text-gray-500">
                              Fill in the details for the new financial transaction.
                            </p>
                            <div className="grid gap-3">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label htmlFor="vendorName" className="text-right text-sm">
                                    Vendor Name
                                  </Label>
                                  <input
                                    id="vendorName"
                                    type="text"
                                    value={newTransaction.vendor.name}
                                    onChange={(e) => handleInputChange("vendor.name", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="Laura Smits"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="company" className="text-right text-sm">
                                    Company
                                  </Label>
                                  <input
                                    id="company"
                                    type="text"
                                    value={newTransaction.vendor.company}
                                    onChange={(e) => handleInputChange("vendor.company", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder=""
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label htmlFor="recipientPrimary" className="text-right text-sm">
                                    From Country
                                  </Label>
                                  <input
                                    id="recipientPrimary"
                                    type="text"
                                    value={newTransaction.recipient.primary}
                                    onChange={(e) => handleInputChange("recipient.primary", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="PAK"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="recipientSecondary" className="text-right text-sm">
                                    To Country
                                  </Label>
                                  <input
                                    id="recipientSecondary"
                                    type="text"
                                    value={newTransaction.recipient.secondary}
                                    onChange={(e) => handleInputChange("recipient.secondary", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="CH"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="paymentTerm" className="text-right text-sm">
                                  Payment Term
                                </Label>
                                <input
                                  id="paymentTerm"
                                  type="text"
                                  value={newTransaction.paymentTerm}
                                  onChange={(e) => handleInputChange("paymentTerm", e.target.value)}
                                  className="w-full rounded border p-2 text-sm"
                                  placeholder="90 DAYS OA"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label htmlFor="transferredAmount" className="text-right text-sm">
                                    Transferred Amount
                                  </Label>
                                  <input
                                    id="transferredAmount"
                                    type="text"
                                    value={newTransaction.transferredAmount}
                                    onChange={(e) => handleInputChange("transferredAmount", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="€ 500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="originalAmount" className="text-right text-sm">
                                    Original Amount
                                  </Label>
                                  <input
                                    id="originalAmount"
                                    type="text"
                                    value={newTransaction.originalAmount}
                                    onChange={(e) => handleInputChange("originalAmount", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="€ 1000"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label htmlFor="dueAmount" className="text-right text-sm">
                                    Due Amount
                                  </Label>
                                  <input
                                    id="dueAmount"
                                    type="text"
                                    value={newTransaction.dueAmount}
                                    onChange={(e) => handleInputChange("dueAmount", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="€ 0"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="depositAmount" className="text-right text-sm">
                                    Deposit Amount
                                  </Label>
                                  <input
                                    id="depositAmount"
                                    type="text"
                                    value={newTransaction.depositAmount}
                                    onChange={(e) => handleInputChange("depositAmount", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="€ 200"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <Label htmlFor="balanceAmount" className="text-right text-sm">
                                    Balance Amount
                                  </Label>
                                  <input
                                    id="balanceAmount"
                                    type="text"
                                    value={newTransaction.balanceAmount}
                                    onChange={(e) => handleInputChange("balanceAmount", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="€ 500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="maturityDate" className="text-right text-sm">
                                    Maturity Date
                                  </Label>
                                  <input
                                    id="maturityDate"
                                    type="text"
                                    value={newTransaction.maturityDate}
                                    onChange={(e) => handleInputChange("maturityDate", e.target.value)}
                                    className="w-full rounded border p-2 text-sm"
                                    placeholder="-30"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="reference1" className="text-right text-sm">
                                  Reference 1
                                </Label>
                                <input
                                  id="reference1"
                                  type="text"
                                  value={newTransaction.reference1}
                                  onChange={(e) => handleInputChange("reference1", e.target.value)}
                                  className="w-full rounded border p-2 text-sm"
                                  placeholder="RHB2412NL"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="reference2" className="text-right text-sm">
                                  Reference 2
                                </Label>
                                <input
                                  id="reference2"
                                  type="text"
                                  value={newTransaction.reference2}
                                  onChange={(e) => handleInputChange("reference2", e.target.value)}
                                  className="w-full rounded border p-2 text-sm"
                                  placeholder="ETD 30-05-2024 NAC 92072 XPR-0108-0063"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                              <Button
                                className="rounded-full bg-transparent text-blue-950"
                                size="sm"
                                onClick={() => setActivePopoverColumn(null)}
                              >
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={addNewTransaction}
                                disabled={isSubmitting}
                                className="sideBar rounded-full"
                              >
                                {isSubmitting ? "Saving..." : "Save Transaction"}
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      {/* Task Detail Modal */}
      <TaskDetailModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        task={selectedCard ? convertCardToTask(selectedCard) : null}
        onTaskUpdate={handleTaskUpdate}
      />
    </div>
  )
}

interface CardProps {
  id: string
  bgColor: string
  borderColor: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
  vendor: {
    name: string
    avatar: string
    company: string
  }
  recipient: {
    primary: string
    secondary: string
    primaryFlag: any
    secondaryFlag: any
  }
  paymentTerm: string
  transferredAmount: string
  originalAmount: string
  dueAmount: string
  depositAmount: string
  balanceAmount: string
  reference1: string
  reference2: string
  maturityDate: string
  completionPercentage: string
  index: number
  columnId: string
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string, index: number) => void
  onDragOver: (e: React.DragEvent, cardId: string, columnId: string) => void
  onDragLeave: () => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, cardId: string, columnId: string, index: number) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
  onDoubleClick: (card: CardData) => void
  isDragging: boolean
  isOver: boolean
  overPosition: "top" | "bottom" | null
}

function Card({
  id,
  bgColor,
  borderColor,
  title,
  date,
  statusColor,
  index,
  columnId,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onDoubleClick,
  isDragging,
  isOver,
  overPosition,
  vendor,
  recipient,
  paymentTerm,
  transferredAmount,
  originalAmount,
  dueAmount,
  depositAmount,
  balanceAmount,
  reference1,
  reference2,
  maturityDate,
  completionPercentage,
}: CardProps) {
  const getTypeStyles = (type: string) => {
    switch (type) {
      case "NOOS Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "Promotion Productions":
        return "bg-[#FFF8E6] text-[#B99B4B]"
      case "Home Textile Productions":
        return "bg-[#FFE6F7] text-[#B94B99]"
      case "Airfryer Productions":
        return "bg-[#E6FFF8] text-[#4BB99B]"
      case "Pakistan Productions":
        return "bg-[#F1FFE6] text-[#4BB94B]"
      case "Bangladesh Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "China Productions":
        return "bg-[#FFE6E6] text-[#B94B4B]"
      case "Suitcases Productions":
        return "bg-[#EEF1FF] text-[#4B57B9]"
      case "Candles Productions":
        return "bg-[#FFE6F7] text-[#B94B99]"
      default:
        return "bg-[#EEF1FF] text-[#4B57B9]"
    }
  }

  // Create card data object for double-click handler
  const cardData: CardData = {
    id,
    bgColor,
    borderColor,
    title,
    date,
    status: "In Progress", // Default status
    statusColor,
    avatar: vendor.avatar,
    vendor,
    recipient,
    paymentTerm,
    transferredAmount,
    originalAmount,
    dueAmount,
    depositAmount,
    balanceAmount,
    reference1,
    reference2,
    maturityDate,
    completionPercentage,
  }

  const handleDoubleClick = () => {
    onDoubleClick(cardData)
  }

  return (
    <>
      {isOver && overPosition === "top" && <div className="card-drop-indicator"></div>}
      <div
        id={`card-${id}`}
        className={`${bgColor} border-l-[9px] border-opacity-80 ${borderColor} draggable-card relative mb-4 rounded-lg px-2 py-4 md:p-4 cursor-pointer ${isDragging ? "dragging" : ""}`}
        draggable
        onDragStart={(e) => onDragStart(e, id, columnId, index)}
        onDragOver={(e) => onDragOver(e, id, columnId)}
        onDragLeave={onDragLeave}
        onDragEnd={onDragEnd}
        onTouchStart={(e) => onTouchStart(e, id, columnId, index)}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onDoubleClick={handleDoubleClick}
      >
        <div className="absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm hover:cursor-pointer">
          <MenuPopover trigger={<Ellipsis className="h-4 w-4 text-gray-600" /> }/>
        </div>
        <div className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(title)}`}>{title}</div>
        <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div>
              <div className="font-semibold text-gray-700">VENDOR</div>
              <div className="flex items-center gap-1 text-gray-600">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={vendor.avatar || "/placeholder.svg"} alt="avatar" />
                  <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="">
                  <p className="font-medium">{vendor.name}</p>
                  <p className="text-xs">{vendor.company}</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">Payment term</div>
            <div className="text-gray-600">{paymentTerm}</div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">Transfered Amount</div>
            <div className="w-fit rounded-full bg-[#00FF1561] px-2 text-green-800">{transferredAmount}</div>
          </div>
        </div>
        <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-semibold text-gray-700">RECIPIENT</div>
            <div className="flex items-center gap-1">
              <Image src={recipient.primaryFlag || "/placeholder.svg"} alt={recipient.primary} width={18} height={18} />
              <ChevronRight className="h-4 w-4" />
              <Image
                src={recipient.secondaryFlag || "/placeholder.svg"}
                alt={recipient.secondary}
                width={18}
                height={18}
              />
            </div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">ORIGINAL AMOUNT</div>
            <div className={`w-fit rounded-full bg-[#9A9A9A36] px-2 text-gray-800`}>{originalAmount}</div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">DUE AMOUNT</div>
            <div className={`w-fit rounded-full bg-[#FF000036] px-2 text-red-800`}>{dueAmount}</div>
          </div>
        </div>
        <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div>
              <div className="font-semibold text-gray-700">REFERENCE 1</div>
              <div className="text-gray-600">{reference1}</div>
            </div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">DEPOSIT AMOUNT</div>
            <div className="w-fit rounded-full bg-[#62CBFF36] px-2 text-blue-800">{depositAmount}</div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">BALANCE Amount</div>
            <div className="w-fit rounded-full px-2 font-bold text-black">{balanceAmount}</div>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
          <div className="col-span-1">
            <div className="font-semibold text-gray-700">REFERENCE 2</div>
            <div className="text-gray-600">{reference2.split(" ").slice(0, 3).join(" ")}</div>
            <div className="text-gray-400">{reference2.split(" ").slice(3).join(" ")}</div>
          </div>
          <div></div>
          <div className="col-span-1">
            <div className="font-semibold text-gray-700">MATURITY DATE</div>
            <div className="text-gray-600">{maturityDate}</div>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t pt-2">
          <div className={`flex ${statusColor} items-center rounded-full px-2 py-1`}>
            <Avatar className="h-6 w-6 border bg-slate-300">
              <AvatarImage src="https://avatar.iran.liara.run/public/25" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <span className={`rounded-full px-1 py-0.5 text-xs text-white md:px-2`}>{completionPercentage}</span>
          </div>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-1 text-blue-500"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span className="text-xs font-medium">{date}</span>
          </div>
        </div>
      </div>
      {isOver && overPosition === "bottom" && <div className="card-drop-indicator"></div>}
    </>
  )
}
