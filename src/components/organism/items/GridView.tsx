// "use client"

// import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { CirclePlus } from 'lucide-react'
// import { Button } from "@/components/ui/button"
// import { useState } from "react"
// import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
// import Image from "next/image"


// type TransportType = 'Supplier' | 'Attributes' | 'Material'

// export default function ItemGridViewCards() {
//       const [activeType, setActiveType] = useState<TransportType>('Material')
//       const buttons = [
//         { type: 'Material', label: 'Material' },
//         { type: 'Attributes', label: 'Attributes' },
//         { type: 'Supplier', label: 'Supplier' }
//       ] as const
//   const columns = [
//     {
//       title: "Pending",
//       headerColor: "itemGridPending",
//       cards: [
//         {
//           matne: "000000000000000153340",
//           laeda: "01/24/2024",
//           statusType: "Pending",
//           statusColor: "bg-yellow-500 hover:bg-yellow-600",
//         },
//         {
//           matne: "000000000000000153355",
//           laeda: "10/23/2024",
//           statusType: "Completed",
//           statusColor: "bg-green-500 hover:bg-green-600",
//         },
//         {
//           matne: "000000000000000155669",
//           laeda: "10/21/2024",
//           statusType: "Not Completed",
//           statusColor: "bg-red-500 hover:bg-red-600",
//         },
//       ],
//     },
//     {
//       title: "Under Approval",
//       headerColor: "itemGridUnderApproval",
//       cards: [
//         {
//           matne: "000000000000000153345",
//           laeda: "01/23/2024",
//           statusType: "Completed",
//           statusColor: "bg-green-500 hover:bg-green-600",
//         },
//         {
//           matne: "000000000000000153511",
//           laeda: "10/22/2024",
//           statusType: "Not Completed",
//           statusColor: "bg-red-500 hover:bg-red-600",
//         },
//         {
//           matne: "000000000000000155300",
//           laeda: "10/20/2024",
//           statusType: "Completed",
//           statusColor: "bg-green-500 hover:bg-green-600",
//         },
//       ],
//     },
//     {
//       title: "Processed",
//       headerColor: "itemGridProcessed",
//       cards: [
//         {
//           matne: "000000000000000153456",
//           laeda: "01/20/2024",
//           statusType: "Not Completed",
//           statusColor: "bg-red-500 hover:bg-red-600",
//         },
//         {
//           matne: "000000000000000153356",
//           laeda: "10/20/2024",
//           statusType: "Completed",
//           statusColor: "bg-green-500 hover:bg-green-600",
//         },
//         {
//           matne: "000000000000000155378",
//           laeda: "10/20/2024",
//           statusType: "Completed",
//           statusColor: "bg-green-500 hover:bg-green-600",
//         },
//       ],
//     },
//   ]

//   return (
//     <div className="bg-blue-50 rounded-lg p-2 md:p-6 min-h-screen">
//         <div className='flex flex-col items-center justify-between px-1 mb-4 md:flex-row md:items-center'>
//           <h2 className='mb-4 text-xl font-semibold text-[#0a4b7c]'>
//             Item Management
//           </h2>

//           <div className='shipmentTabsContainer flex gap-1 border px-2 py-1 shadow-md rounded-full'>
//             {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
//             <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
//             <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
//             {buttons.map(({ type, label }) => (
//               <div key={type} className={`flex gap-1 pt-1`}>
//                 <Button
//                   key={type}
//                   className={`rounded-full px-4 ${
//                     activeType === type
//                       ? 'shipmentTabsButton text-white'
//                       : 'bg-transparent text-blue-900'
//                   } ${type !== 'Supplier' ? 'border-r' : ''}`}
//                   onClick={() => setActiveType(type)}
//                 >
//                   {type == 'Material' ? (
//                     <CirclePlus className='mr-2 h-4 w-4' />
//                   ) : (
//                     <></>
//                   )}
//                   {label}
//                 </Button>
//                 {type !== 'Supplier' ? (
//                   <Image src={tabBorderSvg} alt='logo' />
//                 ) : (
//                   ''
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {columns.map((column, columnIndex) => (
//           <div key={columnIndex} className="flex flex-col gap-3 bg-blue-100 rounded-3xl pb-4">
//             <div className={`${column.headerColor} text-white font-medium py-2 px-5 rounded-t-3xl`}>
//               {column.title}
//             </div>
            
//             {column.cards.map((card, cardIndex) => (
//               <Card key={cardIndex} className={`bg-blue-50 shadow-sm overflow-hidden mx-3 border-l-8 ${column.title =='Pending'? 'border-l-[#FFC7C9]':column.title=='Under Approval'? 'border-l-[#CECBFF]':'border-l-[#F8D699]'}`}>
//                 <CardContent className="p-4 pt-6 relative">
//                   {/* <Button
//                     variant="ghost"
//                     size="icon"
//                     className="absolute top-2 right-2 h-6 w-6 rounded-full bg-pink-100 hover:bg-pink-200"
//                   >
//                   </Button> */}

//                   <div className="space-y-2 text-xs">
//                     <div className="flex justify-between">
//                     <div>
//                     <div className="font-bold text-gray-800">MATNE</div>
//                     <div className="text-gray-600">{card.matne}</div>
//                     </div>
//                     <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none rounded-sm border-2 border-white my-1 text-[#A3AED0]'>1</button>
//                     </div>
                    
                    

//                     <div className="font-bold text-gray-800">LAEDA</div>
//                     <div className="text-gray-600">{card.laeda}</div>

//                     <div className="font-bold text-gray-800">LVORM</div>
//                     <div className="text-gray-600">HAWA</div>

//                     <div className="font-bold text-gray-800">MTART</div>
//                     <div className="text-gray-600">1DSHO4</div>

//                     <div className="font-bold text-gray-800">MATXL</div>
//                     <div className="text-gray-600">2DSHO4</div>

//                     <div className="font-bold text-gray-800">MEINS</div>
//                     <div className="text-gray-600">PCE</div>

//                     <div className="font-bold text-gray-800">BRGEW</div>
//                     <div className="text-gray-600">0.01</div>

//                     <div className="flex justify-between items-center">
//                       <div className="font-bold text-gray-800">STATUS</div>
//                       <Badge className={`rounded-md text-white ${card.statusColor}`}>{card.statusType}</Badge>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }


"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CirclePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import Image from "next/image"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"

type TransportType = "Supplier" | "Attributes" | "Material"

// Define card data structure
interface CardData {
  id: string
  matne: string
  laeda: string
  statusType: string
  statusColor: string
  column: "pending" | "underApproval" | "processed"
  isActive?: boolean
  lvorm: string
  mtart: string
  matxl: string
  meins: string
  brgew: string
}

// Task interface for modal compatibility
interface Task {
  id: string
  title: string
  description?: string
  column: string
  content: string
  assignee: {
    avatar: string
    name: string
    initials: string
  }
  commentCount: number
  filters?: string[]
  projects?: string[]
  status?: string
  comments?: string[]
  isActive?: boolean
}

const dragStyles = `
  .dragging {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    border: 2px solid #3b82f6;
    transform: scale(1.02);
    z-index: 50;
    opacity: 0.8;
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

  .column-drop-target {
    background-color: rgba(59, 130, 246, 0.1);
    border-radius: 0.5rem;
    transition: all 0.2s ease;
  }

  .card-active {
    background-color: #012F53 !important;
    color: white !important;
  }

  .card-active .text-gray-800 {
    color: white !important;
  }

  .card-active .text-gray-600 {
    color: rgba(255, 255, 255, 0.8) !important;
  }
`

export default function ItemGridViewCards() {
  const [activeType, setActiveType] = useState<TransportType>("Material")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  // Drag and drop states
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string; index: number } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  const buttons = [
    { type: "Material", label: "Material" },
    { type: "Attributes", label: "Attributes" },
    { type: "Supplier", label: "Supplier" },
  ] as const

  // Initial cards data with unique IDs
  const [cardsData, setCardsData] = useState<CardData[]>([
    {
      id: "card1",
      matne: "000000000000000153340",
      laeda: "01/24/2024",
      statusType: "Pending",
      statusColor: "bg-yellow-500 hover:bg-yellow-600",
      column: "pending",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card2",
      matne: "000000000000000153355",
      laeda: "10/23/2024",
      statusType: "Completed",
      statusColor: "bg-green-500 hover:bg-green-600",
      column: "pending",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card3",
      matne: "000000000000000155669",
      laeda: "10/21/2024",
      statusType: "Not Completed",
      statusColor: "bg-red-500 hover:bg-red-600",
      column: "pending",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card4",
      matne: "000000000000000153345",
      laeda: "01/23/2024",
      statusType: "Completed",
      statusColor: "bg-green-500 hover:bg-green-600",
      column: "underApproval",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card5",
      matne: "000000000000000153511",
      laeda: "10/22/2024",
      statusType: "Not Completed",
      statusColor: "bg-red-500 hover:bg-red-600",
      column: "underApproval",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card6",
      matne: "000000000000000155300",
      laeda: "10/20/2024",
      statusType: "Completed",
      statusColor: "bg-green-500 hover:bg-green-600",
      column: "underApproval",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card7",
      matne: "000000000000000153456",
      laeda: "01/20/2024",
      statusType: "Not Completed",
      statusColor: "bg-red-500 hover:bg-red-600",
      column: "processed",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card8",
      matne: "000000000000000153356",
      laeda: "10/20/2024",
      statusType: "Completed",
      statusColor: "bg-green-500 hover:bg-green-600",
      column: "processed",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
    {
      id: "card9",
      matne: "000000000000000155378",
      laeda: "10/20/2024",
      statusType: "Completed",
      statusColor: "bg-green-500 hover:bg-green-600",
      column: "processed",
      isActive: false,
      lvorm: "HAWA",
      mtart: "1DSHO4",
      matxl: "2DSHO4",
      meins: "PCE",
      brgew: "0.01",
    },
  ])

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      if (touchCardClone && document.body.contains(touchCardClone)) {
        document.body.removeChild(touchCardClone)
      }
    }
  }, [touchCardClone])

  // Convert CardData to Task for modal compatibility
  const convertCardToTask = (card: CardData): Task => {
    return {
      id: card.id,
      title: `Material ${card.matne}`,
      description: `Material details for ${card.matne}`,
      column: card.column,
      content: `Material code: ${card.matne}, Type: ${card.mtart}, Status: ${card.statusType}`,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "Material Manager",
        initials: "MM",
      },
      commentCount: 0,
      filters: [card.statusType],
      projects: [`Material ${card.matne}`],
      status: card.statusType,
      comments: [],
      isActive: card.isActive,
    }
  }

  // Handle double click to set active card and open modal
  const handleDoubleClick = (cardId: string) => {
    console.log(touchSourceColumnId,touchSourceIndex)
    const foundCard = cardsData.find((card) => card.id === cardId)
    if (!foundCard) return

    const updatedCards = cardsData.map((card) => ({
      ...card,
      isActive: card.id === cardId,
    }))

    setCardsData(updatedCards)

    const taskForModal = convertCardToTask({ ...foundCard, isActive: true })
    setSelectedTask(taskForModal)
    setIsModalOpen(true)
  }

  // Handle task update from modal
  const handleTaskUpdate = (updatedTask: Task) => {
    const updatedCards = cardsData.map((card) => {
      if (card.id === updatedTask.id) {
        return {
          ...card,
          statusType: updatedTask.status || card.statusType,
          isActive: updatedTask.isActive || false,
        }
      }
      return card
    })

    setCardsData(updatedCards)

    if (selectedTask && selectedTask.id === updatedTask.id) {
      setSelectedTask(updatedTask)
    }
  }

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string, index: number) => {
    e.dataTransfer.setData("cardId", cardId)
    e.dataTransfer.setData("sourceColumnId", columnId)
    e.dataTransfer.setData("sourceIndex", index.toString())
    e.dataTransfer.effectAllowed = "move"

    setDraggedCard({ cardId, columnId, index })

    setTimeout(() => {
      const element = document.getElementById(`card-${cardId}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

  const handleDragOverCard = (e: React.DragEvent, cardId: string) => {
    e.preventDefault()
    if (draggedCard?.cardId === cardId) return

    setDragOverCardId(cardId)

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
  }

  const handleDragLeave = () => {
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()

    const cardId = e.dataTransfer.getData("cardId")
    const columnMapping: { [key: string]: "pending" | "underApproval" | "processed" } = {
      pending: "pending",
      underApproval: "underApproval",
      processed: "processed",
    }

    const targetColumn = columnMapping[targetColumnId]
    if (!targetColumn) return

    setCardsData((prevCards) => {
      const newCards = [...prevCards]
      const draggedCardIndex = newCards.findIndex((card) => card.id === cardId)

      if (draggedCardIndex === -1) return prevCards

      // Remove the dragged card from its current position
      const [draggedCard] = newCards.splice(draggedCardIndex, 1)

      // Update the card's column
      const updatedCard = { ...draggedCard, column: targetColumn }

      // Find the target position
      let insertIndex = newCards.filter((card) => card.column === targetColumn).length

      if (dragOverCardId) {
        const targetCardIndex = newCards.findIndex((card) => card.id === dragOverCardId)

        if (targetCardIndex !== -1) {
          // Calculate the insert position based on the target card's position within its column
          const cardsBeforeTarget = newCards.slice(0, targetCardIndex).filter((card) => card.column === targetColumn)
          const targetCardColumnIndex = cardsBeforeTarget.length

          if (dragOverPosition === "top") {
            insertIndex = targetCardColumnIndex
          } else {
            insertIndex = targetCardColumnIndex + 1
          }
        }
      }

      // Find the actual array index where we should insert the card
      const columnCards = newCards.filter((card) => card.column === targetColumn)
      let actualInsertIndex = newCards.length // Default to end

      if (insertIndex === 0) {
        // Insert at the beginning of the column
        const firstCardOfColumn = newCards.find((card) => card.column === targetColumn)
        if (firstCardOfColumn) {
          actualInsertIndex = newCards.findIndex((card) => card.id === firstCardOfColumn.id)
        }
      } else if (insertIndex < columnCards.length) {
        // Insert at a specific position within the column
        const targetCard = columnCards[insertIndex]
        if (targetCard) {
          actualInsertIndex = newCards.findIndex((card) => card.id === targetCard.id)
        }
      }

      // Insert the card at the calculated position
      newCards.splice(actualInsertIndex, 0, updatedCard)

      return newCards
    })

    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  const handleDragEnd = () => {
    const cards = document.querySelectorAll(".draggable-card")
    cards.forEach((card) => {
      const cardElement = card as HTMLElement
      cardElement.style.opacity = "1"
      cardElement.style.transform = "translateY(0)"
      cardElement.classList.remove("dragging")
    })

    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent, cardId: string, columnId: string, index: number) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()

    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })

    setTouchSourceColumnId(columnId)
    setTouchSourceIndex(index)
    touchMoveCountRef.current = 0

    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedCard({ cardId, columnId, index })
      setTouchCard(card)

      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchCardClone(clone)

      card.style.opacity = "0.4"
    }, 200)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchMoveCountRef.current += 1

    if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
      return
    }

    if (!touchDragging || !touchCardClone) return

    e.preventDefault()

    const touch = e.touches[0]
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    let columnElement = null

    for (const element of elementsUnderTouch) {
      if (element.hasAttribute("data-column-id")) {
        columnElement = element as HTMLElement
        break
      }
    }

    setDragOverColumn(null)
    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-drop-target")
    })

    if (columnElement) {
      const columnId = columnElement.getAttribute("data-column-id")
      setDragOverColumn(columnId)
      columnElement.classList.add("column-drop-target")
    }
  }

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }

    if (!touchDragging) return

    if (dragOverColumn) {
      const columnMapping: { [key: string]: "pending" | "underApproval" | "processed" } = {
        pending: "pending",
        underApproval: "underApproval",
        processed: "processed",
      }

      const targetColumn = columnMapping[dragOverColumn]
      if (targetColumn && draggedCard) {
        setCardsData((prevCards) => {
          const newCards = [...prevCards]
          const draggedCardIndex = newCards.findIndex((card) => card.id === draggedCard.cardId)

          if (draggedCardIndex === -1) return prevCards

          // Remove the dragged card from its current position
          const [draggedCardData] = newCards.splice(draggedCardIndex, 1)

          // Update the card's column
          const updatedCard = { ...draggedCardData, column: targetColumn }

          // Find the target position
          let insertIndex = newCards.filter((card) => card.column === targetColumn).length

          if (dragOverCardId) {
            const targetCardIndex = newCards.findIndex((card) => card.id === dragOverCardId)

            if (targetCardIndex !== -1) {
              // Calculate the insert position based on the target card's position within its column
              const cardsBeforeTarget = newCards
                .slice(0, targetCardIndex)
                .filter((card) => card.column === targetColumn)
              const targetCardColumnIndex = cardsBeforeTarget.length

              if (dragOverPosition === "top") {
                insertIndex = targetCardColumnIndex
              } else {
                insertIndex = targetCardColumnIndex + 1
              }
            }
          }

          // Find the actual array index where we should insert the card
          const columnCards = newCards.filter((card) => card.column === targetColumn)
          let actualInsertIndex = newCards.length // Default to end

          if (insertIndex === 0) {
            // Insert at the beginning of the column
            const firstCardOfColumn = newCards.find((card) => card.column === targetColumn)
            if (firstCardOfColumn) {
              actualInsertIndex = newCards.findIndex((card) => card.id === firstCardOfColumn.id)
            }
          } else if (insertIndex < columnCards.length) {
            // Insert at a specific position within the column
            const targetCard = columnCards[insertIndex]
            if (targetCard) {
              actualInsertIndex = newCards.findIndex((card) => card.id === targetCard.id)
            }
          }

          // Insert the card at the calculated position
          newCards.splice(actualInsertIndex, 0, updatedCard)

          return newCards
        })
      }
    }

    // Clean up
    if (touchCard) {
      touchCard.style.opacity = "1"
    }

    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
      setTouchCardClone(null)
    }

    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-drop-target")
    })

    setTouchDragging(false)
    setTouchCard(null)
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
    setTouchSourceColumnId(null)
    setTouchSourceIndex(null)
  }

  // Filter cards by column
  const getCardsByColumn = (column: "pending" | "underApproval" | "processed") => {
    return cardsData.filter((card) => card.column === column)
  }

  // Get column configuration
  const getColumnConfig = (columnType: "pending" | "underApproval" | "processed") => {
    switch (columnType) {
      case "pending":
        return {
          title: "Pending",
          headerColor: "itemGridPending",
          borderColor: "border-l-[#FFC7C9]",
        }
      case "underApproval":
        return {
          title: "Under Approval",
          headerColor: "itemGridUnderApproval",
          borderColor: "border-l-[#CECBFF]",
        }
      case "processed":
        return {
          title: "Processed",
          headerColor: "itemGridProcessed",
          borderColor: "border-l-[#F8D699]",
        }
      default:
        return {
          title: "Pending",
          headerColor: "itemGridPending",
          borderColor: "border-l-[#FFC7C9]",
        }
    }
  }

  const columns: Array<"pending" | "underApproval" | "processed"> = ["pending", "underApproval", "processed"]

  return (
    <div className="bg-blue-50 rounded-lg p-2 md:p-6 min-h-screen">
      <style jsx>{dragStyles}</style>
      <div className="flex flex-col items-center justify-between px-1 mb-4 md:flex-row md:items-center">
        <h2 className="mb-4 text-xl font-semibold text-[#0a4b7c]">Item Management</h2>

        <div className="shipmentTabsContainer flex gap-1 border px-2 py-1 shadow-md rounded-full">
          {buttons.map(({ type, label }) => (
            <div key={type} className="flex gap-1 pt-1">
              <Button
                className={`rounded-full px-4 ${
                  activeType === type ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"
                } ${type !== "Supplier" ? "border-r" : ""}`}
                onClick={() => setActiveType(type)}
              >
                {type === "Material" && <CirclePlus className="mr-2 h-4 w-4" />}
                {label}
              </Button>
              {type !== "Supplier" && <Image src={tabBorderSvg || "/placeholder.svg"} alt="logo" />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((columnType) => {
          const columnConfig = getColumnConfig(columnType)
          const columnCards = getCardsByColumn(columnType)

          return (
            <div
              key={columnType}
              data-column-id={columnType}
              className={`flex flex-col gap-3 bg-blue-100 rounded-3xl pb-4 ${
                dragOverColumn === columnType ? "column-drop-target" : ""
              }`}
              onDragOver={(e) => handleDragOver(e, columnType)}
              onDrop={(e) => handleDrop(e, columnType)}
            >
              <div className={`${columnConfig.headerColor} text-white font-medium py-2 px-5 rounded-t-3xl`}>
                {columnConfig.title} ({columnCards.length})
              </div>

              {columnCards.map((card, cardIndex) => (
                <Card
                  key={card.id}
                  id={`card-${card.id}`}
                  className={`shadow-sm overflow-hidden mx-3 border-l-8 ${columnConfig.borderColor} draggable-card cursor-pointer transition-all duration-200 ${
                    card.isActive ? "card-active" : "bg-blue-50"
                  } ${draggedCard?.cardId === card.id ? "dragging" : ""}`}
                  draggable
                  onDoubleClick={() => handleDoubleClick(card.id)}
                  onDragStart={(e) => handleDragStart(e, card.id, columnType, cardIndex)}
                  onDragOver={(e) => handleDragOverCard(e, card.id)}
                  onDragLeave={handleDragLeave}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, card.id, columnType, cardIndex)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Top drop indicator */}
                  {dragOverCardId === card.id && dragOverPosition === "top" && (
                    <div className="absolute top-0 left-0 right-0 h-2 bg-blue-500 rounded-full -translate-y-1 z-20 shadow-md"></div>
                  )}

                  <CardContent className="p-4 pt-6 relative">
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <div>
                          <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>MATNE</div>
                          <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.matne}</div>
                        </div>
                        <button className="bg-[#FFD7FF] px-2 py-1 text-lg leading-none rounded-sm border-2 border-white my-1 text-[#A3AED0]">
                          1
                        </button>
                      </div>

                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>LAEDA</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.laeda}</div>
                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>LVORM</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.lvorm}</div>
                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>MTART</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.mtart}</div>
                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>MATXL</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.matxl}</div>
                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>MEINS</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.meins}</div>
                      <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>BRGEW</div>
                      <div className={card.isActive ? "text-gray-300" : "text-gray-600"}>{card.brgew}</div>
                      <div className="flex justify-between items-center">
                        <div className={`font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>STATUS</div>
                        <Badge className={`rounded-md text-white ${card.statusColor}`}>{card.statusType}</Badge>
                      </div>
                    </div>
                  </CardContent>

                  {/* Bottom drop indicator */}
                  {dragOverCardId === card.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-500 rounded-full translate-y-1 z-20 shadow-md"></div>
                  )}
                </Card>
              ))}
            </div>
          )
        })}
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <TaskDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          task={selectedTask}
          onTaskUpdate={handleTaskUpdate}
        />
      )}
    </div>
  )
}
