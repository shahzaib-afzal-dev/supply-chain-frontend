// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client"

// import type React from "react"

// import { Card, CardContent } from "@/components/ui/card"
// import { ChevronRight, CirclePlus, Ellipsis, Plus, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { useEffect, useRef, useState } from "react"
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
// import Image from "next/image"
// import NLFlag from "@/assets/shipment/overview/flags/NL.svg"
// import GRFlag from "@/assets/shipment/overview/flags/GR.svg"
// import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
// import MenuPopover from "../MenuPopover"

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

//   .card-active {
//     background-color: #012F53 !important;
//     color: white !important;
//   }

//   .card-active .text-gray-800 {
//     color: white !important;
//   }

//   .card-active .text-gray-600 {
//     color: rgba(255, 255, 255, 0.8) !important;
//   }

//   .card-active .text-gray-500 {
//     color: rgba(255, 255, 255, 0.7) !important;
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
//   isActive?: boolean
//   // Add financial transaction data
//   financialData: {
//     vendor: {
//       name: string
//       company: string
//       avatar: string
//     }
//     recipient: {
//       from: { country: string; flag: any }
//       to: { country: string; flag: any }
//     }
//     amounts: {
//       transferred: number
//       due: number
//       original: number
//       balance: number
//       deposit: number
//     }
//     paymentTerm: string
//     maturityDate: number
//   }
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
// type TransportType = "AllTransactions" | "InTransit" | "Confirmed"

// export default function FinancialGridView() {
//   const scrollContainerRef = useRef<HTMLDivElement>(null)
//   const lastAddedCardIdRef = useRef<string | null>(null)

//   // Static data for mapping
//   // const financialTransactionsData = [
//   //   {
//   //     id: "card1",
//   //     vendor: {
//   //       name: "Lisa Carolos",
//   //       company: "Ocean Electronic",
//   //       avatar: "https://avatar.iran.liara.run/public/33",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "RHB2412NL",
//   //       reference2: "ETD 30-05-2024 NAC 92072 XPR-0108-0063",
//   //     },
//   //     amounts: {
//   //       transferred: 500,
//   //       due: 0,
//   //       original: 1000,
//   //       balance: 500,
//   //       deposit: 200,
//   //     },
//   //     paymentTerm: "90 DAYS OA",
//   //     maturityDate: -30,
//   //     status: "InProgress",
//   //     column: "AllTransactions",
//   //   },
//   //   {
//   //     id: "card2",
//   //     vendor: {
//   //       name: "John Smith",
//   //       company: "Tech Solutions Ltd",
//   //       avatar: "https://avatar.iran.liara.run/public/34",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "TSL2412NL",
//   //       reference2: "ETD 15-06-2024 NAC 92073 XPR-0108-0064",
//   //     },
//   //     amounts: {
//   //       transferred: 750,
//   //       due: 250,
//   //       original: 1500,
//   //       balance: 750,
//   //       deposit: 300,
//   //     },
//   //     paymentTerm: "60 DAYS OA",
//   //     maturityDate: -15,
//   //     status: "InProgress",
//   //     column: "AllTransactions",
//   //   },
//   //   {
//   //     id: "card3",
//   //     vendor: {
//   //       name: "Maria Garcia",
//   //       company: "Global Trade Inc",
//   //       avatar: "https://avatar.iran.liara.run/public/35",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "GTI2412NL",
//   //       reference2: "ETD 20-07-2024 NAC 92074 XPR-0108-0065",
//   //     },
//   //     amounts: {
//   //       transferred: 1200,
//   //       due: 0,
//   //       original: 2000,
//   //       balance: 800,
//   //       deposit: 400,
//   //     },
//   //     paymentTerm: "30 DAYS OA",
//   //     maturityDate: -45,
//   //     status: "InProgress",
//   //     column: "AllTransactions",
//   //   },
//   //   {
//   //     id: "card4",
//   //     vendor: {
//   //       name: "Ahmed Hassan",
//   //       company: "Middle East Trading",
//   //       avatar: "https://avatar.iran.liara.run/public/36",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "MET2412NL",
//   //       reference2: "ETD 10-08-2024 NAC 92075 XPR-0108-0066",
//   //     },
//   //     amounts: {
//   //       transferred: 900,
//   //       due: 100,
//   //       original: 1800,
//   //       balance: 900,
//   //       deposit: 350,
//   //     },
//   //     paymentTerm: "45 DAYS OA",
//   //     maturityDate: -20,
//   //     status: "InProgress",
//   //     column: "InTransit",
//   //   },
//   //   {
//   //     id: "card5",
//   //     vendor: {
//   //       name: "Sophie Chen",
//   //       company: "Asian Imports Co",
//   //       avatar: "https://avatar.iran.liara.run/public/37",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "AIC2412NL",
//   //       reference2: "ETD 25-09-2024 NAC 92076 XPR-0108-0067",
//   //     },
//   //     amounts: {
//   //       transferred: 650,
//   //       due: 0,
//   //       original: 1300,
//   //       balance: 650,
//   //       deposit: 250,
//   //     },
//   //     paymentTerm: "75 DAYS OA",
//   //     maturityDate: -10,
//   //     status: "InProgress",
//   //     column: "InTransit",
//   //   },
//   //   {
//   //     id: "card6",
//   //     vendor: {
//   //       name: "Robert Johnson",
//   //       company: "European Logistics",
//   //       avatar: "https://avatar.iran.liara.run/public/38",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "EL2412NL",
//   //       reference2: "ETD 05-10-2024 NAC 92077 XPR-0108-0068",
//   //     },
//   //     amounts: {
//   //       transferred: 1100,
//   //       due: 0,
//   //       original: 2200,
//   //       balance: 1100,
//   //       deposit: 450,
//   //     },
//   //     paymentTerm: "120 DAYS OA",
//   //     maturityDate: 5,
//   //     status: "InProgress",
//   //     column: "Confirmed",
//   //   },
//   //   {
//   //     id: "card7",
//   //     vendor: {
//   //       name: "Elena Petrov",
//   //       company: "Baltic Shipping",
//   //       avatar: "https://avatar.iran.liara.run/public/39",
//   //     },
//   //     recipient: {
//   //       from: { country: "NL", flag: NLFlag },
//   //       to: { country: "GR", flag: GRFlag },
//   //     },
//   //     references: {
//   //       reference1: "BS2412NL",
//   //       reference2: "ETD 12-11-2024 NAC 92078 XPR-0108-0069",
//   //     },
//   //     amounts: {
//   //       transferred: 800,
//   //       due: 200,
//   //       original: 1600,
//   //       balance: 800,
//   //       deposit: 320,
//   //     },
//   //     paymentTerm: "90 DAYS OA",
//   //     maturityDate: 15,
//   //     status: "InProgress",
//   //     column: "Confirmed",
//   //   },
//   // ]

//   // Function to convert financial data to card format
//   // const convertToCardFormat = (data: (typeof financialTransactionsData)[0]): CardType => ({
//   //   id: data.id,
//   //   name: `Transaction for ${data.vendor.company} - ${data.references.reference1}`,
//   //   accountable: {
//   //     name: data.vendor.name,
//   //     company: data.vendor.company,
//   //     avatar: data.vendor.avatar,
//   //   },
//   //   reference1: data.references.reference1,
//   //   reference2: data.references.reference2,
//   //   status: data.status,
//   //   isActive: false,
//   //   // Add financial data for easy access
//   //   financialData: {
//   //     vendor: data.vendor,
//   //     recipient: data.recipient,
//   //     amounts: data.amounts,
//   //     paymentTerm: data.paymentTerm,
//   //     maturityDate: data.maturityDate,
//   //   },
//   // })

//   // Group data by columns
//   // const groupedData = financialTransactionsData.reduce(
//   //   (acc, item) => {
//   //     if (!acc[item.column]) {
//   //       acc[item.column] = []
//   //     }
//   //     acc[item.column].push(convertToCardFormat(item))
//   //     return acc
//   //   },
//   //   {} as Record<string, CardType[]>,
//   // )

//   // Initial columns data with mapped cards
//   const initialColumns: ColumnType[] = [
//     {
//       id: "legenda",
//       title: "All Transactions",
//       headerColor: "productPriority3",
//       borderColor: "border-l-[#BFD8DE]",
//       cardColor: "bg-cyan-50",
//       iconColor: "bg-blue-800",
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
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Lisa Carolos",
//               company: "Ocean Electronic",
//               avatar: "https://avatar.iran.liara.run/public/33",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 500,
//               due: 0,
//               original: 1000,
//               balance: 500,
//               deposit: 200,
//             },
//             paymentTerm: "90 DAYS OA",
//             maturityDate: -30,
//           },
//         },
//         {
//           id: "card2",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "John Smith",
//             company: "Tech Solutions Ltd",
//             avatar: "https://avatar.iran.liara.run/public/34",
//           },
//           reference1: "TSL2412NL",
//           reference2: "ETD 15-06-2024 NAC 92073 XPR-0108-0064",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "John Smith",
//               company: "Tech Solutions Ltd",
//               avatar: "https://avatar.iran.liara.run/public/34",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 750,
//               due: 250,
//               original: 1500,
//               balance: 750,
//               deposit: 300,
//             },
//             paymentTerm: "60 DAYS OA",
//             maturityDate: -15,
//           },
//         },
//         {
//           id: "card3",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Maria Garcia",
//             company: "Global Trade Inc",
//             avatar: "https://avatar.iran.liara.run/public/35",
//           },
//           reference1: "GTI2412NL",
//           reference2: "ETD 20-07-2024 NAC 92074 XPR-0108-0065",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Maria Garcia",
//               company: "Global Trade Inc",
//               avatar: "https://avatar.iran.liara.run/public/35",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 1200,
//               due: 0,
//               original: 2000,
//               balance: 800,
//               deposit: 400,
//             },
//             paymentTerm: "30 DAYS OA",
//             maturityDate: -45,
//           },
//         },
//       ],
//     },
//     {
//       id: "priority1",
//       title: "In Transit",
//       headerColor: "productPriority5",
//       borderColor: "border-l-[#D5EECE]",
//       cardColor: "bg-green-50",
//       iconColor: "bg-green-800",
//       cards: [
//         {
//           id: "card4",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Ahmed Hassan",
//             company: "Middle East Trading",
//             avatar: "https://avatar.iran.liara.run/public/36",
//           },
//           reference1: "MET2412NL",
//           reference2: "ETD 10-08-2024 NAC 92075 XPR-0108-0066",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Ahmed Hassan",
//               company: "Middle East Trading",
//               avatar: "https://avatar.iran.liara.run/public/36",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 900,
//               due: 100,
//               original: 1800,
//               balance: 900,
//               deposit: 350,
//             },
//             paymentTerm: "45 DAYS OA",
//             maturityDate: -20,
//           },
//         },
//         {
//           id: "card5",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Sophie Chen",
//             company: "Asian Imports Co",
//             avatar: "https://avatar.iran.liara.run/public/37",
//           },
//           reference1: "AIC2412NL",
//           reference2: "ETD 25-09-2024 NAC 92076 XPR-0108-0067",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Sophie Chen",
//               company: "Asian Imports Co",
//               avatar: "https://avatar.iran.liara.run/public/37",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 650,
//               due: 0,
//               original: 1300,
//               balance: 650,
//               deposit: 250,
//             },
//             paymentTerm: "75 DAYS OA",
//             maturityDate: -10,
//           },
//         },
//       ],
//     },
//     {
//       id: "priority2",
//       title: "Confirmed",
//       headerColor: "productPriority6",
//       borderColor: "border-l-[#B1DDFF]",
//       cardColor: "bg-blue-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
//           id: "card6",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Robert Johnson",
//             company: "European Logistics",
//             avatar: "https://avatar.iran.liara.run/public/38",
//           },
//           reference1: "EL2412NL",
//           reference2: "ETD 05-10-2024 NAC 92077 XPR-0108-0068",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Robert Johnson",
//               company: "European Logistics",
//               avatar: "https://avatar.iran.liara.run/public/38",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 1100,
//               due: 0,
//               original: 2200,
//               balance: 1100,
//               deposit: 450,
//             },
//             paymentTerm: "120 DAYS OA",
//             maturityDate: 5,
//           },
//         },
//         {
//           id: "card7",
//           name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
//           accountable: {
//             name: "Elena Petrov",
//             company: "Baltic Shipping",
//             avatar: "https://avatar.iran.liara.run/public/39",
//           },
//           reference1: "BS2412NL",
//           reference2: "ETD 12-11-2024 NAC 92078 XPR-0108-0069",
//           status: "InProgress",
//           isActive: false,
//           financialData: {
//             vendor: {
//               name: "Elena Petrov",
//               company: "Baltic Shipping",
//               avatar: "https://avatar.iran.liara.run/public/39",
//             },
//             recipient: {
//               from: { country: "NL", flag: NLFlag },
//               to: { country: "GR", flag: GRFlag },
//             },
//             amounts: {
//               transferred: 800,
//               due: 200,
//               original: 1600,
//               balance: 800,
//               deposit: 320,
//             },
//             paymentTerm: "90 DAYS OA",
//             maturityDate: 15,
//           },
//         },
//       ],
//     },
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
//   const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

//   const [touchDragging, setTouchDragging] = useState(false)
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

//   // Modal states for task detail
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedTask, setSelectedTask] = useState<Task | null>(null)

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
//     // Add new financial fields
//     fromCountry: "NL",
//     toCountry: "GR",
//     paymentTerm: "90 DAYS OA",
//     originalAmount: "",
//     dueAmount: "",
//     balanceAmount: "",
//     depositAmount: "",
//     maturityDate: "",
//   })
//   const [activeType, setActiveType] = useState<TransportType>("AllTransactions")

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

//   const buttons = [
//     { type: "AllTransactions", label: "All Transactions" },
//     { type: "InTransit", label: "In Transit" },
//     { type: "Confirmed", label: "Confirmed" },
//   ] as const

//   // Convert CardType to Task for modal compatibility
//   const convertCardToTask = (card: CardType, columnId: string): Task => {
//     return {
//       id: card.id,
//       title: card.name,
//       description: card.name,
//       column: columnId,
//       content: card.name,
//       assignee: {
//         avatar: card.accountable.avatar,
//         name: card.accountable.name,
//         initials: card.accountable.name
//           .split(" ")
//           .map((n) => n[0])
//           .join(""),
//       },
//       commentCount: 0,
//       filters: [],
//       projects: [card.accountable.company],
//       status: card.status,
//       comments: [],
//       isActive: card.isActive,
//     }
//   }

//   // Handle double click to set active card and open modal
//   const handleDoubleClick = (cardId: string) => {
//     // Find the card and column
//     let foundCard: CardType | null = null
//     let foundColumnId: string | null = null

//     for (const column of columns) {
//       const card = column.cards.find((c) => c.id === cardId)
//       if (card) {
//         foundCard = card
//         foundColumnId = column.id
//         break
//       }
//     }

//     if (!foundCard || !foundColumnId) return

//     // Update all cards to set only this one as active
//     const updatedColumns = columns.map((column) => ({
//       ...column,
//       cards: column.cards.map((card) => ({
//         ...card,
//         isActive: card.id === cardId,
//       })),
//     }))

//     setColumns(updatedColumns)

//     // Convert card to task format and open modal
//     const taskForModal = convertCardToTask({ ...foundCard, isActive: true }, foundColumnId)
//     setSelectedTask(taskForModal)
//     setIsModalOpen(true)
//   }

//   // Handle task update from modal
//   const handleTaskUpdate = (updatedTask: Task) => {
//     // Update the card in the columns
//     const updatedColumns = columns.map((column) => ({
//       ...column,
//       cards: column.cards.map((card) => {
//         if (card.id === updatedTask.id) {
//           return {
//             ...card,
//             name: updatedTask.title || card.name,
//             accountable: {
//               ...card.accountable,
//               name: updatedTask.assignee?.name || card.accountable.name,
//               avatar: updatedTask.assignee?.avatar || card.accountable.avatar,
//             },
//             status: updatedTask.status || card.status,
//             isActive: updatedTask.isActive || false,
//           }
//         }
//         return card
//       }),
//     }))

//     setColumns(updatedColumns)

//     // Update selected task
//     if (selectedTask && selectedTask.id === updatedTask.id) {
//       setSelectedTask(updatedTask)
//     }
//   }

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

//   // Completely new approach to add a product\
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
//       isActive: false,
//       financialData: {
//         vendor: {
//           name: newProduct.accountable.name || "New User",
//           company: "Ocean Electronic",
//           avatar: "https://avatar.iran.liara.run/public/33",
//         },
//         recipient: {
//           from: { country: newProduct.fromCountry, flag: NLFlag },
//           to: { country: newProduct.toCountry, flag: GRFlag },
//         },
//         amounts: {
//           transferred: Number.parseInt(newProduct.brand) || 500,
//           due: Number.parseInt(newProduct.dueAmount) || 0,
//           original: Number.parseInt(newProduct.originalAmount) || 1000,
//           balance: Number.parseInt(newProduct.balanceAmount) || 500,
//           deposit: Number.parseInt(newProduct.depositAmount) || 200,
//         },
//         paymentTerm: newProduct.paymentTerm || "90 DAYS OA",
//         maturityDate: Number.parseInt(newProduct.maturityDate) || -30,
//       },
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
//       // Add new financial fields
//       fromCountry: "NL",
//       toCountry: "GR",
//       paymentTerm: "90 DAYS OA",
//       originalAmount: "",
//       dueAmount: "",
//       balanceAmount: "",
//       depositAmount: "",
//       maturityDate: "",
//     })

//     // Close the dialog and reset active column
//     setIsDialogOpen(false)
//     setActiveColumnId(null)

//     // Reset submission state
//     setIsSubmitting(false)
//   }

//   return (
//     <div className="rounded-md bg-blue-50 p-4">
//       <div className="mb-4 flex flex-col justify-between md:flex-row md:items-center">
//         <div className=""></div>
//         <div className="shipmentTabsContainer flex w-fit gap-1 rounded-full border px-2 py-1 shadow-md">
//           {/* <Button  className="bg-white text-blue-900 border-r px-8">Supplier</Button>
//             <Button  className="bg-white text-blue-900 border-r px-8">Attributes</Button>
//             <Button className="bg-[#002B49] mr-2 px-8 rounded-full"><CirclePlus/>Material</Button> */}
//           {buttons.map(({ type, label }) => (
//             <div key={type} className={`flex gap-1 pt-1`}>
//               <Button
//                 key={type}
//                 className={`rounded-full px-4 ${
//                   activeType === type ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"
//                 } ${type !== "Confirmed" ? "border-r" : ""}`}
//                 onClick={() => setActiveType(type)}
//               >
//                 {type == "AllTransactions" ? <CirclePlus className="mr-2 h-4 w-4" /> : <></>}
//                 {label}
//               </Button>
//               {type !== "Confirmed" ? <Image src={tabBorderSvg || "/placeholder.svg"} alt="logo" /> : ""}
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="relative min-h-screen rounded-md bg-blue-50 p-4">
//         <style jsx>{dragStyles}</style>
//         {/* Scrollable container */}
//         <div ref={scrollContainerRef} className="flex gap-4 overflow-x-auto pb-4">
//           {columns.map((column) => (
//             <div
//               key={column.id}
//               data-column-id={column.id}
//               className={`w-[350px] flex-shrink-0 ${dragOverColumn === column.id ? "column-highlight" : ""}`}
//               onDragOver={(e) => handleDragOver(e, column.id)}
//               onDrop={(e) => handleDrop(e, column.id)}
//             >
//               <div className="flex flex-col gap-4">
//                 <div className="mr-4 flex items-center gap-1">
//                   <span className="text-sm font-medium">{column.title}</span>
//                   <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">
//                     {column.cards.length}
//                   </div>
//                   <div className="ml-auto flex items-center gap-1">
//                     <div className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}>
//                       <Plus />
//                     </div>
//                     <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
//                       <MenuPopover trigger={
//                         <Ellipsis className="h-4 w-4" />
//                       }/>
//                     </div>
//                   </div>
//                 </div>
//                 <div>
//                   <div className={`${column.headerColor} rounded-t-3xl px-4 py-2 font-medium text-blue-950`}>
//                     {column.title}
//                   </div>
//                   <div className="flex flex-col gap-3 rounded-b-xl bg-blue-100 px-2 py-4">
//                     {column.cards.map((card, index) => (
//                       <div
//                         key={card.id}
//                         id={`card-${card.id}`}
//                         className={`draggable-card relative mb-3 cursor-pointer transition-all duration-200 ${dragOverCardId === card.id ? "z-10" : ""}`}
//                         draggable
//                         onDragStart={(e) => handleDragStart(e, card.id, column.id, index)}
//                         onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
//                         onDragLeave={handleDragLeave}
//                         onDrop={(e) => handleDrop(e, column.id)}
//                         onDragEnd={handleDragEnd}
//                         onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
//                         onTouchMove={handleTouchMove}
//                         onTouchEnd={handleTouchEnd}
//                         onDoubleClick={() => handleDoubleClick(card.id)}
//                       >
//                         {/* Top drop indicator */}
//                         {dragOverCardId === card.id && dragOverPosition === "top" && (
//                           <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
//                         )}

//                         <Card
//                           className={`overflow-hidden border-l-[7px] shadow-sm ${column.borderColor} ${card.isActive ? "card-active" : "bg-blue-50"}`}
//                         >
//                           <CardContent className="relative p-4 pt-4">
//                             <Button
//                               variant="ghost"
//                               size="icon"
//                               className="absolute right-2 top-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
//                             >
//                               <span className="text-xs text-pink-500">1</span>
//                             </Button>

//                             <div>
//                               <div
//                                 className={`mb-1 text-xs font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
//                               >
//                                 VENDOR
//                               </div>
//                               <div className="flex items-center gap-2">
//                                 <Avatar className="h-8 w-8">
//                                   <AvatarImage
//                                     src={card.accountable.avatar || "/placeholder.svg" || "/placeholder.svg"}
//                                     alt={card.accountable.name}
//                                   />
//                                   <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
//                                 </Avatar>
//                                 <div>
//                                   <div className={`font-medium ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                     {card.accountable.name}
//                                   </div>
//                                   <div className={`text-xs ${card.isActive ? "text-gray-300" : "text-gray-500"}`}>
//                                     {card.accountable.company}
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                             <div className="mt-2">
//                               <div className="mb-1 text-xs font-bold text-[#1B2559]">RECIPIENT</div>
//                               <div className="flex items-center gap-1">
//                                 <div className="flex gap-1">
//                                   <Image src={card.financialData?.recipient.from.flag || NLFlag} alt="" />
//                                   {card.financialData?.recipient.from.country || "NL"}
//                                 </div>
//                                 <div>
//                                   <ChevronRight size={16} />
//                                 </div>
//                                 <div className="flex gap-1">
//                                   <Image src={card.financialData?.recipient.to.flag || GRFlag} alt="" />
//                                   {card.financialData?.recipient.to.country || "GR"}
//                                 </div>
//                               </div>
//                             </div>

//                             <div className="mt-2 space-y-4 text-xs">
//                               <div>
//                                 <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                   REFERENCE 1
//                                 </div>
//                                 <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
//                                   {card.reference1}
//                                 </div>
//                               </div>

//                               <div className="flex justify-between">
//                                 <div>
//                                   <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                     REFERENCE 2
//                                   </div>
//                                   <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
//                                     {card.reference2}
//                                   </div>
//                                 </div>
//                                 <div className="flex flex-col items-end">
//                                   <div
//                                     className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
//                                   >
//                                     Transfered Amount
//                                   </div>
//                                   <div className="w-fit rounded-full bg-[#00FF1561] px-2 text-green-800">
//                                     € {card.financialData?.amounts.transferred || 500}
//                                   </div>
//                                 </div>
//                               </div>

//                               <div className="flex justify-between">
//                                 <div>
//                                   <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                     Payment term
//                                   </div>
//                                   <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
//                                     {card.financialData?.paymentTerm || "90 DAYS OA"}
//                                   </div>
//                                 </div>
//                                 <div className="flex flex-col items-end">
//                                   <div
//                                     className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
//                                   >
//                                     Due Amount
//                                   </div>
//                                   <div className="w-fit rounded-full bg-[#FF000036] px-2 text-red-800">
//                                     € {card.financialData?.amounts.due || 0}
//                                   </div>
//                                 </div>
//                               </div>

//                               <div className="flex justify-between">
//                                 <div>
//                                   <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                     Original Amount
//                                   </div>
//                                   <div
//                                     className={`${card.isActive ? "text-gray-200" : "text-gray-600"} w-fit rounded-full bg-[#9A9A9A36] px-2 text-gray-800`}
//                                   >
//                                     € {card.financialData?.amounts.original || 1000}
//                                   </div>
//                                 </div>
//                                 <div className="flex flex-col items-end">
//                                   <div
//                                     className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
//                                   >
//                                     Balance Amount
//                                   </div>
//                                   <div className="w-fit rounded-full px-2 font-bold">
//                                     € {card.financialData?.amounts.balance || 500}
//                                   </div>
//                                 </div>
//                               </div>

//                               <div className="flex justify-between">
//                                 <div>
//                                   <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
//                                     Deposit Amount
//                                   </div>
//                                   <div
//                                     className={`${card.isActive ? "text-gray-200" : "text-gray-600"} w-fit rounded-full bg-[#62CBFF36] px-2 text-blue-800`}
//                                   >
//                                     € {card.financialData?.amounts.deposit || 200}
//                                   </div>
//                                 </div>
//                                 <div className="flex flex-col items-end">
//                                   <div
//                                     className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
//                                   >
//                                     Maturity Date
//                                   </div>
//                                   <div className="w-fit rounded-full px-2 font-bold">
//                                     {card.financialData?.maturityDate || -30}
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </CardContent>
//                         </Card>

//                         {/* Bottom drop indicator */}
//                         {dragOverCardId === card.id && dragOverPosition === "bottom" && (
//                           <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
//                         )}
//                       </div>
//                     ))}
//                     <Popover
//                       open={isDialogOpen && activeColumnId === column.id}
//                       onOpenChange={(open) => {
//                         if (!open && !isSubmitting) {
//                           setIsDialogOpen(false)
//                         }
//                       }}
//                     >
//                       <PopoverTrigger asChild>
//                         <Button
//                           onClick={(e) => {
//                             e.preventDefault()
//                             openAddDialog(column.id)
//                           }}
//                           className={`${column.headerColor} h-8 w-full rounded-full text-xs text-blue-950`}
//                         >
//                           <Plus className="mr-1 h-4 w-4" /> Add New Line
//                         </Button>
//                       </PopoverTrigger>
//                       <PopoverContent
//                         className="element productdevelopmentpopup h-[500px] min-h-52 w-[400px] overflow-y-scroll rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]"
//                         align="start"
//                       >
//                         <div className="flex items-center justify-between p-1 px-4">
//                           <h1>Add New line Information</h1>
//                           <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
//                         </div>
//                         <div className="grid gap-4 px-4 py-4">
//                           <div className="space-y-1">
//                             <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">
//                               Vendor Name
//                             </Label>
//                             <Select
//                               defaultValue={newProduct.name}
//                               onValueChange={(value) => handleInputChange("name", value)}
//                             >
//                               <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                 <SelectValue placeholder="Select vendor" />
//                               </SelectTrigger>
//                               <SelectContent>
//                                 <SelectItem value="Lisa Carolos - Ocean Electronic">
//                                   Lisa Carolos - Ocean Electronic
//                                 </SelectItem>
//                                 <SelectItem value="John Smith - Tech Solutions Ltd">
//                                   John Smith - Tech Solutions Ltd
//                                 </SelectItem>
//                                 <SelectItem value="Maria Garcia - Global Trade Inc">
//                                   Maria Garcia - Global Trade Inc
//                                 </SelectItem>
//                                 <SelectItem value="Ahmed Hassan - Middle East Trading">
//                                   Ahmed Hassan - Middle East Trading
//                                 </SelectItem>
//                                 <SelectItem value="Sophie Chen - Asian Imports Co">
//                                   Sophie Chen - Asian Imports Co
//                                 </SelectItem>
//                                 <SelectItem value="Robert Johnson - European Logistics">
//                                   Robert Johnson - European Logistics
//                                 </SelectItem>
//                                 <SelectItem value="Elena Petrov - Baltic Shipping">
//                                   Elena Petrov - Baltic Shipping
//                                 </SelectItem>
//                               </SelectContent>
//                             </Select>
//                           </div>

//                           <div className="grid grid-cols-2 gap-4">
//                             <div className="space-y-1">
//                               <Label htmlFor="fromCountry" className="text-sm font-medium text-[#012F53]">
//                                 From Country
//                               </Label>
//                               <Select
//                                 defaultValue="NL"
//                                 onValueChange={(value) => handleInputChange("fromCountry", value)}
//                               >
//                                 <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                   <SelectValue placeholder="From" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   <SelectItem value="NL">🇳🇱 Netherlands</SelectItem>
//                                   <SelectItem value="DE">🇩🇪 Germany</SelectItem>
//                                   <SelectItem value="FR">🇫🇷 France</SelectItem>
//                                 </SelectContent>
//                               </Select>
//                             </div>
//                             <div className="space-y-1">
//                               <Label htmlFor="toCountry" className="text-sm font-medium text-[#012F53]">
//                                 To Country
//                               </Label>
//                               <Select
//                                 defaultValue="GR"
//                                 onValueChange={(value) => handleInputChange("toCountry", value)}
//                               >
//                                 <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                   <SelectValue placeholder="To" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                   <SelectItem value="GR">🇬🇷 Greece</SelectItem>
//                                   <SelectItem value="IT">🇮🇹 Italy</SelectItem>
//                                   <SelectItem value="ES">🇪🇸 Spain</SelectItem>
//                                 </SelectContent>
//                               </Select>
//                             </div>
//                           </div>

//                           <div className="space-y-1">
//                             <Label htmlFor="paymentTerm" className="text-sm font-medium text-[#012F53]">
//                               Payment Term
//                             </Label>
//                             <Select
//                               defaultValue="90 DAYS OA"
//                               onValueChange={(value) => handleInputChange("paymentTerm", value)}
//                             >
//                               <SelectTrigger className="profileSettingBtn w-full rounded-full">
//                                 <SelectValue placeholder="Select payment term" />
//                               </SelectTrigger>
//                               <SelectContent>
//                                 <SelectItem value="30 DAYS OA">30 DAYS OA</SelectItem>
//                                 <SelectItem value="45 DAYS OA">45 DAYS OA</SelectItem>
//                                 <SelectItem value="60 DAYS OA">60 DAYS OA</SelectItem>
//                                 <SelectItem value="75 DAYS OA">75 DAYS OA</SelectItem>
//                                 <SelectItem value="90 DAYS OA">90 DAYS OA</SelectItem>
//                                 <SelectItem value="120 DAYS OA">120 DAYS OA</SelectItem>
//                               </SelectContent>
//                             </Select>
//                           </div>

//                           <div className="grid grid-cols-2 gap-4">
//                             <div className="space-y-1">
//                               <Label htmlFor="transferredAmount" className="text-sm font-medium text-[#012F53]">
//                                 Transferred Amount (€)
//                               </Label>
//                               <input
//                                 id="transferredAmount"
//                                 type="number"
//                                 value={newProduct.brand}
//                                 onChange={(e) => handleInputChange("brand", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="500"
//                               />
//                             </div>
//                             <div className="space-y-1">
//                               <Label htmlFor="originalAmount" className="text-sm font-medium text-[#012F53]">
//                                 Original Amount (€)
//                               </Label>
//                               <input
//                                 id="originalAmount"
//                                 type="number"
//                                 value={newProduct.originalAmount || ""}
//                                 onChange={(e) => handleInputChange("originalAmount", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="1000"
//                               />
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-2 gap-4">
//                             <div className="space-y-1">
//                               <Label htmlFor="dueAmount" className="text-sm font-medium text-[#012F53]">
//                                 Due Amount (€)
//                               </Label>
//                               <input
//                                 id="dueAmount"
//                                 type="number"
//                                 value={newProduct.dueAmount || ""}
//                                 onChange={(e) => handleInputChange("dueAmount", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="0"
//                               />
//                             </div>
//                             <div className="space-y-1">
//                               <Label htmlFor="balanceAmount" className="text-sm font-medium text-[#012F53]">
//                                 Balance Amount (€)
//                               </Label>
//                               <input
//                                 id="balanceAmount"
//                                 type="number"
//                                 value={newProduct.balanceAmount || ""}
//                                 onChange={(e) => handleInputChange("balanceAmount", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="500"
//                               />
//                             </div>
//                           </div>

//                           <div className="grid grid-cols-2 gap-4">
//                             <div className="space-y-1">
//                               <Label htmlFor="depositAmount" className="text-sm font-medium text-[#012F53]">
//                                 Deposit Amount (€)
//                               </Label>
//                               <input
//                                 id="depositAmount"
//                                 type="number"
//                                 value={newProduct.depositAmount || ""}
//                                 onChange={(e) => handleInputChange("depositAmount", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="200"
//                               />
//                             </div>
//                             <div className="space-y-1">
//                               <Label htmlFor="maturityDate" className="text-sm font-medium text-[#012F53]">
//                                 Maturity Date (days)
//                               </Label>
//                               <input
//                                 id="maturityDate"
//                                 type="number"
//                                 value={newProduct.maturityDate || ""}
//                                 onChange={(e) => handleInputChange("maturityDate", e.target.value)}
//                                 className="w-full rounded-lg border bg-white p-2"
//                                 placeholder="-30"
//                               />
//                             </div>
//                           </div>

//                           <div className="space-y-1">
//                             <Label htmlFor="reference1" className="text-sm font-medium text-[#012F53]">
//                               Reference 1
//                             </Label>
//                             <input
//                               id="reference1"
//                               type="text"
//                               value={newProduct.reference1}
//                               onChange={(e) => handleInputChange("reference1", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Reference 1"
//                             />
//                           </div>

//                           <div className="space-y-1">
//                             <Label htmlFor="reference2" className="text-sm font-medium text-[#012F53]">
//                               Reference 2
//                             </Label>
//                             <input
//                               id="reference2"
//                               type="text"
//                               value={newProduct.reference2.code}
//                               onChange={(e) => handleInputChange("reference2.code", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Reference 2"
//                             />
//                           </div>

//                           <div className="space-y-1">
//                             <Label htmlFor="deadline" className="text-sm font-medium text-[#012F53]">
//                               Deadline
//                             </Label>
//                             <input
//                               id="deadline"
//                               type="text"
//                               value={newProduct.reference2.etd}
//                               onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
//                               className="w-full rounded-lg border p-2"
//                               placeholder="Enter Deadline"
//                             />
//                           </div>
//                         </div>
//                         <div className="flex justify-end">
//                           <div className="rounded-full bg-white p-1">
//                             <Button
//                               variant="outline"
//                               className="rounded-full border-none"
//                               onClick={() => setIsDialogOpen(false)}
//                               disabled={isSubmitting}
//                             >
//                               Cancel
//                             </Button>
//                             <Button className="rounded-full" disabled={isSubmitting} onClick={addNewProduct}>
//                               {isSubmitting ? "Saving..." : "Save Changes"}
//                             </Button>
//                           </div>
//                         </div>
//                       </PopoverContent>
//                     </Popover>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Task Detail Modal */}
//         {selectedTask && (
//           <TaskDetailModal
//             isOpen={isModalOpen}
//             onClose={() => setIsModalOpen(false)}
//             task={selectedTask}
//             onTaskUpdate={handleTaskUpdate}
//           />
//         )}
//       </div>
//     </div>
//   )
// }


/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, CirclePlus, Ellipsis, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect, useRef, useState, useMemo } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import TaskDetailModal from "@/components/organism/product-development/boardView/TaskDetailModal"
import Image from "next/image"
import NLFlag from "@/assets/shipment/overview/flags/NL.svg"
import GRFlag from "@/assets/shipment/overview/flags/GR.svg"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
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
  // Add financial transaction data
  financialData: {
    vendor: {
      name: string
      company: string
      avatar: string
    }
    recipient: {
      from: { country: string; flag: any }
      to: { country: string; flag: any }
    }
    amounts: {
      transferred: number
      due: number
      original: number
      balance: number
      deposit: number
    }
    paymentTerm: string
    maturityDate: number
  }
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

type TransportType = "AllTransactions" | "InTransit" | "Confirmed"

interface FinancialGridViewProps {
  searchTerm: string
  filters: any
  transactions: any[]
  setTransactions: (transactions: any[]) => void
}

export default function FinancialGridView({
  searchTerm,
  filters,
  transactions,
  setTransactions,
}: FinancialGridViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const lastAddedCardIdRef = useRef<string | null>(null)

  // Initial columns data with mapped cards
  const initialColumns: ColumnType[] = [
    {
      id: "legenda",
      title: "All Transactions",
      headerColor: "productPriority3",
      borderColor: "border-l-[#BFD8DE]",
      cardColor: "bg-cyan-50",
      iconColor: "bg-blue-800",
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
          financialData: {
            vendor: {
              name: "Lisa Carolos",
              company: "Ocean Electronic",
              avatar: "https://avatar.iran.liara.run/public/33",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 500,
              due: 0,
              original: 1000,
              balance: 500,
              deposit: 200,
            },
            paymentTerm: "90 DAYS OA",
            maturityDate: -30,
          },
        },
        {
          id: "card2",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "John Smith",
            company: "Tech Solutions Ltd",
            avatar: "https://avatar.iran.liara.run/public/34",
          },
          reference1: "TSL2412NL",
          reference2: "ETD 15-06-2024 NAC 92073 XPR-0108-0064",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "John Smith",
              company: "Tech Solutions Ltd",
              avatar: "https://avatar.iran.liara.run/public/34",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 750,
              due: 250,
              original: 1500,
              balance: 750,
              deposit: 300,
            },
            paymentTerm: "60 DAYS OA",
            maturityDate: -15,
          },
        },
        {
          id: "card3",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Maria Garcia",
            company: "Global Trade Inc",
            avatar: "https://avatar.iran.liara.run/public/35",
          },
          reference1: "GTI2412NL",
          reference2: "ETD 20-07-2024 NAC 92074 XPR-0108-0065",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "Maria Garcia",
              company: "Global Trade Inc",
              avatar: "https://avatar.iran.liara.run/public/35",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 1200,
              due: 0,
              original: 2000,
              balance: 800,
              deposit: 400,
            },
            paymentTerm: "30 DAYS OA",
            maturityDate: -45,
          },
        },
      ],
    },
    {
      id: "priority1",
      title: "In Transit",
      headerColor: "productPriority5",
      borderColor: "border-l-[#D5EECE]",
      cardColor: "bg-green-50",
      iconColor: "bg-green-800",
      cards: [
        {
          id: "card4",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Ahmed Hassan",
            company: "Middle East Trading",
            avatar: "https://avatar.iran.liara.run/public/36",
          },
          reference1: "MET2412NL",
          reference2: "ETD 10-08-2024 NAC 92075 XPR-0108-0066",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "Ahmed Hassan",
              company: "Middle East Trading",
              avatar: "https://avatar.iran.liara.run/public/36",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 900,
              due: 100,
              original: 1800,
              balance: 900,
              deposit: 350,
            },
            paymentTerm: "45 DAYS OA",
            maturityDate: -20,
          },
        },
        {
          id: "card5",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Sophie Chen",
            company: "Asian Imports Co",
            avatar: "https://avatar.iran.liara.run/public/37",
          },
          reference1: "AIC2412NL",
          reference2: "ETD 25-09-2024 NAC 92076 XPR-0108-0067",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "Sophie Chen",
              company: "Asian Imports Co",
              avatar: "https://avatar.iran.liara.run/public/37",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 650,
              due: 0,
              original: 1300,
              balance: 650,
              deposit: 250,
            },
            paymentTerm: "75 DAYS OA",
            maturityDate: -10,
          },
        },
      ],
    },
    {
      id: "priority2",
      title: "Confirmed",
      headerColor: "productPriority6",
      borderColor: "border-l-[#B1DDFF]",
      cardColor: "bg-blue-50",
      iconColor: "bg-blue-800",
      cards: [
        {
          id: "card6",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Robert Johnson",
            company: "European Logistics",
            avatar: "https://avatar.iran.liara.run/public/38",
          },
          reference1: "EL2412NL",
          reference2: "ETD 05-10-2024 NAC 92077 XPR-0108-0068",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "Robert Johnson",
              company: "European Logistics",
              avatar: "https://avatar.iran.liara.run/public/38",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 1100,
              due: 0,
              original: 2200,
              balance: 1100,
              deposit: 450,
            },
            paymentTerm: "120 DAYS OA",
            maturityDate: 5,
          },
        },
        {
          id: "card7",
          name: "RFQ RHB Start 07-02-2025 PZ Suitcases USA and Canada Deadline 21-02-70",
          accountable: {
            name: "Elena Petrov",
            company: "Baltic Shipping",
            avatar: "https://avatar.iran.liara.run/public/39",
          },
          reference1: "BS2412NL",
          reference2: "ETD 12-11-2024 NAC 92078 XPR-0108-0069",
          status: "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: "Elena Petrov",
              company: "Baltic Shipping",
              avatar: "https://avatar.iran.liara.run/public/39",
            },
            recipient: {
              from: { country: "NL", flag: NLFlag },
              to: { country: "GR", flag: GRFlag },
            },
            amounts: {
              transferred: 800,
              due: 200,
              original: 1600,
              balance: 800,
              deposit: 320,
            },
            paymentTerm: "90 DAYS OA",
            maturityDate: 15,
          },
        },
      ],
    },
  ]

  // Convert external transactions to internal format
  useEffect(() => {
    if (transactions && transactions.length > 0) {
      // Map external transactions to grid card format
      const cardsByColumn = {
        legenda: [] as CardType[],
        priority1: [] as CardType[],
        priority2: [] as CardType[],
      }

      transactions.forEach((transaction, index) => {
        const card: CardType = {
          id: transaction.id,
          name: `Transaction for ${transaction.vendor.name}`,
          accountable: {
            name: transaction.vendor.name,
            company: "Ocean Electronic",
            avatar: transaction.vendor.image,
          },
          reference1: transaction.reference,
          reference2: `${transaction.reference2 || ""} ${transaction.reference3 || ""}`.trim(),
          status: transaction.transferredAmount.status === "completed" ? "Completed" : "InProgress",
          isActive: false,
          financialData: {
            vendor: {
              name: transaction.vendor.name,
              company: "Ocean Electronic",
              avatar: transaction.vendor.image,
            },
            recipient: {
              from: { country: transaction.from, flag: NLFlag },
              to: { country: transaction.to, flag: GRFlag },
            },
            amounts: {
              transferred: Number.parseInt(transaction.transferredAmount.value.replace(/[^0-9]/g, "")) || 0,
              due: Number.parseInt(transaction.dueAmount.value.replace(/[^0-9]/g, "")) || 0,
              original: Number.parseInt(transaction.originalAmount.replace(/[^0-9]/g, "")) || 0,
              balance: Number.parseInt(transaction.balanceAmount.replace(/[^0-9]/g, "")) || 0,
              deposit: Number.parseInt(transaction.depositAmount.replace(/[^0-9]/g, "")) || 0,
            },
            paymentTerm: transaction.paymentTerm,
            maturityDate: Number.parseInt(transaction.maturityDate) || 0,
          },
        }

        // Assign to appropriate column
        if (index % 3 === 0) {
          cardsByColumn.legenda.push(card)
        } else if (index % 3 === 1) {
          cardsByColumn.priority1.push(card)
        } else {
          cardsByColumn.priority2.push(card)
        }
      })

      // Update columns with new cards
      setColumns((prevColumns) => {
        return prevColumns.map((column) => {
          if (column.id === "legenda" && cardsByColumn.legenda.length > 0) {
            return { ...column, cards: cardsByColumn.legenda }
          } else if (column.id === "priority1" && cardsByColumn.priority1.length > 0) {
            return { ...column, cards: cardsByColumn.priority1 }
          } else if (column.id === "priority2" && cardsByColumn.priority2.length > 0) {
            return { ...column, cards: cardsByColumn.priority2 }
          }
          return column
        })
      })
    }
  }, [transactions])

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
    // Add new financial fields
    fromCountry: "NL",
    toCountry: "GR",
    paymentTerm: "90 DAYS OA",
    originalAmount: "",
    dueAmount: "",
    balanceAmount: "",
    depositAmount: "",
    maturityDate: "",
  })
  const [activeType, setActiveType] = useState<TransportType>("AllTransactions")

  // Filter cards based on searchTerm and filters
  const filteredColumns = useMemo(() => {
    return columns.map((column) => {
      let filteredCards = column.cards

      // Apply search filter
      if (searchTerm) {
        filteredCards = filteredCards.filter((card) =>
          [
            card.accountable.name.toLowerCase(),
            card.reference1.toLowerCase(),
            card.financialData.paymentTerm.toLowerCase(),
            card.reference2.toLowerCase(),
            card.financialData.recipient.from.country.toLowerCase(),
            card.financialData.recipient.to.country.toLowerCase(),
          ].some((field) => field.includes(searchTerm.toLowerCase())),
        )
      }

      // Apply vendor filter
      if (filters.vendor) {
        filteredCards = filteredCards.filter((card) =>
          card.accountable.name.toLowerCase().includes(filters.vendor.toLowerCase()),
        )
      }

      // Apply reference1 filter
      if (filters.reference1) {
        filteredCards = filteredCards.filter((card) =>
          card.reference1.toLowerCase().includes(filters.reference1.toLowerCase()),
        )
      }

      // Apply payment term filter
      if (filters.paymentTerm) {
        filteredCards = filteredCards.filter((card) =>
          card.financialData.paymentTerm.toLowerCase().includes(filters.paymentTerm.toLowerCase()),
        )
      }

      // Apply maturity date filter
      if (filters.maturityDate) {
        filteredCards = filteredCards.filter(
          (card) => card.financialData.maturityDate === Number.parseInt(filters.maturityDate),
        )
      }

      // Apply recipient filter
      if (filters.recipient && (filters.recipient.from || filters.recipient.to)) {
        filteredCards = filteredCards.filter((card) => {
          const fromMatch =
            !filters.recipient.from ||
            card.financialData.recipient.from.country.toLowerCase() === filters.recipient.from.toLowerCase()
          const toMatch =
            !filters.recipient.to ||
            card.financialData.recipient.to.country.toLowerCase() === filters.recipient.to.toLowerCase()
          return fromMatch && toMatch
        })
      }

      return {
        ...column,
        cards: filteredCards,
      }
    })
  }, [columns, searchTerm, filters])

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

  const buttons = [
    { type: "AllTransactions", label: "All Transactions" },
    { type: "InTransit", label: "In Transit" },
    { type: "Confirmed", label: "Confirmed" },
  ] as const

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

  // Handle delete card function
  const handleDeleteCard = (cardId: string) => {
    console.log("Deleting card:", cardId)
    setColumns((prevColumns) => {
      return prevColumns.map((column) => ({
        ...column,
        cards: column.cards.filter((card) => card.id !== cardId),
      }))
    })

    // If the deleted card was selected in modal, close the modal
    if (selectedTask && selectedTask.id === cardId) {
      setIsModalOpen(false)
      setSelectedTask(null)
    }
  }

  // Completely new approach to add a product\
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
      financialData: {
        vendor: {
          name: newProduct.accountable.name || "New User",
          company: "Ocean Electronic",
          avatar: "https://avatar.iran.liara.run/public/33",
        },
        recipient: {
          from: { country: newProduct.fromCountry, flag: NLFlag },
          to: { country: newProduct.toCountry, flag: GRFlag },
        },
        amounts: {
          transferred: Number.parseInt(newProduct.brand) || 500,
          due: Number.parseInt(newProduct.dueAmount) || 0,
          original: Number.parseInt(newProduct.originalAmount) || 1000,
          balance: Number.parseInt(newProduct.balanceAmount) || 500,
          deposit: Number.parseInt(newProduct.depositAmount) || 200,
        },
        paymentTerm: newProduct.paymentTerm || "90 DAYS OA",
        maturityDate: Number.parseInt(newProduct.maturityDate) || -30,
      },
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

    // Also add to main transactions array if needed
    const newTransaction = {
      id: uniqueId,
      vendor: {
        name: newProduct.accountable.name || "New User",
        image: "https://avatar.iran.liara.run/public/33",
      },
      recipient: { name: newProduct.fromCountry, flag: "🇳🇱" },
      from: newProduct.fromCountry,
      to: newProduct.toCountry,
      fromFlag: "/assets/shipment/overview/flags/NL.svg",
      toFlag: "/assets/shipment/overview/flags/GR.svg",
      reference1: { flag: "🇩🇪", code: newProduct.toCountry },
      reference: newProduct.reference1 || "RHB2412NL",
      reference2: newProduct.reference2.code || "ETD 30-05-2024",
      reference3: "NAC 92072 XPR-0108-0063",
      paymentTerm: newProduct.paymentTerm || "90 DAYS OA",
      originalAmount: `€ ${newProduct.originalAmount || "1000"}`,
      depositAmount: `€ ${newProduct.depositAmount || "200"}`,
      transferredAmount: {
        value: `€ ${newProduct.brand || "500"}`,
        status: "pending",
      },
      dueAmount: {
        value: `€ ${newProduct.dueAmount || "0,00"}`,
        status: "none",
      },
      balanceAmount: `€ ${newProduct.balanceAmount || "500"}`,
      maturityDate: newProduct.maturityDate || "-30",
    }

    setTransactions([...transactions, newTransaction])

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
      // Add new financial fields
      fromCountry: "NL",
      toCountry: "GR",
      paymentTerm: "90 DAYS OA",
      originalAmount: "",
      dueAmount: "",
      balanceAmount: "",
      depositAmount: "",
      maturityDate: "",
    })

    // Close the dialog and reset active column
    setIsDialogOpen(false)
    setActiveColumnId(null)

    // Reset submission state
    setIsSubmitting(false)
  }

  return (
    <div className="rounded-md bg-blue-50 p-4">
      <div className="mb-4 flex flex-col justify-between md:flex-row md:items-center">
        <div className=""></div>
        <div className="shipmentTabsContainer flex w-fit gap-1 rounded-full border px-2 py-1 shadow-md">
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
      <div className="relative min-h-screen rounded-md bg-blue-50 p-4">
        <style jsx>{dragStyles}</style>
        {/* Scrollable container */}
        <div ref={scrollContainerRef} className="flex gap-4 overflow-x-auto pb-4">
          {filteredColumns.map((column) => (
            <div
              key={column.id}
              data-column-id={column.id}
              className={`w-[350px] flex-shrink-0 ${dragOverColumn === column.id ? "column-highlight" : ""}`}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-medium">{column.title}</span>
                  <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">
                    {column.cards.length}
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <div className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white`}>
                      <Plus />
                    </div>
                    <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
                      <MenuPopover trigger={<Ellipsis className="h-4 w-4" />} />
                    </div>
                  </div>
                </div>
                <div>
                  <div className={`${column.headerColor} rounded-t-3xl px-4 py-2 font-medium text-blue-950`}>
                    {column.title}
                  </div>
                  <div className="flex flex-col gap-3 rounded-b-xl bg-blue-100 px-2 py-4">
                    {column.cards.map((card, index) => (
                      <div
                        key={card.id}
                        id={`card-${card.id}`}
                        className={`draggable-card relative mb-3 cursor-pointer transition-all duration-200 ${dragOverCardId === card.id ? "z-10" : ""}`}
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
                          <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
                        )}
                        <Card
                          className={`overflow-hidden border-l-[7px] shadow-sm ${column.borderColor} ${card.isActive ? "card-active" : "bg-blue-50"}`}
                        >
                          <CardContent className="relative p-4 pt-4">
                            <div className="absolute right-2 top-2 flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
                              >
                                <span className="text-xs text-pink-500">1</span>
                              </Button>
                              <MenuPopover
                                trigger={<Ellipsis className="h-5 w-5" />}
                                onDelete={() => handleDeleteCard(card.id)}
                              />
                            </div>
                            <div>
                              <div
                                className={`mb-1 text-xs font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
                              >
                                VENDOR
                              </div>
                              <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={card.accountable.avatar || "/placeholder.svg" || "/placeholder.svg"}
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
                            <div className="mt-2">
                              <div className="mb-1 text-xs font-bold text-[#1B2559]">RECIPIENT</div>
                              <div className="flex items-center gap-1">
                                <div className="flex gap-1">
                                  <Image src={card.financialData?.recipient.from.flag || NLFlag} alt="" />
                                  {card.financialData?.recipient.from.country || "NL"}
                                </div>
                                <div>
                                  <ChevronRight size={16} />
                                </div>
                                <div className="flex gap-1">
                                  <Image src={card.financialData?.recipient.to.flag || GRFlag} alt="" />
                                  {card.financialData?.recipient.to.country || "GR"}
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 space-y-4 text-xs">
                              <div>
                                <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                  REFERENCE 1
                                </div>
                                <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                  {card.reference1}
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <div>
                                  <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                    REFERENCE 2
                                  </div>
                                  <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                    {card.reference2}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end">
                                  <div
                                    className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
                                  >
                                    Transfered Amount
                                  </div>
                                  <div className="w-fit rounded-full bg-[#00FF1561] px-2 text-green-800">
                                    € {card.financialData?.amounts.transferred || 500}
                                  </div>
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <div>
                                  <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                    Payment term
                                  </div>
                                  <div className={`${card.isActive ? "text-gray-200" : "text-gray-600"}`}>
                                    {card.financialData?.paymentTerm || "90 DAYS OA"}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end">
                                  <div
                                    className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
                                  >
                                    Due Amount
                                  </div>
                                  <div className="w-fit rounded-full bg-[#FF000036] px-2 text-red-800">
                                    € {card.financialData?.amounts.due || 0}
                                  </div>
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <div>
                                  <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                    Original Amount
                                  </div>
                                  <div
                                    className={`${card.isActive ? "text-gray-200" : "text-gray-600"} w-fit rounded-full bg-[#9A9A9A36] px-2 text-gray-800`}
                                  >
                                    € {card.financialData?.amounts.original || 1000}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end">
                                  <div
                                    className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
                                  >
                                    Balance Amount
                                  </div>
                                  <div className="w-fit rounded-full px-2 font-bold">
                                    € {card.financialData?.amounts.balance || 500}
                                  </div>
                                </div>
                              </div>
                              <div className="flex justify-between">
                                <div>
                                  <div className={`mb-1 font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}>
                                    Deposit Amount
                                  </div>
                                  <div
                                    className={`${card.isActive ? "text-gray-200" : "text-gray-600"} w-fit rounded-full bg-[#62CBFF36] px-2 text-blue-800`}
                                  >
                                    € {card.financialData?.amounts.deposit || 200}
                                  </div>
                                </div>
                                <div className="flex flex-col items-end">
                                  <div
                                    className={`mb-1 whitespace-nowrap font-bold ${card.isActive ? "text-white" : "text-gray-800"}`}
                                  >
                                    Maturity Date
                                  </div>
                                  <div className="w-fit rounded-full px-2 font-bold">
                                    {card.financialData?.maturityDate || -30}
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
                          className={`${column.headerColor} h-8 w-full rounded-full text-xs text-blue-950`}
                        >
                          <Plus className="mr-1 h-4 w-4" /> Add New Line
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="element productdevelopmentpopup h-[500px] min-h-52 w-[400px] overflow-y-scroll rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]"
                        align="start"
                      >
                        <div className="flex items-center justify-between p-1 px-4">
                          <h1>Add New line Information</h1>
                          <X className="hover:cursor-pointer" onClick={() => setIsDialogOpen(false)} />
                        </div>
                        <div className="grid gap-4 px-4 py-4">
                          <div className="space-y-1">
                            <Label htmlFor="vendor" className="text-sm font-medium text-[#012F53]">
                              Vendor Name
                            </Label>
                            <Select
                              defaultValue={newProduct.name}
                              onValueChange={(value) => handleInputChange("name", value)}
                            >
                              <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                <SelectValue placeholder="Select vendor" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Lisa Carolos - Ocean Electronic">
                                  Lisa Carolos - Ocean Electronic
                                </SelectItem>
                                <SelectItem value="John Smith - Tech Solutions Ltd">
                                  John Smith - Tech Solutions Ltd
                                </SelectItem>
                                <SelectItem value="Maria Garcia - Global Trade Inc">
                                  Maria Garcia - Global Trade Inc
                                </SelectItem>
                                <SelectItem value="Ahmed Hassan - Middle East Trading">
                                  Ahmed Hassan - Middle East Trading
                                </SelectItem>
                                <SelectItem value="Sophie Chen - Asian Imports Co">
                                  Sophie Chen - Asian Imports Co
                                </SelectItem>
                                <SelectItem value="Robert Johnson - European Logistics">
                                  Robert Johnson - European Logistics
                                </SelectItem>
                                <SelectItem value="Elena Petrov - Baltic Shipping">
                                  Elena Petrov - Baltic Shipping
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label htmlFor="fromCountry" className="text-sm font-medium text-[#012F53]">
                                From Country
                              </Label>
                              <Select
                                defaultValue="NL"
                                onValueChange={(value) => handleInputChange("fromCountry", value)}
                              >
                                <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                  <SelectValue placeholder="From" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="NL">🇳🇱 Netherlands</SelectItem>
                                  <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                                  <SelectItem value="FR">🇫🇷 France</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="toCountry" className="text-sm font-medium text-[#012F53]">
                                To Country
                              </Label>
                              <Select
                                defaultValue="GR"
                                onValueChange={(value) => handleInputChange("toCountry", value)}
                              >
                                <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                  <SelectValue placeholder="To" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="GR">🇬🇷 Greece</SelectItem>
                                  <SelectItem value="IT">🇮🇹 Italy</SelectItem>
                                  <SelectItem value="ES">🇪🇸 Spain</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="paymentTerm" className="text-sm font-medium text-[#012F53]">
                              Payment Term
                            </Label>
                            <Select
                              defaultValue="90 DAYS OA"
                              onValueChange={(value) => handleInputChange("paymentTerm", value)}
                            >
                              <SelectTrigger className="profileSettingBtn w-full rounded-full">
                                <SelectValue placeholder="Select payment term" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="30 DAYS OA">30 DAYS OA</SelectItem>
                                <SelectItem value="45 DAYS OA">45 DAYS OA</SelectItem>
                                <SelectItem value="60 DAYS OA">60 DAYS OA</SelectItem>
                                <SelectItem value="75 DAYS OA">75 DAYS OA</SelectItem>
                                <SelectItem value="90 DAYS OA">90 DAYS OA</SelectItem>
                                <SelectItem value="120 DAYS OA">120 DAYS OA</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label htmlFor="transferredAmount" className="text-sm font-medium text-[#012F53]">
                                Transferred Amount (€)
                              </Label>
                              <input
                                id="transferredAmount"
                                type="number"
                                value={newProduct.brand}
                                onChange={(e) => handleInputChange("brand", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="500"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="originalAmount" className="text-sm font-medium text-[#012F53]">
                                Original Amount (€)
                              </Label>
                              <input
                                id="originalAmount"
                                type="number"
                                value={newProduct.originalAmount || ""}
                                onChange={(e) => handleInputChange("originalAmount", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="1000"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label htmlFor="dueAmount" className="text-sm font-medium text-[#012F53]">
                                Due Amount (€)
                              </Label>
                              <input
                                id="dueAmount"
                                type="number"
                                value={newProduct.dueAmount || ""}
                                onChange={(e) => handleInputChange("dueAmount", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="0"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="balanceAmount" className="text-sm font-medium text-[#012F53]">
                                Balance Amount (€)
                              </Label>
                              <input
                                id="balanceAmount"
                                type="number"
                                value={newProduct.balanceAmount || ""}
                                onChange={(e) => handleInputChange("balanceAmount", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="500"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label htmlFor="depositAmount" className="text-sm font-medium text-[#012F53]">
                                Deposit Amount (€)
                              </Label>
                              <input
                                id="depositAmount"
                                type="number"
                                value={newProduct.depositAmount || ""}
                                onChange={(e) => handleInputChange("depositAmount", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="200"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="maturityDate" className="text-sm font-medium text-[#012F53]">
                                Maturity Date (days)
                              </Label>
                              <input
                                id="maturityDate"
                                type="number"
                                value={newProduct.maturityDate || ""}
                                onChange={(e) => handleInputChange("maturityDate", e.target.value)}
                                className="w-full rounded-lg border bg-white p-2"
                                placeholder="-30"
                              />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="reference1" className="text-sm font-medium text-[#012F53]">
                              Reference 1
                            </Label>
                            <input
                              id="reference1"
                              type="text"
                              value={newProduct.reference1}
                              onChange={(e) => handleInputChange("reference1", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Reference 1"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="reference2" className="text-sm font-medium text-[#012F53]">
                              Reference 2
                            </Label>
                            <input
                              id="reference2"
                              type="text"
                              value={newProduct.reference2.code}
                              onChange={(e) => handleInputChange("reference2.code", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Reference 2"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="deadline" className="text-sm font-medium text-[#012F53]">
                              Deadline
                            </Label>
                            <input
                              id="deadline"
                              type="text"
                              value={newProduct.reference2.etd}
                              onChange={(e) => handleInputChange("reference2.etd", e.target.value)}
                              className="w-full rounded-lg border p-2"
                              placeholder="Enter Deadline"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="rounded-full bg-white p-1">
                            <Button
                              variant="outline"
                              className="rounded-full border-none bg-transparent"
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
    </div>
  )
}
