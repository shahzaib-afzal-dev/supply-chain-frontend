"use client"
import { useState } from "react"
import { List, LayoutGrid, LayoutDashboard } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ItemsListView from "@/components/organism/items/ListView"
import ItemBoardView from "@/components/organism/items/BoardView"
import ItemManagementHeader from "@/components/organism/items/Header"
import ItemGridViewCards from "@/components/organism/items/GridView"

// Define the CardData interface to match what the board view expects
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

export default function ItemsManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState({
    matnr: "",
    laeda: "",
    actions: "",
    lvorm: "",
    mtart: "",
    matkl: "",
  })
  const [items, setItems] = useState<CardData[]>([])

  const handleAddItem = (newItem: CardData) => {
    setItems((prevItems) => [...prevItems, newItem])
  }

  return (
    <div className="w-full space-y-6">
      <div className="space-y-4">
        <Tabs defaultValue="List" className="w-full">
          <div className="mb-8 flex w-full justify-end lg:-mt-16">
            <TabsList className="grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12">
              <TabsTrigger
                value="List"
                className="flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <List className="h-3 w-3" />
                List View
              </TabsTrigger>
              <TabsTrigger
                value="Grid"
                className="flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <LayoutGrid className="h-3 w-3 fill-current" />
                Grid View
              </TabsTrigger>
              <TabsTrigger
                value="Board"
                className="flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white"
              >
                <LayoutDashboard className="h-3 w-3 fill-current" />
                Board View
              </TabsTrigger>
            </TabsList>
          </div>

          <ItemManagementHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filters={filters}
            onFiltersChange={setFilters}
            onAddItem={handleAddItem}
            items={items}
            setItems={setItems}
          />

          <TabsContent value="List" className="space-y-4 mt-8">
            <ItemsListView title="Pending" tasks="Full" />
            <ItemsListView title="UnderApproval" tasks="Half" />
            <ItemsListView title="Prossed" tasks="Quater" />
          </TabsContent>
          <TabsContent value="Grid">
            <ItemGridViewCards />
          </TabsContent>
          <TabsContent value="Board">
            <ItemBoardView searchTerm={searchTerm} filters={filters} items={items} setItems={setItems} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
