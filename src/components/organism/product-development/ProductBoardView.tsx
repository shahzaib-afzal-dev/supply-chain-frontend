// 'use client'

// import type React from 'react'

// import { useEffect, useRef, useState } from 'react'
// import {
//   Ellipsis,
//   HandHelping,
//   MessageCircleMore,
//   // MoreVertical,
//   Plus,
//   Triangle
// } from 'lucide-react'
// import { Avatar } from '@/components/ui/avatar'
// import { AvatarImage, AvatarFallback } from '@/components/ui/avatar'
// import { Button } from '@/components/ui/button'
// import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
// import Image from 'next/image'
// import Productsvg from '@/assets/productDevelopment/productImage.svg'
// import TaskDetailModal from '@/components/organism/product-development/boardView/TaskDetailModal'
// // import SharedLinkPopup from './boardView/SharedLinkPopup'
// import SharedLinkPopover from './boardView/SharedLinkPopup'

// // Add drag styles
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

// // Update the Task interface to include the new column types
// interface Task {
//   id: string
//   title: string
//   description?: string
//   column:
//     | 'legenda'
//     | 'priority1'
//     | 'priority2'
//     | 'priority3'
//     | 'priority4'
//     | 'workedOut'
//   content: string
//   number?: number
//   badge?: {
//     text: string
//     color: string
//     bgColor: string
//   }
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
//   image?: boolean // Add this property
// }

// export default function ProductBoardView() {
//   // Add new tasks for the new columns
//   const [tasks, setTasks] = useState<Task[]>([
//     {
//       id: '1',
//       title:
//         'RFQ RHB Start 19-01-2025 XPZ Flannel Sheet sets 150 gsm Deadline 24-01-2025Xx',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'legenda',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       badge: {
//         text: 'Average/Not so simple',
//         color: 'white',
//         bgColor: 'green-600'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/25',
//         name: 'Stephan Pieters',
//         initials: 'SA'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       projects: ['Product development Prio 2'],
//       isActive: true
//     },
//     {
//       id: '2',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'legenda',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/25',
//         name: 'User 2',
//         initials: 'U2'
//       },
//       commentCount: 5,
//       isActive: false,
//       image: true // Add this property
//     },
//     {
//       id: '3',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'legenda',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/25',
//         name: 'User 3',
//         initials: 'U3'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '4',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority1',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#AF008F]',
//         bgColor: 'bg-[#53014933]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/17',
//         name: 'User 4',
//         initials: 'U4'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '5',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority1',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#AF008F]',
//         bgColor: 'bg-[#53014933]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/17',
//         name: 'User 5',
//         initials: 'U5'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '6',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority1',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/21',
//         name: 'User 6',
//         initials: 'U6'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '7',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority1',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/20',
//         name: 'User 7',
//         initials: 'U7'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '8',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority2',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/17',
//         name: 'User 8',
//         initials: 'U8'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '9',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority2',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#5E4C2D]',
//         bgColor: 'bg-[#E9D1BC]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/13',
//         name: 'User 9',
//         initials: 'U9'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '10',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority2',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#5E4C2D]',
//         bgColor: 'bg-[#E9D1BC]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/18',
//         name: 'User 10',
//         initials: 'U10'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '11',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'priority2',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/19',
//         name: 'User 11',
//         initials: 'U11'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '12',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'priority3',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/25',
//         name: 'User 12',
//         initials: 'U12'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '13',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'priority3',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       number: 12,
//       // badge: {
//       //   text: "Aanvragen met inquiry",
//       //   color: "text-[#AF008F]",
//       //   bgColor: "bg-[#53014933]",
//       // },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/17',
//         name: 'User 13',
//         initials: 'U13'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '14',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'priority4',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#4B7100]',
//         bgColor: 'bg-[#DDFF9D]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/17',
//         name: 'User 14',
//         initials: 'U14'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     },
//     {
//       id: '15',
//       title: 'RFQ RHB Start 18-03-2025 Pom',
//       description: 'Pom Rabbit Fur Blankets with Display packaging',
//       column: 'priority4',
//       content: 'Pom Rabbit Fur Blankets with Display packaging',
//       number: 12,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/21',
//         name: 'User 15',
//         initials: 'U15'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '16',
//       title: 'RFQ RHB Start 19-03-2025 HR',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'workedOut',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       number: 23,
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/20',
//         name: 'User 16',
//         initials: 'U16'
//       },
//       commentCount: 5,
//       isActive: false
//     },
//     {
//       id: '17',
//       title: 'RFQ RHB Start 19-03-2025 HR',
//       description: 'Work Wear Clothes Deadline 04-04-packaging',
//       column: 'workedOut',
//       content: 'Work Wear Clothes Deadline 04-04-packaging',
//       badge: {
//         text: 'Aanvragen met inquiry',
//         color: 'text-[#012F53]',
//         bgColor: 'bg-[#008D9F33]'
//       },
//       assignee: {
//         avatar: 'https://avatar.iran.liara.run/public/13',
//         name: 'User 17',
//         initials: 'U17'
//       },
//       commentCount: 5,
//       filters: ['Requests with Inquiry'],
//       isActive: false
//     }
//   ])
//   // const [isPopupOpen, setIsPopupOpen] = useState(false)
//   // const menuButtonRef = useRef<HTMLButtonElement>(null)

//   // State for modal
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedTask, setSelectedTask] = useState<Task | null>(null)

//   // New states for enhanced drag and drop
//   const [draggedTask, setDraggedTask] = useState<Task | null>(null)
//   const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
//   const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null)
//   const [dragOverPosition, setDragOverPosition] = useState<
//     'top' | 'bottom' | null
//   >(null)

//   // Touch drag states
//   const [touchDragging, setTouchDragging] = useState(false)
//   const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
//   const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
//   const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
//   const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
//   const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

//   // Cleanup for touch dragging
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

//   // Handle card click
//   const handleCardClick = (task: Task) => {
//     setSelectedTask(task)
//     // setIsModalOpen(true)
//     // const updatedTasks = tasks.map(t => ({
//     //   ...t,
//     //   isActive: t.id === task.id
//     // }))
//     // setTasks(updatedTasks)
//   }

//   // Handle task update
//   const handleTaskUpdate = (updatedTask: Task) => {
//     console.log('Updating task:', updatedTask)

//     // Update the tasks array with the updated task
//     const newTasks = tasks.map(task =>
//       task.id === updatedTask.id
//         ? { ...updatedTask, content: updatedTask.description || task.content }
//         : task
//     )

//     console.log('New tasks:', newTasks)
//     setTasks(newTasks)

//     // Also update the selected task to reflect changes in the modal
//     if (selectedTask && selectedTask.id === updatedTask.id) {
//       setSelectedTask(updatedTask)
//     }
//   }

//   // Handle drag start
//   const handleDragStart = (e: React.DragEvent, task: Task) => {
//     e.dataTransfer.setData('taskId', task.id)
//     e.dataTransfer.setData('sourceColumn', task.column)
//     e.dataTransfer.effectAllowed = 'move'

//     setDraggedTask(task)

//     // Add visual feedback
//     setTimeout(() => {
//       const element = document.getElementById(`task-${task.id}`)
//       if (element) {
//         element.style.opacity = '0.8'
//         element.classList.add('dragging')
//       }
//     }, 0)
//   }

//   // Handle drag over
//   const handleDragOver = (e: React.DragEvent, column: string) => {
//     e.preventDefault()
//     setDragOverColumn(column)
//   }

//   // Handle drag over task
//   const handleDragOverTask = (
//     e: React.DragEvent,
//     taskId: string,
//     column: string
//   ) => {
//     e.preventDefault()
//     if (draggedTask?.id === taskId) return

//     setDragOverTaskId(taskId)

//     // Determine if we're dragging over the top or bottom half of the task
//     const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
//     const y = e.clientY - rect.top
//     const position = y < rect.height / 2 ? 'top' : 'bottom'
//     setDragOverPosition(position)

//     // Find all tasks in the column and adjust their positions
//     const columnElement = document.querySelector(`[data-column="${column}"]`)
//     if (columnElement) {
//       const taskElements = columnElement.querySelectorAll('.draggable-task')
//       taskElements.forEach(taskElement => {
//         const taskElementId = (taskElement as HTMLElement).id.replace(
//           'task-',
//           ''
//         )

//         if (draggedTask && taskElementId !== draggedTask.id) {
//           // Reset any previous transformations
//           ;(taskElement as HTMLElement).style.transform = 'translateY(0)'

//           // If this is the task we're hovering over, apply transformation
//           if (taskElementId === dragOverTaskId) {
//             if (position === 'top') {
//               ;(taskElement as HTMLElement).style.transform = 'translateY(10px)'
//             }
//           }
//         }
//       })
//     }
//   }

//   // Handle drag leave
//   const handleDragLeave = () => {
//     setDragOverTaskId(null)
//     setDragOverPosition(null)

//     // Reset transformations for all tasks
//     const taskElements = document.querySelectorAll('.draggable-task')
//     taskElements.forEach(taskElement => {
//       ;(taskElement as HTMLElement).style.transform = 'translateY(0)'
//     })
//   }

//   // Handle drop
//   const handleDrop = (
//     e: React.DragEvent,
//     targetColumn:
//       | 'legenda'
//       | 'priority1'
//       | 'priority2'
//       | 'priority3'
//       | 'priority4'
//       | 'workedOut'
//   ) => {
//     e.preventDefault()
//     const taskId = e.dataTransfer.getData('taskId')
//     // const sourceColumn = e.dataTransfer.getData("sourceColumn") as Task["column"]

//     // Update the task's column
//     const updatedTasks = [...tasks]
//     const taskIndex = updatedTasks.findIndex(t => t.id === taskId)

//     if (taskIndex === -1) return

//     const movedTask = { ...updatedTasks[taskIndex] }

//     // Remove the task from its current position
//     updatedTasks.splice(taskIndex, 1)

//     // If we're dropping on a specific task, find its position
//     if (dragOverTaskId) {
//       const targetTaskIndex = updatedTasks.findIndex(
//         t => t.id === dragOverTaskId
//       )

//       if (targetTaskIndex !== -1) {
//         // Insert before or after the target task based on drop position
//         const insertIndex =
//           dragOverPosition === 'top' ? targetTaskIndex : targetTaskIndex + 1
//         movedTask.column = targetColumn
//         updatedTasks.splice(insertIndex, 0, movedTask)
//       } else {
//         // Fallback: add to the end of the column
//         movedTask.column = targetColumn
//         updatedTasks.push(movedTask)
//       }
//     } else {
//       // If not dropping on a specific task, add to the end of the column
//       movedTask.column = targetColumn
//       updatedTasks.push(movedTask)
//     }

//     setTasks(updatedTasks)

//     // Reset drag states
//     setDraggedTask(null)
//     setDragOverColumn(null)
//     setDragOverTaskId(null)
//     setDragOverPosition(null)

//     // Reset styles
//     const taskElements = document.querySelectorAll('.draggable-task')
//     taskElements.forEach(taskElement => {
//       const element = taskElement as HTMLElement
//       element.style.opacity = '1'
//       element.style.transform = 'translateY(0)'
//       element.classList.remove('dragging')
//     })
//   }

//   // Handle drag end
//   const handleDragEnd = () => {
//     // Reset opacity and transformations for all tasks
//     const taskElements = document.querySelectorAll('.draggable-task')
//     taskElements.forEach(taskElement => {
//       const element = taskElement as HTMLElement
//       element.style.opacity = '1'
//       element.style.transform = 'translateY(0)'
//       element.classList.remove('dragging')
//     })

//     // Reset drag states
//     setDraggedTask(null)
//     setDragOverColumn(null)
//     setDragOverTaskId(null)
//     setDragOverPosition(null)
//   }

//   // Touch handlers for mobile support
//   const handleTouchStart = (e: React.TouchEvent, task: Task) => {
//     const touch = e.touches[0]
//     const card = e.currentTarget as HTMLElement
//     const rect = card.getBoundingClientRect()

//     // Store the offset of the touch within the card
//     setTouchOffset({
//       x: touch.clientX - rect.left,
//       y: touch.clientY - rect.top
//     })

//     // Set a timeout to start dragging after a short hold
//     touchTimeoutRef.current = setTimeout(() => {
//       setTouchDragging(true)
//       setDraggedTask(task)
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

//     // Find if we're over a task or column
//     let taskElement = null
//     let columnElement = null

//     for (const element of elementsUnderTouch) {
//       if (
//         element.classList.contains('draggable-task') &&
//         element !== touchCard
//       ) {
//         taskElement = element as HTMLElement
//         break
//       }

//       if (element.hasAttribute('data-column')) {
//         columnElement = element as HTMLElement
//         break
//       }
//     }

//     // Reset all states first
//     setDragOverTaskId(null)
//     setDragOverPosition(null)
//     setDragOverColumn(null)

//     // If over a task, determine position
//     if (taskElement) {
//       const taskId = taskElement.id.replace('task-', '')
//       const rect = taskElement.getBoundingClientRect()
//       const position =
//         touch.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom'

//       setDragOverTaskId(taskId)
//       setDragOverPosition(position)

//       // Find the column this task belongs to
//       const column = taskElement.closest('[data-column]') as HTMLElement
//       if (column) {
//         setDragOverColumn(column.getAttribute('data-column'))
//       }
//     }
//     // If over a column but not a task
//     else if (columnElement) {
//       setDragOverColumn(columnElement.getAttribute('data-column'))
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
//       const targetColumn = dragOverColumn as Task['column']

//       if (draggedTask) {
//         // Move the task in the state
//         const updatedTasks = [...tasks]
//         const taskIndex = updatedTasks.findIndex(t => t.id === draggedTask.id)

//         if (taskIndex !== -1) {
//           const movedTask = { ...updatedTasks[taskIndex] }

//           // Remove the task from its current position
//           updatedTasks.splice(taskIndex, 1)

//           // If we're dropping on a specific task, find its position
//           if (dragOverTaskId) {
//             const targetTaskIndex = updatedTasks.findIndex(
//               t => t.id === dragOverTaskId
//             )

//             if (targetTaskIndex !== -1) {
//               // Insert before or after the target task based on drop position
//               const insertIndex =
//                 dragOverPosition === 'top'
//                   ? targetTaskIndex
//                   : targetTaskIndex + 1
//               movedTask.column = targetColumn
//               updatedTasks.splice(insertIndex, 0, movedTask)
//             } else {
//               // Fallback: add to the end of the column
//               movedTask.column = targetColumn
//               updatedTasks.push(movedTask)
//             }
//           } else {
//             // If not dropping on a specific task, add to the end of the column
//             movedTask.column = targetColumn
//             updatedTasks.push(movedTask)
//           }

//           setTasks(updatedTasks)
//         }
//       }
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

//     // Reset all states
//     setTouchDragging(false)
//     setTouchCard(null)
//     setDraggedTask(null)
//     setDragOverColumn(null)
//     setDragOverTaskId(null)
//     setDragOverPosition(null)

//     // Reset transformations for all tasks
//     const taskElements = document.querySelectorAll('.draggable-task')
//     taskElements.forEach(taskElement => {
//       const element = taskElement as HTMLElement
//       element.style.transform = 'translateY(0)'
//       element.classList.remove('dragging')
//     })
//   }

//   // Handle double click to set active card
//   const handleDoubleClick = (taskId: string) => {
//     const updatedTasks = tasks.map(task => ({
//       ...task,
//       isActive: task.id === taskId
//     }))
//     setTasks(updatedTasks)
//     setIsModalOpen(true)
//   }

//   // Update the getCardBgColor function to include the new column types
//   const getCardBgColor = (task: Task) => {
//     if (task.isActive) return 'bg-[#012F53] text-white'

//     switch (task.column) {
//       case 'legenda':
//         return 'bg-[#CDCDFFB2] text-[#012F53]'
//       case 'priority1':
//         return 'bg-[#FACDFFA6] text-[#012F53]'
//       case 'priority2':
//         return 'bg-[#FFDCCD94] text-[#012F53]'
//       case 'priority3':
//         return 'bg-[#D1F0FFB2] text-[#012F53]'
//       case 'priority4':
//         return 'bg-[#E6FFE6B2] text-[#012F53]'
//       case 'workedOut':
//         return 'bg-[#E0E8FFB2] text-[#012F53]'
//       default:
//         return 'bg-[#CDCDFFB2] text-[#012F53]'
//     }
//   }

//   // Update the getHeaderBgColor function to include the new column types
//   const getHeaderBgColor = (task: Task) => {
//     if (task.isActive) return 'bg-[#012F53]'

//     switch (task.column) {
//       case 'legenda':
//         return 'bg-[#CDCDFFB2]'
//       case 'priority1':
//         return 'bg-[#FACDFFA6]'
//       case 'priority2':
//         return 'bg-[#FFDCCD94]'
//       case 'priority3':
//         return 'bg-[#D1F0FFB2]'
//       case 'priority4':
//         return 'bg-[#E6FFE6B2]'
//       case 'workedOut':
//         return 'bg-[#E0E8FFB2]'
//       default:
//         return 'bg-[#CDCDFFB2]'
//     }
//   }

//   // Update the getContentBgColor function to include the new column types
//   const getContentBgColor = (task: Task) => {
//     if (task.isActive) return 'bg-[#012F53]'

//     switch (task.column) {
//       case 'legenda':
//         return 'bg-[#CDCDFFB2]'
//       case 'priority1':
//         return 'bg-[#FACDFFA6]'
//       case 'priority2':
//         return 'bg-[#FFDCCD94]'
//       case 'priority3':
//         return 'bg-[#D1F0FFB2]'
//       case 'priority4':
//         return 'bg-[#E6FFE6B2]'
//       case 'workedOut':
//         return 'bg-[#E0E8FFB2]'
//       default:
//         return 'bg-[#CDCDFFB2]'
//     }
//   }

//   // Update the getFooterClass function to include the new column types
//   const getFooterClass = (task: Task) => {
//     if (task.isActive) return 'ledendaCard1Footer'

//     switch (task.column) {
//       case 'legenda':
//         return 'legendaCardFooter'
//       case 'priority1':
//         return 'priority1cardFooter'
//       case 'priority2':
//         return 'priority2CardFooter'
//       case 'priority3':
//         return 'priority3CardFooter'
//       case 'priority4':
//         return 'priority4CardFooter'
//       case 'workedOut':
//         return 'workedOutCardFooter'
//       default:
//         return 'legendaCardFooter'
//     }
//   }

//   // Count tasks by column
//   const legendaCount = tasks.filter(task => task.column === 'legenda').length
//   const priority1Count = tasks.filter(
//     task => task.column === 'priority1'
//   ).length
//   const priority2Count = tasks.filter(
//     task => task.column === 'priority2'
//   ).length

//   // Add count variables for the new columns
//   const priority3Count = tasks.filter(
//     task => task.column === 'priority3'
//   ).length
//   const priority4Count = tasks.filter(
//     task => task.column === 'priority4'
//   ).length
//   const workedOutCount = tasks.filter(
//     task => task.column === 'workedOut'
//   ).length

//   // Add the new columns to the return statement after the Priority 2 column
//   return (
//     <div className='flex h-screen w-full overflow-x-auto bg-white p-4'>
//       <style jsx>{dragStyles}</style>
//       {/* Legenda Column */}
//       <div
//         className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'legenda' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'legenda')}
//         onDrop={e => handleDrop(e, 'legenda')}
//         data-column='legenda'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Legenda</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {legendaCount}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'legenda')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'legenda')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex  items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                         ref={menuButtonRef}
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             setIsPopupOpen(true)
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-2 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-8 w-fit rounded-md bg-${task.badge.bgColor} px-2 py-1 text-xs ${task.badge.color}`}
//                         >
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>
// {/* Popup */}
// {/* <SharedLinkPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} anchorRef={menuButtonRef} />                   */}
  
//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//                <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full text-xs legendaCardFooter text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Priority 1 Column */}
//       <div
//         className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'priority1' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'priority1')}
//         onDrop={e => handleDrop(e, 'priority1')}
//         data-column='priority1'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Priority 1</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {priority1Count}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'priority1')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'priority1')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-4 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
//                         >
//                           <Triangle
//                             size={12}
//                             fill={
//                               task.badge.color === 'text-[#AF008F]'
//                                 ? '#AF008F'
//                                 : '#5E4C2D'
//                             }
//                             stroke='none'
//                           />
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>

//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//               <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full text-xs priority1cardFooter text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Priority 2 Column */}
//       <div
//         className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'priority2' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'priority2')}
//         onDrop={e => handleDrop(e, 'priority2')}
//         data-column='priority2'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Priority 2</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {priority2Count}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#eab308] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'priority2')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'priority2')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-4 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
//                         >
//                           <Triangle
//                             size={12}
//                             fill={
//                               task.badge.color === 'text-[#AF008F]'
//                                 ? '#AF008F'
//                                 : '#5E4C2D'
//                             }
//                             stroke='none'
//                           />
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>

//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//               <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full text-xs priority2CardFooter text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Priority 3 Column */}
//       <div
//         className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'priority3' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'priority3')}
//         onDrop={e => handleDrop(e, 'priority3')}
//         data-column='priority3'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Priority 3</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {priority3Count}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'priority3')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'priority3')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-4 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
//                         >
//                           <Triangle
//                             size={12}
//                             fill={
//                               task.badge.color === 'text-[#AF008F]'
//                                 ? '#AF008F'
//                                 : '#5E4C2D'
//                             }
//                             stroke='none'
//                           />
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>

//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//               <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full text-xs priority3CardFooter text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Priority 4 Column */}
//       <div
//         className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'priority4' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'priority4')}
//         onDrop={e => handleDrop(e, 'priority4')}
//         data-column='priority4'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Priority 4</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {priority4Count}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#4CAF50] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'priority4')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'priority4')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-4 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
//                         >
//                           <Triangle
//                             size={12}
//                             fill={
//                               task.badge.color === 'text-[#AF008F]'
//                                 ? '#AF008F'
//                                 : '#5E4C2D'
//                             }
//                             stroke='none'
//                           />
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>

//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//               <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full text-xs priority4CardFooter text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Worked out but prices Column */}
//       <div
//         className={`flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === 'workedOut' ? 'column-drop-target' : ''}`}
//         onDragOver={e => handleDragOver(e, 'workedOut')}
//         onDrop={e => handleDrop(e, 'workedOut')}
//         data-column='workedOut'
//       >
//         <div className='mb-2 flex items-center'>
//           <h2 className='text-sm font-medium'>Worked out but prices</h2>
//           <div className='ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white'>
//             {workedOutCount}
//           </div>
//           <div className='ml-auto flex items-center gap-1'>
//             <div className='flex h-5 w-5 items-center justify-center rounded bg-[#3F51B5] text-white'>
//               <Plus />
//             </div>
//             <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full'>
//               <Ellipsis className='h-4 w-4' />
//             </div>
//           </div>
//         </div>
//         <div className='relative flex flex-1 flex-col gap-4'>
//           <div className='absolute inset-0 flex flex-col gap-4 overflow-auto pb-4'>
//             {tasks
//               .filter(task => task.column === 'workedOut')
//               .map(task => (
//                 <div
//                   key={task.id}
//                   id={`task-${task.id}`}
//                   className='draggable-task relative transition-all duration-200'
//                   onDragOver={e => handleDragOverTask(e, task.id, 'workedOut')}
//                   onDragLeave={handleDragLeave}
//                 >
//                   {/* Top drop indicator */}
//                   {dragOverTaskId === task.id && dragOverPosition === 'top' && (
//                     <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                   )}

//                   <Card
//                     className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
//                     onClick={() => handleCardClick(task)}
//                     onDoubleClick={() => handleDoubleClick(task.id)}
//                     draggable
//                     onDragStart={e => handleDragStart(e, task)}
//                     onDragEnd={handleDragEnd}
//                     onTouchStart={e => handleTouchStart(e, task)}
//                     onTouchMove={handleTouchMove}
//                     onTouchEnd={handleTouchEnd}
//                   >
//                     <CardHeader
//                       className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}
//                     >
//                       <div className='flex items-start justify-between'>
//                         <div className='flex items-center gap-1'>
//                           <HandHelping />
//                           <span className='text-xs'>{task.title}</span>
//                         </div>
//                         {/* <Button
//                           variant='ghost'
//                           size='icon'
//                           className={`h-6 w-6 ${task.isActive ? 'text-white' : ''}`}
//                           onClick={e => {
//                             e.stopPropagation()
//                             // Handle more button click
//                           }}
//                         >
//                           <MoreVertical className='h-4 w-4' />
//                         </Button> */}
//                         <SharedLinkPopover/>
//                       </div>
//                     </CardHeader>
//                     <CardContent
//                       className={`p-3 pt-2 ${getContentBgColor(task)}`}
//                     >
//                       {task.image && (
//                         <div className='my-2'>
//                           <Image
//                             src={Productsvg || '/placeholder.svg'}
//                             alt='Product image'
//                             width={160}
//                             height={80}
//                             className='h-[370px] w-full rounded-md object-cover'
//                           />
//                         </div>
//                       )}
//                       <div className='mb-4 text-xs'>{task.content}</div>
//                       {task.badge && (
//                         <div
//                           className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
//                         >
//                           <Triangle
//                             size={12}
//                             fill={
//                               task.badge.color === 'text-[#AF008F]'
//                                 ? '#AF008F'
//                                 : '#5E4C2D'
//                             }
//                             stroke='none'
//                           />
//                           {task.badge.text}
//                         </div>
//                       )}
//                       {task.number && (
//                         <div className='mb-4 text-3xl font-bold'>
//                           {task.number}
//                         </div>
//                       )}
//                     </CardContent>
//                     <CardFooter
//                       className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}
//                     >
//                       <div className='flex w-full items-center justify-between px-1 pt-1'>
//                         <Avatar className='h-8 w-8 border bg-slate-300'>
//                           <AvatarImage
//                             src={task.assignee.avatar || '/placeholder.svg'}
//                           />
//                           <AvatarFallback>
//                             {task.assignee.initials}
//                           </AvatarFallback>
//                         </Avatar>
//                         <div className='rounded-full shadow-sm'>
//                           <div className='relative w-fit'>
//                             <MessageCircleMore
//                               className={`h-6 w-6 ${task.isActive ? 'text-white' : 'text-black'}`}
//                             />
//                             <span className='absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white'>
//                               {task.commentCount}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </CardFooter>
//                   </Card>

//                   {/* Bottom drop indicator */}
//                   {dragOverTaskId === task.id &&
//                     dragOverPosition === 'bottom' && (
//                       <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
//                     )}
//                 </div>
//               ))}
//             <div className='flex w-full justify-end px-1'>
//               <Button
//                 className={`h-8 w-full rounded-full workedOutCardFooter text-xs text-[#012F53]`}
//               >
//                 <Plus className='mr-1 h-4 w-4' /> Add New Line
//               </Button>
//             </div>
//           </div>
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



//above code without popover.
"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Ellipsis, HandHelping, MessageCircleMore, Plus, Triangle } from "lucide-react"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import Image from "next/image"
import Productsvg from "@/assets/productDevelopment/productImage.svg"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
// import SharedLinkPopup from './boardView/SharedLinkPopup'
import SharedLinkPopover from "./boardView/SharedLinkPopup"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

// Add drag styles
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

// Update the Task interface to include the new column types
interface Task {
  id: string
  title: string
  description?: string
  column: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut"
  content: string
  number?: number
  badge?: {
    text: string
    color: string
    bgColor: string
  }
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
  image?: boolean // Add this property
}

// New task form interface
interface NewTaskForm {
  title: string
  description: string
  assignee: {
    name: string
    avatar: string
    initials: string
  }
  status: string
  commentCount: number
}

export default function ProductBoardView() {
  // Add new tasks for the new columns
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "RFQ RHB Start 19-01-2025 XPZ Flannel Sheet sets 150 gsm Deadline 24-01-2025Xx",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "legenda",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      badge: {
        text: "Average/Not so simple",
        color: "white",
        bgColor: "green-600",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "Stephan Pieters",
        initials: "SA",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      projects: ["Product development Prio 2"],
      isActive: true,
    },
    {
      id: "2",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "legenda",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "User 2",
        initials: "U2",
      },
      commentCount: 5,
      isActive: false,
      image: true, // Add this property
    },
    {
      id: "3",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "legenda",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "User 3",
        initials: "U3",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "4",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority1",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#AF008F]",
        bgColor: "bg-[#53014933]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/17",
        name: "User 4",
        initials: "U4",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "5",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority1",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#AF008F]",
        bgColor: "bg-[#53014933]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/17",
        name: "User 5",
        initials: "U5",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "6",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority1",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/21",
        name: "User 6",
        initials: "U6",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "7",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority1",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/20",
        name: "User 7",
        initials: "U7",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "8",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority2",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/17",
        name: "User 8",
        initials: "U8",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "9",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority2",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#5E4C2D]",
        bgColor: "bg-[#E9D1BC]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/13",
        name: "User 9",
        initials: "U9",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "10",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority2",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#5E4C2D]",
        bgColor: "bg-[#E9D1BC]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/18",
        name: "User 10",
        initials: "U10",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "11",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "priority2",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/19",
        name: "User 11",
        initials: "U11",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "12",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "priority3",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/25",
        name: "User 12",
        initials: "U12",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "13",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "priority3",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      number: 12,
      // badge: {
      //   text: "Aanvragen met inquiry",
      //   color: "text-[#AF008F]",
      //   bgColor: "bg-[#53014933]",
      // },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/17",
        name: "User 13",
        initials: "U13",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "14",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "priority4",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#4B7100]",
        bgColor: "bg-[#DDFF9D]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/17",
        name: "User 14",
        initials: "U14",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
    {
      id: "15",
      title: "RFQ RHB Start 18-03-2025 Pom",
      description: "Pom Rabbit Fur Blankets with Display packaging",
      column: "priority4",
      content: "Pom Rabbit Fur Blankets with Display packaging",
      number: 12,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/21",
        name: "User 15",
        initials: "U15",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "16",
      title: "RFQ RHB Start 19-03-2025 HR",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "workedOut",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      number: 23,
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/20",
        name: "User 16",
        initials: "U16",
      },
      commentCount: 5,
      isActive: false,
    },
    {
      id: "17",
      title: "RFQ RHB Start 19-03-2025 HR",
      description: "Work Wear Clothes Deadline 04-04-packaging",
      column: "workedOut",
      content: "Work Wear Clothes Deadline 04-04-packaging",
      badge: {
        text: "Aanvragen met inquiry",
        color: "text-[#012F53]",
        bgColor: "bg-[#008D9F33]",
      },
      assignee: {
        avatar: "https://avatar.iran.liara.run/public/13",
        name: "User 17",
        initials: "U17",
      },
      commentCount: 5,
      filters: ["Requests with Inquiry"],
      isActive: false,
    },
  ])

  // State for modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  // New states for enhanced drag and drop
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  // const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 })
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Add new states for task creation
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [activeColumn, setActiveColumn] = useState<Task["column"] | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const processingRef = useRef<boolean>(false)
  const lastAddedTaskIdRef = useRef<string | null>(null)

  // New task form state
  const [newTask, setNewTask] = useState<NewTaskForm>({
    title: "",
    description: "",
    assignee: {
      name: "New User",
      avatar: "https://avatar.iran.liara.run/public/25",
      initials: "NU",
    },
    status: "InProgress",
    commentCount: 0,
  })

  // Cleanup for touch dragging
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

  // Handle card click
  const handleCardClick = (task: Task) => {
    setSelectedTask(task)
    // setIsModalOpen(true)
    // const updatedTasks = tasks.map(t => ({
    //   ...t,
    //   isActive: t.id === task.id
    // }))
    // setTasks(updatedTasks)
  }

  // Handle task update
  const handleTaskUpdate = (updatedTask: Task) => {
    console.log("Updating task:", updatedTask)

    // Update the tasks array with the updated task
    const newTasks = tasks.map((task) =>
      task.id === updatedTask.id ? { ...updatedTask, content: updatedTask.description || task.content } : task,
    )

    console.log("New tasks:", newTasks)
    setTasks(newTasks)

    // Also update the selected task to reflect changes in the modal
    if (selectedTask && selectedTask.id === updatedTask.id) {
      setSelectedTask(updatedTask)
    }
  }

  // Handle drag start
  const handleDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData("taskId", task.id)
    e.dataTransfer.setData("sourceColumn", task.column)
    e.dataTransfer.effectAllowed = "move"

    setDraggedTask(task)

    // Add visual feedback
    setTimeout(() => {
      const element = document.getElementById(`task-${task.id}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  // Handle drag over
  const handleDragOver = (e: React.DragEvent, column: string) => {
    e.preventDefault()
    setDragOverColumn(column)
  }

  // Handle drag over task
  const handleDragOverTask = (e: React.DragEvent, taskId: string, column: string) => {
    e.preventDefault()
    if (draggedTask?.id === taskId) return

    setDragOverTaskId(taskId)

    // Determine if we're dragging over the top or bottom half of the task
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)

    // Find all tasks in the column and adjust their positions
    const columnElement = document.querySelector(`[data-column="${column}"]`)
    if (columnElement) {
      const taskElements = columnElement.querySelectorAll(".draggable-task")
      taskElements.forEach((taskElement) => {
        const taskElementId = (taskElement as HTMLElement).id.replace("task-", "")

        if (draggedTask && taskElementId !== draggedTask.id) {
          // Reset any previous transformations
          ;(taskElement as HTMLElement).style.transform = "translateY(0)"

          // If this is the task we're hovering over, apply transformation
          if (taskElementId === dragOverTaskId) {
            if (position === "top") {
              ;(taskElement as HTMLElement).style.transform = "translateY(10px)"
            }
          }
        }
      })
    }
  }

  // Handle drag leave
  const handleDragLeave = () => {
    setDragOverTaskId(null)
    setDragOverPosition(null)

    // Reset transformations for all tasks
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      ;(taskElement as HTMLElement).style.transform = "translateY(0)"
    })
  }

  // Handle drop
  const handleDrop = (
    e: React.DragEvent,
    targetColumn: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut",
  ) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("taskId")
    // const sourceColumn = e.dataTransfer.getData("sourceColumn") as Task["column"]

    // Update the task's column
    const updatedTasks = [...tasks]
    const taskIndex = updatedTasks.findIndex((t) => t.id === taskId)

    if (taskIndex === -1) return

    const movedTask = { ...updatedTasks[taskIndex] }

    // Remove the task from its current position
    updatedTasks.splice(taskIndex, 1)

    // If we're dropping on a specific task, find its position
    if (dragOverTaskId) {
      const targetTaskIndex = updatedTasks.findIndex((t) => t.id === dragOverTaskId)

      if (targetTaskIndex !== -1) {
        // Insert before or after the target task based on drop position
        const insertIndex = dragOverPosition === "top" ? targetTaskIndex : targetTaskIndex + 1
        movedTask.column = targetColumn
        updatedTasks.splice(insertIndex, 0, movedTask)
      } else {
        // Fallback: add to the end of the column
        movedTask.column = targetColumn
        updatedTasks.push(movedTask)
      }
    } else {
      // If not dropping on a specific task, add to the end of the column
      movedTask.column = targetColumn
      updatedTasks.push(movedTask)
    }

    setTasks(updatedTasks)

    // Reset drag states
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)

    // Reset styles
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
  }

  // Handle drag end
  const handleDragEnd = () => {
    // Reset opacity and transformations for all tasks
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })

    // Reset drag states
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
  }

  // Touch handlers for mobile support
  const handleTouchStart = (e: React.TouchEvent, task: Task) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()

    // Store the offset of the touch within the card
    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })

    // Set a timeout to start dragging after a short hold
    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedTask(task)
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
    if (!touchDragging || !touchCardClone) return

    // Prevent scrolling when dragging
    e.preventDefault()

    const touch = e.touches[0]
    // setTouchPosition({
    //   x: touch.clientX,
    //   y: touch.clientY,
    // })

    // Move the clone with the touch
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

    // Find the element under the touch point (excluding the clone)
    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)

    // Find if we're over a task or column
    let taskElement = null
    let columnElement = null

    for (const element of elementsUnderTouch) {
      if (element.classList.contains("draggable-task") && element !== touchCard) {
        taskElement = element as HTMLElement
        break
      }

      if (element.hasAttribute("data-column")) {
        columnElement = element as HTMLElement
        break
      }
    }

    // Reset all states first
    setDragOverTaskId(null)
    setDragOverPosition(null)
    setDragOverColumn(null)

    // If over a task, determine position
    if (taskElement) {
      const taskId = taskElement.id.replace("task-", "")
      const rect = taskElement.getBoundingClientRect()
      const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"

      setDragOverTaskId(taskId)
      setDragOverPosition(position)

      // Find the column this task belongs to
      const column = taskElement.closest("[data-column]") as HTMLElement
      if (column) {
        setDragOverColumn(column.getAttribute("data-column"))
      }
    }
    // If over a column but not a task
    else if (columnElement) {
      setDragOverColumn(columnElement.getAttribute("data-column"))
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
      const targetColumn = dragOverColumn as Task["column"]

      if (draggedTask) {
        // Move the task in the state
        const updatedTasks = [...tasks]
        const taskIndex = updatedTasks.findIndex((t) => t.id === draggedTask.id)

        if (taskIndex !== -1) {
          const movedTask = { ...updatedTasks[taskIndex] }

          // Remove the task from its current position
          updatedTasks.splice(taskIndex, 1)

          // If we're dropping on a specific task, find its position
          if (dragOverTaskId) {
            const targetTaskIndex = updatedTasks.findIndex((t) => t.id === dragOverTaskId)

            if (targetTaskIndex !== -1) {
              // Insert before or after the target task based on drop position
              const insertIndex = dragOverPosition === "top" ? targetTaskIndex : targetTaskIndex + 1
              movedTask.column = targetColumn
              updatedTasks.splice(insertIndex, 0, movedTask)
            } else {
              // Fallback: add to the end of the column
              movedTask.column = targetColumn
              updatedTasks.push(movedTask)
            }
          } else {
            // If not dropping on a specific task, add to the end of the column
            movedTask.column = targetColumn
            updatedTasks.push(movedTask)
          }

          setTasks(updatedTasks)
        }
      }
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

    // Reset all states
    setTouchDragging(false)
    setTouchCard(null)
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)

    // Reset transformations for all tasks
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
  }

  // Handle double click to set active card
  const handleDoubleClick = (taskId: string) => {
    const updatedTasks = tasks.map((task) => ({
      ...task,
      isActive: task.id === taskId,
    }))
    setTasks(updatedTasks)
    setIsModalOpen(true)
  }

  // Handle opening the add task dialog
  const openAddTaskDialog = (column: Task["column"]) => {
    setActiveColumn(column)
    setIsAddingTask(true)
  }

  // Handle input change for new task form
  const handleInputChange = (field: string, value: string) => {
    setNewTask((prev) => {
      if (field === "assignee.name") {
        return {
          ...prev,
          assignee: {
            ...prev.assignee,
            name: value,
          },
        }
      }
      return {
        ...prev,
        [field]: value,
      }
    })
  }

  // Handle adding a new task
  const addNewTask = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // If already submitting or no active column, exit early
    if (isSubmitting || !activeColumn || processingRef.current) return

    // Set processing flag to prevent duplicate calls
    processingRef.current = true

    // Set UI state to submitting
    setIsSubmitting(true)

    // Create a unique ID
    const uniqueId = `task-${Date.now()}`

    // Check if we've already added this task (to prevent duplicates)
    if (lastAddedTaskIdRef.current === uniqueId) {
      console.log("Preventing duplicate task creation")

      // Reset submission state
      setIsSubmitting(false)
      processingRef.current = false

      // Close the dialog and reset active column
      setIsAddingTask(false)
      setActiveColumn(null)

      return
    }

    // Store this ID as the last added task
    lastAddedTaskIdRef.current = uniqueId

    // Create a new task
    const newTaskItem: Task = {
      id: uniqueId,
      title: newTask.title || "New Task",
      description: newTask.description || "Task description",
      column: activeColumn,
      content: newTask.description || "Task description",
      assignee: {
        name: newTask.assignee.name || "New User",
        avatar: newTask.assignee.avatar,
        initials:
          newTask.assignee.name
            .split(" ")
            .map((n) => n[0])
            .join("") || "NU",
      },
      commentCount: newTask.commentCount,
      status: newTask.status,
    }

    // Create a local copy of the column ID to use in the state update
    // const targetColumn = activeColumn

    // Update the tasks state with the new task
    setTasks((prevTasks) => {
      // First, check if we already have a task with this ID to prevent duplicates
      const taskWithId = prevTasks.find((t) => t.id === uniqueId)

      if (taskWithId) {
        console.log("Task already exists, preventing duplicate")
        return prevTasks
      }

      // If the task doesn't exist, add it
      return [...prevTasks, newTaskItem]
    })

    // Reset form
    setNewTask({
      title: "",
      description: "",
      assignee: {
        name: "New User",
        avatar: "https://avatar.iran.liara.run/public/25",
        initials: "NU",
      },
      status: "InProgress",
      commentCount: 0,
    })

    // Close the dialog and reset active column
    setIsAddingTask(false)
    setActiveColumn(null)

    // Reset submission state
    setIsSubmitting(false)
    processingRef.current = false
  }

  // Update the getCardBgColor function to include the new column types
  const getCardBgColor = (task: Task) => {
    if (task.isActive) return "bg-[#012F53] text-white"

    switch (task.column) {
      case "legenda":
        return "bg-[#CDCDFFB2] text-[#012F53]"
      case "priority1":
        return "bg-[#FACDFFA6] text-[#012F53]"
      case "priority2":
        return "bg-[#FFDCCD94] text-[#012F53]"
      case "priority3":
        return "bg-[#D1F0FFB2] text-[#012F53]"
      case "priority4":
        return "bg-[#E6FFE6B2] text-[#012F53]"
      case "workedOut":
        return "bg-[#E0E8FFB2] text-[#012F53]"
      default:
        return "bg-[#CDCDFFB2] text-[#012F53]"
    }
  }

  // Update the getHeaderBgColor function to include the new column types
  const getHeaderBgColor = (task: Task) => {
    if (task.isActive) return "bg-[#012F53]"

    switch (task.column) {
      case "legenda":
        return "bg-[#CDCDFFB2]"
      case "priority1":
        return "bg-[#FACDFFA6]"
      case "priority2":
        return "bg-[#FFDCCD94]"
      case "priority3":
        return "bg-[#D1F0FFB2]"
      case "priority4":
        return "bg-[#E6FFE6B2]"
      case "workedOut":
        return "bg-[#E0E8FFB2]"
      default:
        return "bg-[#CDCDFFB2]"
    }
  }

  // Update the getContentBgColor function to include the new column types
  const getContentBgColor = (task: Task) => {
    if (task.isActive) return "bg-[#012F53]"

    switch (task.column) {
      case "legenda":
        return "bg-[#CDCDFFB2]"
      case "priority1":
        return "bg-[#FACDFFA6]"
      case "priority2":
        return "bg-[#FFDCCD94]"
      case "priority3":
        return "bg-[#D1F0FFB2]"
      case "priority4":
        return "bg-[#E6FFE6B2]"
      case "workedOut":
        return "bg-[#E0E8FFB2]"
      default:
        return "bg-[#CDCDFFB2]"
    }
  }

  // Update the getFooterClass function to include the new column types
  const getFooterClass = (task: Task) => {
    if (task.isActive) return "ledendaCard1Footer"

    switch (task.column) {
      case "legenda":
        return "legendaCardFooter"
      case "priority1":
        return "priority1cardFooter"
      case "priority2":
        return "priority2CardFooter"
      case "priority3":
        return "priority3CardFooter"
      case "priority4":
        return "priority4CardFooter"
      case "workedOut":
        return "workedOutCardFooter"
      default:
        return "legendaCardFooter"
    }
  }

  // Get button class based on column
  // const getButtonClass = (column: Task["column"]) => {
  //   switch (column) {
  //     case "legenda":
  //       return "legendaCardFooter"
  //     case "priority1":
  //       return "priority1cardFooter"
  //     case "priority2":
  //       return "priority2CardFooter"
  //     case "priority3":
  //       return "priority3CardFooter"
  //     case "priority4":
  //       return "priority4CardFooter"
  //     case "workedOut":
  //       return "workedOutCardFooter"
  //     default:
  //       return "legendaCardFooter"
  //   }
  // }

  // Count tasks by column
  const legendaCount = tasks.filter((task) => task.column === "legenda").length
  const priority1Count = tasks.filter((task) => task.column === "priority1").length
  const priority2Count = tasks.filter((task) => task.column === "priority2").length

  // Add count variables for the new columns
  const priority3Count = tasks.filter((task) => task.column === "priority3").length
  const priority4Count = tasks.filter((task) => task.column === "priority4").length
  const workedOutCount = tasks.filter((task) => task.column === "workedOut").length

  // Add the new columns to the return statement after the Priority 2 column
  return (
    <div className="flex h-screen w-full overflow-x-auto bg-white p-4">
      <style jsx>{dragStyles}</style>
      {/* Legenda Column */}
      <div
        className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "legenda" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "legenda")}
        onDrop={(e) => handleDrop(e, "legenda")}
        data-column="legenda"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Legenda</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{legendaCount}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "legenda")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "legenda")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex  items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-2 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-8 w-fit rounded-md bg-${task.badge.bgColor} px-2 py-1 text-xs ${task.badge.color}`}
                        >
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "legenda"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("legenda")}
                    className={`h-8 w-full rounded-full text-xs legendaCardFooter text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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

      {/* Priority 1 Column */}
      <div
        className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "priority1" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "priority1")}
        onDrop={(e) => handleDrop(e, "priority1")}
        data-column="priority1"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Priority 1</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority1Count}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "priority1")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "priority1")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "priority1"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("priority1")}
                    className={`h-8 w-full rounded-full text-xs priority1cardFooter text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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

      {/* Priority 2 Column */}
      <div
        className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "priority2" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "priority2")}
        onDrop={(e) => handleDrop(e, "priority2")}
        data-column="priority2"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Priority 2</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority2Count}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#eab308] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "priority2")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "priority2")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "priority2"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("priority2")}
                    className={`h-8 w-full rounded-full text-xs priority2CardFooter text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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

      {/* Priority 3 Column */}
      <div
        className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "priority3" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "priority3")}
        onDrop={(e) => handleDrop(e, "priority3")}
        data-column="priority3"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Priority 3</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority3Count}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "priority3")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "priority3")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "priority3"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("priority3")}
                    className={`h-8 w-full rounded-full text-xs priority3CardFooter text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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

      {/* Priority 4 Column */}
      <div
        className={`mr-4 flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "priority4" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "priority4")}
        onDrop={(e) => handleDrop(e, "priority4")}
        data-column="priority4"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Priority 4</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{priority4Count}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#4CAF50] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "priority4")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "priority4")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "priority4"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("priority4")}
                    className={`h-8 w-full rounded-full text-xs priority4CardFooter text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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

      {/* Worked out but prices Column */}
      <div
        className={`flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === "workedOut" ? "column-drop-target" : ""}`}
        onDragOver={(e) => handleDragOver(e, "workedOut")}
        onDrop={(e) => handleDrop(e, "workedOut")}
        data-column="workedOut"
      >
        <div className="mb-2 flex items-center">
          <h2 className="text-sm font-medium">Worked out but prices</h2>
          <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{workedOutCount}</div>
          <div className="ml-auto flex items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-[#3F51B5] text-white">
              <Plus />
            </div>
            <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
              <Ellipsis className="h-4 w-4" />
            </div>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col gap-4">
          <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
            {tasks
              .filter((task) => task.column === "workedOut")
              .map((task) => (
                <div
                  key={task.id}
                  id={`task-${task.id}`}
                  className="draggable-task relative transition-all duration-200"
                  onDragOver={(e) => handleDragOverTask(e, task.id, "workedOut")}
                  onDragLeave={handleDragLeave}
                >
                  {/* Top drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "top" && (
                    <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}

                  <Card
                    className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
                    onClick={() => handleCardClick(task)}
                    onDoubleClick={() => handleDoubleClick(task.id)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) => handleTouchStart(e, task)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-1">
                          <HandHelping />
                          <span className="text-xs">{task.title}</span>
                        </div>
                        <SharedLinkPopover />
                      </div>
                    </CardHeader>
                    <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
                      {task.image && (
                        <div className="my-2">
                          <Image
                            src={Productsvg || "/placeholder.svg"}
                            alt="Product image"
                            width={160}
                            height={80}
                            className="h-[370px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div className="mb-4 text-xs">{task.content}</div>
                      {task.badge && (
                        <div
                          className={`my-6 flex w-fit items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
                        >
                          <Triangle
                            size={12}
                            fill={task.badge.color === "text-[#AF008F]" ? "#AF008F" : "#5E4C2D"}
                            stroke="none"
                          />
                          {task.badge.text}
                        </div>
                      )}
                      {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
                    </CardContent>
                    <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
                      <div className="flex w-full items-center justify-between px-1 pt-1">
                        <Avatar className="h-8 w-8 border bg-slate-300">
                          <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <div className="rounded-full shadow-sm">
                          <div className="relative w-fit">
                            <MessageCircleMore className={`h-6 w-6 ${task.isActive ? "text-white" : "text-black"}`} />
                            <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                              {task.commentCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>

                  {/* Bottom drop indicator */}
                  {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                  )}
                </div>
              ))}
            <div className="flex w-full justify-end px-1">
              <Popover
                open={isAddingTask && activeColumn === "workedOut"}
                onOpenChange={(open) => {
                  if (!open && !isSubmitting) {
                    setIsAddingTask(false)
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <Button
                    onClick={() => openAddTaskDialog("workedOut")}
                    className={`h-8 w-full rounded-full workedOutCardFooter text-xs text-[#012F53]`}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Add New Line
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
                  align="start"
                >
                  <div className="flex items-center justify-between p-1 px-4">
                    <h1>Add New Task</h1>
                    <X className="hover:cursor-pointer" onClick={() => setIsAddingTask(false)} />
                  </div>
                  <div className="grid gap-4 px-4 py-4">
                    <div className="space-y-1">
                      <Label htmlFor="title" className="text-sm font-medium text-[#012F53]">
                        Title
                      </Label>
                      <input
                        id="title"
                        type="text"
                        value={newTask.title}
                        onChange={(e) => handleInputChange("title", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Title"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="description" className="text-sm font-medium text-[#012F53]">
                        Description
                      </Label>
                      <textarea
                        id="description"
                        value={newTask.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Enter Task Description"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="assignee" className="text-sm font-medium text-[#012F53]">
                        Assignee
                      </Label>
                      <input
                        id="assignee"
                        type="text"
                        value={newTask.assignee.name}
                        onChange={(e) => handleInputChange("assignee.name", e.target.value)}
                        className="w-full rounded-lg border bg-white p-2"
                        placeholder="Assignee Name"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="status" className="text-sm font-medium text-[#012F53]">
                        Status
                      </Label>
                      <Select
                        defaultValue={newTask.status}
                        onValueChange={(value) => handleInputChange("status", value)}
                      >
                        <SelectTrigger className="profileSettingBtn w-full rounded-full">
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="InProgress">In Progress</SelectItem>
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
                        onClick={() => setIsAddingTask(false)}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </Button>
                      <Button className="rounded-full" disabled={isSubmitting} onClick={addNewTask}>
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
