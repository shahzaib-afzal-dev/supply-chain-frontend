"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Ellipsis, Package2, Plus, Triangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useRef, useState } from "react"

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

export default function ProductGridView() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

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
          },
      ],
    },
  ]

  // State to track columns and their cards
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns)
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)

  // Function to handle drag start
  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string) => {
    // Set the data to be transferred
    e.dataTransfer.setData("cardId", cardId)
    e.dataTransfer.setData("sourceColumnId", columnId)

    // Set the drag effect
    e.dataTransfer.effectAllowed = "move"

    // Update state to track which card is being dragged
    setDraggedCard({ cardId, columnId })

    // Set a timeout to add a class to the dragged element for visual feedback
    setTimeout(() => {
      const element = document.getElementById(`card-${cardId}`)
      if (element) {
        element.style.opacity = "0.5"
      }
    }, 0)
  }

  // Function to handle drag over
  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

  // Function to handle drop
  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()

    const cardId = e.dataTransfer.getData("cardId")
    const sourceColumnId = e.dataTransfer.getData("sourceColumnId")

    // If dropping in the same column, do nothing
    if (sourceColumnId === targetColumnId) {
      setDraggedCard(null)
      setDragOverColumn(null)
      return
    }

    // Move the card from source column to target column
    setColumns((prevColumns) => {
      const newColumns = [...prevColumns]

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

      // Add the card to the target column
      newColumns[targetColumnIndex].cards.push(movedCard)

      return newColumns
    })

    setDraggedCard(null)
    setDragOverColumn(null)
  }

  // Function to handle drag end
  const handleDragEnd = (e: React.DragEvent) => {
    // Reset opacity for all cards
    console.log(e,draggedCard)
    const cards = document.querySelectorAll(".draggable-card")
    cards.forEach((card) => {
      ;(card as HTMLElement).style.opacity = "1"
    })

    setDraggedCard(null)
    setDragOverColumn(null)
  }

  return (
    <div className="bg-blue-50 rounded-md p-4 min-h-screen relative">
      {/* Scrollable container */}
      <div ref={scrollContainerRef} className="flex overflow-x-auto pb-4 gap-4">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`flex-shrink-0 w-[300px] ${dragOverColumn === column.id ? "bg-gray-100 rounded-lg" : ""}`}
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
                  <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full">
                    <Ellipsis className="h-4 w-4" />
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
                  {column.cards.map((card) => (
                    <div
                      key={card.id}
                      id={`card-${card.id}`}
                      className="mb-3 draggable-card"
                      draggable
                      onDragStart={(e) => handleDragStart(e, card.id, column.id)}
                      onDragEnd={handleDragEnd}
                    >
                      <Card className={`shadow-sm bg-blue-50 overflow-hidden border-l-[7px] ${column.borderColor}`}>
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
                              <div className="font-bold text-gray-800 mb-1">NAME</div>
                              <div className="text-gray-600 text-xs">{card.name}</div>
                            </div>

                            <div>
                              <div className="font-bold text-gray-800 mb-1">ACCOUNTABLE</div>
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
                                  <div className="text-gray-500 text-xs">{card.accountable.company}</div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="font-bold text-gray-800 mb-1">REFERENCE 1</div>
                              <div className="text-gray-600">{card.reference1}</div>
                            </div>

                            <div>
                              <div className="font-bold text-gray-800 mb-1">REFERENCE 2</div>
                              <div className="text-gray-600">{card.reference2}</div>
                            </div>

                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-bold text-gray-800 mb-1">VERVALDATUM</div>
                                <Package2 className="h-5 w-5 text-blue-600" />
                              </div>
                              <div>
                                <div className="font-bold text-gray-800 mb-1 text-center">TYPE</div>
                                <Badge className="bg-gray-200 flex items-center text-xs hover:bg-amber-300 text-amber-800 border-amber-800 rounded-md">
                                  <Triangle className="w-2 h-2 mr-1 fill-current" />
                                  {card.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <div className="flex justify-end px-1">
                        <Button className="bg-green-400 hover:bg-green-500 text-white text-xs h-8 rounded-md">
                          <Plus className="h-4 w-4 mr-1" /> Add New Line
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}




// "use client"

// import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Ellipsis, Package2, Plus, Triangle } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { useRef } from "react"

// export default function ProductGridView() {
//   const scrollContainerRef = useRef<HTMLDivElement>(null)

//   const columns = [
//     {
//       title: "Legenda",
//       headerColor: "itemGridPending",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-red-50",
//       iconColor: "bg-red-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Priority 1",
//       headerColor: "itemGridUnderApproval",
//       borderColor: "border-l-[#928CEA]",
//       cardColor: "bg-violet-50",
//       iconColor: "bg-purple-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Priority 2",
//       headerColor: "itemGridProcessed",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-amber-50",
//       iconColor: "bg-orange-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Priority 3",
//       headerColor: "productPriority3",
//       borderColor: "border-l-[#BFD8DE]",
//       cardColor: "bg-teal-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//     // New columns
//     {
//       title: "Priority 4",
//       headerColor: "productPriority3",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-cyan-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Priority 5",
//       headerColor: "productPriority5",
//       borderColor: "border-l-[#928CEA]",
//       cardColor: "bg-green-50",
//       iconColor: "bg-green-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Priority 6",
//       headerColor: "productPriority6",
//       borderColor: "border-l-[#FFC7C9]",
//       cardColor: "bg-blue-50",
//       iconColor: "bg-blue-800",
//       cards: [
//         {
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
//         {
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
//         {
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
//       title: "Worked out but Prices",
//       headerColor: "productWorkOut",
//       borderColor: "border-l-[#BFD8DE]",
//       cardColor: "bg-pink-50",
//       iconColor: "bg-purple-500",
//       cards: [
//         {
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
//         {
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
//         {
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
//   ]

//   return (
//     <div className="bg-blue-50 rounded-md p-4 min-h-screen relative">
//       {/* Scrollable container */}
//       <div
//         ref={scrollContainerRef}
//         className="flex overflow-x-auto pb-4 gap-4 "
//         // style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//       >
//         {columns.map((column, columnIndex) => (
//           <div key={columnIndex} className="flex-shrink-0 w-[300px]">
//             <div className="flex flex-col gap-4">
//               <div key={`header-${columnIndex}`} className="flex items-center gap-1 mr-4">
//                 <span className="text-sm font-medium">{column.title}</span>
//                 {/* <span>{column.icon}</span> */}
//                 <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{column.cards.length}</div>
//                 {/* <span className={`${column.iconColor} text-white w-6 h-6 text-center rounded-full`}>2</span> */}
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
//                 <div className={`${column.headerColor} ${column.title=='Legenda' ? 'text-white': column.title=='Priority 1'? 'text-white': column.title=='Priority 2'? 'text-white': 'text-blue-950' } font-medium px-4 py-2 rounded-t-3xl`}>
//                   {column.title}
//                 </div>
//                 <div className="bg-blue-100 px-2 rounded-b-xl py-4 flex flex-col gap-3">
//                   {column.cards.map((card, cardIndex) => (
//                     <div key={cardIndex}>
//                       <Card
//                         className={`${column.cardColor} shadow-sm bg-blue-50 overflow-hidden border-l-[7px] ${column.borderColor}`}
//                       >
//                         <CardContent className="p-4 pt-4 relative">
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="absolute top-2 right-2 h-6 w-6 rounded-md border-2 border-white bg-pink-100 hover:bg-pink-200"
//                           >
//                             <span className="text-pink-500 text-xs">1</span>
//                           </Button>
//                            {/* <button className='bg-[#FFD7FF] right-2 px-2 py-1 text-lg leading-none rounded-sm border-2 border-white my-1 text-[#A3AED0]'>1</button> */}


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
//                                   <Triangle className="w-2 h-2 mr-1 fill-current"/>
//                                   {card.status}
//                                 </Badge>
//                               </div>
//                             </div>
//                           </div>
//                         </CardContent>
//                       </Card>
//                       <div className="flex justify-end px-1">
//                         <Button className="bg-green-400 hover:bg-green-500 text-white text-xs h-8 rounded-md">
//                           <Plus className="h-4 w-4 mr-1" /> Add New Line
//                         </Button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
