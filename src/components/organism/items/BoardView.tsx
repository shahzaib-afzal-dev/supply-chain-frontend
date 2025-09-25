"use client"
import type React from "react"
import { useState, useEffect, useRef, useMemo } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CirclePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import ItemDetailModal from "./details/ItemDetailModal"
import MenuPopover from "../MenuPopover"
import { useItemFilter } from '@/contexts/ItemFilterContext'
import { useAppDispatch } from '@/store/hooks'
// import { selectUser } from '@/store/modules/user/selectors'
import { updateItemAsync, deleteItemAsync, getItemsAsync } from '@/store/modules/items/thunks'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from "@/components/organism/dashboard/DeleteConfirmationDialog"
import { MoreHorizontal, Loader2 } from "lucide-react"
import { Item, ItemStatus, MaterialItem, AttributesItem, SupplierItem } from '@/store/modules/items/types'

type TransportType = "Supplier" | "Attributes" | "Material"

interface ColumnType {
  id: string;
  title: string;
  items: Item[];
}

interface ColumnLoadingState {
  [key: string]: boolean;
}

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

interface ItemBoardViewProps {
  searchTerm?: string
  filters?: {
    matnr: string
    laeda: string
    actions: string
    lvorm: string
    mtart: string
    matkl: string
  }
}

export default function ItemBoardView({
  searchTerm = "",
  filters = {
    matnr: "",
    laeda: "",
    actions: "",
    lvorm: "",
    mtart: "",
    matkl: "",
  },
}: ItemBoardViewProps) {
  const [activeType, setActiveType] = useState<TransportType>("Material")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const { filteredItems } = useItemFilter();
  const dispatch = useAppDispatch();
  // const user = useAppSelector(selectUser);

  // Delete states
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Columns for dynamic grouping
  const [columns, setColumns] = useState<ColumnType[]>([]);

  // Drag and drop states
  const [draggedItem, setDraggedItem] = useState<{ itemId: string; columnId: string; index: number } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverItemId, setDragOverItemId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchItem, setTouchItem] = useState<HTMLElement | null>(null)
  const [touchItemClone, setTouchItemClone] = useState<HTMLElement | null>(null)
  // const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  // const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  // API loading and revert
  const [columnLoading, setColumnLoading] = useState<ColumnLoadingState>({});
  const revertSnapshotRef = useRef<ColumnType[] | null>(null);


  const buttons = [
    { type: "Material", label: "Material" },
    { type: "Attributes", label: "Attributes" },
    { type: "Supplier", label: "Supplier" },
  ] as const

  // Column mapping
  const columnMapping = useMemo(() => ({
    pending: "Pending",
    underapproval: "Under Approval",
    processed: "Processed"
  }), []);

  // Group items dynamically with search and filters
  useEffect(() => {
    let typedItems = filteredItems.filter(item => item.type === activeType);

    // Apply search term
    if (searchTerm) {
      typedItems = typedItems.filter(item => {
        if (activeType === "Material") {
          const mat = (item as MaterialItem).material;
          return mat.MATNR.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mat.LAEDA.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mat.LVORM.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mat.MTART.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mat.MATKL.toLowerCase().includes(searchTerm.toLowerCase());
        } else if (activeType === "Attributes") {
          const attr = (item as AttributesItem).attributes;
          return attr.EDI_DC40.value1.toLowerCase().includes(searchTerm.toLowerCase()) ||
            // Add more for Attributes
            false;
        } else {
          const sup = (item as SupplierItem).supplier;
          return sup.KUNNR.toLowerCase().includes(searchTerm.toLowerCase()) ||
            sup.NAME1.toLowerCase().includes(searchTerm.toLowerCase()) ||
            // Add more for Supplier
            false;
        }
      });
    }

    // Apply filters (adapt for type)
    if (filters.matnr && activeType === "Material") {
      typedItems = typedItems.filter(item => (item as MaterialItem).material.MATNR === filters.matnr);
    }
    if (filters.laeda && activeType === "Material") {
      typedItems = typedItems.filter(item => (item as MaterialItem).material.LAEDA === filters.laeda);
    }
    if (filters.lvorm && activeType === "Material") {
      typedItems = typedItems.filter(item => (item as MaterialItem).material.LVORM === filters.lvorm);
    }
    if (filters.mtart && activeType === "Material") {
      typedItems = typedItems.filter(item => (item as MaterialItem).material.MTART === filters.mtart);
    }
    if (filters.matkl && activeType === "Material") {
      typedItems = typedItems.filter(item => (item as MaterialItem).material.MATKL === filters.matkl);
    }
    // Add filter logic for Attributes/Supplier if needed

    const grouped: { [key: string]: Item[] } = {};
    typedItems.forEach(item => {
      const colId = item.itemStatus.toLowerCase().replace(/\s+/g, '');
      if (!grouped[colId]) grouped[colId] = [];
      grouped[colId].push(item);
    });

    const keys = Object.keys(columnMapping) as (keyof typeof columnMapping)[];
    const newColumns = keys.map(colId => ({
      id: colId,
      title: columnMapping[colId],
      items: grouped[colId] || []
    }));

    // const newColumns = Object.keys(columnMapping).map(colId => ({
    //   id: colId,
    //   title: columnMapping[colId],
    //   items: grouped[colId] || []
    // }));
    setColumns(newColumns);
  }, [filteredItems, activeType, columnMapping, searchTerm, filters.matnr, filters.laeda, filters.actions, filters.lvorm, filters.mtart, filters.matkl]);

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) {
        clearTimeout(touchTimeoutRef.current)
      }
      if (touchItemClone && document.body.contains(touchItemClone)) {
        document.body.removeChild(touchItemClone)
      }
    }
  }, [touchItemClone])

  // Handle double click to open modal
  const handleDoubleClick = (itemId: string) => {
    const foundItem = filteredItems.find((item) => item._id === itemId)
    if (!foundItem) return
    setSelectedItem(foundItem)
    setIsModalOpen(true)
  }

  // Handle item update from modal
  const handleItemUpdate = async (updatedItem: Item) => {
    if (!updatedItem._id) {
      toast.error('Item ID is missing', { autoClose: 3000, position: 'top-right' });
      return;
    }
    try {
      await dispatch(updateItemAsync({ id: updatedItem._id, payload: updatedItem })).unwrap();
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();
      toast.success('Item updated successfully!', { autoClose: 3000, position: 'top-right' });
      setSelectedItem(updatedItem);
    } catch (error: unknown) {
      let errorMessage = 'Failed to update item. Please try again.';
      if (error instanceof Error) errorMessage = error.message;
      else if (typeof error === 'string') errorMessage = error;
      else if (error && typeof error === 'object' && 'message' in error) errorMessage = (error as { message: string }).message;
      toast.error(errorMessage, { autoClose: 3000, position: 'top-right' });
    }
  };

  // Handle delete click
  const handleDeleteClick = (item: Item) => {
    setItemToDelete(item);
    setDeleteConfirmOpen(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    if (!itemToDelete?._id) return;
    setDeleting(true);
    try {
      await dispatch(deleteItemAsync(itemToDelete._id)).unwrap();
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();
      toast.success('Item deleted successfully!', { autoClose: 3000, position: 'top-right' });
      setDeleteConfirmOpen(false);
      setItemToDelete(null);
    } catch (error: unknown) {
      let errorMessage = 'Failed to delete item. Please try again.';
      if (error instanceof Error) errorMessage = error.message;
      else if (typeof error === 'string') errorMessage = error;
      else if (error && typeof error === 'object' && 'message' in error) errorMessage = (error as { message: string }).message;
      toast.error(errorMessage, { autoClose: 3000, position: 'top-right' });
    } finally {
      setDeleting(false);
    }
  };

  const handleDragStart = (e: React.DragEvent, itemId: string, columnId: string, index: number) => {
    e.dataTransfer.setData("itemId", itemId)
    e.dataTransfer.setData("sourceColumnId", columnId)
    e.dataTransfer.setData("sourceIndex", index.toString())
    e.dataTransfer.effectAllowed = "move"

    setDraggedItem({ itemId, columnId, index })

    setTimeout(() => {
      const element = document.getElementById(`item-${itemId}`)
      if (element) {
        element.style.opacity = "0.8"
        element.classList.add("dragging")
      }
    }, 0)
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    setDragOverColumn(columnId)
  }

  const handleDragOverItem = (e: React.DragEvent, itemId: string) => {
    e.preventDefault()
    if (draggedItem?.itemId === itemId) return

    setDragOverItemId(itemId)

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const y = e.clientY - rect.top
    const position = y < rect.height / 2 ? "top" : "bottom"
    setDragOverPosition(position)
  }

  const handleDragLeave = () => {
    setDragOverItemId(null)
    setDragOverPosition(null)
  }

  const handleDrop = async (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault()

    const itemId = e.dataTransfer.getData("itemId")
    const sourceColumnId = e.dataTransfer.getData("sourceColumnId")

    if (sourceColumnId === targetColumnId) return

    setColumnLoading(prev => ({ ...prev, [targetColumnId]: true }));

    revertSnapshotRef.current = JSON.parse(JSON.stringify(columns)) as ColumnType[];

    setColumns(prevColumns => {
      const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[];
      const sourceCol = newColumns.find(col => col.id === sourceColumnId);
      const targetCol = newColumns.find(col => col.id === targetColumnId);
      if (!sourceCol || !targetCol) return prevColumns;

      const itemIdx = sourceCol.items.findIndex(item => item._id === itemId);
      if (itemIdx === -1) return prevColumns;

      const [movedItem] = sourceCol.items.splice(itemIdx, 1);

      let insertIndex = targetCol.items.length;
      if (dragOverItemId) {
        const targetIdx = targetCol.items.findIndex(item => item._id === dragOverItemId);
        if (targetIdx !== -1) {
          insertIndex = dragOverPosition === "top" ? targetIdx : targetIdx + 1;
        }
      }
      targetCol.items.splice(insertIndex, 0, movedItem);

      return newColumns;
    });

    const targetCol = columns.find(col => col.id === targetColumnId);
    if (!targetCol) {
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }));
      return;
    }
    const newStatus = targetCol.title as ItemStatus;

    try {
      await dispatch(updateItemAsync({ id: itemId, payload: { itemStatus: newStatus } })).unwrap();
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();
      toast.success('Item status updated!');
    } catch (error: unknown) {
      if (revertSnapshotRef.current) setColumns(revertSnapshotRef.current);
      let errorMessage = 'Failed to update status. Reverted.';
      if (error instanceof Error) errorMessage = error.message;
      toast.error(errorMessage, { autoClose: 3000, position: 'top-right' });
    } finally {
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }));
      revertSnapshotRef.current = null;
    }

    setDraggedItem(null)
    setDragOverColumn(null)
    setDragOverItemId(null)
    setDragOverPosition(null)
  }

  const handleDragEnd = () => {
    const items = document.querySelectorAll(".draggable-item")
    items.forEach((item) => {
      const itemElement = item as HTMLElement
      itemElement.style.opacity = "1"
      itemElement.style.transform = "translateY(0)"
      itemElement.classList.remove("dragging")
    })

    setDraggedItem(null)
    setDragOverColumn(null)
    setDragOverItemId(null)
    setDragOverPosition(null)
  }

  const handleTouchStart = (e: React.TouchEvent, itemId: string, columnId: string, index: number) => {
    const touch = e.touches[0]
    const item = e.currentTarget as HTMLElement
    const rect = item.getBoundingClientRect()

    setTouchOffset({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    })
    // setTouchSourceColumnId(columnId)
    // setTouchSourceIndex(index)
    touchMoveCountRef.current = 0

    touchTimeoutRef.current = setTimeout(() => {
      setTouchDragging(true)
      setDraggedItem({ itemId, columnId, index })
      setTouchItem(item)

      const clone = item.cloneNode(true) as HTMLElement
      clone.classList.add("touch-dragging")
      clone.style.width = `${rect.width}px`
      clone.style.left = `${touch.clientX - touchOffset.x}px`
      clone.style.top = `${touch.clientY - touchOffset.y}px`
      document.body.appendChild(clone)
      setTouchItemClone(clone)

      item.style.opacity = "0.4"
    }, 200)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchMoveCountRef.current += 1

    if (!touchDragging && touchMoveCountRef.current > 5 && touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
      return
    }

    if (!touchDragging || !touchItemClone) return

    e.preventDefault()
    const touch = e.touches[0]
    touchItemClone.style.left = `${touch.clientX - touchOffset.x}px`
    touchItemClone.style.top = `${touch.clientY - touchOffset.y}px`

    const elementsUnderTouch = document.elementsFromPoint(touch.clientX, touch.clientY)
    let columnElement = null

    for (const element of elementsUnderTouch) {
      if (element.hasAttribute("data-column-id")) {
        columnElement = element as HTMLElement
        break
      }
    }

    setDragOverColumn(null)
    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-drop-target")
    })

    if (columnElement) {
      const columnId = columnElement.getAttribute("data-column-id")
      setDragOverColumn(columnId)
      columnElement.classList.add("column-drop-target")
    }
  }

  const handleTouchEnd = async () => {
    if (touchTimeoutRef.current) {
      clearTimeout(touchTimeoutRef.current)
      touchTimeoutRef.current = null
    }

    if (!touchDragging) return

    if (dragOverColumn && draggedItem) {
      const targetColumnId = dragOverColumn
      const sourceColumnId = draggedItem.columnId

      if (sourceColumnId === targetColumnId) {
        // Clean up
        if (touchItem) touchItem.style.opacity = "1"
        if (touchItemClone) document.body.removeChild(touchItemClone)
        setTouchItemClone(null)
        setTouchDragging(false)
        setTouchItem(null)
        setDraggedItem(null)
        setDragOverColumn(null)
        setDragOverItemId(null)
        setDragOverPosition(null)
        // setTouchSourceColumnId(null)
        // setTouchSourceIndex(null)
        return
      }

      setColumnLoading(prev => ({ ...prev, [targetColumnId]: true }));

      revertSnapshotRef.current = JSON.parse(JSON.stringify(columns)) as ColumnType[];

      setColumns(prevColumns => {
        const newColumns = JSON.parse(JSON.stringify(prevColumns)) as ColumnType[];
        const sourceCol = newColumns.find(col => col.id === sourceColumnId);
        const targetCol = newColumns.find(col => col.id === targetColumnId);
        if (!sourceCol || !targetCol) return prevColumns;

        const itemIdx = sourceCol.items.findIndex(item => item._id === draggedItem.itemId);
        if (itemIdx === -1) return prevColumns;

        const [movedItem] = sourceCol.items.splice(itemIdx, 1);

        let insertIndex = targetCol.items.length;
        if (dragOverItemId) {
          const targetIdx = targetCol.items.findIndex(item => item._id === dragOverItemId);
          if (targetIdx !== -1) {
            insertIndex = dragOverPosition === "top" ? targetIdx : targetIdx + 1;
          }
        }
        targetCol.items.splice(insertIndex, 0, movedItem);

        return newColumns;
      });

      const targetCol = columns.find(col => col.id === targetColumnId);
      if (!targetCol) {
        setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }));
        return;
      }
      const newStatus = targetCol.title as ItemStatus;

      try {
        await dispatch(updateItemAsync({ id: draggedItem.itemId, payload: { itemStatus: newStatus } })).unwrap();
        await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();
        toast.success('Item status updated!');
      } catch (error: unknown) {
        if (revertSnapshotRef.current) setColumns(revertSnapshotRef.current);
        let errorMessage = 'Failed to update status. Reverted.';
        if (error instanceof Error) errorMessage = error.message;
        toast.error(errorMessage, { autoClose: 3000, position: 'top-right' });
      } finally {
        setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }));
        revertSnapshotRef.current = null;
      }
    }

    // Clean up
    if (touchItem) touchItem.style.opacity = "1"
    if (touchItemClone && document.body.contains(touchItemClone)) {
      document.body.removeChild(touchItemClone)
      setTouchItemClone(null)
    }

    document.querySelectorAll("[data-column-id]").forEach((col) => {
      col.classList.remove("column-drop-target")
    })

    setTouchDragging(false)
    setTouchItem(null)
    setDraggedItem(null)
    setDragOverColumn(null)
    setDragOverItemId(null)
    setDragOverPosition(null)
    // setTouchSourceColumnId(null)
    // setTouchSourceIndex(null)
  }

  return (
    <div className="min-h-screen bg-[#f5f9fc] p-2">
      <style jsx>{dragStyles}</style>
      <div className="mx-auto w-auto">
        <div className="flex flex-col items-center justify-between px-6 md:flex-row md:items-center">
          <h2 className="mb-4 text-xl font-semibold text-[#0a4b7c]">Item Management</h2>
          <div className="shipmentTabsContainer flex gap-1 rounded-full border px-2 py-1 shadow-md">
            {buttons.map(({ type, label }) => (
              <div key={type} className="flex gap-1 pt-1">
                <Button
                  className={`rounded-full px-4 ${activeType === type ? "shipmentTabsButton text-white" : "bg-transparent text-blue-900"
                    } ${type !== "Supplier" ? "border-r" : ""}`}
                  onClick={() => setActiveType(type)}
                >
                  {type === "Material" && <CirclePlus className="mr-2 h-4 w-4" />}
                  {label}
                </Button>
                {type !== "Supplier" && <Image src={tabBorderSvg || "/placeholder.svg"} alt="logo" />}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-2 overflow-hidden border-none">
          <Tabs value={activeType.toLowerCase()} className="w-full">
            <TabsList className="hidden">
              <TabsTrigger value="material">Material</TabsTrigger>
              <TabsTrigger value="attributes">Attributes</TabsTrigger>
              <TabsTrigger value="supplier">Supplier</TabsTrigger>
            </TabsList>
            <TabsContent value="material" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {columns.map((column) => (
                  <div
                    key={column.id}
                    data-column-id={column.id}
                    className={`relative ${dragOverColumn === column.id ? "column-drop-target" : ""}`}
                    onDragOver={(e) => handleDragOver(e, column.id)}
                    onDrop={(e) => handleDrop(e, column.id)}
                  >
                    {columnLoading[column.id] && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-opacity-70 bg-white">
                        <Loader2 className="h-6 w-6 animate-spin text-[#1B2559]" />
                      </div>
                    )}
                    <div className={`ml-2 w-fit rounded-t-[20px] px-4 py-2 font-medium text-white ${column.id === "pending" ? "bg-[#f25c54]" : column.id === "underapproval" ? "bg-[#8a7fde]" : "bg-[#ffc107]"
                      }`}>
                      {column.title} ({column.items.length})
                    </div>
                    {column.items.map((item, index) => (
                      <Card
                        key={item._id}
                        itemData={item}
                        onDoubleClick={() => handleDoubleClick(item._id)}
                        onDragStart={(e) => handleDragStart(e, item._id, column.id, index)}
                        onDragOver={(e) => handleDragOverItem(e, item._id)}
                        onDragLeave={handleDragLeave}
                        onDragEnd={handleDragEnd}
                        onTouchStart={(e) => handleTouchStart(e, item._id, column.id, index)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        isDragging={draggedItem?.itemId === item._id}
                        dragOverItemId={dragOverItemId}
                        dragOverPosition={dragOverPosition}
                        onDelete={() => handleDeleteClick(item)}
                        activeType={activeType}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="attributes" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {columns.map((column) => (
                  <div
                    key={column.id}
                    data-column-id={column.id}
                    className={`relative ${dragOverColumn === column.id ? "column-drop-target" : ""}`}
                    onDragOver={(e) => handleDragOver(e, column.id)}
                    onDrop={(e) => handleDrop(e, column.id)}
                  >
                    {columnLoading[column.id] && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-opacity-70 bg-white">
                        <Loader2 className="h-6 w-6 animate-spin text-[#1B2559]" />
                      </div>
                    )}
                    <div className={`ml-2 w-fit rounded-t-[20px] px-4 py-2 font-medium text-white ${column.id === "pending" ? "bg-[#f25c54]" : column.id === "underapproval" ? "bg-[#8a7fde]" : "bg-[#ffc107]"
                      }`}>
                      {column.title} ({column.items.length})
                    </div>
                    {column.items.map((item, index) => (
                      <Card
                        key={item._id}
                        itemData={item}
                        onDoubleClick={() => handleDoubleClick(item._id)}
                        onDragStart={(e) => handleDragStart(e, item._id, column.id, index)}
                        onDragOver={(e) => handleDragOverItem(e, item._id)}
                        onDragLeave={handleDragLeave}
                        onDragEnd={handleDragEnd}
                        onTouchStart={(e) => handleTouchStart(e, item._id, column.id, index)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        isDragging={draggedItem?.itemId === item._id}
                        dragOverItemId={dragOverItemId}
                        dragOverPosition={dragOverPosition}
                        onDelete={() => handleDeleteClick(item)}
                        activeType={activeType}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="supplier" className="p-0">
              <div className="grid grid-cols-1 gap-6 p-1 md:grid-cols-3 md:p-6">
                {columns.map((column) => (
                  <div
                    key={column.id}
                    data-column-id={column.id}
                    className={`relative ${dragOverColumn === column.id ? "column-drop-target" : ""}`}
                    onDragOver={(e) => handleDragOver(e, column.id)}
                    onDrop={(e) => handleDrop(e, column.id)}
                  >
                    {columnLoading[column.id] && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-opacity-70 bg-white">
                        <Loader2 className="h-6 w-6 animate-spin text-[#1B2559]" />
                      </div>
                    )}
                    <div className={`ml-2 w-fit rounded-t-[20px] px-4 py-2 font-medium text-white ${column.id === "pending" ? "bg-[#f25c54]" : column.id === "underapproval" ? "bg-[#8a7fde]" : "bg-[#ffc107]"
                      }`}>
                      {column.title} ({column.items.length})
                    </div>
                    {column.items.map((item, index) => (
                      <Card
                        key={item._id}
                        itemData={item}
                        onDoubleClick={() => handleDoubleClick(item._id)}
                        onDragStart={(e) => handleDragStart(e, item._id, column.id, index)}
                        onDragOver={(e) => handleDragOverItem(e, item._id)}
                        onDragLeave={handleDragLeave}
                        onDragEnd={handleDragEnd}
                        onTouchStart={(e) => handleTouchStart(e, item._id, column.id, index)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        isDragging={draggedItem?.itemId === item._id}
                        dragOverItemId={dragOverItemId}
                        dragOverPosition={dragOverPosition}
                        onDelete={() => handleDeleteClick(item)}
                        activeType={activeType}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <ItemDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          item={selectedItem}
          onItemUpdate={handleItemUpdate}
        />
      )}

      {/* Delete Confirmation */}
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDelete}
        deleting={deleting}
        title="Confirm Item Deletion"
        description="Are you sure you want to delete this item? This action cannot be undone."
      />
    </div>
  )
}

interface CardProps {
  itemData: Item
  onDoubleClick: () => void
  onDragStart: (e: React.DragEvent) => void
  onDragOver: (e: React.DragEvent) => void
  onDragLeave: () => void
  onDragEnd: () => void
  onTouchStart: (e: React.TouchEvent) => void
  onTouchMove: (e: React.TouchEvent) => void
  onTouchEnd: () => void
  isDragging: boolean
  dragOverItemId: string | null
  dragOverPosition: "top" | "bottom" | null
  onDelete: () => void
  activeType: TransportType
}

function Card({
  itemData,
  onDoubleClick,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDragEnd,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  isDragging,
  dragOverItemId,
  dragOverPosition,
  onDelete,
  activeType,
}: CardProps) {
  const title = `${activeType} Item ${itemData.itemNumber || ''}`;
  const date = itemData.createdAt ? new Date(itemData.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A';
  const status = itemData.status;
  const completionRate = status === 'Completed' ? '100 out of 100 Completed' : '0 out of 100 Completed';  // Simple calculation
  console.log("completionRate:", completionRate);
  const [menuPopoverOpen, setMenuPopoverOpen] = useState(false)
  // const isActive = false;  // Removed as per previous

  const getTypeStyles = () => {
    // Adapt based on type or status
    return "bg-[#EEF1FF] text-[#4B57B9]"
  }

  const getBorderColor = () => {
    switch (itemData.itemStatus.toLowerCase().replace(/\s+/g, '')) {
      case "pending":
        return "border-[#f25c54]"
      case "underapproval":
        return "border-[#8a7fde]"
      case "processed":
        return "border-[#ffc107]"
      default:
        return "border-[#f25c54]"
    }
  }

  const getStatusColor = () => {
    return status === "Completed" ? "productBoardCompletedstatus" : "productBoardNotCompletedstatus";
  }

  const getCompletionColor = () => {
    return itemData.status === "Completed" ? "bg-[#71CD43]" : "bg-[#f25c54]";
  };

  let matneValue = 'N/A';
  let mtartValue = 'N/A';
  let brgewValue = 'N/A';
  let laedaValue = 'N/A';
  let matxlValue = 'N/A';
  let lvormValue = 'N/A';
  let meinsValue = 'N/A';

  if (activeType === "Material" && 'material' in itemData) {
    const mat = (itemData as MaterialItem).material;
    matneValue = mat.MATNR;
    mtartValue = mat.MTART;
    brgewValue = mat.BRGEW.toString();
    laedaValue = mat.LAEDA;
    matxlValue = mat.MATKL;
    lvormValue = mat.LVORM;
    meinsValue = mat.MEINS;
  } else if (activeType === "Attributes" && 'attributes' in itemData) {
    const attr = (itemData as AttributesItem).attributes;
    matneValue = attr.EDI_DC40.value1;
    mtartValue = attr.E1LFA1M.value1;
    brgewValue = attr.E1LFA1M_E1LFB1M.value1;
    laedaValue = attr.E1LFA1M_E1LFM1M.value1;
    matxlValue = attr.E1LFA1M_E1LFASM.value1;
    lvormValue = attr.E1LFA1M_E1LFBKM.value1;
    meinsValue = attr.EDI_DC40.value2;  // Adapt as needed
  } else if (activeType === "Supplier" && 'supplier' in itemData) {
    const sup = (itemData as SupplierItem).supplier;
    matneValue = sup.KUNNR;
    mtartValue = sup.LIFNR;
    brgewValue = sup.KTOKD;
    laedaValue = sup.LAND1;
    matxlValue = sup.NAME1;
    lvormValue = sup.NAME2;
    meinsValue = sup.ORT01;
  }

  return (
    <div
      id={`item-${itemData._id}`}
      className={`border-l-[6px] ${getBorderColor()} draggable-item relative mb-4 cursor-pointer rounded-lg px-2 py-4 transition-all duration-200 md:p-4 bg-white ${isDragging ? "dragging" : ""
        }`}
      draggable
      onDoubleClick={onDoubleClick}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDragEnd={onDragEnd}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Top drop indicator */}
      {dragOverItemId === itemData._id && dragOverPosition === "top" && (
        <div className="absolute left-0 right-0 top-0 z-20 h-2 -translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
      )}

      <div
        className="absolute right-2 top-2 cursor-pointer rounded-full bg-white p-1 shadow-sm"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <MenuPopover
          trigger={
            <Button
              onClick={e => {
                e.stopPropagation()
                setMenuPopoverOpen(!menuPopoverOpen)
              }}
              className="bg-transparent text-blue-950">
              <MoreHorizontal />
            </Button>
          }
          open={menuPopoverOpen}
          onOpenChange={setMenuPopoverOpen}
          onEdit={onDoubleClick}
          onDelete={onDelete}
        />
      </div>

      <div
        className={`mb-2 w-fit rounded-full px-3 py-1 text-xs font-medium ${getTypeStyles()}`}
      >
        {title}
      </div>

      <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className="font-semibold text-gray-700">MATNE</div>
          <div className="text-gray-600">
            {matneValue?.length > 10
              ? matneValue.slice(0, 10) + "..."
              : matneValue}
          </div>

        </div>
        <div>
          <div className="font-semibold text-gray-700">MTART</div>
          <div className="text-gray-600">{mtartValue}</div>
        </div>
        <div>
          <div className="font-semibold text-gray-700">BRGEW</div>
          <div className="text-gray-600">{brgewValue}</div>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className="font-semibold text-gray-700">LAEDA</div>
          <div className="text-gray-600">{laedaValue}</div>
        </div>
        <div>
          <div className="font-semibold text-gray-700">MATXL</div>
          <div className="text-gray-600">{matxlValue}</div>
        </div>
        <div>
          <div className="relative">
            <div className="font-semibold text-gray-700">STATUS</div>
            <div
              className={`rounded-md text-white ${getStatusColor()} inline-flex items-center rounded px-2 py-0.5 text-[10px]`}
            >
              {status}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
        <div>
          <div className="font-semibold text-gray-700">LVORM</div>
          <div className="text-gray-600">{lvormValue}</div>
        </div>
        <div className="col-span-2">
          <div className="font-semibold text-gray-700">MEINS</div>
          <div className="text-gray-600">{meinsValue}</div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t pt-2">
        <div className={`flex ${getCompletionColor()} items-center rounded-full px-2 py-1`}>
          <Avatar className="h-6 w-6 border bg-slate-300">
            <AvatarImage src="https://avatar.iran.liara.run/public/25" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <span className="rounded-full px-1 py-0.5 text-xs text-white md:px-2">{completionRate}</span>
        </div>
        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-1 text-blue-500"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="text-xs font-medium">{date}</span>
        </div>
      </div>

      {/* Bottom drop indicator */}
      {dragOverItemId === itemData._id && dragOverPosition === "bottom" && (
        <div className="absolute bottom-0 left-0 right-0 z-20 h-2 translate-y-1 rounded-full bg-blue-500 shadow-md"></div>
      )}
    </div>
  )
}