/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { Item } from '@/store/modules/items/types'

export interface FilterState {
  searchKeyword: string
  matnr: string
  laeda: string
  lvorm: string
  mtart: string
  matkl: string
  itemStatus: 'Pending' | 'Under Approval' | 'Processed' | ''
  activeFilters: Array<{ id: string; name: string }>
  columns: Array<{ id: string; name: string; visible: boolean }>
}

interface ItemFilterContextType {
  filterState: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  filteredItems: Item[]
  setItems: (items: Item[]) => void
  clearAdvancedFilters: () => void
  addItem: (item: Item) => void
}

const ItemFilterContext = createContext<ItemFilterContextType | undefined>(
  undefined
)

const advancedKeys = ['matnr', 'laeda', 'itemStatus', 'lvorm', 'mtart', 'matkl']

const initialFilterState: FilterState = {
  searchKeyword: '',
  matnr: '',
  laeda: '',
  lvorm: '',
  mtart: '',
  matkl: '',
  itemStatus: '',
  activeFilters: [
    { id: 'ITEMNUMBER', name: 'Item Number' },
    { id: 'ITEMSTATUS', name: 'Item Status' },
    { id: 'TYPE', name: 'TYPE' },
  ],
  columns: [
    { id: 'ITEMNUMBER', name: 'Item Number', visible: true },
    { id: 'ITEMSTATUS', name: 'Item Status', visible: true },
    { id: 'TYPE', name: 'TYPE', visible: true },
    { id: 'CREATEDAT', name: 'Created At', visible: true },
  ]
}

export function ItemFilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] =
    useState<FilterState>(initialFilterState)
  const [items, setItemsState] = useState<Item[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilterState(prev => {
      const newState = { ...prev, [key]: value }
      if (advancedKeys.includes(key)) {
        const newActive = [...prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))]
        if (value) {
          newActive.push({ id: key.toUpperCase(), name: `${key.toUpperCase()}: ${value}` })
        }
        newState.activeFilters = newActive
      }
      return newState
    })
  }

  const setItems = (newItems: Item[]) => {
    setItemsState(newItems)
  }

  const addItem = (item: Item) => {
    setItemsState(prev => [...prev, { ...item, _id: Date.now().toString() }])
  }

  const clearAdvancedFilters = () => {
    setFilterState(prev => ({
      ...prev,
      matnr: '',
      laeda: '',
      lvorm: '',
      mtart: '',
      matkl: '',
      itemStatus: '',
      activeFilters: prev.activeFilters.filter(f => !advancedKeys.includes(f.id.toLowerCase()))
    }))
  }

  console.log('Items in Context:', items)

  const filteredItems = items.filter(item => {
    if (filterState.searchKeyword) {
      const keyword = filterState.searchKeyword.toLowerCase()
      const searchableText = [
        item.itemNumber,
        item.itemStatus,
        item.type,
        item.createdAt,
        'material' in item ? item.material?.MATNR : '',
        'material' in item ? item.material?.LAEDA : '',
        'attributes' in item ? item.attributes?.EDI_DC40.value1 : '',
        'supplier' in item ? item.supplier?.NAME1 : '',
      ].filter(Boolean).join(' ').toLowerCase()

      if (!searchableText.includes(keyword)) return false
    }

    if (filterState.matnr && !('material' in item && item.material?.MATNR === filterState.matnr)) return false;

    if (
      filterState.itemStatus &&
      item.itemStatus?.toLowerCase() !== filterState.itemStatus.toLowerCase()
    ) {
      return false
    }

    if (filterState.laeda && !('material' in item && item.material?.LAEDA === filterState.laeda)) return false;
    if (filterState.lvorm && !('material' in item && item.material?.LVORM === filterState.lvorm)) return false;
    if (filterState.mtart && !('material' in item && item.material?.MTART === filterState.mtart)) return false;
    if (filterState.matkl && !('material' in item && item.material?.MATKL === filterState.matkl)) return false;

    return true
  })

  return (
    <ItemFilterContext.Provider
      value={{
        filterState,
        updateFilter,
        filteredItems,
        setItems,
        clearAdvancedFilters,
        addItem
      }}
    >
      {children}
    </ItemFilterContext.Provider>
  )
}

export function useItemFilter() {
  const context = useContext(ItemFilterContext)
  if (context === undefined) {
    throw new Error('useItemFilter must be used within a ItemFilterProvider')
  }
  return context
}