// components/organism/product-development/ProductOverview.tsx

"use client"
import { useState, useEffect } from "react"
import { List, LayoutGrid, LayoutDashboard } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import EditableProductListView from "@/components/organism/product-development/editable-product-list-view"
import ProductBoardView from "@/components/organism/product-development/ProductBoardView"
import ProductGridView from "@/components/organism/product-development/ProductGridView"
import ProductDevelopmentHeader from "@/components/organism/product-development/Header"
import { ProductFilterProvider } from '@/contexts/ProductFilterContext'
import { useAppSelector } from '@/store/hooks'
import {
  selectProductDevelopments, // Uncomment this
  selectProductDevelopmentLoading,
  selectProductDevelopmentError
} from '@/store/modules/product/selectors'
import { useAppDispatch } from '@/store/hooks'
import { getProductDevelopmentsAsync } from '@/store/modules/product/thunks'
import ProductDataInitializer from '@/components/organism/product-development/ProductDataInitializer'
import { ProductItem } from "@/components/organism/product-development/editable-product-list-view"
import { ProductDevelopment } from '@/store/modules/product/types'
import { useProductFilter } from '@/contexts/ProductFilterContext'

// Inner component that uses the context (wrapped by provider)
function ProductContent() {
  const { filteredProducts } = useProductFilter()
  const productsForInit = useAppSelector(selectProductDevelopments) || [];

  const mappedProducts: ProductItem[] = filteredProducts.map((pd: ProductDevelopment) => ({
    vendorId: pd.vendorId || '',
    _id: pd._id,
    name: pd.vendor,
    accountable: {
      name: pd.accountable,
      avatar: pd.accountable ? `https://avatar.iran.liara.run/public/${pd.accountable.length + 30}` : "",
      department: "Ocean Electronic",
    },
    status: pd.status,
    type: pd.type,
    reference1: pd.reference1,
    reference2: pd.reference2,
    deadline: pd.deadline.split('T')[0].split('-').reverse().join('-'),
    country: pd.destinationCountry,
    brand: pd.brand,
    originalSamples: pd.originalSamplesAvailable,
    retailOrOnline: pd.retailOrOnline,
    description: pd.description || '',
    notes: pd.notes || '',
    progress: pd.progress || 0,
    documents: pd.documents || [],
    createdBy: pd.createdBy || '',
    companyId: pd.companyId || '',
    createdAt: pd.createdAt || '',
    updatedAt: pd.updatedAt || '',
  }))

  const [activeTab, setActiveTab] = useState(() => {
  const savedTab = localStorage.getItem('productViewTab');
  return savedTab || 'List';
});

useEffect(() => {
  localStorage.setItem('productViewTab', activeTab);
}, [activeTab]);

  return (
    <>
      <ProductDataInitializer initialProducts={productsForInit} />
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

            <ProductDevelopmentHeader />

            <TabsContent value="List" className="space-y-4 mt-8">
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Legenda")}
                title="Legenda"
                typeFilter="Legenda"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 1")}
                title="Priority 1"
                typeFilter="Priority 1"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 2")}
                title="Priority 2"
                typeFilter="Priority 2"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 3")}
                title="Priority 3"
                typeFilter="Priority 3"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 4")}
                title="Priority 4"
                typeFilter="Priority 4"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 5")}
                title="Priority 5"
                typeFilter="Priority 5"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Priority 6")}
                title="Priority 6"
                typeFilter="Priority 6"
              />
              <EditableProductListView
                initialProducts={mappedProducts.filter(p => p.type === "Worked out but Prices")}
                title="Worked out but Prices"
                typeFilter="Worked out but Prices"
              />
            </TabsContent>
            <TabsContent value="Grid">
              <ProductGridView products={filteredProducts} />
            </TabsContent>
            <TabsContent value="Board">
              <ProductBoardView products={filteredProducts} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  )
}

// Main component that handles Redux and wraps with provider
export default function ProductOverview() {
  const products = useAppSelector(selectProductDevelopments)
  const loading = useAppSelector(selectProductDevelopmentLoading)
  const error = useAppSelector(selectProductDevelopmentError)
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
  }, [dispatch])

  if (loading) {
    return (
      <div className='flex h-64 items-center justify-center'>
        Loading products...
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
    <ProductFilterProvider initialProducts={products}>
      <ProductContent />
    </ProductFilterProvider>
  )
}