// "use client"

// import type React from "react"

// import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Ellipsis, Package2, Plus, Triangle, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { useEffect, useRef, useState } from "react"
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// const dragStyles = `
//   .dragging {
//     box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//     border: 2px solid #3b82f6;
//     transform: scale(1.02);
//     z-index: 50;
//   }
  
//   .card-drop-indicator {
//     height: 4px;
//     background-color: #3b82f6;
//     border-radius: 2px;
//     margin: 8px 0;
//     transition: all 0.2s ease;
//   }

//   .touch-dragging {
//     position: absolute;
//     z-index: 100;
//     pointer-events: none;
//     opacity: 0.8;
//     transform: scale(0.95);
//     transition: none;
//     box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//   }

//   .column-highlight {
//     background-color: rgba(59, 130, 246, 0.1);
//     border-radius: 8px;
//     transition: all 0.2s ease;
//   }
// `

// // Define the card type for TypeScript
// type CardType = {
//   id: string
//   name: string
//   accountable: {
//     name: string
//     company: string
//     avatar: string
//   }
//   reference1: string
//   reference2: string
//   status: string
// }

// // Define the column type
// type ColumnType = {
//   id: string
//   title: string
//   headerColor: string
//   borderColor: string
//   cardColor: string
//   iconColor: string
//   cards: CardType[]
// }

// export default function ProductGridView() {
//   const scrollContainerRef = useRef<HTMLDivElement>(null)
//   // const processingRef = useRef<boolean>(false)
//   const lastAddedCardIdRef = useRef<string | null>(null)

//   // Initial columns data with unique IDs for each column and card
//   const initialColumns: ColumnType[] = [
//     {
//       id: "legenda",
//       title: "Legenda",
//       headerColor: "itemGridPending",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-red-50",
//       iconColor: "bg-red-800",
//       cards: [
//         {
//           id: "card1",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/33",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card2",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/34",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card3",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/35",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority1",
//       title: "Priority 1",
//       headerColor: "itemGridUnderApproval",
//       borderColor: "border-l-[#928CEA]",
//       cardColor: "bg-violet-50",
//       iconColor: "bg-purple-800",
//       cards: [
//         {
//           id: "card4",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/36",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card5",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/37",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority2",
//       title: "Priority 2",
//       headerColor: "itemGridProcessed",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-amber-50",
//       iconColor: "bg-orange-800",
//       cards: [
//         {
//           id: "card6",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/38",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card7",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/39",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority3",
//       title: "Priority 3",
//       headerColor: "productPriority3",
//       borderColor: "border-l-[#BFD8DE]",
//       cardColor: "bg-teal-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
//           id: "card8",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/26",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority4",
//       title: "Priority 4",
//       headerColor: "productPriority3",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-cyan-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
//           id: "card9",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/27",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority5",
//       title: "Priority 5",
//       headerColor: "productPriority5",
//       borderColor: "border-l-[#928CEA]",
//       cardColor: "bg-green-50",
//       iconColor: "bg-green-800",
//       cards: [
//         {
//           id: "card10",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/28",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card16",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/29",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "priority6",
//       title: "Priority 6",
//       headerColor: "productPriority6",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-blue-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
//           id: "card11",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/30",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card15",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/31",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//     {
//       id: "workedOut",
//       title: "Worked out but Prices",
//       headerColor: "productWorkOut",
//       borderColor: "border-l-[#BFD8DE]",
//       cardColor: "bg-pink-50",
//       iconColor: "bg-purple-500",
//       cards: [
//         {
//           id: "card12",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/32",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card13",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/33",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//         {
//           id: "card14",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Lisa Carolos",
//             company: "Ocean Electronic",
//             avatar: "https://avatar.iran.liara.run/public/34",
//           },
//           reference1: "RHB2412NL",
//           reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//           status: "InProgress",
//         },
//       ],
//     },
//   ]

//   // State to track columns and their cards
//   const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
//   const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string; index: number } | null>(null)
//   const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
//   const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
//   const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

//   const [touchDragging, setTouchDragging] = useState(false)
//   // const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
//   const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
//   const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
//   const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
//   const touchMoveCountRef = useRef<number>(0)

//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [activeColumnId, setActiveColumnId] = useState<string | null>(null)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     country: "",
//     brand: "",
//     originalSamples: "Yes",
//     retailOrOnline: "Online",
//     accountable: {
//       name: "",
//       company: "Ocean Electronic",
//       avatar: "https://avatar.iran.liara.run/public/33",
//     },
//     type: {
//       status: "InProgress",
//     },
//     reference1: "",
//     reference2: {
//       code: "",
//       etd: "",
//     },
//   })

//   useEffect(() => {
//     // Clean up any cloned elements when component unmounts
//     return () => {
//       if (touchTimeoutRef.current) {
//         clearTimeout(touchTimeoutRef.current)
//       }

//       // Safely remove the clone if it exists and is a child of document.body
//       if (touchCardClone && document.body.contains(touchCardClone)) {
//         document.body.removeChild(touchCardClone)
//       }
//     }
//   }, [touchCardClone])

//   // Function to handle drag start
//   const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string, index: number) => {
//     // Set the data to be transferred
//     e.dataTransfer.setData("cardId", cardId)
//     e.dataTransfer.setData("sourceColumnId", columnId)
//     e.dataTransfer.setData("sourceIndex", index.toString())

//     // Set the drag effect
//     e.dataTransfer.effectAllowed = "move"

//     // Update state to track which card is being dragged
//     setDraggedCard({ cardId, columnId, index })

//     // Set a timeout to add a class to the dragged element for visual feedback
//     setTimeout(() => {
//       const element = document.getElementById(`card-${cardId}`)
//       if (element) {
//         element.style.opacity = "0.8"
//         element.classList.add("dragging")
//       }
//     }, 0)
//   }

//   // Function to handle drag over a column
//   const handleDragOver = (e: React.DragEvent, columnId: string) => {
//     e.preventDefault()
//     setDragOverColumn(columnId)
//   }

//   // Function to handle drag over a card
//   const handleDragOverCard = (e: React.DragEvent, cardId: string, columnId: string) => {
//     e.preventDefault()
//     if (draggedCard?.cardId === cardId) return

//     setDragOverCardId(cardId)

//     // Determine if we're dragging over the top or bottom half of the card
//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? "top" : "bottom"
//     setDragOverPosition(position)

//     // Find all cards in the column and adjust their positions
//     const column = document.querySelector(`[data-column-id="${columnId}"]`)
//     if (column) {
//       const cards = column.querySelectorAll(".draggable-card")
//       cards.forEach((card) => {
//         const cardElement = card as HTMLElement
//         const cardId = cardElement.id.replace("card-", "")

//         if (draggedCard && cardId !== draggedCard.cardId) {
//           // Reset any previous transformations
//           cardElement.style.transform = "translateY(0)"

//           // If this is the card we're hovering over, apply transformation
//           if (cardId === dragOverCardId) {
//             if (position === "top") {
//               cardElement.style.transform = "translateY(10px)"
//             }
//           }
//         }
//       })
//     }
//   }

//   // Function to handle drag leave
//   const handleDragLeave = () => {
//     setDragOverCardId(null)
//     setDragOverPosition(null)

//     // Reset transformations for all cards
//     const cards = document.querySelectorAll(".draggable-card")
//     cards.forEach((card) => {
//       const cardElement = card as HTMLElement
//       cardElement.style.transform = "translateY(0)"
//     })
//   }

//   // Function to handle drop
//   const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
//     e.preventDefault()

//     const cardId = e.dataTransfer.getData("cardId")
//     const sourceColumnId = e.dataTransfer.getData("sourceColumnId")
//     // const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))

//     // Move the card from source column to target column
//     setColumns((prevColumns) => {
//       const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

//       // Find the source and target columns
//       const sourceColumnIndex = newColumns.findIndex((col) => col.id === sourceColumnId)
//       const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)

//       if (sourceColumnIndex === -1 || targetColumnIndex === -1) {
//         return prevColumns
//       }

//       // Find the card in the source column
//       const cardIndex = newColumns[sourceColumnIndex].cards.findIndex((card) => card.id === cardId)

//       if (cardIndex === -1) {
//         return prevColumns
//       }

//       // Remove the card from the source column
//       const [movedCard] = newColumns[sourceColumnIndex].cards.splice(cardIndex, 1)

//       // If we're dropping on a specific card, find its position
//       if (dragOverCardId) {
//         const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex((card) => card.id === dragOverCardId)

//         if (targetCardIndex !== -1) {
//           // Insert before or after the target card based on drop position
//           const insertIndex = dragOverPosition === "top" ? targetCardIndex : targetCardIndex + 1
//           newColumns[targetColumnIndex].cards.splice(insertIndex, 0, movedCard)
//         } else {
//           // Fallback: add to the end of the column
//           newColumns[targetColumnIndex].cards.push(movedCard)
//         }
//       } else {
//         // If not dropping on a specific card, add to the end of the column
//         newColumns[targetColumnIndex].cards.push(movedCard)
//       }

//       return newColumns
//     })

//     // Reset drag states
//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   // Function to handle drag end
//   const handleDragEnd = () => {
//     // Reset opacity and transformations for all cards
//     const cards = document.querySelectorAll(".draggable-card")
//     cards.forEach((card) => {
//       const cardElement = card as HTMLElement
//       cardElement.style.opacity = "1"
//       cardElement.style.transform = "translateY(0)"
//       cardElement.classList.remove("dragging")
//     })

//     // Reset drag states
//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   const handleTouchStart = (e: React.TouchEvent, cardId: string, columnId: string, index: number) => {
//     const touch = e.touches[0]
//     const card = e.currentTarget as HTMLElement
//     const rect = card.getBoundingClientRect()

//     // Store the offset of the touch within the card
//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top,
//     })

//     // Store source column and index for later use
//     setTouchSourceColumnId(columnId)
//     setTouchSourceIndex(index)

//     // Reset touch move counter
//     touchMoveCountRef.current = 0

//     // Set a timeout to start dragging after a short hold
//     touchTimeoutRef.current = setTimeout(() => {
//       setTouchDragging(true)
//       setDraggedCard({ cardId, columnId, index })
//       setTouchCard(card)

//       // Create a clone of the card for dragging
//       const clone = card.cloneNode(true) as HTMLElement
//       clone.classList.add("touch-dragging")
//       clone.style.width = `${rect.width}px`
//       clone.style.left = `${touch.clientX - touchOffset.x}px`
//       clone.style.top = `${touch.clientY - touchOffset.y}px`
//       document.body.appendChild(clone)
//       setTouchCardClone(clone)

//       // Add visual feedback to the original card
//       card.style.opacity = "0.4"
//     }, 200) // 200ms hold to start dragging
//   }

//   const handleTouchMove = (e: React.TouchEvent) => {
//     // Increment the move counter
//     touchMoveCountRef.current += 1

//     // If we've moved significantly before the drag starts, cancel the timeout
//     if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//       return
//     }

//     if (!touchDragging || !touchCardClone) return

//     // Prevent scrolling when dragging
//     e.preventDefault()

//     const touch = e.touches[0]
//     // setTouchPosition({
//     //   x: touch.clientX,
//     //   y: touch.clientY,
//     // })

//     // Move the clone with the touch
//     touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
//     touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

//     // Find the element under the touch point (excluding the clone)
//     const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)

//     // Find if we're over a card or column
//     let cardElement = null
//     let columnElement = null

//     for (const element of elementsUnderTouch) {
//       // Check for draggable card
//       if (element.classList.contains("draggable-card") && element !== touchCard) {
//         cardElement = element as HTMLElement
//         break
//       }

//       // Check for column
//       if (element.hasAttribute("data-column-id")) {
//         columnElement = element as HTMLElement
//         break
//       }
//     }

//     // If we didn't find a column directly, look for a parent column
//     if (!columnElement && cardElement) {
//       const closestColumn = cardElement.closest("[data-column-id]") as HTMLElement
//       if (closestColumn) {
//         columnElement = closestColumn
//       }
//     }

//     // Reset all states first
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//     setDragOverColumn(null)

//     // Remove highlight from all columns
//     document.querySelectorAll("[data-column-id]").forEach((col) => {
//       col.classList.remove("column-highlight")
//     })

//     // If over a card, determine position
//     if (cardElement) {
//       const cardId = cardElement.id.replace("card-", "")
//       const rect = cardElement.getBoundingClientRect()
//       const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"

//       setDragOverCardId(cardId)
//       setDragOverPosition(position)

//       // Find the column this card belongs to
//       const column = cardElement.closest("[data-column-id]") as HTMLElement
//       if (column) {
//         const columnId = column.getAttribute("data-column-id")
//         setDragOverColumn(columnId)
//         column.classList.add("column-highlight")
//       }
//     }
//     // If over a column but not a card
//     else if (columnElement) {
//       const columnId = columnElement.getAttribute("data-column-id")
//       setDragOverColumn(columnId)
//       columnElement.classList.add("column-highlight")
//     }
//   }

//   const handleTouchEnd = () => {
//     // Clear the timeout if touch ends before dragging starts
//     if (touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//     }

//     if (!touchDragging) return

//     // Handle the drop if we have a target column
//     if (dragOverColumn) {
//       const targetColumnId = dragOverColumn

//       // Move the card in the state
//       setColumns((prevColumns) => {
//         const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

//         // Find the source and target columns
//         const sourceColumnIndex = newColumns.findIndex((col) => col.id === touchSourceColumnId)
//         const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)

//         if (sourceColumnIndex === -1 || targetColumnIndex === -1 || touchSourceIndex === null) {
//           return prevColumns
//         }

//         // Find the card in the source column
//         const cardIndex = touchSourceIndex
//         if (cardIndex < 0 || cardIndex >= newColumns[sourceColumnIndex].cards.length) {
//           return prevColumns
//         }

//         // Remove the card from the source column
//         const [movedCard] = newColumns[sourceColumnIndex].cards.splice(cardIndex, 1)

//         // If we're dropping on a specific card, find its position
//         if (dragOverCardId) {
//           const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex((card) => card.id === dragOverCardId)

//           if (targetCardIndex !== -1) {
//             // Insert before or after the target card based on drop position
//             const insertIndex = dragOverPosition === "top" ? targetCardIndex : targetCardIndex + 1
//             newColumns[targetColumnIndex].cards.splice(insertIndex, 0, movedCard)
//           } else {
//             // Fallback: add to the end of the column
//             newColumns[targetColumnIndex].cards.push(movedCard)
//           }
//         } else {
//           // If not dropping on a specific card, add to the end of the column
//           newColumns[targetColumnIndex].cards.push(movedCard)
//         }

//         return newColumns
//       })
//     }

//     // Clean up
//     if (touchCard) {
//       touchCard.style.opacity = "1"
//     }

//     // Safely remove the clone if it exists and is a child of document.body
//     if (touchCardClone && document.body.contains(touchCardClone)) {
//       document.body.removeChild(touchCardClone)
//       setTouchCardClone(null)
//     }

//     // Remove highlight from all columns
//     document.querySelectorAll("[data-column-id]").forEach((col) => {
//       col.classList.remove("column-highlight")
//     })

//     // Reset all states
//     setTouchDragging(false)
//     setTouchCard(null)
//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//     setTouchSourceColumnId(null)
//     setTouchSourceIndex(null)

//     // Reset transformations for all cards
//     const cards = document.querySelectorAll(".draggable-card")
//     cards.forEach((card) => {
//       const cardElement = card as HTMLElement
//       cardElement.style.transform = "translateY(0)"
//       cardElement.classList.remove("dragging")
//     })
//   }

//   const openAddDialog = (columnId: string) => {
//     setActiveColumnId(columnId)
//     setIsDialogOpen(true)
//   }

//   const handleInputChange = (field: string, value: string) => {
//     setNewProduct((prev) => {
//       // Handle nested properties
//       if (field.includes(".")) {
//         const [parent, child] = field.split(".")

//         if (parent === "accountable") {
//           return {
//             ...prev,
//             accountable: {
//               ...prev.accountable,
//               [child]: value,
//             },
//           }
//         } else if (parent === "reference2") {
//           return {
//             ...prev,
//             reference2: {
//               ...prev.reference2,
//               [child]: value,
//             },
//           }
//         } else if (parent === "type") {
//           return {
//             ...prev,
//             type: {
//               ...prev.type,
//               [child]: value,
//             },
//           }
//         }
//         // Default case for other nested properties
//         return prev
//       } else {
//         // For top-level properties
//         return {
//           ...prev,
//           [field]: value,
//         }
//       }
//     })
//   }

//   // Completely new approach to add a product
//   const addNewProduct = (e: React.MouseEvent) => {
//     e.preventDefault()
//     e.stopPropagation()

//     // If already submitting or no active column, exit early
//     if (isSubmitting || !activeColumnId) return

//     // Set UI state to submitting
//     setIsSubmitting(true)

//     // Create a unique ID
//     const uniqueId = `card-${Date.now()}`

//     // Check if we've already added this card (to prevent duplicates)
//     if (lastAddedCardIdRef.current === uniqueId) {
//       console.log("Preventing duplicate card creation")

//       // Reset submission state
//       setIsSubmitting(false)

//       // Close the dialog and reset active column
//       setIsDialogOpen(false)
//       setActiveColumnId(null)

//       return
//     }

//     // Store this ID as the last added card
//     lastAddedCardIdRef.current = uniqueId

//     // Create a new card
//     const newCard: CardType = {
//       id: uniqueId,
//       name: newProduct.name || "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//       accountable: {
//         name: newProduct.accountable.name || "New User",
//         company: "Ocean Electronic",
//         avatar: "https://avatar.iran.liara.run/public/33",
//       },
//       reference1: newProduct.reference1 || "RHB2412NL",
//       reference2: newProduct.reference2.code || "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//       status: newProduct.type.status,
//     }

//     // Create a local copy of the column ID to use in the state update
//     const targetColumnId = activeColumnId

//     // Update the columns state with the new card
//     setColumns((prevColumns) => {
//       // First, check if we already have a card with this ID to prevent duplicates
//       const columnWithCard = prevColumns.find((col) => col.cards.some((card) => card.id === uniqueId))

//       if (columnWithCard) {
//         console.log("Card already exists, preventing duplicate")
//         return prevColumns
//       }

//       // If the card doesn't exist, add it
//       return prevColumns.map((column) => {
//         if (column.id === targetColumnId) {
//           return {
//             ...column,
//             cards: [...column.cards, newCard],
//           }
//         }
//         return column
//       })
//     })

//     // Reset form
//     setNewProduct({
//       name: "",
//       country: "",
//       brand: "",
//       originalSamples: "Yes",
//       retailOrOnline: "Online",
//       accountable: {
//         name: "",
//         company: "Ocean Electronic",
//         avatar: "https://avatar.iran.liara.run/public/33",
//       },
//       type: {
//         status: "InProgress",
//       },
//       reference1: "",
//       reference2: {
//         code: "",
//         etd: "",
//       },
//     })

//     // Close the dialog and reset active column
//     setIsDialogOpen(false)
//     setActiveColumnId(null)

//     // Reset submission state
//     setIsSubmitting(false)
//   }

//   return (
//     <div className="bg-blue-50 rounded-md p-4 min-h-screen relative">
//       <style jsx>{dragStyles}</style>
//       {/* Scrollable container */}
//       <div ref={scrollContainerRef} className="flex overflow-x-auto pb-4 gap-4">
//         {columns.map((column) => (
//           <div
//             key={column.id}
//             data-column-id={column.id}
//             className={`flex-shrink-0 w-[300px] ${dragOverColumn === column.id ? "column-highlight" : ""}`}
//             onDragOver={(e) => handleDragOver(e, column.id)}
//             onDrop={(e) => handleDrop(e, column.id)}
//           >
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-1 mr-4">
//                 <span className="text-sm font-medium">{column.title}</span>
//                 <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">
//                   {column.cards.length}
//                 </div>
//                 <div className="ml-auto flex items-center gap-1">
//                   <div className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}>
//                     <Plus />
//                   </div>
//                   <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
//                     <Ellipsis className="h-4 w-4" />
//                   </div>
//                 </div>
//               </div>
//               <div>
//                 <div
//                   className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2" ? "text-white" : "text-blue-950"} font-medium px-4 py-2 rounded-t-3xl`}
//                 >
//                   {column.title}
//                 </div>
//                 <div className="bg-blue-100 px-2 rounded-b-xl py-4 flex flex-col gap-3">
//                   {column.cards.map((card, index) => (
//                     <div
//                       key={card.id}
//                       id={`card-${card.id}`}
//                       className={`mb-3 draggable-card relative transition-all duration-200 ${dragOverCardId === card.id ? "z-10" : ""}`}
//                       draggable
//                       onDragStart={(e) => handleDragStart(e, card.id, column.id, index)}
//                       onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
//                       onDragLeave={handleDragLeave}
//                       onDrop={(e) => handleDrop(e, column.id)}
//                       onDragEnd={handleDragEnd}
//                       onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
//                       onTouchMove={handleTouchMove}
//                       onTouchEnd={handleTouchEnd}
//                     >
//                       {/* Top drop indicator */}
//                       {dragOverCardId === card.id && dragOverPosition === "top" && (
//                         <div className="absolute top-0 left-0 right-0 h-2 bg-blue-500 rounded-full -translate-y-1 z-20 shadow-md"></div>
//                       )}

//                       <Card className={`shadow-sm bg-blue-50 overflow-hidden border-l-[7px] ${column.borderColor}`}>
//                         <CardContent className="p-4 pt-4 relative">
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="absolute top-2 right-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
//                           >
//                             <span className="text-pink-500 text-xs">1</span>
//                           </Button>

//                           <div className="space-y-4 text-xs">
//                             <div>
//                               <div className="font-bold text-gray-800 mb-1">NAME</div>
//                               <div className="text-gray-600 text-xs">{card.name}</div>
//                             </div>

//                             <div>
//                               <div className="font-bold text-gray-800 mb-1">ACCOUNTABLE</div>
//                               <div className="flex items-center gap-2">
//                                 <Avatar className="h-8 w-8">
//                                   <AvatarImage
//                                     src={card.accountable.avatar || "/placeholder.svg"}
//                                     alt={card.accountable.name}
//                                   />
//                                   <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
//                                 </Avatar>
//                                 <div>
//                                   <div className="font-medium">{card.accountable.name}</div>
//                                   <div className="text-gray-500 text-xs">{card.accountable.company}</div>
//                                 </div>
//                               </div>
//                             </div>

//                             <div>
//                               <div className="font-bold text-gray-800 mb-1">REFERENCE 1</div>
//                               <div className="text-gray-600">{card.reference1}</div>
//                             </div>

//                             <div>
//                               <div className="font-bold text-gray-800 mb-1">REFERENCE 2</div>
//                               <div className="text-gray-600">{card.reference2}</div>
//                             </div>

//                             <div className="flex justify-between items-center">
//                               <div>
//                                 <div className="font-bold text-gray-800 mb-1">VERVALDATUM</div>
//                                 <Package2 className="h-5 w-5 text-blue-600" />
//                               </div>
//                               <div>
//                                 <div className="font-bold text-gray-800 mb-1 text-center">TYPE</div>
//                                 <Badge className="bg-gray-200 flex items-center text-xs hover:bg-amber-300 text-amber-800 border-amber-800 rounded-md">
//                                   <Triangle className="w-2 h-2 mr-1 fill-current" />
//                                   {card.status}
//                                 </Badge>
//                               </div>
//                             </div>
//                           </div>
//                         </CardContent>
//                       </Card>

//                       {/* Bottom drop indicator */}
//                       {dragOverCardId === card.id && dragOverPosition === "bottom" && (
//                         <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-500 rounded-full translate-y-1 z-20 shadow-md"></div>
//                       )}
//                     </div>
//                   ))}
//                   <Popover
//                     open={isDialogOpen && activeColumnId === column.id}
//                     onOpenChange={(open) => {
//                       if (!open && !isSubmitting) {
//                         setIsDialogOpen(false)
//                       }
//                     }}
//                   >
//                     <PopoverTrigger asChild>
//                       <Button
//                         onClick={(e) => {
//                           e.preventDefault()
//                           openAddDialog(column.id)
//                         }}
//                         className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2" ? "text-white" : "text-blue-950"} w-full text-xs h-8 rounded-full`}
//                       >
//                         <Plus className="h-4 w-4 mr-1" /> Add New Line
//                       </Button>
//                     </PopoverTrigger>
//                     <PopoverContent
//                       className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
//                       align="start"
//                     >
//                       <div className="flex items-center justify-between p-1 px-4">
//                         <h1>Add New line Information</h1>
//                         <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
//                       </div>
//                       <div className="grid gap-4 px-4 py-4">
//                         <div className="space-y-1">
//                           <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">
//                             Vendor
//                           </Label>
//                           <Select
//                             defaultValue={newProduct.name}
//                             onValueChange={(value) => handleInputChange("name", value)}
//                           >
//                             <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                               <SelectValue placeholder="Select vendor" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value="Guangzhou Textile, Ltd">Guangzhou Textile, Ltd</SelectItem>
//                               <SelectItem value="Shanghai Electronics Co.">Shanghai Electronics Co.</SelectItem>
//                               <SelectItem value="Shenzhen Tech Ltd">Shenzhen Tech Ltd</SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="destinationCountry" className="text-sm font-medium text-[#012F53]">
//                             Destination Country
//                           </Label>
//                           <Select
//                             defaultValue={newProduct.country}
//                             onValueChange={(value) => handleInputChange("country", value)}
//                           >
//                             <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                               <div className="flex items-center gap-2">
//                                 <SelectValue placeholder="Select country" />
//                               </div>
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value="USA">
//                                 <div className="flex items-center gap-2">
//                                   <span>🇺🇸</span>
//                                   <span>United State</span>
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value="Canada">
//                                 <div className="flex items-center gap-2">
//                                   <span>🇨🇦</span>
//                                   <span>Canada</span>
//                                 </div>
//                               </SelectItem>
//                               <SelectItem value="United Kingdom">
//                                 <div className="flex items-center gap-2">
//                                   <span>🇬🇧</span>
//                                   <span>United Kingdom</span>
//                                 </div>
//                               </SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="brand" className="text-sm font-medium text-[#012F53]">
//                             Brand
//                           </Label>
//                           <input
//                             id="brand"
//                             type="text"
//                             value={newProduct.brand}
//                             onChange={(e) => handleInputChange("brand", e.target.value)}
//                             className="w-full rounded-lg border bg-white p-2"
//                             placeholder="Enter Brand"
//                           />
//                         </div>
//                         <div className="grid grid-cols-2 gap-4">
//                           <div className="space-y-1">
//                             <Label htmlFor="originalSamples" className="text-sm font-medium text-[#012F53]">
//                               Original Samples Available
//                             </Label>
//                             <Select
//                               defaultValue={newProduct.originalSamples}
//                               onValueChange={(value) => handleInputChange("originalSamples", value)}
//                             >
//                               <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                 <SelectValue placeholder="Select" />
//                               </SelectTrigger>
//                               <SelectContent>
//                                 <SelectItem value="Yes">Yes</SelectItem>
//                                 <SelectItem value="No">No</SelectItem>
//                               </SelectContent>
//                             </Select>
//                           </div>

//                           <div className="space-y-1">
//                             <Label htmlFor="retailOrOnline" className="text-sm font-medium text-[#012F53]">
//                               Retail or Online
//                             </Label>
//                             <Select
//                               defaultValue={newProduct.retailOrOnline}
//                               onValueChange={(value) => handleInputChange("retailOrOnline", value)}
//                             >
//                               <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                 <SelectValue placeholder="Select" />
//                               </SelectTrigger>
//                               <SelectContent>
//                                 <SelectItem value="Online">Online</SelectItem>
//                                 <SelectItem value="Retail">Retail</SelectItem>
//                                 <SelectItem value="Both">Both</SelectItem>
//                               </SelectContent>
//                             </Select>
//                           </div>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="accountable" className="text-sm font-medium text-[#012F53]">
//                             Accountable
//                           </Label>
//                           <input
//                             id="accountable"
//                             type="text"
//                             value={newProduct.accountable.name}
//                             onChange={(e) => handleInputChange("accountable.name", e.target.value)}
//                             className="w-full rounded-lg border bg-white p-2"
//                             placeholder="Person Name"
//                           />
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
//                             Status
//                           </Label>
//                           <Select
//                             defaultValue={newProduct.type.status}
//                             onValueChange={(value) => handleInputChange("type.status", value)}
//                           >
//                             <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                               <SelectValue placeholder="Select Status" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value="InProgress">InProgress</SelectItem>
//                               <SelectItem value="Pending">Pending</SelectItem>
//                               <SelectItem value="Completed">Completed</SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="reference1" className="text-right text-[#012F53]">
//                             Reference 1
//                           </Label>
//                           <div className="col-span-3">
//                             <input
//                               id="reference1"
//                               type="text"
//                               value={newProduct.reference1}
//                               onChange={(e) => handleInputChange("reference1", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Reference 1"
//                             />
//                           </div>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="reference2" className="text-right text-[#012F53]">
//                             Reference 2
//                           </Label>
//                           <div className="col-span-3">
//                             <input
//                               id="reference2"
//                               type="text"
//                               value={newProduct.reference2.code}
//                               onChange={(e) => handleInputChange("reference2.code", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Reference 2"
//                             />
//                           </div>
//                         </div>
//                         <div className="space-y-1">
//                           <Label htmlFor="etd" className="text-right text-[#012F53]">
//                             Deadline
//                           </Label>
//                           <div className="col-span-3">
//                             <input
//                               id="etd"
//                               type="text"
//                               value={newProduct.reference2.etd}
//                               onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Deadline"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                       <div className="flex justify-end">
//                         <div className="rounded-full bg-white p-1">
//                           <Button
//                             variant="outline"
//                             className="rounded-full border-none"
//                             onClick={() => setIsDialogOpen(false)}
//                             disabled={isSubmitting}
//                           >
//                             Cancel
//                           </Button>
//                           <Button className="rounded-full" disabled={isSubmitting} onClick={addNewProduct}>
//                             {isSubmitting ? "Saving..." : "Save Changes"}
//                           </Button>
//                         </div>
//                       </div>
//                     </PopoverContent>
//                   </Popover>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

//above code is without edit popover

"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Ellipsis, Package2, Plus, Triangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect, useRef, useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
import MenuPopover from "../MenuPopover"

const dragStyles = `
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

  .card-active .text-gray-500 {
    color: rgba(255, 255, 255, 0.7) !important;
  }
`

// Define the card type for TypeScript
type CardType = {
  id: string
  name: string
  accountable: {
    name: string
    company: string
    avatar: string
  }
  reference1: string
  reference2: string
  status: string
  isActive?: boolean
}

// Define the column type
type ColumnType = {
  id: string
  title: string
  headerColor: string
  borderColor: string
  cardColor: string
  iconColor: string
  cards: CardType[]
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

export default function ProductGridView() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const lastAddedCardIdRef = useRef<string | null>(null)

  // Initial columns data with unique IDs for each column and card
  const initialColumns: ColumnType[] = [
    {
      id: "legenda",
      title: "Legenda",
      headerColor: "itemGridPending",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-red-50",
      iconColor: "bg-red-800",
      cards: [
        {
          id: "card1",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/33",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card2",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/34",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card3",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/35",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority1",
      title: "Priority 1",
      headerColor: "itemGridUnderApproval",
      borderColor: "border-l-[#928CEA]",
      cardColor: "bg-violet-50",
      iconColor: "bg-purple-800",
      cards: [
        {
          id: "card4",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/36",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card5",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/37",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority2",
      title: "Priority 2",
      headerColor: "itemGridProcessed",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-amber-50",
      iconColor: "bg-orange-800",
      cards: [
        {
          id: "card6",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/38",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card7",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/39",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority3",
      title: "Priority 3",
      headerColor: "productPriority3",
      borderColor: "border-l-[#BFD8DE]",
      cardColor: "bg-teal-50",
      iconColor: "bg-blue-800",
      cards: [
        {
          id: "card8",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/26",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority4",
      title: "Priority 4",
      headerColor: "productPriority3",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-cyan-50",
      iconColor: "bg-blue-800",
      cards: [
        {
          id: "card9",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/27",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority5",
      title: "Priority 5",
      headerColor: "productPriority5",
      borderColor: "border-l-[#928CEA]",
      cardColor: "bg-green-50",
      iconColor: "bg-green-800",
      cards: [
        {
          id: "card10",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/28",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card16",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/29",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "priority6",
      title: "Priority 6",
      headerColor: "productPriority6",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-blue-50",
      iconColor: "bg-blue-800",
      cards: [
        {
          id: "card11",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/30",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card15",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/31",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
    {
      id: "workedOut",
      title: "Worked out but Prices",
      headerColor: "productWorkOut",
      borderColor: "border-l-[#BFD8DE]",
      cardColor: "bg-pink-50",
      iconColor: "bg-purple-500",
      cards: [
        {
          id: "card12",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/32",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card13",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/33",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
        {
          id: "card14",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Lisa Carolos",
            company: "Ocean Electronic",
            avatar: "https://avatar.iran.liara.run/public/34",
          },
          reference1: "RHB2412NL",
          reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
          status: "InProgress",
          isActive: false,
        },
      ],
    },
  ]

  // State to track columns and their cards
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string; index: number } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Modal states for task detail
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const [newProduct, setNewProduct] = useState({
    name: "",
    country: "",
    brand: "",
    originalSamples: "Yes",
    retailOrOnline: "Online",
    accountable: {
      name: "",
      company: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/33",
    },
    type: {
      status: "InProgress",
    },
    reference1: "",
    reference2: {
      code: "",
      etd: "",
    },
  })

  useEffect(() => {
    // Clean up any cloned elements when component unmounts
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

  // Convert CardType to Task for modal compatibility
  const convertCardToTask = (card: CardType, columnId: string): Task => {
    return {
      id: card.id,
      title: card.name,
      description: card.name,
      column: columnId,
      content: card.name,
      assignee: {
        avatar: card.accountable.avatar,
        name: card.accountable.name,
        initials: card.accountable.name
          .split(" ")
          .map((n) => n[0])
          .join(""),
      },
      commentCount: 0,
      filters: [],
      projects: [card.accountable.company],
      status: card.status,
      comments: [],
      isActive: card.isActive,
    }
  }

  // Handle double click to set active card and open modal
  const handleDoubleClick = (cardId: string) => {
    // Find the card and column
    let foundCard: CardType | null = null
    let foundColumnId: string | null = null

    for (const column of columns) {
      const card = column.cards.find((c) => c.id === cardId)
      if (card) {
        foundCard = card
        foundColumnId = column.id
        break
      }
    }

    if (!foundCard || !foundColumnId) return

    // Update all cards to set only this one as active
    const updatedColumns = columns.map((column) => ({
      ...column,
      cards: column.cards.map((card) => ({
        ...card,
        isActive: card.id === cardId,
      })),
    }))

    setColumns(updatedColumns)

    // Convert card to task format and open modal
    const taskForModal = convertCardToTask({ ...foundCard, isActive: true }, foundColumnId)
    setSelectedTask(taskForModal)
    setIsModalOpen(true)
  }

  // Handle task update from modal
  const handleTaskUpdate = (updatedTask: Task) => {
    // Update the card in the columns
    const updatedColumns = columns.map((column) => ({
      ...column,
      cards: column.cards.map((card) => {
        if (card.id === updatedTask.id) {
          return {
            ...card,
            name: updatedTask.title || card.name,
            accountable: {
              ...card.accountable,
              name: updatedTask.assignee?.name || card.accountable.name,
              avatar: updatedTask.assignee?.avatar || card.accountable.avatar,
            },
            status: updatedTask.status || card.status,
            isActive: updatedTask.isActive || false,
          }
        }
        return card
      }),
    }))

    setColumns(updatedColumns)

    // Update selected task
    if (selectedTask && selectedTask.id === updatedTask.id) {
      setSelectedTask(updatedTask)
    }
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
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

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
        const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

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

  const openAddDialog = (columnId: string) => {
    setActiveColumnId(columnId)
    setIsDialogOpen(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setNewProduct((prev) => {
      // Handle nested properties
      if (field.includes(".")) {
        const [parent, child] = field.split(".")

        if (parent === "accountable") {
          return {
            ...prev,
            accountable: {
              ...prev.accountable,
              [child]: value,
            },
          }
        } else if (parent === "reference2") {
          return {
            ...prev,
            reference2: {
              ...prev.reference2,
              [child]: value,
            },
          }
        } else if (parent === "type") {
          return {
            ...prev,
            type: {
              ...prev.type,
              [child]: value,
            },
          }
        }
        // Default case for other nested properties
        return prev
      } else {
        // For top-level properties
        return {
          ...prev,
          [field]: value,
        }
      }
    })
  }

  // Completely new approach to add a product
  const addNewProduct = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // If already submitting or no active column, exit early
    if (isSubmitting || !activeColumnId) return

    // Set UI state to submitting
    setIsSubmitting(true)

    // Create a unique ID
    const uniqueId = `card-${Date.now()}`

    // Check if we've already added this card (to prevent duplicates)
    if (lastAddedCardIdRef.current === uniqueId) {
      console.log("Preventing duplicate card creation")

      // Reset submission state
      setIsSubmitting(false)

      // Close the dialog and reset active column
      setIsDialogOpen(false)
      setActiveColumnId(null)

      return
    }

    // Store this ID as the last added card
    lastAddedCardIdRef.current = uniqueId

    // Create a new card
    const newCard: CardType = {
      id: uniqueId,
      name: newProduct.name || "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
      accountable: {
        name: newProduct.accountable.name || "New User",
        company: "Ocean Electronic",
        avatar: "https://avatar.iran.liara.run/public/33",
      },
      reference1: newProduct.reference1 || "RHB2412NL",
      reference2: newProduct.reference2.code || "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
      status: newProduct.type.status,
      isActive: false,
    }

    // Create a local copy of the column ID to use in the state update
    const targetColumnId = activeColumnId

    // Update the columns state with the new card
    setColumns((prevColumns) => {
      // First, check if we already have a card with this ID to prevent duplicates
      const columnWithCard = prevColumns.find((col) => col.cards.some((card) => card.id === uniqueId))

      if (columnWithCard) {
        console.log("Card already exists, preventing duplicate")
        return prevColumns
      }

      // If the card doesn't exist, add it
      return prevColumns.map((column) => {
        if (column.id === targetColumnId) {
          return {
            ...column,
            cards: [...column.cards, newCard],
          }
        }
        return column
      })
    })

    // Reset form
    setNewProduct({
      name: "",
      country: "",
      brand: "",
      originalSamples: "Yes",
      retailOrOnline: "Online",
      accountable: {
        name: "",
        company: "Ocean Electronic",
        avatar: "https://avatar.iran.liara.run/public/33",
      },
      type: {
        status: "InProgress",
      },
      reference1: "",
      reference2: {
        code: "",
        etd: "",
      },
    })

    // Close the dialog and reset active column
    setIsDialogOpen(false)
    setActiveColumnId(null)

    // Reset submission state
    setIsSubmitting(false)
  }

  return (
    <div className="bg-blue-50 rounded-md p-4 min-h-screen relative">
      <style jsx>{dragStyles}</style>
      {/* Scrollable container */}
      <div ref={scrollContainerRef} className="flex overflow-x-auto pb-4 gap-4">
        {columns.map((column) => (
          <div
            key={column.id}
            data-column-id={column.id}
            className={`flex-shrink-0 w-[300px] ${dragOverColumn === column.id ? "column-highlight" : ""}`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-1 mr-4">
                <span className="text-sm font-medium">{column.title}</span>
                <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">
                  {column.cards.length}
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <div className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}>
                    <Plus />
                  </div>
                  <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
                    <MenuPopover trigger={
                      <Ellipsis className="h-4 w-4" />
                    }/>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2" ? "text-white" : "text-blue-950"} font-medium px-4 py-2 rounded-t-3xl`}
                >
                  {column.title}
                </div>
                <div className="bg-blue-100 px-2 rounded-b-xl py-4 flex flex-col gap-3">
                  {column.cards.map((card, index) => (
                    <div
                      key={card.id}
                      id={`card-${card.id}`}
                      className={`mb-3 draggable-card relative transition-all duration-200 cursor-pointer ${dragOverCardId === card.id ? "z-10" : ""}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id, column.id, index)}
                      onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, column.id)}
                      onDragEnd={handleDragEnd}
                      onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      onDoubleClick={() => handleDoubleClick(card.id)}
                    >
                      {/* Top drop indicator */}
                      {dragOverCardId === card.id && dragOverPosition === "top" && (
                        <div className="absolute top-0 left-0 right-0 h-2 bg-blue-500 rounded-full -translate-y-1 z-20 shadow-md"></div>
                      )}

                      <Card
                        className={`shadow-sm overflow-hidden border-l-[7px] ${column.borderColor} ${card.isActive ? "card-active" : "bg-blue-50"}`}
                      >
                        <CardContent className="p-4 pt-4 relative">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
                          >
                            <span className="text-pink-500 text-xs">1</span>
                          </Button>

                          <div className="space-y-4 text-xs">
                            <div>
                              <div className={`font-bold mb-1 ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                NAME
                              </div>
                              <div className={`text-xs ${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                {card.name}
                              </div>
                            </div>

                            <div>
                              <div className={`font-bold mb-1 ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                ACCOUNTABLE
                              </div>
                              <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={card.accountable.avatar || "/placeholder.svg"}
                                    alt={card.accountable.name}
                                  />
                                  <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className={`font-medium ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                    {card.accountable.name}
                                  </div>
                                  <div className={`text-xs ${card.isActive ? "text-gray-300" : "text-gray-500"}`}>
                                    {card.accountable.company}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className={`font-bold mb-1 ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                REFERENCE 1
                              </div>
                              <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                {card.reference1}
                              </div>
                            </div>

                            <div>
                              <div className={`font-bold mb-1 ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                REFERENCE 2
                              </div>
                              <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                {card.reference2}
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <div>
                                <div className={`font-bold mb-1 ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                  VERVALDATUM
                                </div>
                                <Package2 className={`h-5 w-5 ${card.isActive ? "text-white" : "text-blue-600"}`} />
                              </div>
                              <div>
                                <div
                                  className={`font-bold mb-1 text-center ${card.isActive ? "text-white" : "text-gray-800"}`}
                                >
                                  TYPE
                                </div>
                                <Badge
                                  className={`flex items-center text-xs hover:bg-amber-300 text-amber-800 border-amber-800 rounded-md ${card.isActive ? "bg-gray-200 text-gray-900" : "bg-gray-200"}`}
                                >
                                  <Triangle className="w-2 h-2 mr-1 fill-current" />
                                  {card.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Bottom drop indicator */}
                      {dragOverCardId === card.id && dragOverPosition === "bottom" && (
                        <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-500 rounded-full translate-y-1 z-20 shadow-md"></div>
                      )}
                    </div>
                  ))}
                  <Popover
                    open={isDialogOpen && activeColumnId === column.id}
                    onOpenChange={(open) => {
                      if (!open && !isSubmitting) {
                        setIsDialogOpen(false)
                      }
                    }}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        onClick={(e) => {
                          e.preventDefault()
                          openAddDialog(column.id)
                        }}
                        className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2" ? "text-white" : "text-blue-950"} w-full text-xs h-8 rounded-full`}
                      >
                        <Plus className="h-4 w-4 mr-1" /> Add New Line
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                      align="start"
                    >
                      <div className="flex items-center justify-between p-1 px-4">
                        <h1>Add New line Information</h1>
                        <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
                      </div>
                      <div className="grid gap-4 px-4 py-4">
                        <div className="space-y-1">
                          <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">
                            Vendor
                          </Label>
                          <Select
                            defaultValue={newProduct.name}
                            onValueChange={(value) => handleInputChange("name", value)}
                          >
                            <SelectTrigger className="profileSettingBtn w-full rounded-full">
                              <SelectValue placeholder="Select vendor" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Guangzhou Textile, Ltd">Guangzhou Textile, Ltd</SelectItem>
                              <SelectItem value="Shanghai Electronics Co.">Shanghai Electronics Co.</SelectItem>
                              <SelectItem value="Shenzhen Tech Ltd">Shenzhen Tech Ltd</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="destinationCountry" className="text-sm font-medium text-[#012F53]">
                            Destination Country
                          </Label>
                          <Select
                            defaultValue={newProduct.country}
                            onValueChange={(value) => handleInputChange("country", value)}
                          >
                            <SelectTrigger className="profileSettingBtn w-full rounded-full">
                              <div className="flex items-center gap-2">
                                <SelectValue placeholder="Select country" />
                              </div>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="USA">
                                <div className="flex items-center gap-2">
                                  <span>🇺🇸</span>
                                  <span>United State</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="Canada">
                                <div className="flex items-center gap-2">
                                  <span>🇨🇦</span>
                                  <span>Canada</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="United Kingdom">
                                <div className="flex items-center gap-2">
                                  <span>🇬🇧</span>
                                  <span>United Kingdom</span>
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="brand" className="text-sm font-medium text-[#012F53]">
                            Brand
                          </Label>
                          <input
                            id="brand"
                            type="text"
                            value={newProduct.brand}
                            onChange={(e) => handleInputChange("brand", e.target.value)}
                            className="w-full rounded-lg border bg-white p-2"
                            placeholder="Enter Brand"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <Label htmlFor="originalSamples" className="text-sm font-medium text-[#012F53]">
                              Original Samples Available
                            </Label>
                            <Select
                              defaultValue={newProduct.originalSamples}
                              onValueChange={(value) => handleInputChange("originalSamples", value)}
                            >
                              <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Yes">Yes</SelectItem>
                                <SelectItem value="No">No</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-1">
                            <Label htmlFor="retailOrOnline" className="text-sm font-medium text-[#012F53]">
                              Retail or Online
                            </Label>
                            <Select
                              defaultValue={newProduct.retailOrOnline}
                              onValueChange={(value) => handleInputChange("retailOrOnline", value)}
                            >
                              <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Online">Online</SelectItem>
                                <SelectItem value="Retail">Retail</SelectItem>
                                <SelectItem value="Both">Both</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="accountable" className="text-sm font-medium text-[#012F53]">
                            Accountable
                          </Label>
                          <input
                            id="accountable"
                            type="text"
                            value={newProduct.accountable.name}
                            onChange={(e) => handleInputChange("accountable.name", e.target.value)}
                            className="w-full rounded-lg border bg-white p-2"
                            placeholder="Person Name"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                            Status
                          </Label>
                          <Select
                            defaultValue={newProduct.type.status}
                            onValueChange={(value) => handleInputChange("type.status", value)}
                          >
                            <SelectTrigger className="profileSettingBtn w-full rounded-full">
                              <SelectValue placeholder="Select Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="InProgress">InProgress</SelectItem>
                              <SelectItem value="Pending">Pending</SelectItem>
                              <SelectItem value="Completed">Completed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="reference1" className="text-right text-[#012F53]">
                            Reference 1
                          </Label>
                          <div className="col-span-3">
                            <input
                              id="reference1"
                              type="text"
                              value={newProduct.reference1}
                              onChange={(e) => handleInputChange("reference1", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Reference 1"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="reference2" className="text-right text-[#012F53]">
                            Reference 2
                          </Label>
                          <div className="col-span-3">
                            <input
                              id="reference2"
                              type="text"
                              value={newProduct.reference2.code}
                              onChange={(e) => handleInputChange("reference2.code", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Reference 2"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="etd" className="text-right text-[#012F53]">
                            Deadline
                          </Label>
                          <div className="col-span-3">
                            <input
                              id="etd"
                              type="text"
                              value={newProduct.reference2.etd}
                              onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Deadline"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div className="rounded-full bg-white p-1">
                          <Button
                            variant="outline"
                            className="rounded-full border-none"
                            onClick={() => setIsDialogOpen(false)}
                            disabled={isSubmitting}
                          >
                            Cancel
                          </Button>
                          <Button className="rounded-full" disabled={isSubmitting} onClick={addNewProduct}>
                            {isSubmitting ? "Saving..." : "Save Changes"}
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </div>
        ))}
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
