"use client"
import { useState } from "react"
import { List, LayoutGrid, LayoutDashboard } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ItemsListView from "@/components/organism/items/ListView"
import ItemBoardView from "@/components/organism/items/BoardView"
import ItemManagementHeader from "@/components/organism/items/Header"
import ItemGridViewCards from "@/components/organism/items/GridView"
import { ItemFilterProvider } from '@/contexts/ItemFilterContext'
import { useAppSelector } from '@/store/hooks'
import {
  selectItems,
  selectItemsLoading,
  selectItemsError
} from '@/store/modules/items/selectors'
import { useEffect } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { getItemsAsync } from '@/store/modules/items/thunks'
import ItemDataInitializer from '@/components/organism/items/ItemDataInitializer'


// Type guard to filter only MaterialItems
// const isMaterialItem = (item: Item): item is MaterialItem => {
//   return 'name' in item && 'category' in item && 'brand' in item
// }

export default function ItemsManagement() {
  const items = useAppSelector(selectItems)
  const loading = useAppSelector(selectItemsLoading)
  const error = useAppSelector(selectItemsError)
  const dispatch = useAppDispatch()
  const [activeTab, setActiveTab] = useState('List')

  // Filter only MaterialItems for components that expect them
  const allItems = items

  useEffect(() => {
    // Fix 1: Either remove parameters or fix thunk type
    dispatch(getItemsAsync({ page: 1, limit: 100 }))
  }, [dispatch])

  if (loading) {
    return (
      <div className='flex h-64 items-center justify-center'>
        Loading items...
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex h-64 items-center justify-center text-red-500'>
        Error: {error}
      </div>
    )
  }

  return (
    <ItemFilterProvider>
      {/* Fix 2: Pass filtered MaterialItems */}
      <ItemDataInitializer initialItems={allItems} />
      <div className="w-full space-y-6">
        <div className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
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

            <ItemManagementHeader />

            <TabsContent value="List" className="space-y-4 mt-8">
              {/* Fix 3: Filter items before passing to ListView */}
              <ItemsListView title="Pending" itemStatusFilter="pending" />
              <ItemsListView title="Under Approval" itemStatusFilter="Under Approval" />
              <ItemsListView title="Processed" itemStatusFilter="processed" />
            </TabsContent>
            <TabsContent value="Grid">
              <ItemGridViewCards />
            </TabsContent>
            <TabsContent value="Board">
              <ItemBoardView />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ItemFilterProvider>
  )
}