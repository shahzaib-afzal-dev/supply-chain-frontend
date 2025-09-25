'use client'
import { useEffect } from 'react'
import { useItemFilter } from '@/contexts/ItemFilterContext'
import { Item } from '@/store/modules/items/types'

interface ItemDataInitializerProps {
  initialItems: Item[]
}

export default function ItemDataInitializer({
  initialItems
}: ItemDataInitializerProps) {
  const { setItems } = useItemFilter()

  useEffect(() => {
    setItems(initialItems)
  }, [initialItems, setItems])

  return null
}