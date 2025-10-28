// 'use client'

// import type React from 'react'

// import { Tabs, TabsContent } from '@/components/ui/tabs'
// import { ChevronRight, Ellipsis, Plus } from 'lucide-react'
// import { Avatar } from '@/components/ui/avatar'
// import { AvatarImage, AvatarFallback } from '@/components/ui/avatar'
// import { useEffect, useRef, useState } from 'react'
// import Image from 'next/image'
// import paksvg from '@/assets/shipment/overview/flags/Pak.svg'
// import chsvg from '@/assets/shipment/overview/flags/CH.svg'
// import { Button } from '@/components/ui/button'

// // Define column and card types
// interface CardData {
//   id: string
//   bgColor: string
//   borderColor: string
//   title: string
//   date: string
//   status: string
//   statusColor: string
//   avatar: string
// }

// interface ColumnData {
//   id: string
//   title: string
//   bgColor: string
//   borderColor: string
//   cards: CardData[]
// }

// export default function SuppliersBoardView() {
//   // State for drag and drop
//   const [columns, setColumns] = useState<ColumnData[]>([
//     {
//       id: 'priority1',
//       title: 'Priority 1',
//       bgColor: 'bg-[#f25c54]',
//       borderColor: 'border-[#f25c54]',
//       cards: [
//         {
//           id: 'noos',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#f25c54]',
//           title: 'NOOS Productions',
//           date: '23 APR 2024',
//           status: 'Completed',
//           statusColor: 'bg-[#71CD43]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'airfryer',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#f25c54]',
//           title: 'Airfryer Productions',
//           date: '23 APR 2024',
//           status: 'Completed',
//           statusColor: 'bg-[#71CD43]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'china',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#f25c54]',
//           title: 'China Productions',
//           date: '16 AUG 2024',
//           status: 'Not Completed',
//           statusColor: 'bg-[#71CD43]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         }
//       ]
//     },
//     {
//       id: 'priority2',
//       title: 'Priority 2',
//       bgColor: 'bg-[#8a7fde]',
//       borderColor: 'border-[#8a7fde]',
//       cards: [
//         {
//           id: 'promotion',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#8a7fde]',
//           title: 'Promotion Productions',
//           date: '14 AUG 2024',
//           status: 'Not Completed',
//           statusColor: 'bg-[#2CC1AE]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'pakistan',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#8a7fde]',
//           title: 'Pakistan Productions',
//           date: '14 AUG 2024',
//           status: 'Not Completed',
//           statusColor: 'bg-[#2CC1AE]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'suitcases',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#8a7fde]',
//           title: 'Suitcases Productions',
//           date: '23 APR 2024',
//           status: 'Completed',
//           statusColor: 'bg-[#2CC1AE]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         }
//       ]
//     },
//     {
//       id: 'priority3',
//       title: 'Priority 3',
//       bgColor: 'bg-[#ffc107]',
//       borderColor: 'border-[#ffc107]',
//       cards: [
//         {
//           id: 'textile',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#ffc107]',
//           title: 'Home Textile Productions',
//           date: '09 MAR 2024',
//           status: 'Completed',
//           statusColor: 'bg-[#C12C2C]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'bangladesh',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#ffc107]',
//           title: 'Bangladesh Productions',
//           date: '23 APR 2024',
//           status: 'Completed',
//           statusColor: 'bg-[#C12C2C]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         },
//         {
//           id: 'candles',
//           bgColor: 'bg-white',
//           borderColor: 'border-[#ffc107]',
//           title: 'Candles Productions',
//           date: '14 AUG 2024',
//           status: 'Not Completed',
//           statusColor: 'bg-[#C12C2C]',
//           avatar: '/placeholder.svg?height=40&width=40'
//         }
//       ]
//     }
//   ])

//   // Drag and drop state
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

//   // Touch drag state
//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
//   const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   //   const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
//   const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(
//     null
//   )
//   const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
//   const touchMoveCountRef = useRef(0)

//   // CSS styles for drag and drop
//   useEffect(() => {
//     const styleElement = document.createElement('style')
//     styleElement.textContent = `
//       .dragging {
//         box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//         border: 2px solid #3b82f6;
//         transform: scale(1.02);
//         z-index: 50;
//       }

//       .card-drop-indicator {
//         height: 4px;
//         background-color: #3b82f6;
//         border-radius: 2px;
//         margin: 8px 0;
//         transition: all 0.2s ease;
//       }

//       .touch-dragging {
//         position: absolute;
//         z-index: 100;
//         pointer-events: none;
//         opacity: 0.8;
//         transform: scale(0.95);
//         transition: none;
//         box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//       }

//       .column-highlight {
//         background-color: rgba(59, 130, 246, 0.1);
//         border-radius: 8px;
//         transition: all 0.2s ease;
//       }
//     `
//     document.head.appendChild(styleElement)

//     return () => {
//       document.head.removeChild(styleElement)
//     }
//   }, [])

//   // Clean up touch drag elements on unmount
//   useEffect(() => {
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
//     // const sourceIndex = Number.parseInt(e.dataTransfer.getData("sourceIndex"))

//     // Move the card from source column to target column
//     setColumns(prevColumns => {
//       const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnData[]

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

//       // Update the border color to match the new column
//       movedCard.borderColor = newColumns[targetColumnIndex].borderColor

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

//   // Touch event handlers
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
//     // setTouchPosition({
//     //   x: touch.clientX,
//     //   y: touch.clientY,
//     // })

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
//       setColumns(prevColumns => {
//         const newColumns = JSON.parse(
//           JSON.stringify(prevColumns)
//         ) as ColumnData[]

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

//         // Update the border color to match the new column
//         movedCard.borderColor = newColumns[targetColumnIndex].borderColor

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
//     <div className='min-h-screen bg-[#f5f9fc] p-2'>
//       <div className='mx-auto max-w-7xl'>
//         <div className='mb-2 overflow-hidden border-none'>
//           <Tabs defaultValue='material' className='w-full'>
//             <TabsContent value='material' className='p-0'>
//               <div className='grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6'>
//                 {columns.map(column => (
//                   <div
//                     key={column.id}
//                     data-column-id={column.id}
//                     onDragOver={e => handleDragOver(e, column.id)}
//                     onDrop={e => handleDrop(e, column.id)}
//                     className={`${dragOverColumn === column.id ? 'column-highlight' : ''}`}
//                   >
//                     <div
//                       className={`ml-2 w-fit rounded-t-[20px] ${column.bgColor} px-4 py-2 font-medium text-white`}
//                     >
//                       {column.title}
//                     </div>

//                     {column.cards.map((card, cardIndex) => (
//                       <Card
//                         key={card.id}
//                         id={card.id}
//                         bgColor={card.bgColor}
//                         borderColor={card.borderColor}
//                         title={card.title}
//                         date={card.date}
//                         status={card.status}
//                         statusColor={card.statusColor}
//                         avatar={card.avatar}
//                         index={cardIndex}
//                         columnId={column.id}
//                         onDragStart={handleDragStart}
//                         onDragOver={handleDragOverCard}
//                         onDragLeave={handleDragLeave}
//                         onDragEnd={handleDragEnd}
//                         onTouchStart={handleTouchStart}
//                         onTouchMove={handleTouchMove}
//                         onTouchEnd={handleTouchEnd}
//                         isDragging={draggedCard?.cardId === card.id}
//                         isOver={dragOverCardId === card.id}
//                         overPosition={dragOverPosition}
//                       />
//                     ))}
//                     <div className='mt-4 flex w-full justify-end px-1'>
//                       <Button
//                         className={`${column.title == 'Priority 1' ? 'itemGridPending' : column.title == 'Priority 2' ? 'itemGridUnderApproval' : 'itemGridProcessed'} h-8 w-full rounded-full text-xs`}
//                       >
//                         <Plus className='mr-1 h-4 w-4' /> Add New Line
//                       </Button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </div>
//     </div>
//   )
// }

// interface CardProps {
//   id: string
//   bgColor: string
//   borderColor: string
//   title: string
//   date: string
//   status: string
//   statusColor: string
//   avatar: string
//   index: number
//   columnId: string
//   onDragStart: (
//     e: React.DragEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => void
//   onDragOver: (e: React.DragEvent, cardId: string, columnId: string) => void
//   onDragLeave: () => void
//   onDragEnd: () => void
//   onTouchStart: (
//     e: React.TouchEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => void
//   onTouchMove: (e: React.TouchEvent) => void
//   onTouchEnd: (e: React.TouchEvent) => void
//   isDragging: boolean
//   isOver: boolean
//   overPosition: 'top' | 'bottom' | null
// }

// function Card({
//   id,
//   bgColor,
//   borderColor,
//   title,
//   date,
//   statusColor,
//   index,
//   columnId,
//   onDragStart,
//   onDragOver,
//   onDragLeave,
//   onDragEnd,
//   onTouchStart,
//   onTouchMove,
//   onTouchEnd,
//   isDragging,
//   isOver,
//   overPosition
// }: CardProps) {
//   const getTypeStyles = (type: string) => {
//     switch (type) {
//       case 'NOOS Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Promotion Productions':
//         return 'bg-[#FFF8E6] text-[#B99B4B]'
//       case 'Home Textile Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       case 'Airfryer Productions':
//         return 'bg-[#E6FFF8] text-[#4BB99B]'
//       case 'Pakistan Productions':
//         return 'bg-[#F1FFE6] text-[#4BB94B]'
//       case 'Bangladesh Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'China Productions':
//         return 'bg-[#FFE6E6] text-[#B94B4B]'
//       case 'Suitcases Productions':
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//       case 'Candles Productions':
//         return 'bg-[#FFE6F7] text-[#B94B99]'
//       default:
//         return 'bg-[#EEF1FF] text-[#4B57B9]'
//     }
//   }

//   return (
//     <>
//       {isOver && overPosition === 'top' && (
//         <div className='card-drop-indicator'></div>
//       )}
//       <div
//         id={`card-${id}`}
//         className={`${bgColor} border-l-[7px] border-opacity-80 ${borderColor} draggable-card relative mb-4 rounded-lg px-2 py-4 md:p-4 ${isDragging ? 'dragging' : ''}`}
//         draggable
//         onDragStart={e => onDragStart(e, id, columnId, index)}
//         onDragOver={e => onDragOver(e, id, columnId)}
//         onDragLeave={onDragLeave}
//         onDragEnd={onDragEnd}
//         onTouchStart={e => onTouchStart(e, id, columnId, index)}
//         onTouchMove={onTouchMove}
//         onTouchEnd={onTouchEnd}
//       >
//         <div className='absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm'>
//           {/* <svg
//             xmlns='http://www.w3.org/2000/svg'
//             width='16'
//             height='16'
//             viewBox='0 0 24 24'
//             fill='none'
//             stroke='currentColor'
//             strokeWidth='2'
//             strokeLinecap='round'
//             strokeLinejoin='round'
//             className='text-gray-400'
//           >
//             <circle cx='12' cy='12' r='1' />
//             <circle cx='12' cy='5' r='1' />
//             <circle cx='12' cy='19' r='1' />
//           </svg> */}
//           <Ellipsis className='h-4 w-4 text-gray-600' />
//         </div>

//         <div
//           className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(title)}`}
//         >
//           {title}
//         </div>

//         <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
//           <div>
//             <div className='font-semibold text-gray-700'>VENDOR ID</div>
//             <div className='text-gray-600'>1001</div>
//           </div>
//           <div>
//             <div className='font-semibold text-gray-700'>CONTACT</div>
//             <div className='text-gray-600'>+49 323 232 ...</div>
//           </div>
//           <div>
//             <div className='font-semibold text-gray-700'>
//               ADDITIONAL INFORMATION
//             </div>
//             <div className='text-gray-600'>Reliable partner...</div>
//           </div>
//         </div>

//         <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
//           <div>
//             <div className='font-semibold text-gray-700'>VENDOR NAME</div>
//             <div className='flex items-center gap-1 text-gray-600'>
//               <Avatar className='h-6 w-6'>
//                 <AvatarImage
//                   src='https://avatar.iran.liara.run/public/33'
//                   alt='avatar'
//                 />
//                 <AvatarFallback>{'Laura'.charAt(0)}</AvatarFallback>
//               </Avatar>
//               Laura Smits
//             </div>
//           </div>
//           <div>
//             <div className='font-semibold text-gray-700'>ADDRESS</div>
//             <div className='text-gray-600'>Colton road, Nz</div>
//           </div>
//           <div>
//             <div className='relative'>
//               <div className='font-semibold text-gray-700'>COUNTRY</div>
//               <div className='flex items-center gap-1'>
//                 <Image src={paksvg} alt='Pakistan' width={18} height={18} />
//                 <ChevronRight className='h-4 w-4' />
//                 <Image src={chsvg} alt='China' width={18} height={18} />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className='mb-4 grid grid-cols-3 gap-2 text-xs'>
//           <div>
//             <div className='font-semibold text-gray-700'>VENDOR EMAIL</div>
//             <div className='text-gray-600'>li@ft.com</div>
//           </div>
//           <div className='col-span-2'>
//             <div className='font-semibold text-gray-700'>CATEGORY</div>
//             <div className='text-gray-600'>Colton </div>
//           </div>
//         </div>

//         <div className='mt-2 flex items-center justify-between border-t pt-2'>
//           <div
//             className={`flex ${statusColor} items-center rounded-full px-2 py-1`}
//           >
//             <Avatar className='h-6 w-6 border bg-slate-300'>
//               <AvatarImage src='https://avatar.iran.liara.run/public/25' />
//               <AvatarFallback>A</AvatarFallback>
//             </Avatar>
//             <span
//               className={`rounded-full px-1 py-0.5 text-xs text-white md:px-2`}
//             >
//               95 out of 100 Completed
//             </span>
//           </div>
//           <div className='flex items-center'>
//             <svg
//               xmlns='http://www.w3.org/2000/svg'
//               width='16'
//               height='16'
//               viewBox='0 0 24 24'
//               fill='none'
//               stroke='currentColor'
//               strokeWidth='2'
//               strokeLinecap='round'
//               strokeLinejoin='round'
//               className='mr-1 text-blue-500'
//             >
//               <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
//               <line x1='16' y1='2' x2='16' y2='6' />
//               <line x1='8' y1='2' x2='8' y2='6' />
//               <line x1='3' y1='10' x2='21' y2='10' />
//             </svg>
//             <span className='text-xs font-medium'>{date}</span>
//           </div>
//         </div>
//       </div>
//       {isOver && overPosition === 'bottom' && (
//         <div className='card-drop-indicator'></div>
//       )}
//     </>
//   )
// }




"use client"

import type React from "react"
import { useEffect, useRef, useState, useMemo } from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Plus, X } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import Image from "next/image"
import paksvg from "@/assets/shipment/overview/flags/Pak.svg"
import chsvg from "@/assets/shipment/overview/flags/CH.svg"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectFilteredSuppliersByPriority } from '@/store/modules/suppliers/selectors'
import { updateSupplierUserPriorityAsync } from '@/store/modules/suppliers/thunks'
import { Supplier } from '@/store/modules/suppliers/types'
import { toast } from 'react-toastify'
import MenuPopover from "../MenuPopover"
import { useSupplierFilter } from '@/contexts/SupplierFilterContext'
import { MoreVertical } from "lucide-react"  // Add to existing lucide-react import line, so it becomes: import { Ellipsis, Plus, X, MoreVertical } from "lucide-react"
import UserDetailModal, { UserDetailModalProps } from "../dashboard/team/UserDetailModal"

// Helper function to get country flag
const getCountryFlag = (country: string) => {
  const countryLower = country.toLowerCase()
  if (countryLower.includes('pakistan')) return paksvg
  if (countryLower.includes('china')) return chsvg
  if (countryLower.includes('germany')) return chsvg // You can add more flags
  return paksvg // Default flag
}

// Define column and card types
interface CardData {
  id: string
  country: string
  vendor: string
  bgColor: string
  borderColor: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
  uniqueKey: string
  address: string
  email: string
  category: string
  contactName: string
}

interface ColumnData {
  id: string
  title: string
  bgColor: string
  borderColor: string
  cards: CardData[]
}

export default function SuppliersBoardView() {
  const dispatch = useAppDispatch()
  // const router = useRouter()
  const [loading, setLoading] = useState(false)
  const { searchTerm, statusFilter, countryFilter } = useSupplierFilter()
  const [isUserDetailModalOpen, setIsUserDetailModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<UserDetailModalProps['user'] | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState<{ [key: string]: boolean }>({})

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


  const handleDetailsClick = (card: CardData) => {
    const userDetail = {
      id: card.id || card.uniqueKey,
      name: card.contactName.split(' ')[0] || card.contactName,
      lastName: card.contactName.split(' ').slice(1).join(' ') || '',
      email: card.email,
      position: card.category,
      role: card.category, // You can change this to a static value like 'supplier' if needed
      date: card.date, // Uses the formatted created date from CardData
      profileImage: card.avatar,
      phoneNumber: '', // Add actual phone if available in CardData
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

  // Convert API suppliers to CardData format while preserving the existing design
  const convertSupplierToCard = (supplier: Supplier): CardData => ({
    id: supplier.uniqueKey || supplier.supplierUsers[0]?._id || supplier._id,
    country: supplier.country,
    vendor: supplier.vendorId,
    bgColor: "bg-white",
    borderColor: "border-[#f25c54]", // Will be updated based on column
    title: `${supplier.companyName} Productions`,
    date: new Date(supplier.createdAt).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/,/, "").toUpperCase(),
    status: supplier.status === 'active' ? "Completed" : "Not Completed",
    statusColor: supplier.status === 'active' ? "bg-[#71CD43]" : "bg-[#FF6B6B]",
    avatar: supplier.supplierUsers[0]?.profileImage || `https://avatar.iran.liara.run/public/${supplier.companyName.length + 30}`,
    uniqueKey: supplier.uniqueKey || supplier.supplierUsers[0]?._id || supplier._id,
    address: `${supplier.city}, ${supplier.state}, ${supplier.country}`,
    email: supplier.supplierUsers[0]?.email || supplier.email || 'N/A',
    category: supplier.supplierUsers[0]?.position || 'Supplier',
    contactName: supplier.supplierUsers[0]?.name || supplier.defaultOrderContact || 'N/A',
  })

  // Memoized columns with API data
  const columns = useMemo(() => [
    {
      id: "legenda",
      title: "Legenda",
      bgColor: "bg-[#f25c54]",
      borderColor: "border-[#f25c54]",
      cards: legendaSuppliers.map(convertSupplierToCard),
    },
    {
      id: "priority2",
      title: "Priority 2",
      bgColor: "bg-[#8a7fde]",
      borderColor: "border-[#8a7fde]",
      cards: priority2Suppliers.map(convertSupplierToCard),
    },
    {
      id: "priority3",
      title: "Priority 3",
      bgColor: "bg-[#ffc107]",
      borderColor: "border-[#ffc107]",
      cards: priority3Suppliers.map(convertSupplierToCard),
    },
  ], [legendaSuppliers, priority2Suppliers, priority3Suppliers])

  // State for drag and drop
  const [columnsState, setColumnsState] = useState<ColumnData[]>(columns)

  // Update columns state when API data changes
  useEffect(() => {
    setColumnsState(columns)
  }, [columns])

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
  const [newSupplier, setNewSupplier] = useState({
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
    // country: {
    //   primary: paksvg,
    //   secondary: chsvg,
    // },
    country: "pk",
    additionalInfo: "Reliable partner...",
  })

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
    } else if (field === "country.primary") {
      setNewSupplier({
        ...newSupplier,
        // country: {
        //   ...newSupplier.country,
        //   primary: value,
        // },
        country: value,
      })
    } else if (field === "country.secondary") {
      setNewSupplier({
        ...newSupplier,
        // country: {
        //   ...newSupplier.country,
        //   secondary: value,
        // },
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
    const newCard: CardData = {
      id: `card${Date.now()}`,
      country: newSupplier.country,
      vendor: newSupplier.vendorId,
      bgColor: "bg-white",
      borderColor: columns.find((col) => col.id === activePopoverColumn)?.borderColor || "border-gray-300",
      title: `${newSupplier.vendor.name} Productions`,
      date: new Date()
        .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
        .replace(/,/, "")
        .toUpperCase(),
      status: "In Progress",
      statusColor: "bg-[#71CD43]",
      avatar: newSupplier.vendor.logo || `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 50) + 30}`,
      uniqueKey: `new-card-${Date.now()}`,
      address: newSupplier.address,
      email: newSupplier.contactEmail,
      category: newSupplier.category,
      contactName: newSupplier.contactName,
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
      // country: {
      //   primary: paksvg,
      //   secondary: chsvg,
      // },
      country: "pk",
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

    console.log('Drop event:', { cardId, sourceColumnId, targetColumnId })

    // Move the card from source column to target column
    setColumnsState((prevColumns) => {
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnData[]

      // Find the source and target columns
      const sourceColumnIndex = newColumns.findIndex((col) => col.id === sourceColumnId)
      const targetColumnIndex = newColumns.findIndex((col) => col.id === targetColumnId)

      if (sourceColumnIndex === -1 || targetColumnIndex === -1) {
        return prevColumns
      }

      // Find the card in the source column
      const cardIndex = newColumns[sourceColumnIndex].cards.findIndex((card) => card.id === cardId)

      console.log('Looking for card with ID:', cardId)
      console.log('Available cards in source column:', newColumns[sourceColumnIndex].cards.map(c => ({ id: c.id, title: c.title })))
      console.log('Found card at index:', cardIndex)

      if (cardIndex === -1) {
        console.error('Card not found in source column')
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
      setColumnsState((prevColumns) => {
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
      <div className="mx-auto max-w-auto">
        <div className="mb-2 overflow-hidden border-none">
          <Tabs defaultValue="material" className="w-full">
            <TabsContent value="material" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {loading ? (
                  <div className="col-span-3 flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2">Loading suppliers...</span>
                  </div>
                ) : (
                  columnsState.map((column) => (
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

                      {column.cards.length > 0 ? (
                        column.cards.map((card, cardIndex) => (
                          <Card
                            key={card.uniqueKey}
                            id={card.id}
                            vendorId={card.vendor}
                            bgColor={card.bgColor}
                            borderColor={card.borderColor}
                            title={card.title}
                            date={card.date}
                            status={card.status}
                            statusColor={card.statusColor}
                            avatar={card.avatar}
                            index={cardIndex}
                            columnId={column.id}
                            onDragStart={handleDragStart}
                            onDragOver={handleDragOverCard}
                            onDragLeave={handleDragLeave}
                            onDragEnd={handleDragEnd}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                            isDragging={draggedCard?.cardId === card.id}
                            isOver={dragOverCardId === card.id}
                            overPosition={dragOverPosition}
                            address={card.address}
                            email={card.email}
                            category={card.category}
                            contactName={card.contactName}
                            country={card.country}
                            isMenuOpen={isMenuOpen[card.uniqueKey] || false}
                            onMenuOpenChange={(open) => setIsMenuOpen(prev => ({ ...prev, [card.uniqueKey]: open }))}
                            onDetails={() => handleDetailsClick(card)}
                          />
                        ))
                      ) : (
                        <div className="flex items-center justify-center py-8 text-gray-500">
                          No suppliers found for {column.title}
                        </div>
                      )}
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
                              className={`${column.title == "Priority 1" ? "itemGridPending" : column.title == "Priority 2" ? "itemGridUnderApproval" : "itemGridProcessed"} h-8 w-full rounded-full text-xs`}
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

                              <div className="grid gap-3">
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
                                      placeholder="1001"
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
                                <Button className="text-blue-950 bg-transparent rounded-full" size="sm" onClick={() => setActivePopoverColumn(null)}>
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
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <UserDetailModal
        isOpen={isUserDetailModalOpen}
        onClose={() => setIsUserDetailModalOpen(false)}
        user={selectedUser}
      />
    </div>
  )
}

interface CardProps {
  id: string
  vendorId: string
  bgColor: string
  borderColor: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
  index: number
  columnId: string
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string, index: number) => void
  onDragOver: (e: React.DragEvent, cardId: string, columnId: string) => void
  onDragLeave: () => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, cardId: string, columnId: string, index: number) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
  isDragging: boolean
  isOver: boolean
  overPosition: "top" | "bottom" | null
  address: string
  email: string
  category: string
  contactName: string
  country: string
  isMenuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
  onDetails: () => void
}

function Card({
  id,
  vendorId,
  bgColor,
  borderColor,
  title,
  date,
  // status,
  statusColor,
  avatar,
  index,
  columnId,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  isDragging,
  isOver,
  overPosition,
  address,
  email,
  category,
  // contactName,
  country,
  isMenuOpen,
  onMenuOpenChange,
  onDetails,
}: CardProps) {
  const router = useRouter()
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

  return (
    <>
      {isOver && overPosition === "top" && <div className="card-drop-indicator"></div>}
      <div
        id={`card-${id}`}
        className={`${bgColor} border-l-[7px] border-opacity-80 ${borderColor} draggable-card relative mb-4 rounded-lg px-2 py-4 md:p-4 ${isDragging ? "dragging" : ""}`}
        draggable
        onDragStart={(e) => onDragStart(e, id, columnId, index)}
        onDragOver={(e) => onDragOver(e, id, columnId)}
        onDragLeave={onDragLeave}
        onDragEnd={onDragEnd}
        onTouchStart={(e) => onTouchStart(e, id, columnId, index)}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => router.push(`/suppliers/detail`, { scroll: false })}
      >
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
          open={isMenuOpen}
          onOpenChange={onMenuOpenChange}
          onDetails={() => {
            onDetails()
            onMenuOpenChange(false)  // Close the menu after clicking details
          }}
          userRole="supplier"
          isConditionallyRendered={true}
        />

        <div className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles(title)}`}>{title}</div>

        <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-semibold text-gray-700">VENDOR ID</div>
            <div className="text-gray-600">{vendorId}</div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">CONTACT</div>
            <div className="text-gray-600">+49 323 232 ...</div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">ADDITIONAL INFORMATION</div>
            <div className="text-gray-600">Reliable partner...</div>
          </div>
        </div>

        <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-semibold text-gray-700">VENDOR NAME</div>
            <div className="flex items-center gap-1 text-gray-600">
              <Avatar className="h-6 w-6">
                <AvatarImage src={avatar} alt="avatar" />
                <AvatarFallback>{title.charAt(0)}</AvatarFallback>
              </Avatar>
              {title.replace(" Productions", "")}
            </div>
          </div>
          <div>
            <div className="font-semibold text-gray-700">ADDRESS</div>
            <div className="text-gray-600">{address}</div>
          </div>
          <div>
            <div className="relative">
              <div className="font-semibold text-gray-700">COUNTRY</div>
              <div className="flex items-center gap-1">
                <Image src={getCountryFlag(country) || "/placeholder.svg"} alt={country} width={18} height={18} />
                <span className="text-xs text-gray-600">{country}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-semibold text-gray-700">VENDOR EMAIL</div>
            <div className="text-gray-600">{email}</div>
          </div>
          <div className="col-span-2">
            <div className="font-semibold text-gray-700">CATEGORY</div>
            <div className="text-gray-600">{category}</div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t pt-2">
          <div className={`flex ${statusColor} items-center rounded-full px-2 py-1`}>
            <Avatar className="h-6 w-6 border bg-slate-300">
              <AvatarImage src="https://avatar.iran.liara.run/public/25" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <span className={`rounded-full px-1 py-0.5 text-xs text-white md:px-2`}>95 out of 100 Completed</span>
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
