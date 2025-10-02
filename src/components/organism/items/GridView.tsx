"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CirclePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef, useMemo } from "react"
import tabBorderSvg from "@/assets/shipment/overview/tabBorder.svg"
import Image from "next/image"
import ItemDetailModal from "./details/ItemDetailModal"  // Replace TaskDetailModal; adjust path if needed
import { useItemFilter } from '@/contexts/ItemFilterContext'  // Add for dynamic items
import { useAppDispatch, useAppSelector } from '@/store/hooks'  // Add for dispatch
import { selectUser } from '@/store/modules/user/selectors'  // Add for user role
import { updateItemAsync, deleteItemAsync, getItemsAsync } from '@/store/modules/items/thunks'  // Add for API calls
import { toast } from 'react-toastify'  // Add for notifications
import DeleteConfirmationDialog from "@/components/organism/dashboard/DeleteConfirmationDialog"  // Add for delete modal
import { MoreHorizontal, Loader2 } from "lucide-react"  // Add MoreHorizontal for popover, Loader2 for loading
import MenuPopover from '../../organism/MenuPopover'  // Add; adjust path to match orders (e.g., '@/components/MenuPopover')
import { Item, ItemStatus, MaterialItem, SupplierItem, AttributesItem } from '@/store/modules/items/types'  // Add Item type; remove CardData/Task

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
  box-shadow: 0 20px 25px -5px rgba(128, 128, 128, 0.3), 0 10px 10px -5px rgba(128, 128, 128, 0.2);
  transform: rotate(5deg);
  opacity: 1 !important;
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

.draggable-order {
  transition: all 0.3s ease;
}
`

export default function ItemGridViewCards() {
  const [activeType, setActiveType] = useState<TransportType>("Material")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const { filteredItems } = useItemFilter();  // Add for dynamic data
  const dispatch = useAppDispatch();  // Add
  const user = useAppSelector(selectUser);  // Add for user role in popover
  const [menuPopoverOpen, setMenuPopoverOpen] = useState(false)

  // Delete states (add)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Item | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Columns for dynamic grouping (add)
  const [columns, setColumns] = useState<ColumnType[]>([]);

  // Drag and drop states (update)
  const [draggedItem, setDraggedItem] = useState<{ itemId: string; columnId: string; index: number } | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)
  const [dragOverItemId, setDragOverItemId] = useState<string | null>(null)
  const [dragOverPosition, setDragOverPosition] = useState<"top" | "bottom" | null>(null)

  // Touch drag states (update card to item)
  const [touchDragging, setTouchDragging] = useState(false)
  const [touchOffset, setTouchOffset] = useState({ x: 0, y: 0 })
  const [touchItem, setTouchItem] = useState<HTMLElement | null>(null)
  const [touchItemClone, setTouchItemClone] = useState<HTMLElement | null>(null)
  // const [touchSourceColumnId, setTouchSourceColumnId] = useState<string | null>(null)
  // const [touchSourceIndex, setTouchSourceIndex] = useState<number | null>(null)
  const touchTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const touchMoveCountRef = useRef<number>(0)

  // Add for API loading and revert
  const [columnLoading, setColumnLoading] = useState<ColumnLoadingState>({});
  const revertSnapshotRef = useRef<ColumnType[] | null>(null);

  const buttons = [
    { type: "Material", label: "Material" },
    { type: "Attributes", label: "Attributes" },
    { type: "Supplier", label: "Supplier" },
  ] as const

  // Column mapping (add)
  const columnMapping = useMemo(() => ({
    pending: "Pending",
    underapproval: "Under Approval",
    processed: "Processed"
  }), []);

  // Group items dynamically (add)
  useEffect(() => {
    const typedItems = filteredItems.filter(item => item.type === activeType);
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
    setColumns(newColumns);
  }, [filteredItems, activeType, columnMapping]);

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
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();  // Refresh list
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

  // Confirm delete with API
  const confirmDelete = async () => {
    if (!itemToDelete?._id) return;
    setDeleting(true);
    try {
      await dispatch(deleteItemAsync(itemToDelete._id)).unwrap();
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();  // Refresh list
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

    // Snapshot for revert
    revertSnapshotRef.current = JSON.parse(JSON.stringify(columns)) as ColumnType[];

    // Optimistic UI update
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

    // Get new status from target column title
    const targetCol = columns.find(col => col.id === targetColumnId);
    if (!targetCol) {
      setColumnLoading(prev => ({ ...prev, [targetColumnId]: false }));
      return;
    }
    const newStatus = targetCol.title as ItemStatus;  // e.g., "Under Approval"

    // API update
    try {
      await dispatch(updateItemAsync({ id: itemId, payload: { itemStatus: newStatus } })).unwrap();
      await dispatch(getItemsAsync({ page: 1, limit: 100 })).unwrap();  // Refresh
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
    const items = document.querySelectorAll(".draggable-item")  // Rename from draggable-card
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

  // Get column configuration
  const getColumnConfig = (columnType: "pending" | "underapproval" | "processed") => {
    switch (columnType) {
      case "pending":
        return {
          title: "Pending",
          headerColor: "itemGridPending",
          borderColor: "border-l-[#FFC7C9]",
        }
      case "underapproval":
        return {
          title: "Under Approval",
          headerColor: "itemGridUnderApproval",
          borderColor: "border-l-[#CECBFF]",
        }
      case "processed":
        return {
          title: "Processed",
          headerColor: "itemGridProcessed",
          borderColor: "border-l-[#F8D699]",
        }
      default:
        return {
          title: "Pending",
          headerColor: "itemGridPending",
          borderColor: "border-l-[#FFC7C9]",
        }
    }
  }

  return (
    <div className="bg-blue-50 rounded-lg p-2 md:p-6 min-h-screen">
      <style jsx>{dragStyles}</style>
      <div className="flex flex-col items-center justify-between px-1 mb-4 md:flex-row md:items-center">
        <h2 className="mb-4 text-xl font-semibold text-[#0a4b7c]">Item Management</h2>

        <div className="shipmentTabsContainer flex gap-1 border px-2 py-1 shadow-md rounded-full">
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column) => {
          const columnConfig = getColumnConfig(column.id as "pending" | "underapproval" | "processed")
          return (
            <div
              key={column.id}
              data-column-id={column.id}
              className={`flex flex-col gap-3 bg-blue-100 rounded-3xl pb-4 relative ${dragOverColumn === column.id ? "column-drop-target" : ""
                }`}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {columnLoading[column.id] && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-blue-50 bg-opacity-70">
                  <Loader2 className="h-6 w-6 animate-spin text-[#1B2559]" />
                </div>
              )}
              <div className={`${columnConfig.headerColor} text-white font-medium py-2 px-5 rounded-t-3xl`}>
                {column.title} ({column.items.length})
              </div>

              {column.items.map((item, itemIndex) => (
                <Card
                  key={item._id}
                  id={`item-${item._id}`}
                  className={`shadow-sm overflow-hidden mx-3 border-l-8 ${columnConfig.borderColor} draggable-item cursor-pointer transition-all duration-200 bg-blue-50 ${draggedItem?.itemId === item._id ? "dragging" : ""
                    }`}
                  draggable
                  onDoubleClick={() => handleDoubleClick(item._id)}
                  onDragStart={(e) => handleDragStart(e, item._id, column.id, itemIndex)}
                  onDragOver={(e) => handleDragOverItem(e, item._id)}
                  onDragLeave={handleDragLeave}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, item._id, column.id, itemIndex)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Top drop indicator */}
                  {dragOverItemId === item._id && dragOverPosition === "top" && (
                    <div className="absolute top-0 left-0 right-0 h-2 bg-blue-500 rounded-full -translate-y-1 z-20 shadow-md"></div>
                  )}

                  <CardContent className="p-4 pt-6 relative">
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <div>
                          {activeType === "Material" && (
                            <>
                              <div className="font-bold text-gray-800">MATNR</div>
                              <div className="text-gray-600">{(item as MaterialItem)?.material?.MATNR}</div>
                            </>
                          )}
                          {activeType === "Attributes" && (
                            <>
                              <div className="font-bold text-gray-800">EDI_DC40 Value1</div>
                              <div className="text-gray-600">{(item as AttributesItem)?.attributes?.EDI_DC40?.value1}</div>
                            </>
                          )}
                          {activeType === "Supplier" && (
                            <>
                              <div className="font-bold text-gray-800">KUNNR</div>
                              <div className="text-gray-600">{(item as SupplierItem)?.supplier?.KUNNR}</div>
                            </>
                          )}
                        </div>
                        <div className="flex items-start gap-2">
                          <button className="bg-[#FFD7FF] px-2 py-1 text-lg leading-none rounded-sm border-2 border-white my-1 text-[#A3AED0]">
                            1
                          </button>
                          <MenuPopover
                            trigger={
                              <Button
                                onClick={e => {
                                  e.stopPropagation()
                                  setMenuPopoverOpen(!menuPopoverOpen)
                                }}
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            }
                            open={menuPopoverOpen}
                            onOpenChange={setMenuPopoverOpen}
                            onEdit={() => { setSelectedItem(item); setIsModalOpen(true); }}
                            onDelete={() => handleDeleteClick(item)}
                            userRole={user?.role}
                            isConditionallyRendered={false}
                          />
                        </div>
                      </div>

                      {/* Add more fields based on type */}
                      {activeType === "Material" && (
                        <>
                          <div className="font-bold text-gray-800">LAEDA</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.LAEDA}</div>
                          <div className="font-bold text-gray-800">LVORM</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.LVORM}</div>
                          <div className="font-bold text-gray-800">MTART</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.MTART}</div>
                          <div className="font-bold text-gray-800">MATKL</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.MATKL}</div>
                          <div className="font-bold text-gray-800">MEINS</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.MEINS}</div>
                          <div className="font-bold text-gray-800">BRGEW</div>
                          <div className="text-gray-600">{(item as MaterialItem)?.material?.BRGEW}</div>
                        </>
                      )}
                      {activeType === "Attributes" && (
                        <>
                          <div className="font-bold text-gray-800">E1LFA1M Value1</div>
                          <div className="text-gray-600">{(item as AttributesItem)?.attributes?.E1LFA1M?.value1}</div>
                          {/* Add more attributes fields as needed */}
                        </>
                      )}
                      {activeType === "Supplier" && (
                        <>
                          <div className="font-bold text-gray-800">LIFNR</div>
                          <div className="text-gray-600">{(item as SupplierItem)?.supplier?.LIFNR}</div>
                          {/* Add more supplier fields as needed */}
                        </>
                      )}

                      <div className="flex justify-between items-center">
                        <div className="font-bold text-gray-800">STATUS</div>
                        <Badge className={`rounded-md text-white ${item.status === "Completed" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}>
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>

                  {/* Bottom drop indicator */}
                  {dragOverItemId === item._id && dragOverPosition === "bottom" && (
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-500 rounded-full translate-y-1 z-20 shadow-md"></div>
                  )}
                </Card>
              ))}
            </div>
          )
        })}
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