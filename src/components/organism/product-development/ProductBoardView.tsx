"use client"
import type React from "react"
import { useEffect, useRef, useState, useMemo } from "react"
import { Ellipsis, HandHelping, MessageCircleMore, Plus, Triangle, X, MoreVertical } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import Productsvg from "@/assets/productDevelopment/productImage.svg"
import MenuPopover from "../MenuPopover"
import { useProductFilter } from '@/contexts/ProductFilterContext'
import { ProductDevelopment } from '@/store/modules/product/types'

import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectProductDevelopments } from '@/store/modules/product/selectors'
import { getProductDevelopmentsAsync, deleteProductDevelopmentAsync, updateProductDevelopmentAsync, createProductDevelopmentAsync } from '@/store/modules/product/thunks'
import ProductDetailModal from "./detail/ProductDetailModal"
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
import { toast } from 'react-toastify'
import { Doc } from '@/store/modules/product/types'
import { ProductItem } from "@/components/organism/product-development/editable-product-list-view"
import { getCountries } from '@/utils/locationData'


interface ProductBoardViewProps {
  products?: ProductDevelopment[]
}


type CreateProductPayload = Omit<ProductDevelopment, '_id' | 'createdAt' | 'updatedAt' | 'progress' | 'documents' | 'createdBy' | 'companyId'> & {
  progress?: number;
  documents?: Doc[];
};



// Add drag styles
const dragStyles = `
  .dragging {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    border: 2px solid #3b82f6;
    transform: scale(1.02);
    z-index: 50;
    opacity: 0.8;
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
  .column-drop-target {
    background-color: rgba(59, 130, 246, 0.1);
    border-radius: 0.5rem;
    transition: all 0.2s ease;
  }
`

// Task interface
interface Task {
  id: string
  title: string
  description?: string
  column: "legenda" | "priority1" | "priority2" | "priority3" | "priority4" | "workedOut"
  content: string
  number?: number
  badge?: {
    text: string
    color: string
    bgColor: string
  }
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
  image?: boolean
}

// Column configuration
const COLUMN_CONFIG = [
  {
    id: "legenda" as const,
    title: "Legenda",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#CDCDFFB2]",
    footerClass: "legendaCardFooter",
  },
  {
    id: "priority1" as const,
    title: "Priority 1",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#FACDFFA6]",
    footerClass: "priority1cardFooter",
  },
  {
    id: "priority2" as const,
    title: "Priority 2",
    plusBgColor: "bg-[#eab308]",
    cardBgColor: "bg-[#FFDCCD94]",
    footerClass: "priority2CardFooter",
  },
  {
    id: "priority3" as const,
    title: "Priority 3",
    plusBgColor: "bg-[#906EC3]",
    cardBgColor: "bg-[#D1F0FFB2]",
    footerClass: "priority3CardFooter",
  },
  {
    id: "priority4" as const,
    title: "Priority 4",
    plusBgColor: "bg-[#4CAF50]",
    cardBgColor: "bg-[#E6FFE6B2]",
    footerClass: "priority4CardFooter",
  },
  {
    id: "workedOut" as const,
    title: "Worked out but prices",
    plusBgColor: "bg-[#3F51B5]",
    cardBgColor: "bg-[#E0E8FFB2]",
    footerClass: "workedOutCardFooter",
  },

]

const getTypeFromColumn = (column: Task['column']): ProductDevelopment['type'] => {
  switch (column) {
    case 'legenda': return 'Legenda'
    case 'priority1': return 'Priority 1'
    case 'priority2': return 'Priority 2'
    case 'priority3': return 'Priority 3'
    case 'priority4': return 'Priority 4'
    case 'workedOut': return 'Worked out but Prices'
    default: return 'Legenda'
  }
}




// Utility functions
const getCardBgColor = (task: Task) => {
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return `${config?.cardBgColor || "bg-[#CDCDFFB2]"} text-[#012F53]`
}

const getHeaderBgColor = (task: Task) => {
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.cardBgColor || "bg-[#CDCDFFB2]"
}

const getContentBgColor = (task: Task) => {
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.cardBgColor || "bg-[#CDCDFFB2]"
}

const getFooterClass = (task: Task) => {
  const config = COLUMN_CONFIG.find((col) => col.id === task.column)
  return config?.footerClass || "legendaCardFooter"
}

// Task Card Component
interface TaskCardProps {
  task: Task
  onDoubleClick: (taskId: string) => void
  onDragStart: (e: React.DragEvent, task: Task) => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, task: Task) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: () => void
  dragOverTaskId: string | null
  dragOverPosition: "top" | "bottom" | null
  handleDelete: (taskId: string) => void
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onDoubleClick,
  onDragStart,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  dragOverTaskId,
  dragOverPosition,
  handleDelete,
}) => (
  <div key={task.id} id={`task-${task.id}`} className="draggable-task relative transition-all duration-200">
    {/* Top drop indicator */}
    {dragOverTaskId === task.id && dragOverPosition === "top" && (
      <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
    )}
    <Card
      className={`rounded-[28px] border-0 ${getCardBgColor(task)} cursor-grab`}
      onDoubleClick={() => onDoubleClick(task.id)}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      onTouchStart={(e) => onTouchStart(e, task)}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <CardHeader className={`p-3 pb-0 ${getHeaderBgColor(task)} rounded-t-[28px]`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1">
            <HandHelping />
            <span className="text-xs">{task.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <MenuPopover
              trigger={
                <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              }
              onEdit={() => onDoubleClick(task.id)}
              onDelete={() => handleDelete(task.id)}
              userRole="admin"
              isConditionallyRendered={false}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className={`p-3 pt-2 ${getContentBgColor(task)}`}>
        {task.image && (
          <div className="my-2">
            <Image
              src={Productsvg || "/placeholder.svg"}
              alt="Product image"
              width={160}
              height={80}
              className="h-[370px] w-full rounded-md object-cover"
            />
          </div>
        )}
        <div className="mb-2 text-xs">{task.content}</div>
        {task.badge && (
          <div className={`my-8 w-fit rounded-md bg-${task.badge.bgColor} px-2 py-1 text-xs ${task.badge.color}`}>
            {task.column === "legenda" ? (
              task.badge.text
            ) : (
              <div
                className={`flex items-center gap-2 rounded-full ${task.badge.bgColor} ${task.badge.color} px-4 py-1 text-sm font-medium`}
              >
                <Triangle
                  size={12}
                  fill={
                    task.badge.color === "text-[#AF008F]"
                      ? "#AF008F"
                      : task.badge.color === "text-[#5E4C2D]"
                        ? "#5E4C2D"
                        : "#4B7100"
                  }
                  stroke="none"
                />
                {task.badge.text}
              </div>
            )}
          </div>
        )}
        {task.number && <div className="mb-4 text-3xl font-bold">{task.number}</div>}
      </CardContent>
      <CardFooter className={`${getFooterClass(task)} rounded-b-[28px] p-3 pt-0`}>
        <div className="flex w-full items-center justify-between px-1 pt-1">
          <Avatar className="h-8 w-8 border bg-slate-300">
            <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
            <AvatarFallback>{task.assignee.initials}</AvatarFallback>
          </Avatar>
          <div className="rounded-full shadow-sm">
            <div className="relative w-fit">
              <MessageCircleMore className={`h-6 w-6 text-black`} />
              <span className="absolute -top-1 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                {task.commentCount}
              </span>
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
    {/* Bottom drop indicator */}
    {dragOverTaskId === task.id && dragOverPosition === "bottom" && (
      <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
    )}
  </div>
)

// Add Product Form Component
interface AddProductFormProps {
  newProduct: Omit<ProductDevelopment, "progress" | "createdBy" | "companyId" | "_id" | "documents" | "createdAt" | "updatedAt"> & { progress: number; documents: Doc[]; createdBy: string; companyId: string; createdAt: string; updatedAt: string; }
  onInputChange: (field: keyof AddProductFormProps['newProduct'], value: string) => void
  onSave: (e: React.MouseEvent) => void
  onCancel: () => void
  isSubmitting: boolean
  formErrors: Record<string, string>
  countries: { id: string; name: string }[]
  todayISO: string
}

const AddProductForm: React.FC<AddProductFormProps> = ({ newProduct, onInputChange, onSave, onCancel, isSubmitting, formErrors, countries, todayISO }) => (
  <>
    <div className='flex items-center justify-between p-1 px-4'>
      <h1>Add New line Information</h1>
      <X className='hover:cursor-pointer' onClick={onCancel} />
    </div>
    <div className='grid gap-4 px-4 py-4'>
      <div className='space-y-1'>
        <Label htmlFor='vendor' className='text-sm font-medium text-[#012F53]'>Vendor</Label>
        <Select value={newProduct.vendor} onValueChange={value => onInputChange('vendor', value)}>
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
        <Select value={newProduct.destinationCountry} onValueChange={value => onInputChange('destinationCountry', value)}>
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
        <input id='brand' type='text' value={newProduct.brand} onChange={e => onInputChange('brand', e.target.value)} className='w-full rounded-lg border bg-white p-2' placeholder='Enter Brand' />
        {formErrors.brand && <div className='text-xs text-red-500 mt-1'>{formErrors.brand}</div>}
      </div>
      <div className='grid grid-cols-2 gap-4'>
        <div className='space-y-1'>
          <Label htmlFor='originalSamplesAvailable' className='text-sm font-medium text-[#012F53]'>Original Samples Available</Label>
          <Select value={newProduct.originalSamplesAvailable} onValueChange={value => onInputChange('originalSamplesAvailable', value)}>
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
          <Select value={newProduct.retailOrOnline} onValueChange={value => onInputChange('retailOrOnline', value)}>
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
        <input id='accountable' type='text' value={newProduct.accountable} onChange={e => onInputChange('accountable', e.target.value)} className='w-full rounded-lg border bg-white p-2' placeholder='Person Name' />
        {formErrors.accountable && <div className='text-xs text-red-500 mt-1'>{formErrors.accountable}</div>}
      </div>
      <div className='space-y-1'>
        <Label htmlFor='status' className='text-sm font-medium text-[#012F53]'>Status</Label>
        <Select value={newProduct.status} onValueChange={value => onInputChange('status', value)}>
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
        <input id='reference1' type='text' value={newProduct.reference1} onChange={e => onInputChange('reference1', e.target.value)} className='w-full rounded-lg border p-2' placeholder='Enter Reference 1' />
        {formErrors.reference1 && <div className='text-xs text-red-500 mt-1'>{formErrors.reference1}</div>}
      </div>
      <div className='space-y-1'>
        <Label htmlFor='reference2' className='text-sm font-medium text-[#012F53]'>Reference 2</Label>
        <input id='reference2' type='text' value={newProduct.reference2} onChange={e => onInputChange('reference2', e.target.value)} className='w-full rounded-lg border p-2' placeholder='Enter Reference 2' />
        {formErrors.reference2 && <div className='text-xs text-red-500 mt-1'>{formErrors.reference2}</div>}
      </div>
      <div className='space-y-1'>
        <Label htmlFor='deadline' className='text-sm font-medium text-[#012F53]'>Deadline</Label>
        <input id='deadline' type='date' min={todayISO} value={newProduct.deadline.split('T')[0]} onChange={e => onInputChange('deadline', `${e.target.value}T00:00:00.000Z`)} className='w-full rounded-lg border p-2' />
        {formErrors.deadline && <div className='text-xs text-red-500 mt-1'>{formErrors.deadline}</div>}
      </div>
    </div>
    <div className='flex justify-end'>
      <div className='rounded-full bg-white p-1'>
        <Button variant='outline' className='rounded-full border-none' onClick={onCancel} disabled={isSubmitting}>Cancel</Button>
        <Button className='rounded-full' disabled={isSubmitting} onClick={onSave}>
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  </>
)

// Column Component
interface ColumnProps {
  config: (typeof COLUMN_CONFIG)[0]
  tasks: Task[]
  taskCount: number
  dragOverColumn: string | null
  dragOverTaskId: string | null
  dragOverPosition: "top" | "bottom" | null
  isDialogOpen: boolean
  activeColumn: Task["column"] | null
  isSubmitting: boolean
  newProduct: Omit<ProductDevelopment, "progress" | "createdBy" | "companyId" | "_id" | "documents" | "createdAt" | "updatedAt"> & { progress: number; documents: Doc[]; createdBy: string; companyId: string; createdAt: string; updatedAt: string; }
  onDragOver: (e: React.DragEvent, column: string) => void
  onDrop: (e: React.DragEvent, targetColumn: Task["column"]) => void
  onDragOverTask: (e: React.DragEvent, taskId: string, column: string) => void
  onDragLeave: () => void
  onDoubleClick: (taskId: string) => void
  onDragStart: (e: React.DragEvent, task: Task) => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent, task: Task) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: () => void
  onOpenAddDialog: (column: Task["column"]) => void
  onInputChange: (field: keyof AddProductFormProps['newProduct'], value: string) => void
  onAddNewProduct: (e: React.MouseEvent) => void
  onCancelAdd: () => void
  handleDelete: (taskId: string) => void
  countries: { id: string; name: string }[]
  formErrors: Record<string, string>
  todayISO: string
}

const Column: React.FC<ColumnProps> = ({
  config,
  tasks,
  taskCount,
  dragOverColumn,
  dragOverTaskId,
  dragOverPosition,
  isDialogOpen,
  activeColumn,
  isSubmitting,
  newProduct,
  onDragOver,
  onDrop,
  onDragOverTask,
  onDragLeave,
  onDoubleClick,
  onDragStart,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onOpenAddDialog,
  onInputChange,
  onAddNewProduct,
  onCancelAdd,
  handleDelete,
  countries,
  formErrors,
  todayISO
}) => (
  <div
    className={`${config.id === "workedOut" ? "" : "mr-4"} flex w-[300px] min-w-[300px] flex-col ${dragOverColumn === config.id ? "column-drop-target" : ""
      }`}
    onDragOver={(e) => onDragOver(e, config.id)}
    onDrop={(e) => onDrop(e, config.id)}
    data-column={config.id}
  >
    <div className="mb-2 flex items-center">
      <h2 className="text-sm font-medium">{config.title}</h2>
      <div className="ml-1 h-5 w-5 rounded-full bg-[#FF1B60] text-center text-sm text-white">{taskCount}</div>
      <div className="ml-auto flex items-center gap-1">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded ${config.plusBgColor} text-white hover:cursor-pointer`}
          onClick={() => onOpenAddDialog(config.id)}
        >
          <Plus />
        </div>
        <div className="productMenuButton flex h-6 w-6 items-center justify-center rounded-full hover:cursor-pointer">
          <MenuPopover trigger={<Ellipsis className="h-4 w-4" />} />
        </div>
      </div>
    </div>
    <div className="relative flex flex-1 flex-col gap-4">
      <div className="absolute inset-0 flex flex-col gap-4 overflow-auto pb-4">
        {tasks.map((task) => (
          <div key={task.id} onDragOver={(e) => onDragOverTask(e, task.id, config.id)} onDragLeave={onDragLeave}>
            <TaskCard
              task={task}
              onDoubleClick={onDoubleClick}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              dragOverTaskId={dragOverTaskId}
              dragOverPosition={dragOverPosition}
              handleDelete={handleDelete}
            />
          </div>
        ))}
        <div className="flex w-full justify-end px-1">
          <Popover
            open={isDialogOpen && activeColumn === config.id}
            onOpenChange={(open) => {
              if (!open && !isSubmitting) {
                onCancelAdd()
              }
            }}
          >
            <PopoverTrigger asChild>
              <Button
                onClick={() => onOpenAddDialog(config.id)}
                className={`h-8 w-full rounded-full text-xs ${config.footerClass} text-[#012F53]`}
              >
                <Plus className="mr-1 h-4 w-4" /> Add New Line
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="element productdevelopmentpopup mr-44 min-h-52 w-[400px] md:w-[500px] overflow-visible rounded-xl border-2 border-white p-2 shadow-lg"
              align="start"
            >
              <AddProductForm
                newProduct={newProduct}
                onInputChange={onInputChange}
                onSave={onAddNewProduct}
                onCancel={onCancelAdd}
                isSubmitting={isSubmitting}
                formErrors={formErrors}
                countries={countries}
                todayISO={todayISO}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  </div>
)

export default function ProductBoardView({ products: passedProducts = [] }: ProductBoardViewProps) {
  const { filteredProducts } = useProductFilter()
  const [tasks, setTasks] = useState<Task[]>([])

  const dispatch = useAppDispatch()
  const selectedProducts = useAppSelector(selectProductDevelopments)
  const initialProducts = useMemo(() => filteredProducts || passedProducts || selectedProducts || [], [filteredProducts, passedProducts, selectedProducts])

  // Local products state for optimistic updates
  const [products, setProducts] = useState<ProductDevelopment[]>(initialProducts)

  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const [countries, setCountries] = useState<{ id: string; name: string }[]>([])
  useEffect(() => {
    try {
      const loaded = getCountries()
      setCountries(loaded)
    } catch { }
  }, [])

  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const [newProduct, setNewProduct] = useState<Omit<ProductDevelopment, "progress" | "createdBy" | "companyId" | "_id" | "documents" | "createdAt" | "updatedAt"> & { progress: number; documents: Doc[]; createdBy: string; companyId: string; createdAt: string; updatedAt: string; }>({
    vendorId: '',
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
  const todayISO = new Date().toISOString().split('T')[0]

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeColumn, setActiveColumn] = useState<Task["column"] | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const lastAddedTaskIdRef = useRef<string | null>(null)

  // Sync local products with initial (filtered or full)
  useEffect(() => {
    setProducts(initialProducts)
  }, [initialProducts])

  useEffect(() => {
    const mappedTasks: Task[] = products.map((pd: ProductDevelopment, index: number) => ({
      id: pd._id || `dynamic-${index}`,
      title: pd.vendor,
      description: pd.description || 'No description',
      column: normalizeColumn(pd.type),
      content: pd.description || 'No content',
      assignee: {
        avatar: `https://avatar.iran.liara.run/public/${pd.accountable.length + 30}`,
        name: pd.accountable || 'Unknown',
        initials: pd.accountable ? pd.accountable.split(' ').map(n => n[0]).join('') : 'UN',
      },
      commentCount: 0,
      badge: {
        text: pd.status || 'In Progress',
        color: 'text-[#AF008F]',
        bgColor: 'bg-[#53014933]',
      },
    }))
    setTasks(mappedTasks)
  }, [products])

  // Helper function to map product type to column id
  const normalizeColumn = (type: string): Task['column'] => {
    const normalized = type.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')
    switch (normalized) {
      case 'legenda': return 'legenda'
      case 'priority1': return 'priority1'
      case 'priority2': return 'priority2'
      case 'priority3': return 'priority3'
      case 'priority4': return 'priority4'
      case 'priority5': return 'priority4' // Assuming mapping, adjust if needed
      case 'priority6': return 'priority4'
      case 'workedoutbutprices': return 'workedOut'
      default: return 'legenda'
    }
  }

  // New states for enhanced drag and drop
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverTaskId, setDragOverTaskId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchCard, setTouchCard] = useState<HTMLElement | null>(null)
  const [touchCardClone, setTouchCardClone] = useState<HTMLElement | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Cleanup for touch dragging
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      if (touchCardClone && document.body.contains(touchCardClone)) {
        document.body.removeChild(touchCardClone)
      }
    }
  }, [touchCardClone])

  const handleDoubleClick = (taskId: string) => {
    handleEditOrDoubleClick(taskId)
  }

  const openAddDialog = (column: Task["column"]) => {
    setActiveColumn(column)
    setNewProduct({
      vendorId: "",
      vendor: "",
      destinationCountry: "USA",
      brand: "",
      originalSamplesAvailable: "Yes",
      retailOrOnline: "Online",
      accountable: "",
      status: "In Progress",
      reference1: `RHB${Math.floor(1000 + Math.random() * 9000)}NL`,
      reference2: "92072 XPR-0108-0063",
      deadline: `${new Date().toISOString().split('T')[0]}T00:00:00.000Z`,
      type: getTypeFromColumn(column),
      description: "",
      notes: "",
      progress: 0,
      documents: [],
      createdBy: "",
      companyId: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
    setIsDialogOpen(true)
  }

  const handleInputChange = (field: keyof typeof newProduct, value: string) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const addNewProduct = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isSubmitting || !activeColumn) return

    setIsSubmitting(true)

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
      const normalizeDeadline = (value: string): string | null => {
        if (!value) return null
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
    if (lastAddedTaskIdRef.current === uniqueId) {
      setIsSubmitting(false)
      setIsDialogOpen(false)
      setActiveColumn(null)
      return
    }
    lastAddedTaskIdRef.current = uniqueId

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
    }

    setProducts(prev => [...prev, newPd])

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
      setProducts(prev => prev.map(p => (p._id === uniqueId ? created : p)))
      toast.success('New product added!')
    } catch (err) {
      setProducts(prev => prev.filter(p => p._id !== uniqueId))
      toast.error(String(err) || 'Failed to create product')
    } finally {
      setNewProduct({
        vendorId: '',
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
      setActiveColumn(null)
      setIsSubmitting(false)
    }
  }

  const handleEditOrDoubleClick = (taskId: string) => {
    const product = products.find(pd => pd._id === taskId)
    if (product) {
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
      }
      setSelectedProduct(mappedProduct)
      setIsProductModalOpen(true)
    }
  }

  const handleDelete = (taskId: string) => {
    const product = products.find(pd => pd._id === taskId)
    if (product) {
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
      }
      setSelectedProduct(mappedProduct)
      setDeleteConfirmOpen(true)
    }
  }

  const confirmDelete = async () => {
    if (!selectedProduct?._id) return
    setDeleting(true)
    try {
      await dispatch(deleteProductDevelopmentAsync(selectedProduct._id)).unwrap()
      toast.success('Product deleted successfully!', { autoClose: 3000, position: 'top-right' })
      setProducts(prev => prev.filter(p => p._id !== selectedProduct._id))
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

  const handleCancelAdd = () => {
    setIsDialogOpen(false)
    setActiveColumn(null)
  }

  // Handle drag start
  const handleDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData("taskId", task.id)
    e.dataTransfer.setData("sourceColumn", task.column)
    e.dataTransfer.effectAllowed = "move"
    setDraggedTask(task)
    setTimeout(() => {
      const element = document.getElementById(`task-${task.id}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  // Handle drag over
  const handleDragOver = (e: React.DragEvent, column: string) => {
    e.preventDefault()
    setDragOverColumn(column)
  }

  // Handle drag over task
  const handleDragOverTask = (e: React.DragEvent, taskId: string, column: string) => {
    e.preventDefault()
    if (draggedTask?.id === taskId) return
    setDragOverTaskId(taskId)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
    const columnElement = document.querySelector(`[data-column="${column}"]`)
    if (columnElement) {
      const taskElements = columnElement.querySelectorAll(".draggable-task")
      taskElements.forEach((taskElement) => {
        const taskElementId = (taskElement as HTMLElement).id.replace("task-", "")
        if (draggedTask && taskElementId !== draggedTask.id) {
          (taskElement as HTMLElement).style.transform = "translateY(0)"
          if (taskElementId === dragOverTaskId) {
            if (position === "top") {
              (taskElement as HTMLElement).style.transform = "translateY(10px)"
            }
          }
        }
      })
    }
  }

  // Handle drag leave
  const handleDragLeave = () => {
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      (taskElement as HTMLElement).style.transform = "translateY(0)"
    })
  }

  // Handle drop
  const handleDrop = (e: React.DragEvent, targetColumn: Task["column"]) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData("taskId")
    const sourceColumn = e.dataTransfer.getData("sourceColumn")

    if (sourceColumn === targetColumn) {
      setDraggedTask(null)
      setDragOverColumn(null)
      setDragOverTaskId(null)
      setDragOverPosition(null)
      const taskElements = document.querySelectorAll(".draggable-task")
      taskElements.forEach((el) => {
        (el as HTMLElement).style.opacity = "1";
        (el as HTMLElement).style.transform = "translateY(0)"
        el.classList.remove("dragging")
      });
      return
    }

    const productIndex = products.findIndex(p => p._id === taskId)
    if (productIndex === -1) return
    const originalProducts = [...products]
    const movedProduct = { ...products[productIndex] }
    const newType = getTypeFromColumn(targetColumn)
    movedProduct.type = newType
    const updatedProducts = [...products]
    updatedProducts[productIndex] = movedProduct
    setProducts(updatedProducts)

    dispatch(updateProductDevelopmentAsync({ id: taskId, payload: { type: newType } }))
      .unwrap()
      .then(() => {
        toast.success('Product type updated!')
        dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
      })
      .catch((error: unknown) => {
        setProducts(originalProducts)
        let errorMessage = 'Failed to update type. Reverted.'
        if (error instanceof Error) errorMessage = error.message
        toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
      })

    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "translateY(0)"
      el.classList.remove("dragging")
    });
  }

  // Handle drag end
  const handleDragEnd = () => {
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      const element = taskElement as HTMLElement
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      element.classList.remove("dragging")
    })
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
  }

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent, task: Task) => {
    const touch = e.touches[0]
    const card = e.currentTarget as HTMLElement
    const rect = card.getBoundingClientRect()
    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })
    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedTask(task)
      setTouchCard(card)
      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchCardClone(clone)
      card.style.opacity = "0.4"
    }, 200)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchDragging || !touchCardClone) return
    e.preventDefault()
    const touch = e.touches[0]
    touchCardClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchCardClone.style.top = `${touch.clientY - touchOffset.y}px`
    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    let taskElement = null
    let columnElement = null
    for (const element of elementsUnderTouch) {
      if (element.classList.contains("draggable-task") && element !== touchCard) {
        taskElement = element as HTMLElement
        break
      }
      if (element.hasAttribute("data-column")) {
        columnElement = element as HTMLElement
        break
      }
    }
    setDragOverTaskId(null)
    setDragOverPosition(null)
    setDragOverColumn(null)
    if (taskElement) {
      const taskId = taskElement.id.replace("task-", "")
      const rect = taskElement.getBoundingClientRect()
      const position = touch.clientY < rect.top + rect.height / 2 ? "top" : "bottom"
      setDragOverTaskId(taskId)
      setDragOverPosition(position)
      const column = taskElement.closest("[data-column]") as HTMLElement
      if (column) {
        setDragOverColumn(column.getAttribute("data-column"))
      }
    } else if (columnElement) {
      setDragOverColumn(columnElement.getAttribute("data-column"))
    }
  }

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }
    if (!touchDragging) return
    if (dragOverColumn && draggedTask) {
      const targetColumn = dragOverColumn as Task["column"]
      const sourceColumn = draggedTask.column
      if (sourceColumn === targetColumn) {
        if (touchCard) touchCard.style.opacity = '1'
        if (touchCardClone && document.body.contains(touchCardClone)) {
          document.body.removeChild(touchCardClone)
        }
        setTouchCardClone(null)
        setTouchDragging(false)
        setTouchCard(null)
        setDraggedTask(null)
        setDragOverColumn(null)
        setDragOverTaskId(null)
        setDragOverPosition(null)
        const taskElements = document.querySelectorAll(".draggable-task")
        taskElements.forEach((taskElement) => {
          (taskElement as HTMLElement).style.transform = "translateY(0)"
        })
        return
      }
      const productIndex = products.findIndex(p => p._id === draggedTask.id)
      if (productIndex !== -1) {
        const originalProducts = [...products]
        const movedProduct = { ...products[productIndex] }
        const newType = getTypeFromColumn(targetColumn)
        movedProduct.type = newType
        const updatedProducts = [...products]
        updatedProducts[productIndex] = movedProduct
        setProducts(updatedProducts)
        dispatch(updateProductDevelopmentAsync({ id: draggedTask.id, payload: { type: newType } }))
          .unwrap()
          .then(() => {
            toast.success('Product type updated!')
            dispatch(getProductDevelopmentsAsync({ page: 1, limit: 100 }))
          })
          .catch((error: unknown) => {
            setProducts(originalProducts)
            let errorMessage = 'Failed to update type. Reverted.'
            if (error instanceof Error) errorMessage = error.message
            toast.error(errorMessage, { autoClose: 3000, position: 'top-right' })
          })
      }
    }
    if (touchCard) touchCard.style.opacity = '1'
    if (touchCardClone && document.body.contains(touchCardClone)) {
      document.body.removeChild(touchCardClone)
      setTouchCardClone(null)
    }
    setTouchDragging(false)
    setTouchCard(null)
    setDraggedTask(null)
    setDragOverColumn(null)
    setDragOverTaskId(null)
    setDragOverPosition(null)
    const taskElements = document.querySelectorAll(".draggable-task")
    taskElements.forEach((taskElement) => {
      (taskElement as HTMLElement).style.transform = "translateY(0)";
      (taskElement as HTMLElement).style.opacity = "1"
      taskElement.classList.remove("dragging")
    });
  }

  // const handleEditOrDoubleClick = (taskId: string) => {
  //   const product = products.find(pd => pd._id === taskId)
  //   if (product) {
  //     const mappedProduct: ProductItem = {
  //       _id: product._id,
  //       name: product.vendor,
  //       accountable: {
  //         name: product.accountable,
  //         avatar: `https://avatar.iran.liara.run/public/${product.accountable.length + 30}`,
  //         department: "Ocean Electronic",
  //       },
  //       status: product.status,
  //       type: product.type,
  //       reference1: product.reference1,
  //       reference2: product.reference2,
  //       deadline: product.deadline.split('T')[0].split('-').reverse().join('-'),
  //       country: product.destinationCountry,
  //       brand: product.brand,
  //       originalSamples: product.originalSamplesAvailable,
  //       retailOrOnline: product.retailOrOnline,
  //       description: product.description || '',
  //       notes: product.notes || '',
  //       progress: product.progress || 0,
  //       documents: product.documents || [],
  //       createdBy: product.createdBy || '',
  //       companyId: product.companyId || '',
  //       createdAt: product.createdAt || '',
  //       updatedAt: product.updatedAt || '',
  //     }
  //     setSelectedProduct(mappedProduct)
  //     setIsProductModalOpen(true)
  //   }
  // }

  return (
    <div className="flex h-screen w-full overflow-x-auto bg-white p-4 rounded-lg">
      <style jsx>{dragStyles}</style>
      {COLUMN_CONFIG.map((config) => {
        const columnTasks = tasks.filter((task) => task.column === config.id)
        const taskCount = columnTasks.length

        return (
          <Column
            key={config.id}
            config={config}
            tasks={columnTasks}
            taskCount={taskCount}
            dragOverColumn={dragOverColumn}
            dragOverTaskId={dragOverTaskId}
            dragOverPosition={dragOverPosition}
            isDialogOpen={isDialogOpen}
            activeColumn={activeColumn}
            isSubmitting={isSubmitting}
            newProduct={newProduct}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragOverTask={handleDragOverTask}
            onDragLeave={handleDragLeave}
            onDoubleClick={handleDoubleClick}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onOpenAddDialog={openAddDialog}
            onInputChange={handleInputChange}
            onAddNewProduct={addNewProduct}
            onCancelAdd={handleCancelAdd}
            handleDelete={handleDelete}
            countries={countries}
            formErrors={formErrors}
            todayISO={todayISO}
          />
        )
      })}

      {selectedProduct && (
        <ProductDetailModal
          isOpen={isProductModalOpen}
          onClose={() => setIsProductModalOpen(false)}
          product={selectedProduct}
          onProductUpdate={() => { }}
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