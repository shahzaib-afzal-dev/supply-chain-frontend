'use client'

import type React from 'react'
import { useMemo, useRef, useState, useEffect } from 'react'  // Add useRef if not there
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Ellipsis, Plus, X, MoreVertical } from 'lucide-react'  // Add Loader2
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { getCountries } from '@/utils/locationData'
import MenuPopover from '../MenuPopover'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectProductDevelopments } from '@/store/modules/product/selectors'
import { getProductDevelopmentsAsync, deleteProductDevelopmentAsync, updateProductDevelopmentAsync, createProductDevelopmentAsync } from '@/store/modules/product/thunks'  // Add create thunk
import ProductDetailModal from "./detail/ProductDetailModal"
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { toast } from 'react-toastify'
import { Doc, ProductDevelopment } from '@/store/modules/product/types'
import { ProductItem } from "@/components/organism/product-development/editable-product-list-view"



type CreateProductPayload = Omit<ProductDevelopment, '_id' | 'createdAt' | 'updatedAt' | 'progress' | 'documents' | 'createdBy' | 'companyId'> & {
  progress?: number;
  documents?: Doc[];
};

const dragStyles = `
  .dragging {
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
  transform: rotate(5deg);
  opacity: 0.5 !important;  // Make it semi-transparent instead of completely hidden
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
  
  .card-drop-indicator {
    height: 4px;
    background-color: #3b82f6;
    border-radius: 2px;
    margin: 8px 0;
    transition: all 0.2s ease;
  }

  .touch-dragging {
    position: fixed;
    z-index: 200;
    pointer-events: none;
    opacity: 1 !important;
    transform: scale(1.08) rotate(8deg);
    transition: transform 0.2s ease, box-shadow 0.3s ease;
    box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
    border-radius: 12px;
    border: 3px solid rgba(0, 0, 0, 0.1);
    background-color: white !important;
  }

  .drag-placeholder {
    background-color: rgba(128, 128, 128, 0.2);
    border-radius: 12px;
    opacity: 1 !important;
    transition: opacity 0.3s ease;
    pointer-events: none;
    height: 0;
    overflow: hidden;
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

  .dropping {
    animation: dropBounce 0.5s ease-out forwards;
  }

  @keyframes dropBounce {
    0% {
      transform: translateY(-20px) scale(1.08);
    }
    70% {
      transform: translateY(10px) scale(1.0);
    }
    100% {
      transform: translateY(0) scale(1.0);
    }
  }

  .draggable-card {
    transition: all 0.3s ease;
    cursor: grab;
  }
    .draggable-card:active {
  cursor: grabbing;  // Add this for during drag
}
`


// Define all column configurations based on product types (matching list view)
const columnConfigs = [
  {
    id: 'legenda',
    title: 'Legenda',
    headerColor: 'itemGridPending',
    borderColor: 'border-l-[#FFC7C9]',
    cardColor: 'bg-red-50',
    iconColor: 'bg-red-800',
  },
  {
    id: 'priority1',
    title: 'Priority 1',
    headerColor: 'itemGridUnderApproval',
    borderColor: 'border-l-[#928CEA]',
    cardColor: 'bg-violet-50',
    iconColor: 'bg-purple-800',
  },
  {
    id: 'priority2',
    title: 'Priority 2',
    headerColor: 'itemGridProcessed',
    borderColor: 'border-l-[#FFC7C9]',
    cardColor: 'bg-amber-50',
    iconColor: 'bg-orange-800',
  },
  {
    id: 'priority3',
    title: 'Priority 3',
    headerColor: 'productPriority3',
    borderColor: 'border-l-[#BFD8DE]',
    cardColor: 'bg-teal-50',
    iconColor: 'bg-blue-800',
  },
  {
    id: 'priority4',
    title: 'Priority 4',
    headerColor: 'productPriority3',
    borderColor: 'border-l-[#FFC7C9]',
    cardColor: 'bg-cyan-50',
    iconColor: 'bg-blue-800',
  },
  {
    id: 'priority5',
    title: 'Priority 5',
    headerColor: 'productPriority5',
    borderColor: 'border-l-[#928CEA]',
    cardColor: 'bg-green-50',
    iconColor: 'bg-green-800',
  },
  {
    id: 'priority6',
    title: 'Priority 6',
    headerColor: 'productPriority6',
    borderColor: 'border-l-[#FFC7C9]',
    cardColor: 'bg-blue-50',
    iconColor: 'bg-blue-800',
  },
  {
    id: 'workedoutbutprices',
    title: 'Worked out but Prices',
    headerColor: 'productWorkOut',
    borderColor: 'border-l-[#BFD8DE]',
    cardColor: 'bg-pink-50',
    iconColor: 'bg-purple-500',
  },
]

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




interface ProductGridViewProps {
  products?: ProductDevelopment[]
}


export default function ProductGridView({ products: passedProducts = [] }: ProductGridViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const lastAddedCardIdRef = useRef<string | null>(null)
  const dispatch = useAppDispatch()
  const selectedProducts = useAppSelector(selectProductDevelopments);
  const initialProducts = useMemo(() => passedProducts || selectedProducts || [], [passedProducts, selectedProducts]);

  // Local products state for drag and drop (like board view)
  const [products, setProducts] = useState<ProductDevelopment[]>(initialProducts)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // Sync local products with Redux state
  useEffect(() => {
    setProducts(initialProducts)
  }, [initialProducts])


  // Drag and drop states
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string; index: number } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  // Remove complex loading states - using board view approach

  // useEffect(() => {
  //   dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
  // }, [dispatch])

  useEffect(() => {
    console.log('Updating columns with products:', products.length)
    const updatedColumns = columnConfigs.map(config => {
      const filteredProducts = products.filter(pd => {
        // More robust type matching
        const normalizedType = pd.type.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');
        const normalizedConfigId = config.id.toLowerCase().replace(/[^a-z0-9]/g, '');
        return normalizedType === normalizedConfigId;
      });
      console.log(`Column ${config.id}: ${filteredProducts.length} products`);
      return {
        ...config,
        cards: filteredProducts.map((pd: ProductDevelopment) => ({
          id: pd._id,
          name: pd.vendor,
          accountable: {
            name: pd.accountable,
            company: 'Ocean Electronic',
            avatar: `https://avatar.iran.liara.run/public/${pd.accountable.length + 30}`,
          },
          reference1: pd.reference1,
          reference2: pd.reference2,
          status: pd.status,
          isActive: false,
        })),
      };
    })
    setColumns(updatedColumns)
  }, [products])

  // State to track columns and their cards
  const [columns, setColumns] = useState<ColumnType[]>([])
  // const [draggedCard, setDraggedCard] = useState<{ cardId: string; columnId: string; index: number } | null>(null)
  // const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  // const [dragOverCardId, setDragOverCardId] = useState<string | null>(null)
  // const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)




  // const [touchDragging, setTouchDragging] = useState(false)
  // const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  // const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  // const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  // const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(
  //   null
  // )
  // const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  // const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  // const touchMoveCountRef = useRef<number>(0)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [countries, setCountries] = useState<{ id: string; name: string }[]>([])
  const todayISO = new Date().toISOString().split('T')[0]

  useEffect(() => {
    try {
      const loaded = getCountries()
      setCountries(loaded)
    } catch { }
  }, [])

  // Modal states for task detail
  // const [isModalOpen, setIsModalOpen] = useState(false)
  // const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)

  const handleDoubleClick = (cardId: string) => {
    const product = products.find(pd => pd._id === cardId);
    if (product) {
      // Map ProductDevelopment to ProductItem (like in ListView's mappedProducts)
      const mappedProduct: ProductItem = {
        _id: product._id,
        vendorId: product.vendorId || '',
        name: product.vendor,  // Rename vendor to name
        accountable: {
          name: product.accountable,
          avatar: `https://avatar.iran.liara.run/public/${product.accountable.length + 30}`,
          department: "Ocean Electronic",  // Hardcoded like in ListView
        },
        status: product.status,
        type: product.type,
        reference1: product.reference1,
        reference2: product.reference2,
        deadline: product.deadline.split('T')[0].split('-').reverse().join('-'),  // Format like ListView
        country: product.destinationCountry,  // Rename destinationCountry to country
        brand: product.brand,
        originalSamples: product.originalSamplesAvailable,  // Rename originalSamplesAvailable to originalSamples
        retailOrOnline: product.retailOrOnline,
        description: product.description || '',
        notes: product.notes || '',
        progress: product.progress || 0,
        documents: product.documents || [],
        createdBy: product.createdBy || '',
        companyId: product.companyId || '',
        createdAt: product.createdAt || '',
        updatedAt: product.updatedAt || '',
      };
      setSelectedProduct(mappedProduct);
      setIsProductModalOpen(true);
    }
  };

  const [newProduct, setNewProduct] = useState<Omit<ProductDevelopment, "progress" | "createdBy" | "companyId" | "_id" | "documents" | "createdAt" | "updatedAt"> & { progress: number; documents: Doc[]; createdBy: string; companyId: string; createdAt: string; updatedAt: string; }>({
    vendor: '',
    destinationCountry: '',
    brand: '',
    originalSamplesAvailable: 'Yes',
    retailOrOnline: 'Online',
    accountable: '',
    status: 'In Progress',
    reference1: '',
    reference2: '',
    deadline: '',
    type: 'Legenda',
    description: '',
    notes: '',
    progress: 0,
    documents: [],
    createdBy: '',
    companyId: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });


  const handleInputChange = (field: keyof typeof newProduct, value: string) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value,
    }));
  }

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



  const handleDelete = (cardId: string) => {
    const product = products.find(pd => pd._id === cardId);
    if (product) {
      // Map to ProductItem (consistent with state type, though delete only uses _id)
      const mappedProduct: ProductItem = {
        _id: product._id,
        vendorId: product.vendorId || '',
        name: product.vendor,
        accountable: {
          name: product.accountable,
          avatar: `https://avatar.iran.liara.run/public/${product.accountable.length + 30}`,
          department: "Ocean Electronic",
        },
        status: product.status,
        type: product.type,
        reference1: product.reference1,
        reference2: product.reference2,
        deadline: product.deadline.split('T')[0].split('-').reverse().join('-'),
        country: product.destinationCountry,
        brand: product.brand,
        originalSamples: product.originalSamplesAvailable,
        retailOrOnline: product.retailOrOnline,
        description: product.description || '',
        notes: product.notes || '',
        progress: product.progress || 0,
        documents: product.documents || [],
        createdBy: product.createdBy || '',
        companyId: product.companyId || '',
        createdAt: product.createdAt || '',
        updatedAt: product.updatedAt || '',
      };
      setSelectedProduct(mappedProduct);
      setDeleteConfirmOpen(true);
    }
  };
  const confirmDelete = async () => {
    if (!selectedProduct?._id) return
    setDeleting(true)
    try {
      await dispatch(deleteProductDevelopmentAsync(selectedProduct._id)).unwrap()
      toast.success('Product deleted successfully!', { autoClose: 3000, position: 'top-right' })
      setDeleteConfirmOpen(false)
      setSelectedProduct(null)
    } catch (error: unknown) {
      let errorMessage = 'Failed to delete product. Please try again.'
      if (error instanceof Error) errorMessage = error.message
      toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
    } finally {
      setDeleting(false)
    }
  }

  // Convert CardType to Task for modal compatibility
  // const convertCardToTask = (card: CardType, columnId: string): Task => {
  //   return {
  //     id: card.id,
  //     title: card.name,
  //     description: card.name,
  //     column: columnId,
  //     content: card.name,
  //     assignee: {
  //       avatar: card.accountable.avatar,
  //       name: card.accountable.name,
  //       initials: card.accountable.name
  //         .split(' ')
  //         .map(n => n[0])
  //         .join('')
  //     },
  //     commentCount: 0,
  //     filters: [],
  //     projects: [card.accountable.company],
  //     status: card.status,
  //     comments: [],
  //     isActive: card.isActive
  //   }
  // }

  // Handle double click to set active card and open modal
  // const handleDoubleClick = (cardId: string) => {
  //   // Find the card and column
  //   let foundCard: CardType | null = null
  //   let foundColumnId: string | null = null

  //   for (const column of columns) {
  //     const card = column.cards.find(c => c.id === cardId)
  //     if (card) {
  //       foundCard = card
  //       foundColumnId = column.id
  //       break
  //     }
  //   }

  //   if (!foundCard || !foundColumnId) return

  //   // Update all cards to set only this one as active
  //   const updatedColumns = columns.map(column => ({
  //     ...column,
  //     cards: column.cards.map(card => ({
  //       ...card,
  //       isActive: card.id === cardId
  //     }))
  //   }))

  //   setColumns(updatedColumns)

  //   // Convert card to task format and open modal
  //   const taskForModal = convertCardToTask(
  //     { ...foundCard, isActive: true },
  //     foundColumnId
  //   )
  //   setSelectedTask(taskForModal)
  //   setIsModalOpen(true)
  // }

  // Handle task update from modal
  // const handleTaskUpdate = (updatedTask: Task) => {
  //   // Update the card in the columns
  //   const updatedColumns = columns.map(column => ({
  //     ...column,
  //     cards: column.cards.map(card => {
  //       if (card.id === updatedTask.id) {
  //         return {
  //           ...card,
  //           name: updatedTask.title || card.name,
  //           accountable: {
  //             ...card.accountable,
  //             name: updatedTask.assignee?.name || card.accountable.name,
  //             avatar: updatedTask.assignee?.avatar || card.accountable.avatar
  //           },
  //           status: updatedTask.status || card.status,
  //           isActive: updatedTask.isActive || false
  //         }
  //       }
  //       return card
  //     })
  //   }))

  //   setColumns(updatedColumns)

  //   // Update selected task
  //   if (selectedTask && selectedTask.id === updatedTask.id) {
  //     setSelectedTask(updatedTask)
  //   }
  // }

  // Function to handle drag start
  // Function to handle drag start
  const handleDragStart = (
    e: React.DragEvent,
    cardId: string,
    columnId: string,
    index: number
  ) => {
    console.log('Drag start:', { cardId, columnId, index })

    e.dataTransfer.setData('cardId', cardId)
    e.dataTransfer.setData('sourceColumnId', columnId)
    e.dataTransfer.setData('sourceIndex', index.toString())
    e.dataTransfer.effectAllowed = 'move'

    setDraggedCard({ cardId, columnId, index })

    setTimeout(() => {
      const element = document.getElementById(`card-${cardId}`)
      if (element) {
        element.style.opacity = '0.5';  // Make it semi-transparent instead of completely hidden
        element.classList.add('dragging')
      }
    }, 0)
  }

  // Function to handle drag over a column
  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    console.log('Drag over column:', columnId, 'draggedCard:', draggedCard?.cardId)
    setDragOverColumn(columnId)
  }

  // Function to handle drag over a card
  // Function to handle drag over a card
  const handleDragOverCard = (
    e: React.DragEvent,
    cardId: string,
    columnId: string
  ) => {
    e.preventDefault()
    if (draggedCard?.cardId === cardId) return

    setDragOverCardId(cardId)
    setDragOverColumn(columnId);  // Add this line for consistent highlighting

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? 'top' : 'bottom'
    setDragOverPosition(position)

    // Visual feedback (shift cards) - already there
    const column = document.querySelector(`[data-column-id="${columnId}"]`)
    if (column) {
      const cards = column.querySelectorAll('.draggable-card')
      cards.forEach(card => {
        const cardElement = card as HTMLElement
        const cId = cardElement.id.replace('card-', '')

        if (draggedCard && cId !== draggedCard.cardId) {
          cardElement.style.transform = 'translateY(0)'
          if (cId === dragOverCardId) {
            if (position === 'top') {
              cardElement.style.transform = 'translateY(10px)'
            }
          }
        }
      })
    }
  }

  // Function to handle drag leave
  // Function to handle drag leave
  const handleDragLeave = () => {
    setDragOverCardId(null)
    setDragOverPosition(null)

    const cards = document.querySelectorAll('.draggable-card')
    cards.forEach(card => {
      const cardElement = card as HTMLElement
      cardElement.style.transform = 'translateY(0)'
    })
  }

  // Function to handle drop - following board view pattern
  const handleDrop = async (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()
    e.stopPropagation();

    const cardId = e.dataTransfer.getData('cardId')
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId')

    console.log('Drop event:', { cardId, sourceColumnId, targetColumnId })

    if (sourceColumnId === targetColumnId) {
      // Clean up drag states
      setDraggedCard(null);
      setDragOverColumn(null);
      setDragOverCardId(null);
      setDragOverPosition(null);

      // Clean up visual states
      const cards = document.querySelectorAll('.draggable-card');
      cards.forEach(card => {
        const cardElement = card as HTMLElement;
        cardElement.style.opacity = '1';
        cardElement.style.transform = 'translateY(0)';
        cardElement.classList.remove('dragging');
      });

      return;
    }

    // Find the product in the products array
    const productIndex = products.findIndex(p => p._id === cardId)
    if (productIndex === -1) {
      console.log('Product not found:', cardId)
      return
    }

    const movedProduct = { ...products[productIndex] }
    const newType = getTypeFromColumn(targetColumnId)

    console.log('Product before update:', movedProduct.type)
    console.log('New type:', newType)

    // Store original products for potential revert
    const originalProducts = [...products]

    // Update the product type immediately (optimistic update)
    movedProduct.type = newType
    console.log('Product after update:', movedProduct.type)

    // Update the products array directly (like board view does with tasks)
    const updatedProducts = [...products]
    updatedProducts[productIndex] = movedProduct
    console.log('Setting products:', updatedProducts[productIndex])
    setProducts(updatedProducts)

    // Dispatch the API call in the background
    dispatch(updateProductDevelopmentAsync({ id: cardId, payload: { type: newType } }))
      .unwrap()
      .then(() => {
        toast.success('Product type updated!')
        dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }));
      })
      .catch((error: unknown) => {
        // Revert on error - revert to the original products array
        setProducts(originalProducts)
        let errorMessage = 'Failed to update type. Reverted.'
        if (error instanceof Error) errorMessage = error.message
        toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
      })

    // Clean up all drag states
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)

    // Clean up visual states
    const cards = document.querySelectorAll('.draggable-card')
    cards.forEach(card => {
      const cardElement = card as HTMLElement
      cardElement.style.opacity = '1'
      cardElement.style.transform = 'translateY(0)'
      cardElement.classList.remove('dragging')
    })
  }

  // Function to handle drag end
  const handleDragEnd = () => {
    // Clean up all visual states
    const cards = document.querySelectorAll('.draggable-card')
    cards.forEach(card => {
      const cardElement = card as HTMLElement
      cardElement.style.opacity = '1'
      cardElement.style.transform = 'translateY(0)'
      cardElement.classList.remove('dragging')
    })

    // Clean up all drag states
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)
  }

  const handleTouchStart = (
    e: React.TouchEvent,
    cardId: string,
    columnId: string,
    index: number
  ) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()

    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top
    })

    touchMoveCountRef.current = 0

    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedCard({ cardId, columnId, index })
      setTouchCard(card)

      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add('touch-dragging')
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchCardClone(clone)

      card.style.opacity = '0.5'
    }, 200) // 200ms hold to start dragging
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchMoveCountRef.current += 1

    if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
      return
    }

    if (!touchDragging || !touchCardClone) return

    e.preventDefault()

    const touch = e.touches[0]
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`

    // Find the element under the touch point (excluding the clone)
    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)

    // Find if we're over a card or column
    let cardElement = null
    let columnElement = null

    for (const element of elementsUnderTouch) {
      // Check for draggable card
      if (element.classList.contains('draggable-card') && element !== touchCard) {
        cardElement = element as HTMLElement
        break
      }

      // Check for column
      if (element.hasAttribute('data-column-id')) {
        columnElement = element as HTMLElement
      }
    }

    // If we didn't find a column directly but found a card, get its parent column
    if (!columnElement && cardElement) {
      const closestColumn = cardElement.closest('[data-column-id]') as HTMLElement
      if (closestColumn) {
        columnElement = closestColumn
      }
    }

    // Reset all states first
    setDragOverCardId(null)
    setDragOverPosition(null)
    setDragOverColumn(null)

    // Remove highlight from all columns
    document.querySelectorAll('[data-column-id]').forEach(col => {
      col.classList.remove('column-highlight')
    })

    // Reset all card transformations
    const allCards = document.querySelectorAll('.draggable-card')
    allCards.forEach(card => {
      (card as HTMLElement).style.transform = 'translateY(0)'
    })

    // If over a card, determine position and apply shifts
    if (cardElement) {
      const cardId = cardElement.id.replace('card-', '')
      const rect = cardElement.getBoundingClientRect()
      const y = touch.clientY - rect.top
      const position = y < rect.height / 2 ? 'top' : 'bottom'

      setDragOverCardId(cardId)
      setDragOverPosition(position)

      // Find the column this card belongs to
      if (columnElement) {
        const columnId = columnElement.getAttribute('data-column-id')
        setDragOverColumn(columnId)
        columnElement.classList.add('column-highlight')

        // Apply visual shifts to cards in this column
        const cards = columnElement.querySelectorAll('.draggable-card')
        cards.forEach(card => {
          const cardElement = card as HTMLElement
          const cId = cardElement.id.replace('card-', '')

          if (draggedCard && cId !== draggedCard.cardId) {
            if (cId === dragOverCardId) {
              if (position === 'top') {
                cardElement.style.transform = 'translateY(10px)'
              }
            }
          }
        })
      }
    }
    // If over a column but not a card (drop at end)
    else if (columnElement) {
      const columnId = columnElement.getAttribute('data-column-id')
      setDragOverColumn(columnId)
      columnElement.classList.add('column-highlight')
    }
  }

  const handleTouchEnd = async () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }

    if (!touchDragging) return

    if (dragOverColumn && draggedCard) {
      const targetColumnId = dragOverColumn
      const sourceColumnId = draggedCard.columnId

      if (sourceColumnId === targetColumnId) {
        // Clean up even if dropping in same column
        if (touchCard) touchCard.style.opacity = '1'
        if (touchCardClone && document.body.contains(touchCardClone)) {
          document.body.removeChild(touchCardClone)
        }
        setTouchCardClone(null)
        setTouchDragging(false)
        setTouchCard(null)
        setDraggedCard(null)
        setDragOverColumn(null)
        setDragOverCardId(null)
        setDragOverPosition(null)

        // Clean up visual states
        const cards = document.querySelectorAll('.draggable-card')
        cards.forEach(card => {
          const cardElement = card as HTMLElement
          cardElement.style.transform = 'translateY(0)'
        })
        return
      }

      // Find the product in the products array
      const productIndex = products.findIndex(p => p._id === draggedCard.cardId)
      if (productIndex !== -1) {
        const movedProduct = { ...products[productIndex] }
        const newType = getTypeFromColumn(targetColumnId)

        // Store original products for potential revert
        const originalProducts = [...products]

        // Update the product type immediately (optimistic update)
        movedProduct.type = newType

        // Update the products array directly (like board view does with tasks)
        const updatedProducts = [...products]
        updatedProducts[productIndex] = movedProduct
        setProducts(updatedProducts)

        // Dispatch the API call in the background
        dispatch(updateProductDevelopmentAsync({ id: draggedCard.cardId, payload: { type: newType } }))
          .unwrap()
          .then(() => {
            toast.success('Product type updated!')
            dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }));
          })
          .catch((error: unknown) => {
            // Revert on error - revert to the original products array
            setProducts(originalProducts)
            let errorMessage = 'Failed to update type. Reverted.'
            if (error instanceof Error) errorMessage = error.message
            toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
          })
      }
    }

    // Clean up
    if (touchCard) touchCard.style.opacity = '1'
    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
      setTouchCardClone(null)
    }

    document.querySelectorAll('[data-column-id]').forEach(col => {
      col.classList.remove('column-highlight')
    })

    setTouchDragging(false)
    setTouchCard(null)
    setDraggedCard(null)
    setDragOverColumn(null)
    setDragOverCardId(null)
    setDragOverPosition(null)

    // Clean up all visual states
    const cards = document.querySelectorAll('.draggable-card')
    cards.forEach(card => {
      const cardElement = card as HTMLElement
      cardElement.style.transform = 'translateY(0)'
      cardElement.style.opacity = '1'
      cardElement.classList.remove('dragging')
    })
  }


  const getTypeFromColumn = (columnId: string): ProductDevelopment['type'] => {
    switch (columnId) {
      case 'legenda': return 'Legenda';
      case 'priority1': return 'Priority 1';
      case 'priority2': return 'Priority 2';
      case 'priority3': return 'Priority 3';
      case 'priority4': return 'Priority 4';
      case 'priority5': return 'Priority 5';
      case 'priority6': return 'Priority 6';
      case 'workedoutbutprices': return 'Worked out but Prices';
      default: return 'Priority 1';
    }
  };

  const openAddDialog = (columnId: string) => {
    setActiveColumnId(columnId);  // Set the active column for adding
    setNewProduct({
      vendor: "",
      destinationCountry: "USA",
      brand: "",
      originalSamplesAvailable: "Yes",
      retailOrOnline: "Online",
      accountable: "",
      status: "In Progress",
      reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
      reference2: "92072 XPR-0108-0063",
      // Default deadline to today in ISO date (YYYY-MM-DDT00:00:00.000Z)
      deadline: `${new Date().toISOString().split('T')[0]}T00:00:00.000Z`,
      type: getTypeFromColumn(columnId),  // Set type based on column
      description: "",
      notes: "",
      progress: 0,
      documents: [],
      createdBy: "",
      companyId: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setIsDialogOpen(true);
  };

  // const handleInputChange = (field: string, value: string) => {
  //   setNewProduct(prev => {
  //     // Handle nested properties
  //     if (field.includes('.')) {
  //       const [parent, child] = field.split('.')

  //       if (parent === 'accountable') {
  //         return {
  //           ...prev,
  //           accountable: {
  //             ...prev.accountable,
  //             [child]: value
  //           }
  //         }
  //       } else if (parent === 'reference2') {
  //         return {
  //           ...prev,
  //           reference2: {
  //             ...prev.reference2,
  //             [child]: value
  //           }
  //         }
  //       } else if (parent === 'type') {
  //         return {
  //           ...prev,
  //           type: {
  //             ...prev.type,
  //             [child]: value
  //           }
  //         }
  //       }
  //       // Default case for other nested properties
  //       return prev
  //     } else {
  //       // For top-level properties
  //       return {
  //         ...prev,
  //         [field]: value
  //       }
  //     }
  //   })
  // }

  // Completely new approach to add a product
  const addNewProduct = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isSubmitting || !activeColumnId) return

    setIsSubmitting(true)

    // Basic validation similar to modal
    const newErrors: Record<string, string> = {}
    if (!newProduct.vendor) newErrors.vendor = 'Required'
    if (!newProduct.destinationCountry) newErrors.destinationCountry = 'Required'
    if (!newProduct.brand) newErrors.brand = 'Required'
    if (!newProduct.accountable) newErrors.accountable = 'Required'
    if (!newProduct.status) newErrors.status = 'Required'
    if (!newProduct.reference1) newErrors.reference1 = 'Required'
    if (!newProduct.reference2) newErrors.reference2 = 'Required'
    if (!newProduct.deadline) {
      newErrors.deadline = 'Required'
    } else {
      // Normalize deadline to ISO and validate
      const normalizeDeadline = (value: string): string | null => {
        if (!value) return null
        if (value.includes('T')) return value // already ISO-like
        // Handle dd-mm-yyyy
        const ddmmyyyy = value.match(/^(\d{2})-(\d{2})-(\d{4})$/)
        if (ddmmyyyy) {
          const [, d, m, y] = ddmmyyyy
          return `${y}-${m}-${d}T00:00:00.000Z`
        }
        // Handle yyyy-mm-dd
        const yyyymmdd = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
        if (yyyymmdd) {
          const [, y, m, d] = yyyymmdd
          return `${y}-${m}-${d}T00:00:00.000Z`
        }
        return null
      }
      const normalized = normalizeDeadline(newProduct.deadline)
      if (!normalized) {
        newErrors.deadline = 'Invalid date format'
      }
      const picked = new Date(normalized || newProduct.deadline)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (picked < today) newErrors.deadline = 'Deadline cannot be in the past'
    }
    if (!newProduct.type) newErrors.type = 'Required'

    setFormErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      toast.error('Please fill all required fields')
      setIsSubmitting(false)
      return
    }

    const uniqueId = `temp-${Date.now()}`
    if (lastAddedCardIdRef.current === uniqueId) {
      setIsSubmitting(false)
      setIsDialogOpen(false)
      setActiveColumnId(null)
      return
    }
    lastAddedCardIdRef.current = uniqueId

    // Create new ProductDevelopment-like object (for local add)
    // Ensure deadline is normalized to ISO before using in local/product payloads
    const toIsoDeadline = (value: string): string => {
      if (value.includes('T')) return value
      const ddmmyyyy = value.match(/^(\d{2})-(\d{2})-(\d{4})$/)
      if (ddmmyyyy) {
        const [, d, m, y] = ddmmyyyy
        return `${y}-${m}-${d}T00:00:00.000Z`
      }
      const yyyymmdd = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
      if (yyyymmdd) {
        const [, y, m, d] = yyyymmdd
        return `${y}-${m}-${d}T00:00:00.000Z`
      }
      return `${new Date().toISOString().split('T')[0]}T00:00:00.000Z`
    }

    const newPd: ProductDevelopment = {
      _id: uniqueId,
      vendor: newProduct.vendor || 'New Vendor',
      destinationCountry: newProduct.destinationCountry,
      brand: newProduct.brand,
      originalSamplesAvailable: newProduct.originalSamplesAvailable as 'Yes' | 'No' | 'Partial',
      retailOrOnline: newProduct.retailOrOnline as 'Retail' | 'Online' | 'Both',
      accountable: newProduct.accountable || 'New User',
      status: newProduct.status as 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled',
      reference1: newProduct.reference1 || 'RHB2412NL',
      reference2: newProduct.reference2 || 'ETD 30-05-2024 NAC 92072 XPR-0108-0063',
      deadline: toIsoDeadline(newProduct.deadline),
      type: newProduct.type as ProductDevelopment['type'],
      description: newProduct.description,
      notes: newProduct.notes,
      progress: newProduct.progress,
      documents: newProduct.documents,
      createdBy: newProduct.createdBy,
      companyId: newProduct.companyId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Optimistically add to local products, which in turn rebuilds columns via useEffect
    setProducts(prev => [
      ...prev,
      newPd,
    ])

    // Build API payload
    const apiPayload: CreateProductPayload = {
  vendor: newPd.vendor,
  destinationCountry: newPd.destinationCountry,
  brand: newPd.brand,
  originalSamplesAvailable: newPd.originalSamplesAvailable,
  retailOrOnline: newPd.retailOrOnline,
  accountable: newPd.accountable,
  status: newPd.status,
  reference1: newPd.reference1,
  reference2: newPd.reference2,
  deadline: newPd.deadline,
  type: newPd.type,
  description: newPd.description,
  notes: newPd.notes,
  progress: newPd.progress,
  documents: [],
};

    try {
      const created = await dispatch(createProductDevelopmentAsync(apiPayload)).unwrap();

      // Replace temp product with created product in local products
      setProducts(prev => prev.map(p => (p._id === uniqueId ? created : p)))
      toast.success('New product added!')
    } catch (err) {
      // Rollback optimistic add
      setProducts(prev => prev.filter(p => p._id !== uniqueId))
      toast.error(String(err) || 'Failed to create product')
    } finally {
      // Reset form and close
      setNewProduct({
        vendor: '',
        destinationCountry: '',
        brand: '',
        originalSamplesAvailable: 'Yes',
        retailOrOnline: 'Online',
        accountable: '',
        status: 'In Progress',
        reference1: '',
        reference2: '',
        deadline: '',
        type: 'Legenda',
        description: '',
        notes: '',
        progress: 0,
        documents: [],
        createdBy: '',
        companyId: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      setFormErrors({})
      setIsDialogOpen(false)
      setActiveColumnId(null)
      setIsSubmitting(false)
    }
  }



  // Add this INSIDE ProductGridView function, before the return statement
  // Add this INSIDE ProductGridView function, before the return statement
  // function ProductCard({
  //   card,
  //   column,
  //   index,
  //   handleDragStart,
  //   handleDragOverCard,
  //   handleDragLeave,
  //   handleDrop,
  //   handleDragEnd,
  //   handleTouchStart,
  //   handleTouchMove,
  //   handleTouchEnd,
  //   handleDoubleClick,
  //   dragOverCardId,
  //   dragOverPosition,
  //   draggedCard
  // }: {
  //   card: CardType
  //   column: ColumnType
  //   index: number
  //   handleDragStart: (e: React.DragEvent, cardId: string, columnId: string, index: number) => void
  //   handleDragOverCard: (e: React.DragEvent, cardId: string, columnId: string) => void  // Update this line to add columnId
  //   handleDragLeave: () => void
  //   handleDrop: (e: React.DragEvent, targetColumnId: string) => void
  //   handleDragEnd: () => void
  //   handleTouchStart: (e: React.TouchEvent, cardId: string, columnId: string, index: number) => void
  //   handleTouchMove: (e: React.TouchEvent) => void
  //   handleTouchEnd: () => void
  //   handleDoubleClick: (cardId: string) => void
  //   dragOverCardId: string | null
  //   dragOverPosition: 'top' | 'bottom' | null
  //   draggedCard: { cardId: string; columnId: string; index: number } | null
  // }) {
  //   const [menuPopoverOpen, setMenuPopoverOpen] = useState(false)

  //   return (
  //     <div
  //       key={card.id}
  //       id={`card-${card.id}`}
  //       className={`draggable-card relative mb-3 cursor-pointer transition-all duration-200 ${dragOverCardId === card.id ? 'z-10' : ''} ${draggedCard?.cardId === card.id ? 'dragging' : ''}`}
  //       draggable
  //       onDragStart={e => handleDragStart(e, card.id, column.id, index)}
  //       onDragEnd={handleDragEnd}
  //       onTouchStart={e => handleTouchStart(e, card.id, column.id, index)}
  //       onTouchMove={handleTouchMove}
  //       onTouchEnd={handleTouchEnd}
  //       onDoubleClick={() => handleDoubleClick(card.id)}
  //     >
  //       {/* Top drop indicator */}
  //       {dragOverCardId === card.id && dragOverPosition === 'top' && (
  //         <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
  //       )}

  //       <Card
  //         className={`overflow-hidden border-l-[7px] shadow-sm ${column.borderColor} ${card.isActive ? 'card-active' : 'bg-blue-50'}`}
  //       >
  //         <CardContent className='relative p-4 pt-4'>
  //           <div className='space-y-4 text-xs'>
  //             <div className='flex items-start justify-between'>
  //               <div>
  //                 <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                   NAME
  //                 </div>
  //                 <div className={`text-xs ${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
  //                   {card.name}
  //                 </div>
  //               </div>
  //               <div className='flex items-start gap-2'>
  //                 <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-[#A3AED0]'>
  //                   1
  //                 </button>
  //                 <MenuPopover
  //                   trigger={
  //                     <Button
  //                       onClick={e => {
  //                         e.stopPropagation()
  //                         setMenuPopoverOpen(!menuPopoverOpen)
  //                       }}
  //                       variant='ghost'
  //                       size='icon'
  //                       className='h-8 w-8'
  //                     >
  //                       <MoreVertical className='h-4 w-4' />
  //                     </Button>
  //                   }
  //                   open={menuPopoverOpen}
  //                   onOpenChange={setMenuPopoverOpen}
  //                   onEdit={() => handleDoubleClick(card.id)}
  //                   onDelete={() => handleDelete(card.id)}
  //                   userRole="admin"
  //                   isConditionallyRendered={false}
  //                 />
  //               </div>
  //             </div>

  //             <div>
  //               <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                 ACCOUNTABLE
  //               </div>
  //               <div className='flex items-center gap-2'>
  //                 <Avatar className='h-8 w-8'>
  //                   <AvatarImage src={card.accountable.avatar || '/placeholder.svg'} alt={card.accountable.name} />
  //                   <AvatarFallback>{card.accountable.name.charAt(0)}</AvatarFallback>
  //                 </Avatar>
  //                 <div>
  //                   <div className={`font-medium ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                     {card.accountable.name}
  //                   </div>
  //                   <div className={`text-xs ${card.isActive ? 'text-gray-300' : 'text-gray-500'}`}>
  //                     {card.accountable.company}
  //                   </div>
  //                 </div>
  //               </div>
  //             </div>

  //             <div>
  //               <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                 REFERENCE 1
  //               </div>
  //               <div className={`${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
  //                 {card.reference1}
  //               </div>
  //             </div>

  //             <div>
  //               <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                 REFERENCE 2
  //               </div>
  //               <div className={`${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
  //                 {card.reference2}
  //               </div>
  //             </div>

  //             <div className='flex items-center justify-between'>
  //               <div>
  //                 <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                   VERVALDATUM
  //                 </div>
  //                 <Package2 className={`h-5 w-5 ${card.isActive ? 'text-white' : 'text-blue-600'}`} />
  //               </div>
  //               <div>
  //                 <div className={`mb-1 text-center font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
  //                   TYPE
  //                 </div>
  //                 <Badge
  //                   className={`flex items-center rounded-md border-amber-800 text-xs text-amber-800 hover:bg-amber-300 ${card.isActive ? 'bg-gray-200 text-gray-900' : 'bg-gray-200'}`}
  //                 >
  //                   <Triangle className='mr-1 h-2 w-2 fill-current' />
  //                   {card.status}
  //                 </Badge>
  //               </div>
  //             </div>
  //           </div>
  //         </CardContent>
  //       </Card>

  //       {/* Bottom drop indicator */}
  //       {dragOverCardId === card.id && dragOverPosition === 'bottom' && (
  //         <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
  //       )}
  //     </div>
  //   )
  // }

  return (
    <div className='relative min-h-screen rounded-md bg-blue-50 p-4'>
      <style jsx>{dragStyles}</style>
      {/* Scrollable container */}
      <div ref={scrollContainerRef} className='flex gap-4 overflow-x-auto pb-4'>
        {columns.map(column => (
          <div
            key={column.id}
            data-column-id={column.id}
            className={`w-[300px] flex-shrink-0 flex flex-col gap-3 bg-blue-100 rounded-3xl pb-4 relative ${dragOverColumn === column.id ? 'column-highlight' : ''}`}
            onDragOver={e => handleDragOver(e, column.id)}
            onDrop={e => handleDrop(e, column.id)}
          >
            <div className={`${column.headerColor} ${column.title === 'Legenda' || column.title === 'Priority 1' || column.title === 'Priority 2' ? 'text-white' : 'text-blue-950'} font-medium py-2 px-5 rounded-t-3xl flex items-center justify-between`}>
              <span>{column.title} ({column.cards.length})</span>
              <div className='flex items-center gap-1'>
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded bg-[#906EC3] text-white hover:cursor-pointer`}
                  onClick={e => {
                    e.preventDefault()
                    openAddDialog(column.id)
                  }}
                >
                  <Plus />
                </div>
                <div className='productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer'>
                  <MenuPopover trigger={<Ellipsis className='h-4 w-4' />} />
                </div>
              </div>
            </div>
            {column.cards.map((card, index) => (
              <div
                key={card.id}
                id={`card-${card.id}`}
                className={`draggable-card relative mb-3 cursor-pointer transition-all duration-200 ${draggedCard?.cardId === card.id ? 'dragging' : ''}`}
                draggable
                onDragStart={e => handleDragStart(e, card.id, column.id, index)}
                onDragEnd={handleDragEnd}
                onDoubleClick={() => handleDoubleClick(card.id)}

                onDragOver={(e) => handleDragOverCard(e, card.id, column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
                onTouchStart={(e) => handleTouchStart(e, card.id, column.id, index)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Top drop indicator */}
                {dragOverCardId === card.id && dragOverPosition === 'top' && (
                  <div className='absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
                )}

                <Card
                  className={`overflow-hidden border-l-[7px] shadow-sm ${column.borderColor} ${card.isActive ? 'card-active' : 'bg-blue-50'}`}
                >
                  <CardContent className='relative p-4 pt-4'>
                    <div className='space-y-4 text-xs'>
                      <div className='flex items-start justify-between'>
                        <div>
                          <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                            NAME
                          </div>
                          <div className={`text-xs ${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
                            {card.name}
                          </div>
                        </div>
                        <div className='flex items-start gap-2'>
                          <button className='bg-[#FFD7FF] px-2 py-1 text-lg leading-none text-[#A3AED0]'>
                            1
                          </button>
                          <MenuPopover
                            trigger={
                              <Button
                                onClick={e => {
                                  e.stopPropagation()
                                }}
                                variant='ghost'
                                size='icon'
                                className='h-8 w-8'
                              >
                                <MoreVertical className='h-4 w-4' />
                              </Button>
                            }
                            onEdit={() => handleDoubleClick(card.id)}
                            onDelete={() => handleDelete(card.id)}
                            userRole="admin"
                            isConditionallyRendered={false}
                          />
                        </div>
                      </div>

                      <div>
                        <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                          ACCOUNTABLE
                        </div>
                        <div className='flex items-center gap-2'>
                          <Avatar className='h-8 w-8'>
                            <AvatarImage src={card.accountable.avatar} alt={card.accountable.name} />
                            <AvatarFallback className='bg-blue-200 text-blue-800 text-xs'>
                              {card.accountable.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className={`text-xs font-medium ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                              {card.accountable.name}
                            </div>
                            <div className={`text-xs ${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
                              {card.accountable.company}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                          REFERENCE 1
                        </div>
                        <div className={`text-xs ${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
                          {card.reference1}
                        </div>
                      </div>

                      <div>
                        <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                          REFERENCE 2
                        </div>
                        <div className={`text-xs ${card.isActive ? 'text-gray-200' : 'text-gray-600'}`}>
                          {card.reference2}
                        </div>
                      </div>

                      <div className='flex items-center justify-between'>
                        <div>
                          <div className={`mb-1 font-bold ${card.isActive ? 'text-white' : 'text-gray-800'}`}>
                            STATUS
                          </div>
                          <Badge
                            variant={card.status === 'Active' ? 'default' : 'secondary'}
                            className={`text-xs ${card.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}
                          >
                            {card.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Bottom drop indicator */}
                {dragOverCardId === card.id && dragOverPosition === 'bottom' && (
                  <div className='absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md'></div>
                )}
              </div>
            ))}

            <Popover
              open={isDialogOpen && activeColumnId === column.id}
              onOpenChange={open => {
                if (!open && !isSubmitting) {
                  setIsDialogOpen(false)
                }
              }}
            >
              <PopoverTrigger asChild>
                <Button
                  onClick={e => {
                    e.preventDefault()
                    openAddDialog(column.id)
                  }}
                  className={`${column.headerColor} ${column.title === 'Legenda' || column.title === 'Priority 1' || column.title === 'Priority 2' ? 'text-white' : 'text-blue-950'} h-8 w-full rounded-full text-xs`}
                >
                  <Plus className='mr-1 h-4 w-4' /> Add New Line
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className='element productdevelopmentpopup mr-44 min-h-52 w-[400px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg md:w-[500px]'
                align='start'
              >
                <div className='flex items-center justify-between p-1 px-4'>
                  <h1>Add New line Information</h1>
                  <X
                    className='hover:cursor-pointer'
                    onClick={() => setIsDialogOpen(false)}
                  />
                </div>
                <div className='grid gap-4 px-4 py-4'>
                  <div className='space-y-1'>
                    <Label htmlFor='vendor' className='text-sm font-medium text-[#012F53]'>Vendor</Label>
                    <Select defaultValue={newProduct.vendor} onValueChange={value => handleInputChange('vendor', value)}>
                      <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                        <SelectValue placeholder='Select vendor' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Guangzhou Textile, Ltd'>Guangzhou Textile, Ltd</SelectItem>
                        <SelectItem value='Shanghai Electronics Co.'>Shanghai Electronics Co.</SelectItem>
                        <SelectItem value='Shenzhen Tech Ltd'>Shenzhen Tech Ltd</SelectItem>
                      </SelectContent>
                    </Select>
                    {formErrors.vendor && <div className='text-xs text-red-500 mt-1'>{formErrors.vendor}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='destinationCountry' className='text-sm font-medium text-[#012F53]'>Destination Country</Label>
                    <Select defaultValue={newProduct.destinationCountry} onValueChange={value => handleInputChange('destinationCountry', value)}>
                      <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                        <SelectValue placeholder='Select Country' />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map(c => (
                          <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {formErrors.destinationCountry && <div className='text-xs text-red-500 mt-1'>{formErrors.destinationCountry}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='brand' className='text-sm font-medium text-[#012F53]'>Brand</Label>
                    <input id='brand' type='text' value={newProduct.brand} onChange={e => handleInputChange('brand', e.target.value)} className='w-full rounded-lg border bg-white p-2' placeholder='Enter Brand' />
                    {formErrors.brand && <div className='text-xs text-red-500 mt-1'>{formErrors.brand}</div>}
                  </div>
                  <div className='grid grid-cols-2 gap-4'>
                    <div className='space-y-1'>
                      <Label htmlFor='originalSamplesAvailable' className='text-sm font-medium text-[#012F53]'>Original Samples Available</Label>
                      <Select defaultValue={newProduct.originalSamplesAvailable} onValueChange={value => handleInputChange('originalSamplesAvailable', value)}>
                        <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                          <SelectValue placeholder='Select' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Yes'>Yes</SelectItem>
                          <SelectItem value='No'>No</SelectItem>
                          <SelectItem value='Partial'>Partial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className='space-y-1'>
                      <Label htmlFor='retailOrOnline' className='text-sm font-medium text-[#012F53]'>Retail or Online</Label>
                      <Select defaultValue={newProduct.retailOrOnline} onValueChange={value => handleInputChange('retailOrOnline', value)}>
                        <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                          <SelectValue placeholder='Select' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Retail'>Retail</SelectItem>
                          <SelectItem value='Online'>Online</SelectItem>
                          <SelectItem value='Both'>Both</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='accountable' className='text-sm font-medium text-[#012F53]'>Accountable</Label>
                    <input id='accountable' type='text' value={newProduct.accountable} onChange={e => handleInputChange('accountable', e.target.value)} className='w-full rounded-lg border bg-white p-2' placeholder='Person Name' />
                    {formErrors.accountable && <div className='text-xs text-red-500 mt-1'>{formErrors.accountable}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='status' className='text-sm font-medium text-[#012F53]'>Status</Label>
                    <Select defaultValue={newProduct.status} onValueChange={value => handleInputChange('status', value)}>
                      <SelectTrigger className='profileSettingBtn w-full rounded-full'>
                        <SelectValue placeholder='Select Status' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Pending'>Pending</SelectItem>
                        <SelectItem value='In Progress'>In Progress</SelectItem>
                        <SelectItem value='Completed'>Completed</SelectItem>
                        <SelectItem value='On Hold'>On Hold</SelectItem>
                        <SelectItem value='Cancelled'>Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    {formErrors.status && <div className='text-xs text-red-500 mt-1'>{formErrors.status}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='reference1' className='text-sm font-medium text-[#012F53]'>Reference 1</Label>
                    <input id='reference1' type='text' value={newProduct.reference1} onChange={e => handleInputChange('reference1', e.target.value)} className='w-full rounded-lg border p-2' placeholder='Enter Reference 1' />
                    {formErrors.reference1 && <div className='text-xs text-red-500 mt-1'>{formErrors.reference1}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='reference2' className='text-sm font-medium text-[#012F53]'>Reference 2</Label>
                    <input id='reference2' type='text' value={newProduct.reference2} onChange={e => handleInputChange('reference2', e.target.value)} className='w-full rounded-lg border p-2' placeholder='Enter Reference 2' />
                    {formErrors.reference2 && <div className='text-xs text-red-500 mt-1'>{formErrors.reference2}</div>}
                  </div>
                  <div className='space-y-1'>
                    <Label htmlFor='deadline' className='text-sm font-medium text-[#012F53]'>Deadline</Label>
                    <input id='deadline' type='date' min={todayISO} value={newProduct.deadline.split('T')[0]} onChange={e => handleInputChange('deadline', `${e.target.value}T00:00:00.000Z`)} className='w-full rounded-lg border p-2' />
                    {formErrors.deadline && <div className='text-xs text-red-500 mt-1'>{formErrors.deadline}</div>}
                  </div>
                </div>
                <div className='flex justify-end'>
                  <div className='rounded-full bg-white p-1'>
                    <Button
                      variant='outline'
                      className='rounded-full border-none'
                      onClick={() => setIsDialogOpen(false)}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button
                      className='rounded-full'
                      disabled={isSubmitting}
                      onClick={addNewProduct}
                    >
                      {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          isOpen={isProductModalOpen}
          onClose={() => {
            setIsProductModalOpen(false)
          }}
          product={selectedProduct}
          onProductUpdate={() => {
            // No need to refetch - Redux will update automatically
          }}
        />
      )}

      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deleting}
        title='Confirm Product Deletion'
        description='Are you sure you want to delete this product? This action cannot be undone.'
      />
    </div>
  )
}
