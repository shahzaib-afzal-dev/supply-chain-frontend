// 'use client'

// import type React from 'react'

// import { Card, CardContent } from '@/components/ui/card'
// import { ChevronRight, Ellipsis, Plus } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
// import { useEffect, useRef, useState } from 'react'
// import Image from 'next/image'
// import paksvg from '@/assets/shipment/overview/flags/Pak.svg'
// import CHsvg from '@/assets/shipment/overview/flags/CH.svg'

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

// export default function SuppliersGridView() {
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
//           name: '1001',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/33'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card2',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/34'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card3',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/35'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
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
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/36'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card5',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/37'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card6',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/38'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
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
//           id: 'card7',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/38'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card8',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/39'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
//           status: 'InProgress'
//         },
//         {
//           id: 'card9',
//           name: 'RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70',
//           accountable: {
//             name: 'Lisa Carolos',
//             company: 'FoamTech Ltd.',
//             avatar: 'https://avatar.iran.liara.run/public/36'
//           },
//           reference1: 'RHB2412NL',
//           reference2: 'li@ft.com',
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
//       <div ref={scrollContainerRef} className='flex gap-8 overflow-x-auto pb-4'>
//         {columns.map(column => (
//           <div
//             key={column.id}
//             data-column-id={column.id}
//             className={`w-[360px] flex-shrink-0 ${dragOverColumn === column.id ? 'column-highlight' : ''}`}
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

//                           <div className='space-y-3 text-xs'>
//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 VENDOR ID
//                               </div>
//                               <div className='text-xs text-gray-600'>1001</div>
//                             </div>

//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 VENDOR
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
//                                   {/* <div className="text-gray-500 text-xs">{card.accountable.company}</div> */}
//                                 </div>
//                               </div>
//                             </div>

//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 CONTACT NAME
//                               </div>
//                               <div className='text-gray-600'>
//                                 {card.accountable.company}
//                               </div>
//                             </div>

//                             <div className='flex items-center justify-between'>
//                               <div>
//                                 <div className='mb-1 font-bold text-gray-800'>
//                                   CONTACT EMAIL
//                                 </div>
//                                 {/* <Package2 className="h-5 w-5 text-blue-600" /> */}
//                                 <div className='text-gray-600'>
//                                   {card.reference2}
//                                 </div>
//                               </div>
//                               <div>
//                                 <div className='mb-1 text-left font-bold text-gray-800'>
//                                   ADDITIONAL <br /> INFORMATION
//                                 </div>
//                                 <div className='text-gray-600'>
//                                   Reliable par..
//                                 </div>
//                               </div>
//                             </div>
//                             <div className='flex items-center justify-between'>
//                               <div>
//                                 <div className='mb-1 font-bold text-gray-800'>
//                                   ADDRESS
//                                 </div>
//                                 <div className='text-gray-600'>
//                                   Colton road, Nz
//                                 </div>
//                               </div>
//                               <div>
//                                 <div className='mb-1 text-left font-bold text-gray-800'>
//                                   CATEGORY
//                                 </div>
//                                 <div className='text-gray-600'>
//                                   Colton road,Nz
//                                 </div>
//                               </div>
//                             </div>
//                             <div>
//                               <div className='mb-1 font-bold text-gray-800'>
//                                 COUNTRY
//                               </div>
//                               <div className='flex items-center gap-1'>
//                                 <Image src={paksvg} alt='' />
//                                 <ChevronRight className='h-4 w-4' />
//                                 <Image src={CHsvg} alt='' />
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
import { useEffect, useRef, useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
// import { Ellipsis, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import Image from "next/image"
import paksvg from "@/assets/shipment/overview/flags/Pak.svg"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import MenuPopover from "../MenuPopover"
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectFilteredSuppliersByPriority } from '@/store/modules/suppliers/selectors'
import { updateSupplierUserPriorityAsync } from '@/store/modules/suppliers/thunks'
import { Supplier } from '@/store/modules/suppliers/types'
import { toast } from 'react-toastify'
import { useSupplierFilter } from '@/contexts/SupplierFilterContext'
import UserDetailModal, { UserDetailModalProps } from "../dashboard/team/UserDetailModal"
import { Ellipsis, Plus, X, MoreVertical } from "lucide-react"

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

// Define the supplier type for TypeScript (local interface for UI)
interface SupplierItem {
  id: string
  vendorId: string
  vendor: {
    name: string
    logo: string
  }
  contactName: string
  contactEmail: string
  contactPhone: string
  address: string
  category: string
  country: string
  additionalInfo: string
}

// Define the card type for TypeScript
type CardType = {
  id: string
  address: string
  vendorId: string
  name: string
  accountable: {
    name: string
    company: string
    avatar: string
  }
  reference1: string
  reference2: string
  status: string
  country: string
  category: string
  uniqueKey: string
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

export default function SuppliersGridView() {
  const dispatch = useAppDispatch()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const { searchTerm, statusFilter, countryFilter } = useSupplierFilter()
  const [isUserDetailModalOpen, setIsUserDetailModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserDetailModalProps['user'] | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState<{ [key: string]: boolean }>({}) // To track open state per card

  // Suppliers are loaded at page level, just set loading to false
  useEffect(() => {
    setLoading(false)
  }, [])

  // Get filtered suppliers by priority for each column
  const legendaSuppliers = useAppSelector((state) =>
    selectFilteredSuppliersByPriority(state, 'Legenda', searchTerm, statusFilter || '', countryFilter || '')
  )
  const priority2Suppliers = useAppSelector((state) =>
    selectFilteredSuppliersByPriority(state, 'Priority 2', searchTerm, statusFilter || '', countryFilter || '')
  )
  const priority3Suppliers = useAppSelector((state) =>
    selectFilteredSuppliersByPriority(state, 'Priority 3', searchTerm, statusFilter || '', countryFilter || '')
  )


  const handleDetailsClick = (card: CardType) => {
    const userDetail = {
      id: card.id || card.uniqueKey,
      name: card.accountable.name.split(' ')[0] || card.accountable.name,
      lastName: card.accountable.name.split(' ').slice(1).join(' ') || '',
      email: card.reference2,
      position: card.category,
      role: card.category, // You can change this to a static value like 'supplier' if needed
      date: 'N/A', // Replace with actual join date if available
      profileImage: card.accountable.avatar,
      phoneNumber: '', // Add actual phone if available in CardType
      address: card.address,
      facebook: '', // Add if you have social links
      personalPhone: '' // Add actual personal phone if available
    }
    setSelectedUser(userDetail)
    setIsUserDetailModalOpen(true)
  }

  // Function to handle priority update
  const handlePriorityUpdate = async (supplier: Supplier, newPriority: string) => {
    try {
      const userId = supplier.supplierUsers[0]?._id
      if (!userId) {
        toast.error('User ID not found')
        return
      }

      await dispatch(updateSupplierUserPriorityAsync({ userId, priority: newPriority })).unwrap()
      toast.success('Priority updated successfully')
    } catch (error) {
      toast.error('Failed to update priority')
      console.error('Priority update error:', error)
    }
  }

  // Convert API suppliers to CardType format
  const convertSupplierToCard = (supplier: Supplier): CardType => ({
    id: supplier.uniqueKey || supplier.supplierUsers[0]?._id || supplier._id,
    name: supplier.companyName,
    vendorId: supplier.vendorId,
    accountable: {
      name: supplier.supplierUsers[0]?.name || supplier.defaultOrderContact,
      company: supplier.companyName,
      avatar: supplier.supplierUsers[0]?.profileImage || `https://avatar.iran.liara.run/public/${supplier.companyName.length + 30}`,
    },
    reference1: supplier.accountCode || supplier._id,
    reference2: supplier.supplierUsers[0]?.email || supplier.defaultOrderContact,
    address: `${supplier.city}, ${supplier.state}, ${supplier.country}`,
    status: supplier.status,
    country: supplier.country,
    category: supplier.supplierUsers[0]?.position || 'Supplier',
    uniqueKey: supplier.uniqueKey || supplier.supplierUsers[0]?._id || supplier._id,
  })

  // Memoized columns with API data
  const columns = useMemo(() => [
    {
      id: "legenda",
      title: "Legenda",
      headerColor: "itemGridPending",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-red-50",
      iconColor: "bg-red-800",
      cards: legendaSuppliers.map(convertSupplierToCard),
    },
    {
      id: "priority2",
      title: "Priority 2",
      headerColor: "itemGridUnderApproval",
      borderColor: "border-l-[#928CEA]",
      cardColor: "bg-violet-50",
      iconColor: "bg-purple-800",
      cards: priority2Suppliers.map(convertSupplierToCard),
    },
    {
      id: "priority3",
      title: "Priority 3",
      headerColor: "itemGridProcessed",
      borderColor: "border-l-[#FFC7C9]",
      cardColor: "bg-amber-50",
      iconColor: "bg-orange-800",
      cards: priority3Suppliers.map(convertSupplierToCard),
    },
  ], [legendaSuppliers, priority2Suppliers, priority3Suppliers])

  // Initial columns data with unique IDs for each column and card
  // const initialColumns: ColumnType[] = [
  //   {
  //     id: "legenda",
  //     title: "Legenda",
  //     headerColor: "itemGridPending",
  //     borderColor: "border-l-[#FFC7C9]",
  //     cardColor: "bg-red-50",
  //     iconColor: "bg-red-800",
  //     cards: [
  //       {
  //         id: "card1",
  //         name: "1001",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/33",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress",
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card2",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/34",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress",
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card3",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/35",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress",
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //     ],
  //   },
  //   {
  //     id: "priority1",
  //     title: "Priority 1",
  //     headerColor: "itemGridUnderApproval",
  //     borderColor: "border-l-[#928CEA]",
  //     cardColor: "bg-violet-50",
  //     iconColor: "bg-purple-800",
  //     cards: [
  //       {
  //         id: "card4",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/36",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress",
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card5",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/37",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress", 
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card6",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/38",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress", 
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //     ],
  //   },
  //   {
  //     id: "priority2",
  //     title: "Priority 2",
  //     headerColor: "itemGridProcessed",
  //     borderColor: "border-l-[#FFC7C9]",
  //     cardColor: "bg-amber-50",
  //     iconColor: "bg-orange-800",
  //     cards: [
  //       {
  //         id: "card7",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/38",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress", 
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card8",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/39",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress", 
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //       {
  //         id: "card9",
  //         name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
  //         accountable: {
  //           name: "Lisa Carolos",
  //           company: "FoamTech Ltd.",
  //           avatar: "https://avatar.iran.liara.run/public/36",
  //         },
  //         reference1: "RHB2412NL",
  //         reference2: "li@ft.com",
  //         status: "InProgress",
  //         country: paksvg,
  //         category: "Supplier",
  //       },
  //     ],
  //   },
  // ]

  // State to track columns and their cards
  const [columnsState, setColumnsState] = useState<ColumnType[]>(columns)
  const [draggedCard, setDraggedCard] = useState<{
    cardId: string
    columnId: string
    index: number
  } | null>(null)

  // Update columns state when API data changes
  useEffect(() => {
    setColumnsState(columns)
  }, [columns])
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

  // State for popover and new supplier
  const [activePopoverColumn, setActivePopoverColumn] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newSupplier, setNewSupplier] = useState<SupplierItem>({
    id: "",
    vendorId: "1001",
    vendor: {
      name: "FoamTech Ltd.",
      logo: "",
    },
    contactName: "",
    contactEmail: "li@ft.com",
    contactPhone: "+49 323 232 ...",
    address: "Colton road, Nz",
    category: "Electronics",
    country: paksvg,
    additionalInfo: "Reliable partner...",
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

  // Function to handle form input changes for new supplier
  const handleInputChange = (field: string, value: string) => {
    if (field === "vendor.name") {
      setNewSupplier({
        ...newSupplier,
        vendor: {
          ...newSupplier.vendor,
          name: value,
          logo: value ? `https://avatar.iran.liara.run/public/${value.length + 30}` : "",
        },
      })
    } else if (field === "country") {
      setNewSupplier({
        ...newSupplier,
        country: value,
      })
    } else {
      setNewSupplier({
        ...newSupplier,
        [field]: value,
      })
    }
  }

  // Function to add the new supplier
  const addNewSupplier = () => {
    if (!newSupplier.vendor.name || !newSupplier.contactName) {
      return
    }

    setIsSubmitting(true)

    // Create a new card from the supplier data
    const newCard: CardType = {
      id: `card${Date.now()}`,
      name: newSupplier.vendorId,
      vendorId: newSupplier.vendorId,
      address: newSupplier.address,
      accountable: {
        name: newSupplier.contactName,
        company: newSupplier.vendor.name,
        avatar:
          newSupplier.vendor.logo || `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 50) + 30}`,
      },
      reference1: newSupplier.address,
      reference2: newSupplier.contactEmail,
      status: "InProgress",
      country: newSupplier.country,
      category: newSupplier.category,
      uniqueKey: `new-card-${Date.now()}`,
    }

    // Add the new card to the active column
    if (activePopoverColumn) {
      setColumnsState((prevColumns) => {
        const newColumns = [...prevColumns]
        const columnIndex = newColumns.findIndex((col) => col.id === activePopoverColumn)

        if (columnIndex !== -1) {
          newColumns[columnIndex] = {
            ...newColumns[columnIndex],
            cards: [...newColumns[columnIndex].cards, newCard],
          }
        }

        return newColumns
      })
    }

    // Reset form and states
    setIsSubmitting(false)
    setActivePopoverColumn(null)
  }

  // Function to open popover for a specific column
  const openAddPopover = (columnId: string) => {
    setActivePopoverColumn(columnId)
    setNewSupplier({
      id: "",
      vendorId: "1001",
      vendor: {
        name: "FoamTech Ltd.",
        logo: "",
      },
      contactName: "",
      contactEmail: "li@ft.com",
      contactPhone: "+49 323 232 ...",
      address: "Colton road, Nz",
      category: "Electronics",
      country: paksvg,
      additionalInfo: "Reliable partner...",
    })
  }

  // Function to handle drag start
  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string, index: number) => {
    e.stopPropagation() // Prevent event bubbling
    console.log('Drag start:', { cardId, columnId, index })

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

    console.log('Drop event:', { cardId, sourceColumnId, targetColumnId, sourceIndex })

    // Move the card from source column to target column
    setColumnsState((prevColumns) => {
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[]

      // Find the source and target columns
      const sourceColumnIndex = newColumns.findIndex((col) => col.id === sourceColumnId)
      const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)

      if (sourceColumnIndex === -1 || targetColumnIndex === -1) {
        return prevColumns
      }

      // Find the card in the source column
      // Use the sourceIndex directly for reliability (avoids potential ID mismatches)
      const cardIndex = sourceIndex

      if (cardIndex < 0 || cardIndex >= newColumns[sourceColumnIndex].cards.length) {
        console.error('Invalid card index in source column')
        return prevColumns
      }

      // Optional: For debugging, verify the card at this index matches the expected ID
      if (newColumns[sourceColumnIndex].cards[cardIndex].id !== cardId) {
        console.warn('Card ID mismatch at index:', { expected: cardId, found: newColumns[sourceColumnIndex].cards[cardIndex].id })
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

    // Update priority if moving between different priority columns
    if (sourceColumnId !== targetColumnId) {
      const priorityMap: { [key: string]: string } = {
        'legenda': 'Legenda',
        'priority2': 'Priority 2',
        'priority3': 'Priority 3'
      }

      const newPriority = priorityMap[targetColumnId]
      if (newPriority) {
        try {
          // Find the supplier from the original data using the cardId (which is now uniqueKey)
          const allSuppliers = [...legendaSuppliers, ...priority2Suppliers, ...priority3Suppliers]
          const supplier = allSuppliers.find(s => s.uniqueKey === cardId)

          if (supplier) {
            console.log('Updating priority for supplier:', supplier.companyName, 'to:', newPriority)
            handlePriorityUpdate(supplier, newPriority)
          } else {
            console.error('Supplier not found for cardId:', cardId)
            console.log('Available suppliers:', allSuppliers.map(s => ({ uniqueKey: s.uniqueKey, id: s._id, name: s.companyName })))
          }
        } catch (error) {
          console.error('Error updating priority:', error)
          toast.error('Failed to update priority')
        }
      }
    }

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
      setColumnsState((prevColumns) => {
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

  return (
    <div className="relative min-h-screen rounded-md bg-blue-50 p-4">
      <style jsx>{dragStyles}</style>
      {/* Scrollable container */}
      <div ref={scrollContainerRef} className="flex gap-8 overflow-x-auto pb-4">
        {columnsState.map((column) => (
          <div
            key={column.id}
            data-column-id={column.id}
            className={`w-[360px] flex-shrink-0 ${dragOverColumn === column.id ? "column-highlight" : ""}`}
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
                  <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
                    <MenuPopover trigger={
                      <Ellipsis className="h-4 w-4" />
                    } />
                  </div>
                </div>
              </div>
              <div>
                <div
                  className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 2" || column.title === "Priority 3" ? "text-white" : "text-blue-950"} rounded-t-3xl px-4 py-2 font-medium`}
                >
                  {column.title}
                </div>
                <div className="flex flex-col gap-3 rounded-b-xl bg-blue-100 px-2 py-4">
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      <span className="ml-2">Loading suppliers...</span>
                    </div>
                  ) : column.cards.length > 0 ? (
                    column.cards.map((card, index) => (
                      <div
                        key={card.uniqueKey}
                        id={`card-${card.id}`}
                        className={`draggable-card relative mb-3 transition-all duration-200 ${dragOverCardId === card.id ? "z-10" : ""}`}
                        draggable
                        onDragStart={(e) => handleDragStart(e, card.id, column.id, index)}
                        onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, column.id)}
                        onDragEnd={handleDragEnd}
                        onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => router.push(`/suppliers/detail`, { scroll: false })}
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
                              className="absolute right-12 top-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
                            >
                              <span className="text-xs text-pink-500">1</span>
                            </Button>
                            <MenuPopover
                              trigger={
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="absolute right-2 top-2 h-6 w-6 rounded-full"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreVertical className="h-4 w-4 text-gray-600" />
                                </Button>
                              }
                              open={isMenuOpen[card.uniqueKey] || false}
                              onOpenChange={(open) => setIsMenuOpen({ ...isMenuOpen, [card.uniqueKey]: open })}
                              onDetails={() => {
                                handleDetailsClick(card)
                                setIsMenuOpen({ ...isMenuOpen, [card.uniqueKey]: false })
                              }}
                              onEdit={() => { /* Implement edit if needed */ }}
                              onDelete={() => { /* Implement delete if needed */ }}
                              userRole="supplier"
                              isConditionallyRendered={true}
                            />

                            <div className="space-y-3 text-xs">
                              <div>
                                <div className="mb-1 font-bold text-gray-800">VENDOR ID</div>
                                <div className="text-xs text-gray-600">{card.vendorId}</div>
                              </div>

                              <div>
                                <div className="mb-1 font-bold text-gray-800">VENDOR</div>
                                <div className="flex items-center gap-2">
                                  <Avatar
                                    className="h-8 w-8
                                  "
                                  >
                                    <AvatarImage
                                      src={card.accountable.avatar || "/placeholder.svg" || "/placeholder.svg"}
                                      alt={card.accountable.name}
                                    />
                                    <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="font-medium">{card.accountable.name}</div>
                                    {/* <div className="text-gray-500 text-xs">{card.accountable.company}</div> */}
                                  </div>
                                </div>
                              </div>

                              <div>
                                <div className="mb-1 font-bold text-gray-800">Company NAME</div>
                                <div className="text-gray-600">{card.accountable.company}</div>
                              </div>

                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="mb-1 font-bold text-gray-800">CONTACT EMAIL</div>
                                  {/* <Package2 className="h-5 w-5 text-blue-600" /> */}
                                  <div className="text-gray-600">{card.reference2}</div>
                                </div>
                                <div>
                                  <div className="mb-1 text-left font-bold text-gray-800">
                                    ADDITIONAL <br /> INFORMATION
                                  </div>
                                  <div className="text-gray-600">Reliable par..</div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="mb-1 font-bold text-gray-800">ADDRESS</div>
                                  <div className="text-gray-600">{card.address}</div>
                                </div>
                                <div>
                                  <div className="mb-1 text-left font-bold text-gray-800 mr-4">CATEGORY</div>
                                  <div className="text-gray-600">{card.category}</div>
                                </div>
                              </div>
                              <div>
                                <div className="mb-1 font-bold text-gray-800">COUNTRY</div>
                                {/* <div className="flex items-center gap-1">
                                <Image src={paksvg || "/placeholder.svg"} alt="" />
                                <ChevronRight className="h-4 w-4" />
                                <Image src={CHsvg || "/placeholder.svg"} alt="" />
                              </div> */}
                                <div>{card.country}</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Bottom drop indicator */}
                        {dragOverCardId === card.id && dragOverPosition === "bottom" && (
                          <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-center py-8 text-gray-500">
                      No suppliers found for {column.title}
                    </div>
                  )}
                  <div className="flex w-full justify-end px-1">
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
                          className={`${column.headerColor} ${column.title === "Legenda" || column.title === "Priority 2" || column.title === "Priority 3" ? "text-white" : "text-blue-950"} h-8 w-full rounded-full text-xs`}
                        >
                          <Plus className="mr-1 h-4 w-4" /> Add New Line
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className='element productdevelopmentpopup overflow-y-scroll min-h-52 w-[400px] h-[500px] rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]'
                        align='end'
                      >
                        <div className="flex flex-col space-y-4 px-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-lg">Add New Supplier</h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setActivePopoverColumn(null)}
                              className="h-6 w-6 rounded-full p-0"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>

                          <p className="text-sm text-gray-500">Fill in the details for the new supplier.</p>

                          <div className="grid gap-3 ">
                            <div className="space-y-1">
                              <Label htmlFor="vendorId" className="text-right text-sm">
                                Vendor ID
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="vendorId"
                                  type="text"
                                  value={newSupplier.vendorId}
                                  onChange={(e) => handleInputChange("vendorId", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder={newSupplier.vendorId}
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="vendor" className="text-right text-sm">
                                Vendor
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="vendor"
                                  type="text"
                                  value={newSupplier.vendor.name}
                                  onChange={(e) => handleInputChange("vendor.name", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="FoamTech Ltd."
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="contactName" className="text-right text-sm">
                                Contact Name
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="contactName"
                                  type="text"
                                  value={newSupplier.contactName}
                                  onChange={(e) => handleInputChange("contactName", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="Laura Smits"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="contactEmail" className="text-right text-sm">
                                Contact Email
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="contactEmail"
                                  type="email"
                                  value={newSupplier.contactEmail}
                                  onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="li@ft.com"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="contactPhone" className="text-right text-sm">
                                Contact Phone
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="contactPhone"
                                  type="text"
                                  value={newSupplier.contactPhone}
                                  onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="+49 323 232 ..."
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="address" className="text-right text-sm">
                                Address
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="address"
                                  type="text"
                                  value={newSupplier.address}
                                  onChange={(e) => handleInputChange("address", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="Colton road, Nz"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="category" className="text-right text-sm">
                                Category
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="category"
                                  type="text"
                                  value={newSupplier.category}
                                  onChange={(e) => handleInputChange("category", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="Electronics"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="additionalInfo" className="text-right text-sm">
                                Additional Info
                              </Label>
                              <div className="col-span-3">
                                <input
                                  id="additionalInfo"
                                  type="text"
                                  value={newSupplier.additionalInfo}
                                  onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                                  className="w-full p-2 border rounded text-sm"
                                  placeholder="Reliable partner..."
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex justify-end gap-2 pt-2">
                            <Button className="rounded-full bg-transparent text-blue-950" size="sm" onClick={() => setActivePopoverColumn(null)}>
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              onClick={addNewSupplier}
                              disabled={isSubmitting}
                              className='rounded-full sideBar'
                            >
                              {isSubmitting ? "Saving..." : "Save Supplier"}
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


      <UserDetailModal
        isOpen={isUserDetailModalOpen}
        onClose={() => setIsUserDetailModalOpen(false)}
        user={selectedUser}
      />
    </div>
  )
}
