// 'use client'

// import type React from 'react'

// import { Card, CardContent } from '@/components/ui/card'
// import { Badge } from '@/components/ui/badge'
// import { Ellipsis, Plus, Triangle, Upload } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import { useEffect, useRef, useState } from 'react'
// import Image from 'next/image'
// import LinkSvg from '@/assets/productDevelopment/Link.svg'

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
//   reference3: string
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

// export default function SamplingGridView() {
//   const scrollContainerRef = useRef<HTMLDivElement>(null)

//   // Initial columns data with unique IDs for each column and card
//   const initialColumns: ColumnType[] = [
//     {
//       id: 'legenda',
//       title: 'Legenda',
//       headerColor: 'itemGridPending',
//       borderColor: 'border-l-[#FFC7C9]',
//       cardColor: 'bg-red-50',
//       iconColor: 'bg-red-800',
//       cards: [
//         {
//           id: 'card1',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/33'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card2',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/34'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card3',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/35'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority1',
//       title: 'Priority 1',
//       headerColor: 'itemGridUnderApproval',
//       borderColor: 'border-l-[#928CEA]',
//       cardColor: 'bg-violet-50',
//       iconColor: 'bg-purple-800',
//       cards: [
//         {
//           id: 'card4',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/36'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card5',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/37'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority2',
//       title: 'Priority 2',
//       headerColor: 'itemGridProcessed',
//       borderColor: 'border-l-[#FFC7C9]',
//       cardColor: 'bg-amber-50',
//       iconColor: 'bg-orange-800',
//       cards: [
//         {
//           id: 'card6',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/38'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card7',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/39'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority3',
//       title: 'Priority 3',
//       headerColor: 'productPriority3',
//       borderColor: 'border-l-[#BFD8DE]',
//       cardColor: 'bg-teal-50',
//       iconColor: 'bg-blue-800',
//       cards: [
//         {
//           id: 'card8',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/26'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority4',
//       title: 'Priority 4',
//       headerColor: 'productPriority3',
//       borderColor: 'border-l-[#FFC7C9]',
//       cardColor: 'bg-cyan-50',
//       iconColor: 'bg-blue-800',
//       cards: [
//         {
//           id: 'card9',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/27'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority5',
//       title: 'Priority 5',
//       headerColor: 'productPriority5',
//       borderColor: 'border-l-[#928CEA]',
//       cardColor: 'bg-green-50',
//       iconColor: 'bg-green-800',
//       cards: [
//         {
//           id: 'card10',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/28'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card16',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/29'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'priority6',
//       title: 'Priority 6',
//       headerColor: 'productPriority6',
//       borderColor: 'border-l-[#FFC7C9]',
//       cardColor: 'bg-blue-50',
//       iconColor: 'bg-blue-800',
//       cards: [
//         {
//           id: 'card11',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/30'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card15',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/31'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     },
//     {
//       id: 'workedOut',
//       title: 'Worked out but Prices',
//       headerColor: 'productWorkOut',
//       borderColor: 'border-l-[#BFD8DE]',
//       cardColor: 'bg-pink-50',
//       iconColor: 'bg-purple-500',
//       cards: [
//         {
//           id: 'card12',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/32'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card13',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/33'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         },
//         {
//           id: 'card14',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'Ocean Electronic',
//             avatar: 'https://avatar.iran.liara.run/public/34'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'ETD 30-05-2024 NAC',
//           reference3: '92072 XPR-0108-0063',
//           status: 'InProgress'
//         }
//       ]
//     }
//   ]

//   // State to track columns and their cards
//   const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
//   const [draggedCard, setDraggedCard] = useState<{
//     cardId: string
//     columnId: string
//     index: number
//   } | null>(null)
//   const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
//   const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
//   const [dragOverPosition, setDragOverPosition] = useState<
//     'top' | 'bottom' | null
//   >(null)

//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
//   const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
//   const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(
//     null
//   )
//   const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
//   const touchMoveCountRef = useRef<number>(0)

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
//   const handleDragStart = (
//     e: React.DragEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => {
//     // Set the data to be transferred
//     e.dataTransfer.setData('cardId', cardId)
//     e.dataTransfer.setData('sourceColumnId', columnId)
//     e.dataTransfer.setData('sourceIndex', index.toString())

//     // Set the drag effect
//     e.dataTransfer.effectAllowed = 'move'

//     // Update state to track which card is being dragged
//     setDraggedCard({ cardId, columnId, index })

//     // Set a timeout to add a class to the dragged element for visual feedback
//     setTimeout(() => {
//       const element = document.getElementById(`card-${cardId}`)
//       if (element) {
//         element.style.opacity = '0.8'
//         element.classList.add('dragging')
//       }
//     }, 0)
//   }

//   // Function to handle drag over a column
//   const handleDragOver = (e: React.DragEvent, columnId: string) => {
//     e.preventDefault()
//     setDragOverColumn(columnId)
//   }

//   // Function to handle drag over a card
//   const handleDragOverCard = (
//     e: React.DragEvent,
//     cardId: string,
//     columnId: string
//   ) => {
//     e.preventDefault()
//     if (draggedCard?.cardId === cardId) return

//     setDragOverCardId(cardId)

//     // Determine if we're dragging over the top or bottom half of the card
//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? 'top' : 'bottom'
//     setDragOverPosition(position)

//     // Find all cards in the column and adjust their positions
//     const column = document.querySelector(`[data-column-id="${columnId}"]`)
//     if (column) {
//       const cards = column.querySelectorAll('.draggable-card')
//       cards.forEach(card => {
//         const cardElement = card as HTMLElement
//         const cardId = cardElement.id.replace('card-', '')

//         if (draggedCard && cardId !== draggedCard.cardId) {
//           // Reset any previous transformations
//           cardElement.style.transform = 'translateY(0)'

//           // If this is the card we're hovering over, apply transformation
//           if (cardId === dragOverCardId) {
//             if (position === 'top') {
//               cardElement.style.transform = 'translateY(10px)'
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
//     const cards = document.querySelectorAll('.draggable-card')
//     cards.forEach(card => {
//       const cardElement = card as HTMLElement
//       cardElement.style.transform = 'translateY(0)'
//     })
//   }

//   // Function to handle drop
//   const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
//     e.preventDefault()

//     const cardId = e.dataTransfer.getData('cardId')
//     const sourceColumnId = e.dataTransfer.getData('sourceColumnId')
//     const sourceIndex = Number.parseInt(e.dataTransfer.getData('sourceIndex'))
//     console.log(sourceIndex)

//     // Move the card from source column to target column
//     setColumns(prevColumns => {
//       const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

//       // Find the source and target columns
//       const sourceColumnIndex = newColumns.findIndex(
//         col => col.id === sourceColumnId
//       )
//       const targetColumnIndex = newColumns.findIndex(
//         col => col.id === targetColumnId
//       )

//       if (sourceColumnIndex === -1 || targetColumnIndex === -1) {
//         return prevColumns
//       }

//       // Find the card in the source column
//       const cardIndex = newColumns[sourceColumnIndex].cards.findIndex(
//         card => card.id === cardId
//       )

//       if (cardIndex === -1) {
//         return prevColumns
//       }

//       // Remove the card from the source column
//       const [movedCard] = newColumns[sourceColumnIndex].cards.splice(
//         cardIndex,
//         1
//       )

//       // If we're dropping on a specific card, find its position
//       if (dragOverCardId) {
//         const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex(
//           card => card.id === dragOverCardId
//         )

//         if (targetCardIndex !== -1) {
//           // Insert before or after the target card based on drop position
//           const insertIndex =
//             dragOverPosition === 'top' ? targetCardIndex : targetCardIndex + 1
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
//     const cards = document.querySelectorAll('.draggable-card')
//     cards.forEach(card => {
//       const cardElement = card as HTMLElement
//       cardElement.style.opacity = '1'
//       cardElement.style.transform = 'translateY(0)'
//       cardElement.classList.remove('dragging')
//     })

//     // Reset drag states
//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   const handleTouchStart = (
//     e: React.TouchEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => {
//     const touch = e.touches[0]
//     const card = e.currentTarget as HTMLElement
//     const rect = card.getBoundingClientRect()

//     // Store the offset of the touch within the card
//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top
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
//       clone.classList.add('touch-dragging')
//       clone.style.width = `${rect.width}px`
//       clone.style.left = `${touch.clientX - touchOffset.x}px`
//       clone.style.top = `${touch.clientY - touchOffset.y}px`
//       document.body.appendChild(clone)
//       setTouchCardClone(clone)

//       // Add visual feedback to the original card
//       card.style.opacity = '0.4'
//     }, 200) // 200ms hold to start dragging
//   }

//   const handleTouchMove = (e: React.TouchEvent) => {
//     // Increment the move counter
//     touchMoveCountRef.current += 1

//     // If we've moved significantly before the drag starts, cancel the timeout
//     if (
//       !touchDragging &&
//       touchMoveCountRef.current > 5 &&
//       touchTimeoutRef.current
//     ) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//       return
//     }

//     if (!touchDragging || !touchCardClone) return

//     // Prevent scrolling when dragging
//     e.preventDefault()

//     const touch = e.touches[0]
//     setTouchPosition({
//       x: touch.clientX,
//       y: touch.clientY
//     })

//     // Move the clone with the touch
//     touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
//     touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

//     // Find the element under the touch point (excluding the clone)
//     const elementsUnderTouch = document.elementsFromPoint(
//       touch.clientX,
//       touch.clientY
//     )

//     // Find if we're over a card or column
//     let cardElement = null
//     let columnElement = null

//     for (const element of elementsUnderTouch) {
//       // Check for draggable card
//       if (
//         element.classList.contains('draggable-card') &&
//         element !== touchCard
//       ) {
//         cardElement = element as HTMLElement
//         break
//       }

//       // Check for column
//       if (element.hasAttribute('data-column-id')) {
//         columnElement = element as HTMLElement
//         break
//       }
//     }

//     // If we didn't find a column directly, look for a parent column
//     if (!columnElement && cardElement) {
//       const closestColumn = cardElement.closest(
//         '[data-column-id]'
//       ) as HTMLElement
//       if (closestColumn) {
//         columnElement = closestColumn
//       }
//     }

//     // Reset all states first
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//     setDragOverColumn(null)

//     // Remove highlight from all columns
//     document.querySelectorAll('[data-column-id]').forEach(col => {
//       col.classList.remove('column-highlight')
//     })

//     // If over a card, determine position
//     if (cardElement) {
//       const cardId = cardElement.id.replace('card-', '')
//       const rect = cardElement.getBoundingClientRect()
//       const position =
//         touch.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom'

//       setDragOverCardId(cardId)
//       setDragOverPosition(position)

//       // Find the column this card belongs to
//       const column = cardElement.closest('[data-column-id]') as HTMLElement
//       if (column) {
//         const columnId = column.getAttribute('data-column-id')
//         setDragOverColumn(columnId)
//         column.classList.add('column-highlight')
//       }
//     }
//     // If over a column but not a card
//     else if (columnElement) {
//       const columnId = columnElement.getAttribute('data-column-id')
//       setDragOverColumn(columnId)
//       columnElement.classList.add('column-highlight')
//     }
//   }

//   const handleTouchEnd = (e: React.TouchEvent) => {
//     // Clear the timeout if touch ends before dragging starts
//     if (touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//     }
//     console.log(touchPosition, e)

//     if (!touchDragging) return

//     // Handle the drop if we have a target column
//     if (dragOverColumn) {
//       const targetColumnId = dragOverColumn

//       // Move the card in the state
//       setColumns(prevColumns => {
//         const newColumns = JSON.parse(
//           JSON.stringify(prevColumns)
//         ) as ColumnType[]

//         // Find the source and target columns
//         const sourceColumnIndex = newColumns.findIndex(
//           col => col.id === touchSourceColumnId
//         )
//         const targetColumnIndex = newColumns.findIndex(
//           col => col.id === targetColumnId
//         )

//         if (
//           sourceColumnIndex === -1 ||
//           targetColumnIndex === -1 ||
//           touchSourceIndex === null
//         ) {
//           return prevColumns
//         }

//         // Find the card in the source column
//         const cardIndex = touchSourceIndex
//         if (
//           cardIndex < 0 ||
//           cardIndex >= newColumns[sourceColumnIndex].cards.length
//         ) {
//           return prevColumns
//         }

//         // Remove the card from the source column
//         const [movedCard] = newColumns[sourceColumnIndex].cards.splice(
//           cardIndex,
//           1
//         )

//         // If we're dropping on a specific card, find its position
//         if (dragOverCardId) {
//           const targetCardIndex = newColumns[targetColumnIndex].cards.findIndex(
//             card => card.id === dragOverCardId
//           )

//           if (targetCardIndex !== -1) {
//             // Insert before or after the target card based on drop position
//             const insertIndex =
//               dragOverPosition === 'top' ? targetCardIndex : targetCardIndex + 1
//             newColumns[targetColumnIndex].cards.splice(
//               insertIndex,
//               0,
//               movedCard
//             )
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
//       touchCard.style.opacity = '1'
//     }

//     // Safely remove the clone if it exists and is a child of document.body
//     if (touchCardClone && document.body.contains(touchCardClone)) {
//       document.body.removeChild(touchCardClone)
//       setTouchCardClone(null)
//     }

//     // Remove highlight from all columns
//     document.querySelectorAll('[data-column-id]').forEach(col => {
//       col.classList.remove('column-highlight')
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
//     const cards = document.querySelectorAll('.draggable-card')
//     cards.forEach(card => {
//       const cardElement = card as HTMLElement
//       cardElement.style.transform = 'translateY(0)'
//       cardElement.classList.remove('dragging')
//     })
//   }

//   return (
//     <div className='relative min-h-screen rounded-md bg-blue-50 p-4'>
//       <style jsx>{dragStyles}</style>
//       {/* Scrollable container */}
//       <div ref={scrollContainerRef} className='flex gap-4 overflow-x-auto pb-4'>
//         {columns.map(column => (
//           <div
//             key={column.id}
//             data-column-id={column.id}
//             className={`w-[300px] flex-shrink-0 ${dragOverColumn === column.id ? 'column-highlight' : ''}`}
//             onDragOver={e => handleDragOver(e, column.id)}
//             onDrop={e => handleDrop(e, column.id)}
//           >
//             <div className='flex flex-col gap-4'>
//               <div className='mr-4 flex items-center gap-1'>
//                 <span className='text-sm font-medium'>{column.title}</span>
//                 <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//                   {column.cards.length}
//                 </div>
//                 <div className='ml-auto flex items-center gap-1'>
//                   <div
//                     className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}
//                   >
//                     <Plus />
//                   </div>
//                   <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//                     <Ellipsis className='h-4 w-4' />
//                   </div>
//                 </div>
//               </div>
//               <div>
//                 <div
//                   className={`${column.headerColor} ${column.title === 'Legenda' || column.title === 'Priority 1' || column.title === 'Priority 2' ? 'text-white' : 'text-blue-950'} rounded-t-3xl px-4 py-2 font-medium`}
//                 >
//                   {column.title}
//                 </div>
//                 <div className='flex flex-col gap-3 rounded-b-xl bg-blue-100 px-2 py-4'>
//                   {column.cards.map((card, index) => (
//                     <div
//                       key={card.id}
//                       id={`card-${card.id}`}
//                       className={`draggable-card relative mb-3 transition-all duration-200 ${dragOverCardId === card.id ? 'z-10' : ''}`}
//                       draggable
//                       onDragStart={e =>
//                         handleDragStart(e, card.id, column.id, index)
//                       }
//                       onDragOver={e =>
//                         handleDragOverCard(e, card.id, column.id)
//                       }
//                       onDragLeave={handleDragLeave}
//                       onDrop={e => handleDrop(e, column.id)}
//                       onDragEnd={handleDragEnd}
//                       onTouchStart={e =>
//                         handleTouchStart(e, card.id, column.id, index)
//                       }
//                       onTouchMove={handleTouchMove}
//                       onTouchEnd={handleTouchEnd}
//                     >
//                       {/* Top drop indicator */}
//                       {dragOverCardId === card.id &&
//                         dragOverPosition === 'top' && (
//                           <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                         )}

//                       <Card
//                         className={`overflow-hidden border-l-[7px] bg-blue-50 shadow-sm ${column.borderColor}`}
//                       >
//                         <CardContent className='relative p-4 pt-4'>
//                           <Button
//                             variant='ghost'
//                             size='icon'
//                             className='absolute right-2 top-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200'
//                           >
//                             <span className='text-xs text-pink-500'>1</span>
//                           </Button>

//                           <div className='space-y-4 text-xs'>
//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 NAME
//                               </div>
//                               <div className='text-xs text-gray-600'>
//                                 {card.name}
//                               </div>
//                             </div>

//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 ACCOUNTABLE
//                               </div>
//                               <div className='flex items-center gap-2'>
//                                 <Avatar className='h-8 w-8'>
//                                   <AvatarImage
//                                     src={
//                                       card.accountable.avatar ||
//                                       '/placeholder.svg'
//                                     }
//                                     alt={card.accountable.name}
//                                   />
//                                   <AvatarFallback>
//                                     {card.accountable.name.charAt(0)}
//                                   </AvatarFallback>
//                                 </Avatar>
//                                 <div>
//                                   <div className='font-medium'>
//                                     {card.accountable.name}
//                                   </div>
//                                   <div className='text-xs text-gray-500'>
//                                     {card.accountable.company}
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>

//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 REFERENCE 1
//                               </div>
//                               <div className='text-gray-600'>
//                                 {card.reference1}
//                               </div>
//                             </div>

//                             <div className='flex items-center justify-between'>
//                               <div>
//                                 <div className='mb-1 font-bold text-gray-800'>
//                                   REFERENCE 2
//                                 </div>
//                                 <div className='text-gray-600'>
//                                   {card.reference2}
//                                 </div>
//                                 <div className='text-gray-600'>
//                                   {card.reference3}
//                                 </div>
//                               </div>
//                               <div>
//                                 <div>
//                                   <div className='mb-1 font-bold text-gray-800'>
//                                     DRIVE LINK
//                                   </div>
//                                   <div className='mt-1 text-gray-600'>
//                                     {/* <Link className='h-4 w-4' /> */}
//                                     <Image src={LinkSvg} alt="link logo"/>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>

//                             <div className='flex items-center justify-between'>
//                               <div>
//                                 <div className='mb-1 font-bold text-gray-800'>
//                                   TYPE
//                                 </div>
//                                 <Badge className='flex items-center rounded-md border-amber-800 bg-gray-200 text-xs text-amber-800 hover:bg-amber-300'>
//                                   <Triangle className='mr-1 h-2 w-2 fill-current' />
//                                   {card.status}
//                                 </Badge>
//                               </div>
//                               <div className=''>
//                                 <div className='mb-1 font-bold text-gray-800'>
//                                   UPLOAD FILE
//                                 </div>
//                                 <div className='samplingUploadBtn flex w-fit hover:cursor-pointer items-center justify-start gap-2 rounded-lg px-2 py-2 text-xs text-white'>
//                                   <Upload className='h-4 w-4 text-white' />
//                                   Upload
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </CardContent>
//                       </Card>

//                       {/* Bottom drop indicator */}
//                       {dragOverCardId === card.id &&
//                         dragOverPosition === 'bottom' && (
//                           <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                         )}
//                     </div>
//                   ))}
//                   <div className='flex w-full justify-end px-1'>
//                     <Button
//                       className={`${column.headerColor} ${column.title === 'Legenda' || column.title === 'Priority 1' || column.title === 'Priority 2' ? 'text-white' : 'text-blue-950'} h-8 w-full rounded-full text-xs`}
//                     >
//                       <Plus className='mr-1 h-4 w-4' /> Add New Line
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </div>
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
import { Ellipsis, Plus, Triangle, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import LinkSvg from "@/assets/productDevelopment/Link.svg"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
  reference3: string
  status: string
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

// Define the new card form type
type NewCardForm = {
  name: string
  accountable: {
    name: string
    company: string
    avatar: string
  }
  reference1: string
  reference2: string
  reference3: string
  status: string
}

export default function SamplingGridView() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const processingRef = useRef<boolean>(false)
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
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
          reference2: "ETD 30-05-2024 NAC",
          reference3: "92072 XPR-0108-0063",
          status: "InProgress",
        },
      ],
    },
  ]

  // State to track columns and their cards
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
  const [draggedCard, setDraggedCard] = useState<{
    cardId: string
    columnId: string
    index: number
  } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  const [touchDragging, setTouchDragging] = useState(false)
  const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  // Add new states for card creation
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newCard, setNewCard] = useState<NewCardForm>({
    name: "",
    accountable: {
      name: "",
      company: "Ocean Electronic",
      avatar: "https://avatar.iran.liara.run/public/33",
    },
    reference1: "",
    reference2: "",
    reference3: "",
    status: "InProgress",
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
    const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))
    console.log(sourceIndex)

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
    setTouchPosition({
      x: touch.clientX,
      y: touch.clientY,
    })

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

  const handleTouchEnd = (e: React.TouchEvent) => {
    // Clear the timeout if touch ends before dragging starts
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }
    console.log(touchPosition, e)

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

  // Function to open the add card dialog
  const openAddDialog = (columnId: string) => {
    setActiveColumnId(columnId)
    setIsDialogOpen(true)
  }

  // Function to handle input changes in the form
  const handleInputChange = (field: string, value: string) => {
    setNewCard((prev) => {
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

  // Function to add a new card
  const addNewCard = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // If already submitting or no active column, exit early
    if (isSubmitting || !activeColumnId || processingRef.current) return

    // Set processing flag to prevent duplicate calls
    processingRef.current = true

    // Set UI state to submitting
    setIsSubmitting(true)

    // Create a unique ID
    const uniqueId = `card-${Date.now()}`

    // Check if we've already added this card (to prevent duplicates)
    if (lastAddedCardIdRef.current === uniqueId) {
      console.log("Preventing duplicate card creation")

      // Reset submission state
      setIsSubmitting(false)
      processingRef.current = false

      // Close the dialog and reset active column
      setIsDialogOpen(false)
      setActiveColumnId(null)

      return
    }

    // Store this ID as the last added card
    lastAddedCardIdRef.current = uniqueId

    // Create a new card
    const newCardItem: CardType = {
      id: uniqueId,
      name: newCard.name || "New Sampling Request",
      accountable: {
        name: newCard.accountable.name || "New User",
        company: "Ocean Electronic",
        avatar: "https://avatar.iran.liara.run/public/33",
      },
      reference1: newCard.reference1 || "RHB2412NL",
      reference2: newCard.reference2 || "ETD 30-05-2024 NAC",
      reference3: newCard.reference3 || "92072 XPR-0108-0063",
      status: newCard.status,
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
            cards: [...column.cards, newCardItem],
          }
        }
        return column
      })
    })

    // Reset form
    setNewCard({
      name: "",
      accountable: {
        name: "",
        company: "Ocean Electronic",
        avatar: "https://avatar.iran.liara.run/public/33",
      },
      reference1: "",
      reference2: "",
      reference3: "",
      status: "InProgress",
    })

    // Close the dialog and reset active column
    setIsDialogOpen(false)
    setActiveColumnId(null)

    // Reset submission state
    setIsSubmitting(false)
    processingRef.current = false
  }

  return (
    <div className="relative min-h-screen rounded-md bg-blue-50 p-4">
      <style jsx>{dragStyles}</style>
      {/* Scrollable container */}
      <div ref={scrollContainerRef} className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div
            key={column.id}
            data-column-id={column.id}
            className={`w-[300px] flex-shrink-0 ${dragOverColumn === column.id ? "column-highlight" : ""}`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="flex flex-col gap-4">
              <div className="mr-4 flex items-center gap-1">
                <span className="text-sm font-medium">{column.title}</span>
                <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">
                  {column.cards.length}
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <div className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}>
                    <Plus />
                  </div>
                  <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                    <Ellipsis className="h-4 w-4" />
                  </div>
                </div>
              </div>
              <div>
                <div
                  className={`${column.headerColor} ${
                    column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2"
                      ? "text-white"
                      : "text-blue-950"
                  } rounded-t-3xl px-4 py-2 font-medium`}
                >
                  {column.title}
                </div>
                <div className="flex flex-col gap-3 rounded-b-xl bg-blue-100 px-2 py-4">
                  {column.cards.map((card, index) => (
                    <div
                      key={card.id}
                      id={`card-${card.id}`}
                      className={`draggable-card relative mb-3 transition-all duration-200 ${
                        dragOverCardId === card.id ? "z-10" : ""
                      }`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id, column.id, index)}
                      onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, column.id)}
                      onDragEnd={handleDragEnd}
                      onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                    >
                      {/* Top drop indicator */}
                      {dragOverCardId === card.id && dragOverPosition === "top" && (
                        <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                      )}

                      <Card className={`overflow-hidden border-l-[7px] bg-blue-50 shadow-sm ${column.borderColor}`}>
                        <CardContent className="relative p-4 pt-4">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
                          >
                            <span className="text-xs text-pink-500">1</span>
                          </Button>

                          <div className="space-y-4 text-xs">
                            <div>
                              <div className="mb-1 font-bold text-gray-800">NAME</div>
                              <div className="text-xs text-gray-600">{card.name}</div>
                            </div>

                            <div>
                              <div className="mb-1 font-bold text-gray-800">ACCOUNTABLE</div>
                              <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={card.accountable.avatar || "/placeholder.svg"}
                                    alt={card.accountable.name}
                                  />
                                  <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">{card.accountable.name}</div>
                                  <div className="text-xs text-gray-500">{card.accountable.company}</div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="mb-1 font-bold text-gray-800">REFERENCE 1</div>
                              <div className="text-gray-600">{card.reference1}</div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div>
                                <div className="mb-1 font-bold text-gray-800">REFERENCE 2</div>
                                <div className="text-gray-600">{card.reference2}</div>
                                <div className="text-gray-600">{card.reference3}</div>
                              </div>
                              <div>
                                <div>
                                  <div className="mb-1 font-bold text-gray-800">DRIVE LINK</div>
                                  <div className="mt-1 text-gray-600">
                                    <Image src={LinkSvg || "/placeholder.svg"} alt="link logo" />
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div>
                                <div className="mb-1 font-bold text-gray-800">TYPE</div>
                                <Badge className="flex items-center rounded-md border-amber-800 bg-gray-200 text-xs text-amber-800 hover:bg-amber-300">
                                  <Triangle className="mr-1 h-2 w-2 fill-current" />
                                  {card.status}
                                </Badge>
                              </div>
                              <div className="">
                                <div className="mb-1 font-bold text-gray-800">UPLOAD FILE</div>
                                <div className="samplingUploadBtn flex w-fit items-center justify-start gap-2 rounded-lg px-2 py-2 text-xs text-white hover:cursor-pointer">
                                  <Upload className="h-4 w-4 text-white" />
                                  Upload
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Bottom drop indicator */}
                      {dragOverCardId === card.id && dragOverPosition === "bottom" && (
                        <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                      )}
                    </div>
                  ))}
                  <div className="flex w-full justify-end px-1">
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
                          onClick={() => openAddDialog(column.id)}
                          className={`${column.headerColor} ${
                            column.title === "Legenda" || column.title === "Priority 1" || column.title === "Priority 2"
                              ? "text-white"
                              : "text-blue-950"
                          } h-8 w-full rounded-full text-xs`}
                        >
                          <Plus className="mr-1 h-4 w-4" /> Add New Line
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]"
                        align="start"
                      >
                        <div className="flex items-center justify-between p-1 px-4">
                          <h1>Add New Sampling Request</h1>
                          <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
                        </div>
                        <div className="grid gap-4 px-4 py-4">
                          <div className="space-y-1">
                            <Label htmlFor="name" className="text-sm font-medium text-[#012F53]">
                              Name
                            </Label>
                            <input
                              id="name"
                              type="text"
                              value={newCard.name}
                              onChange={(e) => handleInputChange("name", e.target.value)}
                              className="w-full rounded-lg border bg-white p-2"
                              placeholder="Enter Request Name"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="accountable" className="text-sm font-medium text-[#012F53]">
                              Accountable
                            </Label>
                            <input
                              id="accountable"
                              type="text"
                              value={newCard.accountable.name}
                              onChange={(e) => handleInputChange("accountable.name", e.target.value)}
                              className="w-full rounded-lg border bg-white p-2"
                              placeholder="Person Name"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="reference1" className="text-right text-[#012F53]">
                              Reference 1
                            </Label>
                            <div className="col-span-3">
                              <input
                                id="reference1"
                                type="text"
                                value={newCard.reference1}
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
                                value={newCard.reference2}
                                onChange={(e) => handleInputChange("reference2", e.target.value)}
                                className="w-full rounded-lg border p-2"
                                placeholder="Enter Reference 2"
                              />
                            </div>
                          </div>
                          {/* <div className="space-y-1">
                            <Label htmlFor="reference3" className="text-right text-[#012F53]">
                              Reference 3
                            </Label>
                            <div className="col-span-3">
                              <input
                                id="reference3"
                                type="text"
                                value={newCard.reference3}
                                onChange={(e) => handleInputChange("reference3", e.target.value)}
                                className="w-full rounded-lg border p-2"
                                placeholder="Enter Reference 3"
                              />
                            </div>
                          </div> */}
                          <div className="space-y-1">
                            <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                              Status
                            </Label>
                            <Select
                              defaultValue={newCard.status}
                              onValueChange={(value) => handleInputChange("status", value)}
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
                            <Button className="rounded-full" disabled={isSubmitting} onClick={addNewCard}>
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
          </div>
        ))}
      </div>
    </div>
  )
}
