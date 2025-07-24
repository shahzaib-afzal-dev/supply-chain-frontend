// 'use client'

// import type React from 'react'
// import { useState, useEffect, useRef } from 'react'
// import { Tabs, TabsContent } from '@/components/ui/tabs'
// import { CirclePlus, EllipsisVertical } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import Image from 'next/image'
// import tabBorderSvg from '@/assets/shipment/overview/tabBorder.svg'
// import { Avatar } from '@/components/ui/avatar'
// import { AvatarImage, AvatarFallback } from '@/components/ui/avatar'
// import TaskDetailModal from '@/components/organism/product-development/boardView/TaskDetailModal'
// import MenuPopover from '../MenuPopover'

// type TransportType = 'Supplier' | 'Attributes' | 'Material'

// // Define card data structure
// interface CardData {
//   id: string
//   title: string
//   date: string
//   status: string
//   statusColor: string
//   avatar: string
//   column: 'pending' | 'underApproval' | 'processed'
//   isActive?: boolean
//   matne: string
//   mtart: string
//   brgew: string
//   laeda: string
//   matxl: string
//   lvorm: string
//   meins: string
//   completionRate: string
// }

// // Task interface for modal compatibility
// interface Task {
//   id: string
//   title: string
//   description?: string
//   column: string
//   content: string
//   assignee: {
//     avatar: string
//     name: string
//     initials: string
//   }
//   commentCount: number
//   filters?: string[]
//   projects?: string[]
//   status?: string
//   comments?: string[]
//   isActive?: boolean
// }

// const dragStyles = `
//   .dragging {
//     box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//     border: 2px solid #3b82f6;
//     transform: scale(1.02);
//     z-index: 50;
//     opacity: 0.8;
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

//   .column-drop-target {
//     background-color: rgba(59, 130, 246, 0.1);
//     border-radius: 0.5rem;
//     transition: all 0.2s ease;
//   }
// `

// export default function ItemBoardView() {
//   const [activeType, setActiveType] = useState<TransportType>('Material')
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedTask, setSelectedTask] = useState<Task | null>(null)

//   // Drag and drop states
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

//   // Touch drag states
//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
//   const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
//   const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(
//     null
//   )
//   const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
//   const touchMoveCountRef = useRef<number>(0)

//   const [cardsData, setCardsData] = useState<CardData[]>([
//     {
//       id: 'card1',
//       title: 'NOOS Productions',
//       date: '23 APR 2024',
//       status: 'Completed',
//       statusColor: 'bg-[#71CD43]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'pending',
//       isActive: false,
//       matne: '000000000538E',
//       mtart: 'ZCHAD4',
//       brgew: '0.01',
//       laeda: '10/09/2024',
//       matxl: 'ZCHAD4',
//       lvorm: 'FMAA',
//       meins: 'PCS',
//       completionRate: '95 out of 100 Completed'
//     },
//     {
//       id: 'card2',
//       title: 'Airfryer Productions',
//       date: '23 APR 2024',
//       status: 'Completed',
//       statusColor: 'bg-[#71CD43]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'pending',
//       isActive: false,
//       matne: '000000000539E',
//       mtart: 'ZCHAD5',
//       brgew: '0.02',
//       laeda: '11/09/2024',
//       matxl: 'ZCHAD5',
//       lvorm: 'FMAB',
//       meins: 'PCS',
//       completionRate: '87 out of 100 Completed'
//     },
//     {
//       id: 'card3',
//       title: 'China Productions',
//       date: '16 AUG 2024',
//       status: 'Not Completed',
//       statusColor: 'bg-[#71CD43]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'pending',
//       isActive: false,
//       matne: '000000000540E',
//       mtart: 'ZCHAD6',
//       brgew: '0.03',
//       laeda: '12/09/2024',
//       matxl: 'ZCHAD6',
//       lvorm: 'FMAC',
//       meins: 'PCS',
//       completionRate: '45 out of 100 Completed'
//     },
//     {
//       id: 'card4',
//       title: 'Promotion Productions',
//       date: '14 AUG 2024',
//       status: 'Not Completed',
//       statusColor: 'bg-[#2CC1AE]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'underApproval',
//       isActive: false,
//       matne: '000000000541E',
//       mtart: 'ZCHAD7',
//       brgew: '0.04',
//       laeda: '13/09/2024',
//       matxl: 'ZCHAD7',
//       lvorm: 'FMAD',
//       meins: 'PCS',
//       completionRate: '78 out of 100 Completed'
//     },
//     {
//       id: 'card5',
//       title: 'Pakistan Productions',
//       date: '14 AUG 2024',
//       status: 'Not Completed',
//       statusColor: 'bg-[#2CC1AE]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'underApproval',
//       isActive: false,
//       matne: '000000000542E',
//       mtart: 'ZCHAD8',
//       brgew: '0.05',
//       laeda: '14/09/2024',
//       matxl: 'ZCHAD8',
//       lvorm: 'FMAE',
//       meins: 'PCS',
//       completionRate: '92 out of 100 Completed'
//     },
//     {
//       id: 'card6',
//       title: 'Suitcases Productions',
//       date: '23 APR 2024',
//       status: 'Completed',
//       statusColor: 'bg-[#2CC1AE]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'underApproval',
//       isActive: false,
//       matne: '000000000543E',
//       mtart: 'ZCHAD9',
//       brgew: '0.06',
//       laeda: '15/09/2024',
//       matxl: 'ZCHAD9',
//       lvorm: 'FMAF',
//       meins: 'PCS',
//       completionRate: '100 out of 100 Completed'
//     },
//     {
//       id: 'card7',
//       title: 'Home Textile Productions',
//       date: '09 MAR 2024',
//       status: 'Completed',
//       statusColor: 'bg-[#C12C2C]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'processed',
//       isActive: false,
//       matne: '000000000544E',
//       mtart: 'ZCHAD10',
//       brgew: '0.07',
//       laeda: '16/09/2024',
//       matxl: 'ZCHAD10',
//       lvorm: 'FMAG',
//       meins: 'PCS',
//       completionRate: '88 out of 100 Completed'
//     },
//     {
//       id: 'card8',
//       title: 'Bangladesh Productions',
//       date: '23 APR 2024',
//       status: 'Completed',
//       statusColor: 'bg-[#C12C2C]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'processed',
//       isActive: false,
//       matne: '000000000545E',
//       mtart: 'ZCHAD11',
//       brgew: '0.08',
//       laeda: '17/09/2024',
//       matxl: 'ZCHAD11',
//       lvorm: 'FMAH',
//       meins: 'PCS',
//       completionRate: '76 out of 100 Completed'
//     },
//     {
//       id: 'card9',
//       title: 'Candles Productions',
//       date: '14 AUG 2024',
//       status: 'Not Completed',
//       statusColor: 'bg-[#C12C2C]',
//       avatar: '/placeholder.svg?height=40&width=40',
//       column: 'processed',
//       isActive: false,
//       matne: '000000000546E',
//       mtart: 'ZCHAD12',
//       brgew: '0.09',
//       laeda: '18/09/2024',
//       matxl: 'ZCHAD12',
//       lvorm: 'FMAI',
//       meins: 'PCS',
//       completionRate: '63 out of 100 Completed'
//     }
//   ])

//   const buttons = [
//     { type: 'Material', label: 'Material' },
//     { type: 'Attributes', label: 'Attributes' },
//     { type: 'Supplier', label: 'Supplier' }
//   ] as const

//   // Cleanup effect
//   useEffect(() => {
//     return () => {
//       if (touchTimeoutRef.current) {
//         clearTimeout(touchTimeoutRef.current)
//       }
//       if (touchCardClone && document.body.contains(touchCardClone)) {
//         document.body.removeChild(touchCardClone)
//       }
//     }
//   }, [touchCardClone])

//   // Convert CardData to Task for modal compatibility
//   const convertCardToTask = (card: CardData): Task => {
//     return {
//       id: card.id,
//       title: card.title,
//       description: `${card.title} - Material: ${card.matne}`,
//       column: card.column,
//       content: `Production details for ${card.title}. Material code: ${card.matne}, Type: ${card.mtart}`,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/25',
//         name: 'Production Manager',
//         initials: 'PM'
//       },
//       commentCount: 0,
//       filters: [card.status],
//       projects: [card.title],
//       status: card.status,
//       comments: [],
//       isActive: card.isActive
//     }
//   }

//   // Handle delete card
//   const handleDeleteCard = (cardId: string) => {
//     setCardsData(prevCards => prevCards.filter(card => card.id !== cardId))

//     // If the deleted card was selected in modal, close the modal
//     if (selectedTask && selectedTask.id === cardId) {
//       setIsModalOpen(false)
//       setSelectedTask(null)
//     }
//   }

//   // Handle double click to set active card and open modal
//   const handleDoubleClick = (cardId: string) => {
//     console.log(touchSourceColumnId, touchSourceIndex)
//     const foundCard = cardsData.find(card => card.id === cardId)
//     if (!foundCard) return

//     const updatedCards = cardsData.map(card => ({
//       ...card,
//       isActive: card.id === cardId
//     }))
//     setCardsData(updatedCards)

//     const taskForModal = convertCardToTask({ ...foundCard, isActive: true })
//     setSelectedTask(taskForModal)
//     setIsModalOpen(true)
//   }

//   // Handle task update from modal
//   const handleTaskUpdate = (updatedTask: Task) => {
//     const updatedCards = cardsData.map(card => {
//       if (card.id === updatedTask.id) {
//         return {
//           ...card,
//           title: updatedTask.title || card.title,
//           status: updatedTask.status || card.status,
//           isActive: updatedTask.isActive || false
//         }
//       }
//       return card
//     })
//     setCardsData(updatedCards)

//     if (selectedTask && selectedTask.id === updatedTask.id) {
//       setSelectedTask(updatedTask)
//     }
//   }

//   // Drag handlers
//   const handleDragStart = (
//     e: React.DragEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => {
//     e.dataTransfer.setData('cardId', cardId)
//     e.dataTransfer.setData('sourceColumnId', columnId)
//     e.dataTransfer.setData('sourceIndex', index.toString())
//     e.dataTransfer.effectAllowed = 'move'
//     setDraggedCard({ cardId, columnId, index })

//     setTimeout(() => {
//       const element = document.getElementById(`card-${cardId}`)
//       if (element) {
//         element.style.opacity = '0.8'
//         element.classList.add('dragging')
//       }
//     }, 0)
//   }

//   const handleDragOver = (e: React.DragEvent, columnId: string) => {
//     e.preventDefault()
//     setDragOverColumn(columnId)
//   }

//   const handleDragOverCard = (e: React.DragEvent, cardId: string) => {
//     e.preventDefault()
//     if (draggedCard?.cardId === cardId) return

//     setDragOverCardId(cardId)
//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? 'top' : 'bottom'
//     setDragOverPosition(position)
//   }

//   const handleDragLeave = () => {
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
//     e.preventDefault()
//     const cardId = e.dataTransfer.getData('cardId')
//     // const sourceColumnId = e.dataTransfer.getData("sourceColumnId")

//     const columnMapping: {
//       [key: string]: 'pending' | 'underApproval' | 'processed'
//     } = {
//       pending: 'pending',
//       underApproval: 'underApproval',
//       processed: 'processed'
//     }

//     const targetColumn = columnMapping[targetColumnId]
//     if (!targetColumn) return

//     setCardsData(prevCards => {
//       const newCards = [...prevCards]
//       const draggedCardIndex = newCards.findIndex(card => card.id === cardId)
//       if (draggedCardIndex === -1) return prevCards

//       // Remove the dragged card from its current position
//       const [draggedCard] = newCards.splice(draggedCardIndex, 1)

//       // Update the card's column
//       const updatedCard = { ...draggedCard, column: targetColumn }

//       // Find the target position
//       let insertIndex = newCards.filter(
//         card => card.column === targetColumn
//       ).length

//       if (dragOverCardId) {
//         const targetCardIndex = newCards.findIndex(
//           card => card.id === dragOverCardId
//         )
//         if (targetCardIndex !== -1) {
//           // Calculate the insert position based on the target card's position within its column
//           const cardsBeforeTarget = newCards
//             .slice(0, targetCardIndex)
//             .filter(card => card.column === targetColumn)
//           const targetCardColumnIndex = cardsBeforeTarget.length

//           if (dragOverPosition === 'top') {
//             insertIndex = targetCardColumnIndex
//           } else {
//             insertIndex = targetCardColumnIndex + 1
//           }
//         }
//       }

//       // Find the actual array index where we should insert the card
//       const columnCards = newCards.filter(card => card.column === targetColumn)
//       let actualInsertIndex = newCards.length // Default to end

//       if (insertIndex === 0) {
//         // Insert at the beginning of the column
//         const firstCardOfColumn = newCards.find(
//           card => card.column === targetColumn
//         )
//         if (firstCardOfColumn) {
//           actualInsertIndex = newCards.findIndex(
//             card => card.id === firstCardOfColumn.id
//           )
//         }
//       } else if (insertIndex < columnCards.length) {
//         // Insert at a specific position within the column
//         const targetCard = columnCards[insertIndex]
//         if (targetCard) {
//           actualInsertIndex = newCards.findIndex(
//             card => card.id === targetCard.id
//           )
//         }
//       }

//       // Insert the card at the calculated position
//       newCards.splice(actualInsertIndex, 0, updatedCard)

//       return newCards
//     })

//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   const handleDragEnd = () => {
//     const cards = document.querySelectorAll('.draggable-card')
//     cards.forEach(card => {
//       const cardElement = card as HTMLElement
//       cardElement.style.opacity = '1'
//       cardElement.style.transform = 'translateY(0)'
//       cardElement.classList.remove('dragging')
//     })

//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//   }

//   // Touch handlers
//   const handleTouchStart = (
//     e: React.TouchEvent,
//     cardId: string,
//     columnId: string,
//     index: number
//   ) => {
//     const touch = e.touches[0]
//     const card = e.currentTarget as HTMLElement
//     const rect = card.getBoundingClientRect()

//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top
//     })

//     setTouchSourceColumnId(columnId)
//     setTouchSourceIndex(index)
//     touchMoveCountRef.current = 0

//     touchTimeoutRef.current = setTimeout(() => {
//       setTouchDragging(true)
//       setDraggedCard({ cardId, columnId, index })
//       setTouchCard(card)

//       const clone = card.cloneNode(true) as HTMLElement
//       clone.classList.add('touch-dragging')
//       clone.style.width = `${rect.width}px`
//       clone.style.left = `${touch.clientX - touchOffset.x}px`
//       clone.style.top = `${touch.clientY - touchOffset.y}px`
//       document.body.appendChild(clone)
//       setTouchCardClone(clone)

//       card.style.opacity = '0.4'
//     }, 200)
//   }

//   const handleTouchMove = (e: React.TouchEvent) => {
//     touchMoveCountRef.current += 1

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

//     e.preventDefault()
//     const touch = e.touches[0]

//     touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
//     touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

//     const elementsUnderTouch = document.elementsFromPoint(
//       touch.clientX,
//       touch.clientY
//     )
//     let columnElement = null

//     for (const element of elementsUnderTouch) {
//       if (element.hasAttribute('data-column-id')) {
//         columnElement = element as HTMLElement
//         break
//       }
//     }

//     setDragOverColumn(null)
//     document.querySelectorAll('[data-column-id]').forEach(col => {
//       col.classList.remove('column-drop-target')
//     })

//     if (columnElement) {
//       const columnId = columnElement.getAttribute('data-column-id')
//       setDragOverColumn(columnId)
//       columnElement.classList.add('column-drop-target')
//     }
//   }

//   const handleTouchEnd = () => {
//     if (touchTimeoutRef.current) {
//       clearTimeout(touchTimeoutRef.current)
//       touchTimeoutRef.current = null
//     }

//     if (!touchDragging) return

//     if (dragOverColumn) {
//       const columnMapping: {
//         [key: string]: 'pending' | 'underApproval' | 'processed'
//       } = {
//         pending: 'pending',
//         underApproval: 'underApproval',
//         processed: 'processed'
//       }

//       const targetColumn = columnMapping[dragOverColumn]
//       if (targetColumn && draggedCard) {
//         setCardsData(prevCards => {
//           const newCards = [...prevCards]
//           const draggedCardIndex = newCards.findIndex(
//             card => card.id === draggedCard.cardId
//           )
//           if (draggedCardIndex === -1) return prevCards

//           // Remove the dragged card from its current position
//           const [draggedCardData] = newCards.splice(draggedCardIndex, 1)

//           // Update the card's column
//           const updatedCard = { ...draggedCardData, column: targetColumn }

//           // Find the target position
//           let insertIndex = newCards.filter(
//             card => card.column === targetColumn
//           ).length

//           if (dragOverCardId) {
//             const targetCardIndex = newCards.findIndex(
//               card => card.id === dragOverCardId
//             )
//             if (targetCardIndex !== -1) {
//               // Calculate the insert position based on the target card's position within its column
//               const cardsBeforeTarget = newCards
//                 .slice(0, targetCardIndex)
//                 .filter(card => card.column === targetColumn)
//               const targetCardColumnIndex = cardsBeforeTarget.length

//               if (dragOverPosition === 'top') {
//                 insertIndex = targetCardColumnIndex
//               } else {
//                 insertIndex = targetCardColumnIndex + 1
//               }
//             }
//           }

//           // Find the actual array index where we should insert the card
//           const columnCards = newCards.filter(
//             card => card.column === targetColumn
//           )
//           let actualInsertIndex = newCards.length // Default to end

//           if (insertIndex === 0) {
//             // Insert at the beginning of the column
//             const firstCardOfColumn = newCards.find(
//               card => card.column === targetColumn
//             )
//             if (firstCardOfColumn) {
//               actualInsertIndex = newCards.findIndex(
//                 card => card.id === firstCardOfColumn.id
//               )
//             }
//           } else if (insertIndex < columnCards.length) {
//             // Insert at a specific position within the column
//             const targetCard = columnCards[insertIndex]
//             if (targetCard) {
//               actualInsertIndex = newCards.findIndex(
//                 card => card.id === targetCard.id
//               )
//             }
//           }

//           // Insert the card at the calculated position
//           newCards.splice(actualInsertIndex, 0, updatedCard)

//           return newCards
//         })
//       }
//     }

//     // Clean up
//     if (touchCard) {
//       touchCard.style.opacity = '1'
//     }
//     if (touchCardClone && document.body.contains(touchCardClone)) {
//       document.body.removeChild(touchCardClone)
//       setTouchCardClone(null)
//     }

//     document.querySelectorAll('[data-column-id]').forEach(col => {
//       col.classList.remove('column-drop-target')
//     })

//     setTouchDragging(false)
//     setTouchCard(null)
//     setDraggedCard(null)
//     setDragOverColumn(null)
//     setDragOverCardId(null)
//     setDragOverPosition(null)
//     setTouchSourceColumnId(null)
//     setTouchSourceIndex(null)
//   }

//   // Filter cards by column
//   const getCardsByColumn = (
//     column: 'pending' | 'underApproval' | 'processed'
//   ) => {
//     return cardsData.filter(card => card.column === column)
//   }

//   return (
//     <div className='min-h-screen bg-[#f5f9fc] p-2'>
//       <style jsx>{dragStyles}</style>
//       <div className='mx-auto w-auto'>
//         <div className='flex flex-col items-center justify-between px-6 md:flex-row md:items-center'>
//           <h2 className='mb-4 text-xl font-semibold text-[#0a4b7c]'>
//             Item Management
//           </h2>
//           <div className='shipmentTabsContainer flex gap-1 rounded-full border px-2 py-1 shadow-md'>
//             {buttons.map(({ type, label }) => (
//               <div key={type} className='flex gap-1 pt-1'>
//                 <Button
//                   className={`rounded-full px-4 ${
//                     activeType === type
//                       ? 'shipmentTabsButton text-white'
//                       : 'bg-transparent text-blue-900'
//                   } ${type !== 'Supplier' ? 'border-r' : ''}`}
//                   onClick={() => setActiveType(type)}
//                 >
//                   {type === 'Material' && (
//                     <CirclePlus className='mr-2 h-4 w-4' />
//                   )}
//                   {label}
//                 </Button>
//                 {type !== 'Supplier' && (
//                   <Image src={tabBorderSvg || '/placeholder.svg'} alt='logo' />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className='mb-2 overflow-hidden border-none'>
//           <Tabs defaultValue='material' className='w-full'>
//             <TabsContent value='material' className='p-0'>
//               <div className='grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6'>
//                 {/* Pending Column */}
//                 <div
//                   data-column-id='pending'
//                   className={`${dragOverColumn === 'pending' ? 'column-drop-target' : ''}`}
//                   onDragOver={e => handleDragOver(e, 'pending')}
//                   onDrop={e => handleDrop(e, 'pending')}
//                 >
//                   <div className='ml-2 w-fit rounded-t-[20px] bg-[#f25c54] px-4 py-2 font-medium text-white'>
//                     Pending ({getCardsByColumn('pending').length})
//                   </div>
//                   {getCardsByColumn('pending').map((card, index) => (
//                     <Card
//                       key={card.id}
//                       cardData={card}
//                       onDoubleClick={() => handleDoubleClick(card.id)}
//                       onDragStart={e =>
//                         handleDragStart(e, card.id, 'pending', index)
//                       }
//                       onDragOver={e => handleDragOverCard(e, card.id)}
//                       onDragLeave={handleDragLeave}
//                       onDragEnd={handleDragEnd}
//                       onTouchStart={e =>
//                         handleTouchStart(e, card.id, 'pending', index)
//                       }
//                       onTouchMove={handleTouchMove}
//                       onTouchEnd={handleTouchEnd}
//                       isDragging={draggedCard?.cardId === card.id}
//                       dragOverCardId={dragOverCardId}
//                       dragOverPosition={dragOverPosition}
//                       onDelete={() => handleDeleteCard(card.id)}
//                     />
//                   ))}
//                 </div>

//                 {/* Under Approval Column */}
//                 <div
//                   data-column-id='underApproval'
//                   className={`${dragOverColumn === 'underApproval' ? 'column-drop-target' : ''}`}
//                   onDragOver={e => handleDragOver(e, 'underApproval')}
//                   onDrop={e => handleDrop(e, 'underApproval')}
//                 >
//                   <div className='ml-2 w-fit rounded-t-[20px] bg-[#8a7fde] px-4 py-2 font-medium text-white'>
//                     Under Approval ({getCardsByColumn('underApproval').length})
//                   </div>
//                   {getCardsByColumn('underApproval').map((card, index) => (
//                     <Card
//                       key={card.id}
//                       cardData={card}
//                       onDoubleClick={() => handleDoubleClick(card.id)}
//                       onDragStart={e =>
//                         handleDragStart(e, card.id, 'underApproval', index)
//                       }
//                       onDragOver={e => handleDragOverCard(e, card.id)}
//                       onDragLeave={handleDragLeave}
//                       onDragEnd={handleDragEnd}
//                       onTouchStart={e =>
//                         handleTouchStart(e, card.id, 'underApproval', index)
//                       }
//                       onTouchMove={handleTouchMove}
//                       onTouchEnd={handleTouchEnd}
//                       isDragging={draggedCard?.cardId === card.id}
//                       dragOverCardId={dragOverCardId}
//                       dragOverPosition={dragOverPosition}
//                       onDelete={() => handleDeleteCard(card.id)}
//                     />
//                   ))}
//                 </div>

//                 {/* Processed Column */}
//                 <div
//                   data-column-id='processed'
//                   className={`${dragOverColumn === 'processed' ? 'column-drop-target' : ''}`}
//                   onDragOver={e => handleDragOver(e, 'processed')}
//                   onDrop={e => handleDrop(e, 'processed')}
//                 >
//                   <div className='ml-2 w-fit rounded-t-[20px] bg-[#ffc107] px-4 py-2 font-medium text-white'>
//                     Processed ({getCardsByColumn('processed').length})
//                   </div>
//                   {getCardsByColumn('processed').map((card, index) => (
//                     <Card
//                       key={card.id}
//                       cardData={card}
//                       onDoubleClick={() => handleDoubleClick(card.id)}
//                       onDragStart={e =>
//                         handleDragStart(e, card.id, 'processed', index)
//                       }
//                       onDragOver={e => handleDragOverCard(e, card.id)}
//                       onDragLeave={handleDragLeave}
//                       onDragEnd={handleDragEnd}
//                       onTouchStart={e =>
//                         handleTouchStart(e, card.id, 'processed', index)
//                       }
//                       onTouchMove={handleTouchMove}
//                       onTouchEnd={handleTouchEnd}
//                       isDragging={draggedCard?.cardId === card.id}
//                       dragOverCardId={dragOverCardId}
//                       dragOverPosition={dragOverPosition}
//                       onDelete={() => handleDeleteCard(card.id)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </TabsContent>
//             <TabsContent value='attributes'>
//               <div className='p-6'>
//                 <p className='text-center text-gray-500'>Attributes content</p>
//               </div>
//             </TabsContent>
//             <TabsContent value='supplier'>
//               <div className='p-6'>
//                 <p className='text-center text-gray-500'>Supplier content</p>
//               </div>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </div>

//       {/* Task Detail Modal */}
//       {selectedTask && (
//         <TaskDetailModal
//           isOpen={isModalOpen}
//           onClose={() => setIsModalOpen(false)}
//           task={selectedTask}
//           onTaskUpdate={handleTaskUpdate}
//         />
//       )}
//     </div>
//   )
// }

// interface CardProps {
//   cardData: CardData
//   onDoubleClick: () => void
//   onDragStart: (e: React.DragEvent) => void
//   onDragOver: (e: React.DragEvent) => void
//   onDragLeave: () => void
//   onDragEnd: () => void
//   onTouchStart: (e: React.TouchEvent) => void
//   onTouchMove: (e: React.TouchEvent) => void
//   onTouchEnd: () => void
//   isDragging: boolean
//   dragOverCardId: string | null
//   dragOverPosition: 'top' | 'bottom' | null
//   onDelete: () => void
// }

// function Card({
//   cardData,
//   onDoubleClick,
//   onDragStart,
//   onDragOver,
//   onDragLeave,
//   onDragEnd,
//   onTouchStart,
//   onTouchMove,
//   onTouchEnd,
//   isDragging,
//   dragOverCardId,
//   dragOverPosition,
//   onDelete
// }: CardProps) {
//   const {
//     title,
//     date,
//     status,
//     isActive,
//     matne,
//     mtart,
//     brgew,
//     laeda,
//     matxl,
//     lvorm,
//     meins,
//     completionRate,
//     id
//   } = cardData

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

//   const getBorderColor = () => {
//     switch (cardData.column) {
//       case 'pending':
//         return 'border-[#f25c54]'
//       case 'underApproval':
//         return 'border-[#8a7fde]'
//       case 'processed':
//         return 'border-[#ffc107]'
//       default:
//         return 'border-[#f25c54]'
//     }
//   }

//   return (
//     <div
//       id={`card-${id}`}
//       className={`border-l-[6px] ${getBorderColor()} draggable-card relative mb-4 cursor-pointer rounded-lg px-2 py-4 transition-all duration-200 md:p-4 ${
//         isActive ? 'bg-[#012F53] text-white' : 'bg-white'
//       } ${isDragging ? 'dragging' : ''}`}
//       draggable
//       onDoubleClick={onDoubleClick}
//       onDragStart={onDragStart}
//       onDragOver={onDragOver}
//       onDragLeave={onDragLeave}
//       onDragEnd={onDragEnd}
//       onTouchStart={onTouchStart}
//       onTouchMove={onTouchMove}
//       onTouchEnd={onTouchEnd}
//     >
//       {/* Top drop indicator */}
//       {dragOverCardId === id && dragOverPosition === 'top' && (
//         <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//       )}

//       <div className='absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm'>
//         <MenuPopover
//           trigger={
//             <Button className='bg-transparent text-blue-950'>
//               <EllipsisVertical />
//             </Button>
//           }
//           onDelete={onDelete}
//         />
//       </div>

//       <div
//         className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${
//           isActive ? 'bg-white text-gray-800' : getTypeStyles(title)
//         }`}
//       >
//         {title}
//       </div>

//       <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             MATNE
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {matne}
//           </div>
//         </div>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             MTART
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {mtart}
//           </div>
//         </div>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             BRGEW
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {brgew}
//           </div>
//         </div>
//       </div>

//       <div className='mb-2 grid grid-cols-3 gap-2 text-xs'>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             LAEDA
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {laeda}
//           </div>
//         </div>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             MATXL
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {matxl}
//           </div>
//         </div>
//         <div>
//           <div className='relative'>
//             <div
//               className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//             >
//               STATUS
//             </div>
//             <div
//               className={`rounded-md text-white ${
//                 status === 'Completed'
//                   ? 'productBoardCompletedstatus'
//                   : 'productBoardNotCompletedstatus'
//               } inline-flex items-center rounded px-2 py-0.5 text-[10px]`}
//             >
//               {status}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className='mb-4 grid grid-cols-3 gap-2 text-xs'>
//         <div>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             LVORM
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {lvorm}
//           </div>
//         </div>
//         <div className='col-span-2'>
//           <div
//             className={`font-semibold ${isActive ? 'text-gray-200' : 'text-gray-700'}`}
//           >
//             MEINS
//           </div>
//           <div className={isActive ? 'text-gray-300' : 'text-gray-600'}>
//             {meins}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`mt-2 flex items-center justify-between border-t pt-2 ${isActive ? 'border-gray-600' : ''}`}
//       >
//         <div
//           className={`flex ${cardData.statusColor} items-center rounded-full px-2 py-1`}
//         >
//           <Avatar className='h-6 w-6 border bg-slate-300'>
//             <AvatarImage src='https://avatar.iran.liara.run/public/25' />
//             <AvatarFallback>A</AvatarFallback>
//           </Avatar>
//           <span className='rounded-full px-1 py-0.5 text-xs text-white md:px-2'>
//             {completionRate}
//           </span>
//         </div>
//         <div className='flex items-center'>
//           <svg
//             xmlns='http://www.w3.org/2000/svg'
//             width='16'
//             height='16'
//             viewBox='0 0 24 24'
//             fill='none'
//             stroke='currentColor'
//             strokeWidth='2'
//             strokeLinecap='round'
//             strokeLinejoin='round'
//             className={`mr-1 ${isActive ? 'text-white' : 'text-blue-500'}`}
//           >
//             <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
//             <line x1='16' y1='2' x2='16' y2='6' />
//             <line x1='8' y1='2' x2='8' y2='6' />
//             <line x1='3' y1='10' x2='21' y2='10' />
//           </svg>
//           <span
//             className={`text-xs font-medium ${isActive ? 'text-white' : ''}`}
//           >
//             {date}
//           </span>
//         </div>
//       </div>

//       {/* Bottom drop indicator */}
//       {dragOverCardId === id && dragOverPosition === 'bottom' && (
//         <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//       )}
//     </div>
//   )
// }


"use client"
import type React from "react"
import { useState, useEffect, useRef, useMemo } from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { CirclePlus, EllipsisVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
import MenuPopover from "../MenuPopover"

type TransportType = "Supplier" | "Attributes" | "Material"

// Define card data structure
interface CardData {
  id: string
  title: string
  date: string
  status: string
  statusColor: string
  avatar: string
  column: "pending" | "underApproval" | "processed"
  isActive?: boolean
  matne: string
  mtart: string
  brgew: string
  laeda: string
  matxl: string
  lvorm: string
  meins: string
  completionRate: string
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

interface ItemBoardViewProps {
  searchTerm?: string
  filters?: {
    matnr: string
    laeda: string
    actions: string
    lvorm: string
    mtart: string
    matkl: string
  }
  items?: CardData[]
  setItems?: (items: CardData[]) => void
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
`

export default function ItemBoardView({
  searchTerm = "",
  filters = {
    matnr: "",
    laeda: "",
    actions: "",
    lvorm: "",
    mtart: "",
    matkl: "",
  },
  items = [],
  setItems,
}: ItemBoardViewProps) {
  const [activeType, setActiveType] = useState<TransportType>("Material")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  // Drag and drop states
  const [draggedCard, setDraggedCard] = useState<{
    cardId: string
    columnId: string
    index: number
  } | null>(null)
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

  const [cardsData, setCardsData] = useState<CardData[]>([
    {
      id: "card1",
      title: "NOOS Productions",
      date: "23 APR 2024",
      status: "Completed",
      statusColor: "bg-[#71CD43]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "pending",
      isActive: false,
      matne: "000000000538E",
      mtart: "ZCHAD4",
      brgew: "0.01",
      laeda: "10/09/2024",
      matxl: "ZCHAD4",
      lvorm: "FMAA",
      meins: "PCS",
      completionRate: "95 out of 100 Completed",
    },
    {
      id: "card2",
      title: "Airfryer Productions",
      date: "23 APR 2024",
      status: "Completed",
      statusColor: "bg-[#71CD43]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "pending",
      isActive: false,
      matne: "000000000539E",
      mtart: "ZCHAD5",
      brgew: "0.02",
      laeda: "11/09/2024",
      matxl: "ZCHAD5",
      lvorm: "FMAB",
      meins: "PCS",
      completionRate: "87 out of 100 Completed",
    },
    {
      id: "card3",
      title: "China Productions",
      date: "16 AUG 2024",
      status: "Not Completed",
      statusColor: "bg-[#71CD43]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "pending",
      isActive: false,
      matne: "000000000540E",
      mtart: "ZCHAD6",
      brgew: "0.03",
      laeda: "12/09/2024",
      matxl: "ZCHAD6",
      lvorm: "FMAC",
      meins: "PCS",
      completionRate: "45 out of 100 Completed",
    },
    {
      id: "card4",
      title: "Promotion Productions",
      date: "14 AUG 2024",
      status: "Not Completed",
      statusColor: "bg-[#2CC1AE]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "underApproval",
      isActive: false,
      matne: "000000000541E",
      mtart: "ZCHAD7",
      brgew: "0.04",
      laeda: "13/09/2024",
      matxl: "ZCHAD7",
      lvorm: "FMAD",
      meins: "PCS",
      completionRate: "78 out of 100 Completed",
    },
    {
      id: "card5",
      title: "Pakistan Productions",
      date: "14 AUG 2024",
      status: "Not Completed",
      statusColor: "bg-[#2CC1AE]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "underApproval",
      isActive: false,
      matne: "000000000542E",
      mtart: "ZCHAD8",
      brgew: "0.05",
      laeda: "14/09/2024",
      matxl: "ZCHAD8",
      lvorm: "FMAE",
      meins: "PCS",
      completionRate: "92 out of 100 Completed",
    },
    {
      id: "card6",
      title: "Suitcases Productions",
      date: "23 APR 2024",
      status: "Completed",
      statusColor: "bg-[#2CC1AE]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "underApproval",
      isActive: false,
      matne: "000000000543E",
      mtart: "ZCHAD9",
      brgew: "0.06",
      laeda: "15/09/2024",
      matxl: "ZCHAD9",
      lvorm: "FMAF",
      meins: "PCS",
      completionRate: "100 out of 100 Completed",
    },
    {
      id: "card7",
      title: "Home Textile Productions",
      date: "09 MAR 2024",
      status: "Completed",
      statusColor: "bg-[#C12C2C]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "processed",
      isActive: false,
      matne: "000000000544E",
      mtart: "ZCHAD10",
      brgew: "0.07",
      laeda: "16/09/2024",
      matxl: "ZCHAD10",
      lvorm: "FMAG",
      meins: "PCS",
      completionRate: "88 out of 100 Completed",
    },
    {
      id: "card8",
      title: "Bangladesh Productions",
      date: "23 APR 2024",
      status: "Completed",
      statusColor: "bg-[#C12C2C]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "processed",
      isActive: false,
      matne: "000000000545E",
      mtart: "ZCHAD11",
      brgew: "0.08",
      laeda: "17/09/2024",
      matxl: "ZCHAD11",
      lvorm: "FMAH",
      meins: "PCS",
      completionRate: "76 out of 100 Completed",
    },
    {
      id: "card9",
      title: "Candles Productions",
      date: "14 AUG 2024",
      status: "Not Completed",
      statusColor: "bg-[#C12C2C]",
      avatar: "/placeholder.svg?height=40&width=40",
      column: "processed",
      isActive: false,
      matne: "000000000546E",
      mtart: "ZCHAD12",
      brgew: "0.09",
      laeda: "18/09/2024",
      matxl: "ZCHAD12",
      lvorm: "FMAI",
      meins: "PCS",
      completionRate: "63 out of 100 Completed",
    },
  ])

  // Sync external items with internal cards data
  useEffect(() => {
    if (items && items.length > 0 && setItems) {
      setCardsData(items)
    }
  }, [items, setItems])

  // Filter cards based on search term and filters
  const filteredCards = useMemo(() => {
    let filtered = cardsData

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (card) =>
          card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.matne.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.mtart.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.lvorm.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.laeda.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply filters
    if (filters.matnr) {
      filtered = filtered.filter((card) => card.matne === filters.matnr)
    }
    if (filters.laeda) {
      filtered = filtered.filter((card) => card.laeda === filters.laeda)
    }
    if (filters.lvorm) {
      filtered = filtered.filter((card) => card.lvorm === filters.lvorm)
    }
    if (filters.mtart) {
      filtered = filtered.filter((card) => card.mtart === filters.mtart)
    }
    if (filters.matkl) {
      filtered = filtered.filter((card) => card.matxl === filters.matkl)
    }

    return filtered
  }, [cardsData, searchTerm, filters])

  const buttons = [
    { type: "Material", label: "Material" },
    { type: "Attributes", label: "Attributes" },
    { type: "Supplier", label: "Supplier" },
  ] as const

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
      title: card.title,
      description: `${card.title} - Material: ${card.matne}`,
      column: card.column,
      content: `Production details for ${card.title}. Material code: ${card.matne}, Type: ${card.mtart}`,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "Production Manager",
        initials: "PM",
      },
      commentCount: 0,
      filters: [card.status],
      projects: [card.title],
      status: card.status,
      comments: [],
      isActive: card.isActive,
    }
  }

  // Handle delete card
  const handleDeleteCard = (cardId: string) => {
    const updatedCards = cardsData.filter((card) => card.id !== cardId)
    setCardsData(updatedCards)

    // Update external items if setItems is provided
    if (setItems) {
      setItems(updatedCards)
    }

    // If the deleted card was selected in modal, close the modal
    if (selectedTask && selectedTask.id === cardId) {
      setIsModalOpen(false)
      setSelectedTask(null)
    }
  }

  // Handle double click to set active card and open modal
  const handleDoubleClick = (cardId: string) => {
    console.log(touchSourceColumnId, touchSourceIndex)
    const foundCard = filteredCards.find((card) => card.id === cardId)
    if (!foundCard) return

    const updatedCards = cardsData.map((card) => ({
      ...card,
      isActive: card.id === cardId,
    }))
    setCardsData(updatedCards)

    // Update external items if setItems is provided
    if (setItems) {
      setItems(updatedCards)
    }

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
          title: updatedTask.title || card.title,
          status: updatedTask.status || card.status,
          isActive: updatedTask.isActive || false,
        }
      }
      return card
    })
    setCardsData(updatedCards)

    // Update external items if setItems is provided
    if (setItems) {
      setItems(updatedCards)
    }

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
    const columnMapping: {
      [key: string]: "pending" | "underApproval" | "processed"
    } = {
      pending: "pending",
      underApproval: "underApproval",
      processed: "processed",
    }

    const targetColumn = columnMapping[targetColumnId]
    if (!targetColumn) return

    const updatedCards = cardsData.map((card) => {
      if (card.id === cardId) {
        return { ...card, column: targetColumn }
      }
      return card
    })

    setCardsData(updatedCards)

    // Update external items if setItems is provided
    if (setItems) {
      setItems(updatedCards)
    }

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
      const columnMapping: {
        [key: string]: "pending" | "underApproval" | "processed"
      } = {
        pending: "pending",
        underApproval: "underApproval",
        processed: "processed",
      }
      const targetColumn = columnMapping[dragOverColumn]
      if (targetColumn && draggedCard) {
        const updatedCards = cardsData.map((card) => {
          if (card.id === draggedCard.cardId) {
            return { ...card, column: targetColumn }
          }
          return card
        })

        setCardsData(updatedCards)

        // Update external items if setItems is provided
        if (setItems) {
          setItems(updatedCards)
        }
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
    return filteredCards.filter((card) => card.column === column)
  }

  return (
    <div className="min-h-screen bg-[#f5f9fc] p-2">
      <style jsx>{dragStyles}</style>
      <div className="mx-auto w-auto">
        <div className="flex flex-col items-center justify-between px-6 md:flex-row md:items-center">
          <h2 className="mb-4 text-xl font-semibold text-[#0a4b7c]">Item Management</h2>
          <div className="shipmentTabsContainer flex gap-1 rounded-full border px-2 py-1 shadow-md">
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
        <div className="mb-2 overflow-hidden border-none">
          <Tabs defaultValue="material" className="w-full">
            <TabsContent value="material" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {/* Pending Column */}
                <div
                  data-column-id="pending"
                  className={`${dragOverColumn === "pending" ? "column-drop-target" : ""}`}
                  onDragOver={(e) => handleDragOver(e, "pending")}
                  onDrop={(e) => handleDrop(e, "pending")}
                >
                  <div className="ml-2 w-fit rounded-t-[20px] bg-[#f25c54] px-4 py-2 font-medium text-white">
                    Pending ({getCardsByColumn("pending").length})
                  </div>
                  {getCardsByColumn("pending").map((card, index) => (
                    <Card
                      key={card.id}
                      cardData={card}
                      onDoubleClick={() => handleDoubleClick(card.id)}
                      onDragStart={(e) => handleDragStart(e, card.id, "pending", index)}
                      onDragOver={(e) => handleDragOverCard(e, card.id)}
                      onDragLeave={handleDragLeave}
                      onDragEnd={handleDragEnd}
                      onTouchStart={(e) => handleTouchStart(e, card.id, "pending", index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      isDragging={draggedCard?.cardId === card.id}
                      dragOverCardId={dragOverCardId}
                      dragOverPosition={dragOverPosition}
                      onDelete={() => handleDeleteCard(card.id)}
                    />
                  ))}
                </div>
                {/* Under Approval Column */}
                <div
                  data-column-id="underApproval"
                  className={`${dragOverColumn === "underApproval" ? "column-drop-target" : ""}`}
                  onDragOver={(e) => handleDragOver(e, "underApproval")}
                  onDrop={(e) => handleDrop(e, "underApproval")}
                >
                  <div className="ml-2 w-fit rounded-t-[20px] bg-[#8a7fde] px-4 py-2 font-medium text-white">
                    Under Approval ({getCardsByColumn("underApproval").length})
                  </div>
                  {getCardsByColumn("underApproval").map((card, index) => (
                    <Card
                      key={card.id}
                      cardData={card}
                      onDoubleClick={() => handleDoubleClick(card.id)}
                      onDragStart={(e) => handleDragStart(e, card.id, "underApproval", index)}
                      onDragOver={(e) => handleDragOverCard(e, card.id)}
                      onDragLeave={handleDragLeave}
                      onDragEnd={handleDragEnd}
                      onTouchStart={(e) => handleTouchStart(e, card.id, "underApproval", index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      isDragging={draggedCard?.cardId === card.id}
                      dragOverCardId={dragOverCardId}
                      dragOverPosition={dragOverPosition}
                      onDelete={() => handleDeleteCard(card.id)}
                    />
                  ))}
                </div>
                {/* Processed Column */}
                <div
                  data-column-id="processed"
                  className={`${dragOverColumn === "processed" ? "column-drop-target" : ""}`}
                  onDragOver={(e) => handleDragOver(e, "processed")}
                  onDrop={(e) => handleDrop(e, "processed")}
                >
                  <div className="ml-2 w-fit rounded-t-[20px] bg-[#ffc107] px-4 py-2 font-medium text-white">
                    Processed ({getCardsByColumn("processed").length})
                  </div>
                  {getCardsByColumn("processed").map((card, index) => (
                    <Card
                      key={card.id}
                      cardData={card}
                      onDoubleClick={() => handleDoubleClick(card.id)}
                      onDragStart={(e) => handleDragStart(e, card.id, "processed", index)}
                      onDragOver={(e) => handleDragOverCard(e, card.id)}
                      onDragLeave={handleDragLeave}
                      onDragEnd={handleDragEnd}
                      onTouchStart={(e) => handleTouchStart(e, card.id, "processed", index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      isDragging={draggedCard?.cardId === card.id}
                      dragOverCardId={dragOverCardId}
                      dragOverPosition={dragOverPosition}
                      onDelete={() => handleDeleteCard(card.id)}
                    />
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="attributes">
              <div className="p-6">
                <p className="text-center text-gray-500">Attributes content</p>
              </div>
            </TabsContent>
            <TabsContent value="supplier">
              <div className="p-6">
                <p className="text-center text-gray-500">Supplier content</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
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

interface CardProps {
  cardData: CardData
  onDoubleClick: () => void
  onDragStart: (e: React.DragEvent) => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: () => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: () => void
  isDragging: boolean
  dragOverCardId: string | null
  dragOverPosition: "top" | "bottom" | null
  onDelete: () => void
}

function Card({
  cardData,
  onDoubleClick,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  isDragging,
  dragOverCardId,
  dragOverPosition,
  onDelete,
}: CardProps) {
  const { title, date, status, isActive, matne, mtart, brgew, laeda, matxl, lvorm, meins, completionRate, id } =
    cardData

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

  const getBorderColor = () => {
    switch (cardData.column) {
      case "pending":
        return "border-[#f25c54]"
      case "underApproval":
        return "border-[#8a7fde]"
      case "processed":
        return "border-[#ffc107]"
      default:
        return "border-[#f25c54]"
    }
  }

  return (
    <div
      id={`card-${id}`}
      className={`border-l-[6px] ${getBorderColor()} draggable-card relative mb-4 cursor-pointer rounded-lg px-2 py-4 transition-all duration-200 md:p-4 ${
        isActive ? "bg-[#012F53] text-white" : "bg-white"
      } ${isDragging ? "dragging" : ""}`}
      draggable
      onDoubleClick={onDoubleClick}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDragEnd={onDragEnd}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Top drop indicator */}
      {dragOverCardId === id && dragOverPosition === "top" && (
        <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
      )}
      <div className="absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm">
        <MenuPopover
          trigger={
            <Button className="bg-transparent text-blue-950">
              <EllipsisVertical />
            </Button>
          }
          onDelete={onDelete}
        />
      </div>
      <div
        className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${
          isActive ? "bg-white text-gray-800" : getTypeStyles(title)
        }`}
      >
        {title}
      </div>
      <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>MATNE</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{matne}</div>
        </div>
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>MTART</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{mtart}</div>
        </div>
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>BRGEW</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{brgew}</div>
        </div>
      </div>
      <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>LAEDA</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{laeda}</div>
        </div>
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>MATXL</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{matxl}</div>
        </div>
        <div>
          <div className="relative">
            <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>STATUS</div>
            <div
              className={`rounded-md text-white ${
                status === "Completed" ? "productBoardCompletedstatus" : "productBoardNotCompletedstatus"
              } inline-flex items-center rounded px-2 py-0.5 text-[10px]`}
            >
              {status}
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>LVORM</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{lvorm}</div>
        </div>
        <div className="col-span-2">
          <div className={`font-semibold ${isActive ? "text-gray-200" : "text-gray-700"}`}>MEINS</div>
          <div className={isActive ? "text-gray-300" : "text-gray-600"}>{meins}</div>
        </div>
      </div>
      <div className={`mt-2 flex items-center justify-between border-t pt-2 ${isActive ? "border-gray-600" : ""}`}>
        <div className={`flex ${cardData.statusColor} items-center rounded-full px-2 py-1`}>
          <Avatar className="h-6 w-6 border bg-slate-300">
            <AvatarImage src="https://avatar.iran.liara.run/public/25" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <span className="rounded-full px-1 py-0.5 text-xs text-white md:px-2">{completionRate}</span>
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
            className={`mr-1 ${isActive ? "text-white" : "text-blue-500"}`}
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className={`text-xs font-medium ${isActive ? "text-white" : ""}`}>{date}</span>
        </div>
      </div>
      {/* Bottom drop indicator */}
      {dragOverCardId === id && dragOverPosition === "bottom" && (
        <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
      )}
    </div>
  )
}
