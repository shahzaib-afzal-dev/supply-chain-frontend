/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import type React from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import {
  AudioLines,
  // ChevronDown,
  ChevronRight,
  Edit,
  Equal,
  Filter,
  // Flag,
  GripVertical,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  Table2,
  Trash2,
  X
} from 'lucide-react'
import MapImage3 from '@/assets/shipment/MapImage3.png'
import Image from 'next/image'
import { useState } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Label } from '@/components/ui/label'
import HorizrontalLine from '@/assets/supplier/horizontalLine.svg'
// import OneSvg from '@/assets/shipment/overview/carrier/One.svg'
// import MearskSvg from '@/assets/shipment/overview/carrier/Mearsk.svg'
// import CmaSvg from '@/assets/shipment/overview/carrier/Cma.svg'
// import CoscoSvg from '@/assets/shipment/overview/carrier/Cosco.svg'
// import kimSvg from '@/assets/shipment/overview/carrier/kim.svg'
import ImportButton from '../Import'
import ExportButton from '../Export'
import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
import onesvg from '@/assets/productDevelopment/oneDrive.svg'
import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import { Checkbox } from '@/components/ui/checkbox'
import BellNotificationPopover from '../BellNotification'
import { useItemFilter } from '@/contexts/ItemFilterContext'
import { Item } from '@/store/modules/items/types'
import AddItemModal from './AddItemModal'
import { useAppDispatch } from '@/store/hooks'
import { getItemsAsync } from '@/store/modules/items/thunks'

interface ItemManagementHeaderProps {
  onAddItem?: (item: any) => void
}

export default function ItemManagementHeader({
  // onAddItem
}: ItemManagementHeaderProps) {
  const { filterState, updateFilter, clearAdvancedFilters, filteredItems } = useItemFilter();
  const [isColumnPopoverOpen, setIsColumnPopoverOpen] = useState(false)
  const dispatch = useAppDispatch();
  const [columns, setColumns] = useState([
    { id: 'MATNR', name: 'MATNR', visible: true },
    { id: 'LAEDA', name: 'LAEDA', visible: true },
    { id: 'ACTIONS', name: 'ACTIONS', visible: true },
    { id: 'LVORM', name: 'LVORM', visible: true },
    { id: 'MTART', name: 'MTART', visible: true },
    { id: 'MATKL', name: 'MATKL', visible: true }
  ])
  const [newColumnName, setNewColumnName] = useState('')
  const [showAddInput, setShowAddInput] = useState(false)
  // const [isCarrierPopoverOpen, setIsCarrierPopoverOpen] = useState(false)
  // const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  // const [isETAPopoverOpen, setIsETAPopoverOpen] = useState(false)
  // const [isPODPopoverOpen, setIsPODPopoverOpen] = useState(false)
  const [isSharePopoverOpen, setIsSharePopoverOpen] = useState(false)
  const [isMenuPopoverOpen, setIsMenuPopoverOpen] = useState(false)
  const [isFilterPopoverOpen, setIsFilterPopoverOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [activeMaturityFilters, setMaturityFilters] = useState([
  //   { id: 'one', name: OneSvg },
  //   { id: 'mearsk', name: MearskSvg },
  //   { id: 'cma', name: CmaSvg },
  //   { id: 'cosco', name: CoscoSvg },
  //   { id: 'kim', name: kimSvg }
  // ])

  // Form state for adding new items
  // const [newItemForm, setNewItemForm] = useState({
  //   matnr: '',
  //   laeda: '',
  //   lvorm: '',
  //   mtart: '',
  //   matkl: '',
  //   bismt: '',
  //   meins: '',
  //   brgew: ''
  // })

  // Local state for advanced filters in popover (apply only on button click)
  const [localFilters, setLocalFilters] = useState({
    matnr: filterState.matnr,
    laeda: filterState.laeda,
    itemStatus: filterState.itemStatus,
    lvorm: filterState.lvorm,
    mtart: filterState.mtart,
    matkl: filterState.matkl,
  })

  // const removeMaturotyFilter = (filterId: string) => {
  //   setMaturityFilters(
  //     activeMaturityFilters.filter(filter => filter.id !== filterId)
  //   )
  // }

  // const clearAllMaturityFilters = () => {
  //   setMaturityFilters([])
  // }

  const advancedKeys = ['matnr', 'laeda', 'itemStatus', 'lvorm', 'mtart', 'matkl']

  const activeAdvancedFilters = advancedKeys
    .filter(k => filterState[k as keyof typeof filterState])
    .map(k => ({ id: k.toUpperCase(), name: `${k.toUpperCase()}: ${filterState[k as keyof typeof filterState]}` }))

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(
      columns.map(col =>
        col.id === columnId ? { ...col, visible: !col.visible } : col
      )
    )
  }

  const addNewColumn = () => {
    if (newColumnName.trim()) {
      const newColumn = {
        id: newColumnName.toLowerCase().replace(/\s+/g, '-'),
        name: newColumnName,
        visible: true
      }
      setColumns([...columns, newColumn])
      setNewColumnName('')
      setShowAddInput(false)
    }
  }

  const removeColumn = (columnId: string) => {
    setColumns(columns.filter(col => col.id !== columnId))
  }

  const removeFilter = (filterId: string) => {
    updateFilter(filterId.toLowerCase() as keyof typeof filterState, '')
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilter('searchKeyword', e.target.value);
  }

  // const handleAddItem = () => {
  //   if (onAddItem && newItemForm.matnr && newItemForm.laeda) {
  //     const newItem = {
  //       id: `item-${Date.now()}`,
  //       title: `${newItemForm.matnr} Production`,
  //       date: new Date()
  //         .toLocaleDateString('en-GB', {
  //           day: '2-digit',
  //           month: 'short',
  //           year: 'numeric'
  //         })
  //         .replace(/ /g, ' ')
  //         .toUpperCase(),
  //       status: 'Not Completed',
  //       statusColor: 'bg-[#71CD43]',
  //       avatar: '/placeholder.svg?height=40&width=40',
  //       column: 'pending' as const,
  //       isActive: false,
  //       matnr: newItemForm.matnr,
  //       mtart: newItemForm.mtart,
  //       brgew: newItemForm.brgew,
  //       laeda: newItemForm.laeda,
  //       matkl: newItemForm.matkl,
  //       lvorm: newItemForm.lvorm,
  //       meins: newItemForm.meins,
  //       completionRate: '0 out of 100 Completed'
  //     }

  //     onAddItem(newItem)

  //     // Reset form
  //     setNewItemForm({
  //       matnr: '',
  //       laeda: '',
  //       lvorm: '',
  //       mtart: '',
  //       matkl: '',
  //       bismt: '',
  //       meins: '',
  //       brgew: ''
  //     })
  //     setIsPopoverOpen(false)
  //   }
  // }

  // const handleFormChange = (field: string, value: string) => {
  //   setNewItemForm(prev => ({ ...prev, [field]: value }))
  // }

  // Apply advanced filters from local state to context
  const applyAdvancedFilters = () => {
    Object.entries(localFilters).forEach(([key, value]) => {
      updateFilter(key as keyof typeof filterState, value)
    })
    setIsFilterPopoverOpen(false)
  }

  // Clear advanced filters (local and context)
  const handleClearAdvancedFilters = () => {
    const emptyFilters: {
      matnr: string;
      laeda: string;
      itemStatus: "" | "Pending" | "Under Approval" | "Processed";
      lvorm: string;
      mtart: string;
      matkl: string;
    } = {
      matnr: '',
      laeda: '',
      itemStatus: '',
      lvorm: '',
      mtart: '',
      matkl: '',
    }
    setLocalFilters(emptyFilters)
    clearAdvancedFilters()
    setIsFilterPopoverOpen(false)
  }

  // Update local filters
  const updateLocalFilter = (key: keyof typeof localFilters, value: string) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }))
  }

  // Define headers for export (based on MaterialItem fields, using dot notation for nested; assume ExportButton handles it)
  // In ItemManagementHeader.tsx, replace the itemHeaders array:
  // In ItemManagementHeader.tsx, replace the itemHeaders array:
  const itemHeaders: Array<{ key: string; label: string }> = [
    { key: 'itemNumber', label: 'Item Number' },
    { key: 'itemStatus', label: 'Item Status' },
    { key: 'type', label: 'Type' },
    { key: 'createdAt', label: 'Created At' },
    { key: 'status', label: 'Status' },
    { key: '_id', label: 'ID' },
    { key: 'column', label: 'Column' },
    // Material fields
    { key: 'MATNR', label: 'MATNR' },
    { key: 'LAEDA', label: 'LAEDA' },
    { key: 'LVORM', label: 'LVORM' },
    { key: 'MTART', label: 'MTART' },
    { key: 'MATKL', label: 'MATKL' },
    { key: 'BISMT', label: 'BISMT' },
    { key: 'MEINS', label: 'MEINS' },
    { key: 'BRGEW', label: 'BRGEW' },
    { key: 'NTGEW', label: 'NTGEW' },
    { key: 'GEWEI', label: 'GEWEI' },
    { key: 'VOLUM', label: 'VOLUM' },
    { key: 'VOLEH', label: 'VOLEH' },
    { key: 'GROES', label: 'GROES' },
    { key: 'EAN11', label: 'EAN11' },
    { key: 'XCHPF', label: 'XCHPF' },
    { key: 'LAENG', label: 'LAENG' },
    { key: 'BREIT', label: 'BREIT' },
    { key: 'HOEHE', label: 'HOEHE' },
    { key: 'MEABM', label: 'MEABM' },
    { key: 'MSTAE', label: 'MSTAE' },
    { key: 'MSTAV', label: 'MSTAV' },
    { key: 'MSTDE', label: 'MSTDE' },
    { key: 'MSTDV', label: 'MSTDV' },
    { key: 'PROD_ID', label: 'PROD_ID' },
    { key: 'SYS_ACTIVE', label: 'SYS_ACTIVE' },
    { key: 'SYS_USER', label: 'SYS_USER' },
    { key: 'SYS_HANDLER', label: 'SYS_HANDLER' },
    { key: 'SYS_DTINS', label: 'SYS_DTINS' },
    { key: 'SYS_DTUPD', label: 'SYS_DTUPD' },
    // Supplier fields
    { key: 'KUNNR', label: 'KUNNR' },
    { key: 'LIFNR', label: 'LIFNR' },
    { key: 'KTOKD', label: 'KTOKD' },
    { key: 'LAND1', label: 'LAND1' },
    { key: 'NAME1', label: 'NAME1' },
    { key: 'NAME2', label: 'NAME2' },
    { key: 'ORT01', label: 'ORT01' },
    { key: 'PSTLZ', label: 'PSTLZ' },
    { key: 'REGIO', label: 'REGIO' },
    { key: 'STRAS', label: 'STRAS' },
    { key: 'STCEG', label: 'STCEG' },
    { key: 'STKZN', label: 'STKZN' },
    { key: 'AUFSD', label: 'AUFSD' },
    { key: 'LIFSD', label: 'LIFSD' },
    { key: 'TELF1', label: 'TELF1' },
    { key: 'TELF2', label: 'TELF2' },
    // Attributes fields
    { key: 'EDI_DC40_value1', label: 'EDI_DC40 Value 1' },
    { key: 'EDI_DC40_value2', label: 'EDI_DC40 Value 2' },
    { key: 'EDI_DC40_value3', label: 'EDI_DC40 Value 3' },
    { key: 'E1LFA1M_value1', label: 'E1LFA1M Value 1' },
    { key: 'E1LFA1M_value2', label: 'E1LFA1M Value 2' },
    { key: 'E1LFA1M_value3', label: 'E1LFA1M Value 3' },
    { key: 'E1LFA1M_E1LFB1M_value1', label: 'E1LFA1M_E1LFB1M Value 1' },
    { key: 'E1LFA1M_E1LFB1M_value2', label: 'E1LFA1M_E1LFB1M Value 2' },
    { key: 'E1LFA1M_E1LFB1M_value3', label: 'E1LFA1M_E1LFB1M Value 3' },
    { key: 'E1LFA1M_E1LFM1M_value1', label: 'E1LFA1M_E1LFM1M Value 1' },
    { key: 'E1LFA1M_E1LFM1M_value2', label: 'E1LFA1M_E1LFM1M Value 2' },
    { key: 'E1LFA1M_E1LFM1M_value3', label: 'E1LFA1M_E1LFM1M Value 3' },
    { key: 'E1LFA1M_E1LFASM_value1', label: 'E1LFA1M_E1LFASM Value 1' },
    { key: 'E1LFA1M_E1LFASM_value2', label: 'E1LFA1M_E1LFASM Value 2' },
    { key: 'E1LFA1M_E1LFASM_value3', label: 'E1LFA1M_E1LFASM Value 3' },
    { key: 'E1LFA1M_E1LFBKM_value1', label: 'E1LFA1M_E1LFBKM Value 1' },
    { key: 'E1LFA1M_E1LFBKM_value2', label: 'E1LFA1M_E1LFBKM Value 2' },
    { key: 'E1LFA1M_E1LFBKM_value3', label: 'E1LFA1M_E1LFBKM Value 3' },
  ];


  // Add this function above the return statement in ItemManagementHeader.tsx
  // In ItemManagementHeader.tsx, replace the flattenItemsForExport function:
  const flattenItemsForExport = (items: Item[]): any[] => {
    return items.map(item => {
      const flattened: any = {
        ...item,
        // Ensure common fields are included
        itemNumber: item.itemNumber || '',
        itemStatus: item.itemStatus || '',
        type: item.type || '',
        createdAt: item.createdAt || '',
        status: item.status || '',
        _id: item._id || '',
        column: item.column || '',
      };

      // Material fields
      if ('material' in item) {
        flattened.MATNR = item.material.MATNR || '';
        flattened.LAEDA = item.material.LAEDA || '';
        flattened.LVORM = item.material.LVORM || '';
        flattened.MTART = item.material.MTART || '';
        flattened.MATKL = item.material.MATKL || '';
        flattened.BISMT = item.material.BISMT || '';
        flattened.MEINS = item.material.MEINS || '';
        flattened.BRGEW = item.material.BRGEW || '';
        flattened.NTGEW = item.material.NTGEW || '';
        flattened.GEWEI = item.material.GEWEI || '';
        flattened.VOLUM = item.material.VOLUM || '';
        flattened.VOLEH = item.material.VOLEH || '';
        flattened.GROES = item.material.GROES || '';
        flattened.EAN11 = item.material.EAN11 || '';
        flattened.XCHPF = item.material.XCHPF || '';
        flattened.LAENG = item.material.LAENG || '';
        flattened.BREIT = item.material.BREIT || '';
        flattened.HOEHE = item.material.HOEHE || '';
        flattened.MEABM = item.material.MEABM || '';
        flattened.MSTAE = item.material.MSTAE || '';
        flattened.MSTAV = item.material.MSTAV || '';
        flattened.MSTDE = item.material.MSTDE || '';
        flattened.MSTDV = item.material.MSTDV || '';
        flattened.PROD_ID = item.material.PROD_ID || '';
        flattened.SYS_ACTIVE = item.SYS_ACTIVE || '';
        flattened.SYS_USER = item.SYS_USER || '';
        flattened.SYS_HANDLER = item.SYS_HANDLER || '';
        flattened.SYS_DTINS = item.SYS_DTINS || '';
        flattened.SYS_DTUPD = item.SYS_DTUPD || '';
      } else {
        // Ensure Material fields are empty for non-Material items
        flattened.MATNR = '';
        flattened.LAEDA = '';
        flattened.LVORM = '';
        flattened.MTART = '';
        flattened.MATKL = '';
        flattened.BISMT = '';
        flattened.MEINS = '';
        flattened.BRGEW = '';
        flattened.NTGEW = '';
        flattened.GEWEI = '';
        flattened.VOLUM = '';
        flattened.VOLEH = '';
        flattened.GROES = '';
        flattened.EAN11 = '';
        flattened.XCHPF = '';
        flattened.LAENG = '';
        flattened.BREIT = '';
        flattened.HOEHE = '';
        flattened.MEABM = '';
        flattened.MSTAE = '';
        flattened.MSTAV = '';
        flattened.MSTDE = '';
        flattened.MSTDV = '';
        flattened.PROD_ID = '';
      }

      // Supplier fields
      if ('supplier' in item) {
        flattened.KUNNR = item.supplier.KUNNR || '';
        flattened.LIFNR = item.supplier.LIFNR || '';
        flattened.KTOKD = item.supplier.KTOKD || '';
        flattened.LAND1 = item.supplier.LAND1 || '';
        flattened.NAME1 = item.supplier.NAME1 || '';
        flattened.NAME2 = item.supplier.NAME2 || '';
        flattened.ORT01 = item.supplier.ORT01 || '';
        flattened.PSTLZ = item.supplier.PSTLZ || '';
        flattened.REGIO = item.supplier.REGIO || '';
        flattened.STRAS = item.supplier.STRAS || '';
        flattened.STCEG = item.supplier.STCEG || '';
        flattened.STKZN = item.supplier.STKZN || '';
        flattened.AUFSD = item.supplier.AUFSD || '';
        flattened.LIFSD = item.supplier.LIFSD || '';
        flattened.TELF1 = item.supplier.TELF1 || '';
        flattened.TELF2 = item.supplier.TELF2 || '';
      } else {
        // Ensure Supplier fields are empty for non-Supplier items
        flattened.KUNNR = '';
        flattened.LIFNR = '';
        flattened.KTOKD = '';
        flattened.LAND1 = '';
        flattened.NAME1 = '';
        flattened.NAME2 = '';
        flattened.ORT01 = '';
        flattened.PSTLZ = '';
        flattened.REGIO = '';
        flattened.STRAS = '';
        flattened.STCEG = '';
        flattened.STKZN = '';
        flattened.AUFSD = '';
        flattened.LIFSD = '';
        flattened.TELF1 = '';
        flattened.TELF2 = '';
      }

      // Attributes fields
      if ('attributes' in item) {
        flattened.EDI_DC40_value1 = item.attributes.EDI_DC40.value1 || '';
        flattened.EDI_DC40_value2 = item.attributes.EDI_DC40.value2 || '';
        flattened.EDI_DC40_value3 = item.attributes.EDI_DC40.value3 || '';
        flattened.E1LFA1M_value1 = item.attributes.E1LFA1M.value1 || '';
        flattened.E1LFA1M_value2 = item.attributes.E1LFA1M.value2 || '';
        flattened.E1LFA1M_value3 = item.attributes.E1LFA1M.value3 || '';
        flattened.E1LFA1M_E1LFB1M_value1 = item.attributes.E1LFA1M_E1LFB1M.value1 || '';
        flattened.E1LFA1M_E1LFB1M_value2 = item.attributes.E1LFA1M_E1LFB1M.value2 || '';
        flattened.E1LFA1M_E1LFB1M_value3 = item.attributes.E1LFA1M_E1LFB1M.value3 || '';
        flattened.E1LFA1M_E1LFM1M_value1 = item.attributes.E1LFA1M_E1LFM1M.value1 || '';
        flattened.E1LFA1M_E1LFM1M_value2 = item.attributes.E1LFA1M_E1LFM1M.value2 || '';
        // flattened.E1LFA1M_E1LFM1M_value3 = item.attributes.E1LFA1M_E1LFM1M.value3 || '';
        flattened.E1LFA1M_E1LFASM_value1 = item.attributes.E1LFA1M_E1LFASM.value1 || '';
        flattened.E1LFA1M_E1LFASM_value2 = item.attributes.E1LFA1M_E1LFASM.value2 || '';
        flattened.E1LFA1M_E1LFASM_value3 = item.attributes.E1LFA1M_E1LFASM.value3 || '';
        flattened.E1LFA1M_E1LFBKM_value1 = item.attributes.E1LFA1M_E1LFBKM.value1 || '';
        flattened.E1LFA1M_E1LFBKM_value2 = item.attributes.E1LFA1M_E1LFBKM.value2 || '';
        flattened.E1LFA1M_E1LFBKM_value3 = item.attributes.E1LFA1M_E1LFBKM.value3 || '';
      } else {
        // Ensure Attributes fields are empty for non-Attributes items
        flattened.EDI_DC40_value1 = '';
        flattened.EDI_DC40_value2 = '';
        flattened.EDI_DC40_value3 = '';
        flattened.E1LFA1M_value1 = '';
        flattened.E1LFA1M_value2 = '';
        flattened.E1LFA1M_value3 = '';
        flattened.E1LFA1M_E1LFB1M_value1 = '';
        flattened.E1LFA1M_E1LFB1M_value2 = '';
        flattened.E1LFA1M_E1LFB1M_value3 = '';
        flattened.E1LFA1M_E1LFM1M_value1 = '';
        flattened.E1LFA1M_E1LFM1M_value2 = '';
        flattened.E1LFA1M_E1LFM1M_value3 = '';
        flattened.E1LFA1M_E1LFASM_value1 = '';
        flattened.E1LFA1M_E1LFASM_value2 = '';
        flattened.E1LFA1M_E1LFASM_value3 = '';
        flattened.E1LFA1M_E1LFBKM_value1 = '';
        flattened.E1LFA1M_E1LFBKM_value2 = '';
        flattened.E1LFA1M_E1LFBKM_value3 = '';
      }

      return flattened;
    });
  };
  // const applyFilters = () => {
  //   setIsCarrierPopoverOpen(false)
  //   setIsETAPopoverOpen(false)
  //   setIsPODPopoverOpen(false)
  // }

  return (
    <div>
      <Image
        src={MapImage3}
        alt='Map'
        width={1200}
        height={600}
        quality={75}
        priority
        placeholder="blur"
        blurDataURL="/placeholder.svg"
        className='w-full rounded-3xl'
      />
      <div className='sideBar mt-4 space-y-4 rounded-xl p-3 sm:p-4 lg:p-5'>
        <header className='element flex flex-col gap-3 overflow-scroll sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-2'>
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Button
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
              >
                <AudioLines className='h-4 w-4 flex-shrink-0 text-muted-foreground' />
                <span className='truncate'>Item - Dashboard</span>
              </Button>
              <div className='relative w-full sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[150px]'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                <input
                  className='h-10 w-full rounded-3xl bg-white p-2 pl-9 pr-4 text-sm'
                  placeholder='Search by keyword'
                  type='search'
                  value={filterState.searchKeyword}
                  onChange={handleSearchChange}
                />
              </div>
            </div>
          </div>
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:ml-auto sm:flex-shrink-0 min-[640px]:flex-row'>
            <div className='flex gap-2 overflow-x-auto'>
              <div className='h-10 w-10 flex-shrink-0'>
                <BellNotificationPopover />
              </div>
              <Select defaultValue='100'>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[120px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='50'>50 Per Page</SelectItem>
                  <SelectItem value='100'>100 Per Page</SelectItem>
                  <SelectItem value='200'>200 Per Page</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue='1'>
                <SelectTrigger className='h-10 w-full bg-white text-sm font-medium sm:flex-shrink sm:flex-grow-0 min-[640px]:w-[100px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='1'>1 Page</SelectItem>
                  <SelectItem value='2'>2 Page</SelectItem>
                  <SelectItem value='3'>3 Page</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='flex gap-2 overflow-x-auto'>
              <Popover open={isFilterPopoverOpen} onOpenChange={setIsFilterPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Filter className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Filter</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[500px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Advanced Filters</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-600'
                      >
                        + Add More Filters
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      {/* Filter By MATNR */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select MATNR
                        </Label>
                        <Select
                          value={localFilters.matnr}
                          onValueChange={value => updateLocalFilter('matnr', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='000000000538E'>
                              000000000538E
                            </SelectItem>
                            <SelectItem value='000000000539E'>
                              000000000539E
                            </SelectItem>
                            <SelectItem value='000000000540E'>
                              000000000540E
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By LAEDA */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select LAEDA
                        </Label>
                        <Select
                          value={localFilters.laeda}
                          onValueChange={value => updateLocalFilter('laeda', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='10/09/2024'>
                              10/09/2024
                            </SelectItem>
                            <SelectItem value='11/09/2024'>
                              11/09/2024
                            </SelectItem>
                            <SelectItem value='12/09/2024'>
                              12/09/2024
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By Item Status (replaced ACTIONS) */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Item Status
                        </Label>
                        <Select
                          value={localFilters.itemStatus}
                          onValueChange={value => updateLocalFilter('itemStatus', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='Pending'>Pending</SelectItem>
                            <SelectItem value='Under Approval'>Under Approval</SelectItem>
                            <SelectItem value='Processed'>Processed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Filter By LVORM */}
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select LVORM
                        </Label>
                        <Select
                          value={localFilters.lvorm}
                          onValueChange={value => updateLocalFilter('lvorm', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='FMAA'>FMAA</SelectItem>
                            <SelectItem value='FMAB'>FMAB</SelectItem>
                            <SelectItem value='FMAC'>FMAC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select MTART
                        </Label>
                        <Select
                          value={localFilters.mtart}
                          onValueChange={value => updateLocalFilter('mtart', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='ZCHAD4'>ZCHAD4</SelectItem>
                            <SelectItem value='ZCHAD5'>ZCHAD5</SelectItem>
                            <SelectItem value='ZCHAD6'>ZCHAD6</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select MATKL
                        </Label>
                        <Select
                          value={localFilters.matkl}
                          onValueChange={value => updateLocalFilter('matkl', value)}
                        >
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='ZCHAD4'>ZCHAD4</SelectItem>
                            <SelectItem value='ZCHAD5'>ZCHAD5</SelectItem>
                            <SelectItem value='ZCHAD6'>ZCHAD6</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {/* Active Filters (based on current filterState, not local) */}
                      {activeAdvancedFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mb-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeAdvancedFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>{filter.name}</span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() => removeFilter(filter.id)}
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      {/* Action Buttons */}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={handleClearAdvancedFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button className='sideBar rounded-lg px-6 py-2 text-white' onClick={applyAdvancedFilters}>
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isSharePopoverOpen}
                onOpenChange={setIsSharePopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-full gap-2 bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[80px]'
                  >
                    <Share2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Share</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Share Drive Links</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsSharePopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select Drive
                        </Label>
                        <Select defaultValue='google'>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className=''>
                            <SelectItem value='google'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={googlesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Google Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='one'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={onesvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                One Drive
                              </div>
                            </SelectItem>
                            <SelectItem value='drop'>
                              <div className='flex items-center gap-2'>
                                <Image
                                  src={dropboxsvg || '/placeholder.svg'}
                                  alt=''
                                  className='h-4 w-4'
                                />
                                Dropbox
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-end gap-2 pt-2'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsSharePopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isMenuPopoverOpen}
                onOpenChange={setIsMenuPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='h-10 w-10 flex-shrink-0 bg-white'
                  >
                    <MoreHorizontal className='h-4 w-4' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='end'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Customize</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsMenuPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          TITLE
                        </Label>
                        <input
                          className='w-full rounded-lg bg-gray-100 p-2 pl-4'
                          placeholder='My Reminders'
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW TAB
                        </Label>
                        {[
                          'By Events',
                          'With Dates',
                          'Assigned by Me',
                          'By Type',
                          'By Location',
                          'By Name',
                          'By Status'
                        ].map((val, index) => (
                          <div key={index} className='flex items-center gap-2'>
                            <Equal className='h-4 w-4' />
                            <Checkbox className='h-4 w-4' title='By Events' />
                            <Label className='text-sm'>{val}</Label>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY REFERENCES
                        </Label>
                        {['By Material', 'By Attributes', 'By Supplier'].map(
                          (val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-bold'>
                          SHOW BY Columns
                        </Label>
                        {['By MATNR', 'By LAEDA', 'By ACTIONS', 'By LVORM'].map(
                          (val, index) => (
                            <div
                              key={index}
                              className='flex items-center gap-2'
                            >
                              <Equal className='h-4 w-4' />
                              <Checkbox className='h-4 w-4' title='By Events' />
                              <Label className='text-sm'>{val}</Label>
                            </div>
                          )
                        )}
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-end pt-0'>
                        <Button
                          className='sideBar w-full rounded-full px-4 py-2 text-white'
                          onClick={() => setIsMenuPopoverOpen(false)}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </header>
        {/* Toolbar */}
        <div className='element flex flex-col gap-2 overflow-scroll sm:flex-row sm:items-center sm:justify-between'>
          <div className='min-[640px]:scrollable-non-mobile flex flex-col gap-2 sm:flex-1 min-[640px]:flex-row'>
            <div className='flex flex-col gap-2 min-[640px]:flex-row min-[640px]:gap-2'>
              <Popover
                open={isColumnPopoverOpen}
                onOpenChange={setIsColumnPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <Table2 className='h-4 w-4 flex-shrink-0' />
                    <span className='truncate'>Select Columns</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53]'
                  align='start'
                >
                  <div className='p-4'>
                    <div className='mb-4 flex items-center justify-between'>
                      <h3 className='font-semibold'>Displayed columns</h3>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='h-6 w-6 rounded-full'
                        onClick={() => setIsColumnPopoverOpen(false)}
                      >
                        <X className='h-4 w-4 text-[#012F53]' />
                      </Button>
                    </div>
                    <div className='space-y-2'>
                      {columns.map(column => (
                        <div key={column.id}>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mb-1 h-1 w-full text-gray-800'
                          />
                          <div
                            className='flex cursor-pointer items-center space-x-3 rounded bg-white p-1'
                            onClick={() => toggleColumnVisibility(column.id)}
                          >
                            <GripVertical className='h-4 w-4' />
                            <Label
                              className={`flex-1 cursor-pointer text-sm font-medium ${column.visible
                                ? 'text-[#012F53]'
                                : 'text-gray-500'
                                }`}
                            >
                              {column.name}
                            </Label>
                            <Button
                              variant='ghost'
                              size='icon'
                              className='h-6 w-6 hover:bg-red-100'
                              onClick={e => {
                                e.stopPropagation()
                                removeColumn(column.id)
                              }}
                            >
                              <X className='h-3 w-3 text-[#012F53]' />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <div className='pt-2'>
                        {showAddInput ? (
                          <div className='flex gap-3'>
                            <input
                              value={newColumnName}
                              onChange={e => setNewColumnName(e.target.value)}
                              placeholder='Enter column name'
                              className='rounded-md bg-white px-2 text-sm'
                            />
                            <Button
                              size='sm'
                              onClick={addNewColumn}
                              disabled={!newColumnName.trim()}
                            >
                              <Plus className='h-3 w-3' />
                            </Button>
                            <Button
                              size='sm'
                              variant='outline'
                              onClick={() => {
                                setShowAddInput(false)
                                setNewColumnName('')
                              }}
                            >
                              <X className='h-3 w-3' />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant='outline'
                            className='flex h-10 w-full items-center justify-between rounded-lg border-blue-200 bg-[#FFFFFF24] px-4 text-[#012F53] shadow-sm hover:shadow-lg'
                            onClick={() => setShowAddInput(true)}
                          >
                            <div className='flex items-center gap-2'>
                              <Plus className='h-4 w-4' />
                              <span>Add column</span>
                            </div>
                            <ChevronRight className='h-4 w-4' />
                          </Button>
                        )}
                      </div>
                      <div className='flex justify-end gap-1 pt-6'>
                        <Button
                          size='sm'
                          className='rounded-full border-gray-300 bg-white px-6 py-2 text-gray-700 hover:shadow-none'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size='sm'
                          className='rounded-full bg-blue-950 px-6 py-2 text-white hover:bg-blue-950'
                          onClick={() => setIsColumnPopoverOpen(false)}
                        >
                          Apply Filter
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Button
                onClick={() => { setIsModalOpen(true); }}
                variant='outline'
                className='flex h-10 w-full items-center justify-start gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
              >
                <Edit className='h-4 w-4 flex-shrink-0' />
                <span className='truncate'>Add Item</span>
              </Button>
              {/* <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup h-fit w-80 overflow-y-auto p-0 text-[#012F53] md:h-[600px] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Add Items</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPopoverOpen(false)}
                      >
                        <X className='h-4 w-4' />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          MATNR
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter MATNR'
                          value={newItemForm.matnr}
                          onChange={e =>
                            handleFormChange('matnr', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          LAEDA
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter LAEDA'
                          value={newItemForm.laeda}
                          onChange={e =>
                            handleFormChange('laeda', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          LVORM
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter LVORM'
                          value={newItemForm.lvorm}
                          onChange={e =>
                            handleFormChange('lvorm', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          MTART
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter MTART'
                          value={newItemForm.mtart}
                          onChange={e =>
                            handleFormChange('mtart', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          MATKL
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter MATKL'
                          value={newItemForm.matkl}
                          onChange={e =>
                            handleFormChange('matkl', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          BISMT
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BISMT'
                          value={newItemForm.bismt}
                          onChange={e =>
                            handleFormChange('bismt', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          MEINS
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter MEINS'
                          value={newItemForm.meins}
                          onChange={e =>
                            handleFormChange('meins', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          BRGEW
                        </Label>
                        <input
                          className='w-full rounded-lg bg-white p-2 pl-4'
                          placeholder='Enter BRGEW'
                          value={newItemForm.brgew}
                          onChange={e =>
                            handleFormChange('brgew', e.target.value)
                          }
                        />
                      </div>
                      <Image
                        src={HorizrontalLine || '/placeholder.svg'}
                        alt=''
                        className='h-1 w-full text-gray-800'
                      />
                      <div className='flex items-center justify-between pt-0'>
                        <Button
                          className='sideBar w-full rounded-lg px-6 py-2 text-white'
                          onClick={handleAddItem}
                          disabled={!newItemForm.matnr || !newItemForm.laeda}
                        >
                          Save & Continue
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover> */}
              {/* commented area section */}
              {/* <Popover
                open={isCarrierPopoverOpen}
                onOpenChange={setIsCarrierPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[140px]'
                  >
                    <span className='truncate'>Filter By Carrier</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter By Carrier</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsCarrierPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div>
                        <Label className='mb-2 block text-sm font-medium'>
                          Select CARRIER
                        </Label>
                        <Select>
                          <SelectTrigger className='rounded-lg bg-white'>
                            <SelectValue placeholder='Select' />
                          </SelectTrigger>
                          <SelectContent className=''>
                            {activeMaturityFilters.map((item, index) => (
                              <SelectItem key={index} value={item.id}>
                                <Image
                                  src={item.name || '/placeholder.svg'}
                                  alt='img'
                                />
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mb-4 h-1 w-full text-gray-800'
                          />
                          <Label className='mb-3 block text-sm font-medium'>
                            Active Filters
                          </Label>
                          <div className='flex flex-wrap gap-2'>
                            {activeMaturityFilters.map(filter => (
                              <div
                                key={filter.id}
                                className='flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700'
                              >
                                <span>
                                  <Image
                                    src={filter.name || '/placeholder.svg'}
                                    alt=''
                                  />
                                </span>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  className='h-4 w-4 rounded-full hover:bg-blue-200'
                                  onClick={() =>
                                    removeMaturotyFilter(filter.id)
                                  }
                                >
                                  <X className='h-3 w-3' />
                                </Button>
                              </div>
                            ))}
                          </div>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isETAPopoverOpen}
                onOpenChange={setIsETAPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by ETA</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter by ETA</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsETAPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='us'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='us'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                              <SelectItem value='ch'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  United Kingdom
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Popover
                open={isPODPopoverOpen}
                onOpenChange={setIsPODPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant='outline'
                    className='flex h-10 w-full items-center justify-between gap-2 bg-white text-sm font-medium hover:bg-gray-50 sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[120px]'
                  >
                    <span className='truncate'>Filter by POD</span>
                    <ChevronDown className='h-4 w-4 flex-shrink-0' />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-96'
                  align='center'
                >
                  <div className='p-4'>
                    <div className='mb-6 flex items-center justify-between'>
                      <h3 className='font-semibold'>Filter by POD</h3>
                      <Button
                        variant='link'
                        className='h-auto p-0 text-sm text-blue-950'
                        onClick={() => setIsPODPopoverOpen(false)}
                      >
                        <X />
                      </Button>
                    </div>
                    <div className='space-y-4'>
                      <div className='flex flex-col gap-4 min-[640px]:flex-row min-[640px]:justify-between'>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Sender
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='us'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className='flex-1'>
                          <Label className='mb-2 block text-sm font-medium'>
                            Recipient
                          </Label>
                          <Select defaultValue='us'>
                            <SelectTrigger className='rounded-lg bg-white'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className=''>
                              <SelectItem value='us'>
                                <div className='flex items-center gap-2'>
                                  NL, Rotterdam
                                </div>
                              </SelectItem>
                              <SelectItem value='ch'>
                                <div className='flex items-center gap-2'>
                                  DE, Frankfurt
                                </div>
                              </SelectItem>
                              <SelectItem value='uk'>
                                <div className='flex items-center gap-2'>
                                  United Kingdom
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {activeMaturityFilters.length > 0 && (
                        <div className='border-t border-gray-300 pt-1'>
                          <Image
                            src={HorizrontalLine || '/placeholder.svg'}
                            alt=''
                            className='mt-4 h-1 w-full text-gray-800'
                          />
                        </div>
                      )}
                      <div className='flex items-center justify-between pt-6'>
                        <Button
                          variant='link'
                          className='flex h-auto items-center gap-1 p-0 text-sm text-red-600'
                          onClick={clearAllMaturityFilters}
                        >
                          <Trash2 className='h-4 w-4' />
                          Clear All Filters
                        </Button>
                        <Button
                          className='sideBar rounded-lg px-6 py-2 text-white'
                          onClick={applyFilters}
                        >
                          Apply Filters
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
              <Select defaultValue='us'>
                <SelectTrigger className='h-10 w-full rounded-3xl bg-white sm:flex-shrink sm:flex-grow-0 min-[640px]:w-auto min-[640px]:min-w-[130px]'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='productdevelopmentpopup'>
                  <SelectItem value='us'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United State
                    </div>
                  </SelectItem>
                  <SelectItem value='ch'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      China
                    </div>
                  </SelectItem>
                  <SelectItem value='ca'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      Canada
                    </div>
                  </SelectItem>
                  <SelectItem value='gr'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      Germany
                    </div>
                  </SelectItem>
                  <SelectItem value='uk'>
                    <div className='flex items-center gap-2'>
                      <Flag className='h-3 w-4 fill-current' />
                      United Kingdom
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select> */}
            </div>
            <div className='flex items-center gap-2 overflow-x-auto sm:ml-auto sm:flex-shrink-0'>
              <ImportButton />
              <ExportButton<Item>

                data={flattenItemsForExport(filteredItems || [])}
                headers={itemHeaders as Array<{ key: "status" | "_id" | "createdAt" | "type" | "itemNumber" | "itemStatus" | "column"; label: string }>}
                fileName={`items_export_${new Date().toISOString().split('T')[0]}.csv`}
                disabled={!filteredItems || filteredItems.length === 0}
              />
            </div>
          </div>
        </div>
      </div>
      <AddItemModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} onAddSuccess={() => dispatch(getItemsAsync({ page: 1, limit: 100 }))} initialType="Material" />
    </div>
  )
}