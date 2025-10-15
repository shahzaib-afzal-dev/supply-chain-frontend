// components/organism/product-development/ProductDataInitializer.tsx

'use client'
import { useEffect } from 'react'
import { useProductFilter } from '@/contexts/ProductFilterContext'
import { ProductDevelopment } from '@/store/modules/product/types'

interface ProductDataInitializerProps {
  initialProducts: ProductDevelopment[]
}

export default function ProductDataInitializer({
  initialProducts
}: ProductDataInitializerProps) {
  const { setProducts } = useProductFilter()

  useEffect(() => {
    setProducts(initialProducts)
  }, [initialProducts, setProducts])

  return null
}