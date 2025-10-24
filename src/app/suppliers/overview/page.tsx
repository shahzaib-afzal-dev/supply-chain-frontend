"use client"
import SupplierDatabaseHeader from '@/components/organism/suppliers/Header'
import React, { useEffect } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LayoutDashboard, LayoutGrid, List } from 'lucide-react'
import EditableSuppliersListView from '@/components/organism/suppliers/ListView'
import SuppliersGridView from '@/components/organism/suppliers/GridView'
import { SupplierFilterProvider } from '@/contexts/SupplierFilterContext'
import SuppliersBoardView from '@/components/organism/suppliers/BoardView'
import { useAppDispatch } from '@/store/hooks'
import { getSuppliersAsync } from '@/store/modules/suppliers/thunks'

export default function SupplierDatabase() {
  const dispatch = useAppDispatch()

  // Load suppliers once at page level
  useEffect(() => {
    dispatch(getSuppliersAsync({ page: 1, limit: 100 }))
  }, [dispatch])
  return (
    <SupplierFilterProvider>
      <div>
        <div className='mb-8 flex items-center justify-between'>
          <Tabs defaultValue='List' className='w-full'>
            <div className='mb-8 flex w-full justify-end lg:-mt-16'>
              <TabsList className='grid w-full grid-cols-3 rounded-sm border bg-gray-50 p-1 text-blue-900 shadow-lg lg:w-5/12'>
                <TabsTrigger
                  value='List'
                  className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <List className='h-3 w-3' />
                  List View
                </TabsTrigger>
                <TabsTrigger
                  value='Grid'
                  className='flex items-center gap-1 rounded-sm border-r px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <LayoutGrid className='h-3 w-3 fill-current' />
                  Grid View
                </TabsTrigger>
                <TabsTrigger
                  value='Board'
                  className='flex items-center gap-1 rounded-sm px-6 data-[state=active]:bg-[#012f53] data-[state=active]:text-white'
                >
                  <LayoutDashboard className='h-3 w-3 fill-current' />
                  Board View
                </TabsTrigger>
              </TabsList>
            </div>
            <SupplierDatabaseHeader />
            <TabsContent value='List' className='flex flex-col gap-2'>
              <EditableSuppliersListView
                title='Legenda'
              />
              <EditableSuppliersListView
                title='Priority 2'
              />
              <EditableSuppliersListView
                title='Priority 3'
              />
            </TabsContent>
            <TabsContent value='Grid'>
              <SuppliersGridView />
            </TabsContent>
            <TabsContent value='Board'>
              <SuppliersBoardView />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </SupplierFilterProvider>
  )
}
