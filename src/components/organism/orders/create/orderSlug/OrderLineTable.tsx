'use client'

import { Fragment, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  ChevronDown,
  MoreHorizontal,
  Search,
  Maximize2,
  Minimize2,
  Plus,
  X,
  ArrowUp,
  ArrowDown,
  Filter,
  Eye,
  HelpCircle,
  Upload,
  Calendar
} from 'lucide-react'
import { OrderLine } from '@/types/order'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { getItemsAsync } from '@/store/modules/items/thunks';  // Adjust the path if your file structure is different.
import { selectItems, selectItemsLoading } from '@/store/modules/items/selectors';
// import { Item } from '@/store/modules/items/types';  // Adjust path if needed

interface OrderLineTableProps {
  onOrderLinesUpdate: (orderLines: OrderLine[]) => void
  initialLines: OrderLine[]
  onOpenUploadDialog: (lineIndex: number) => void
  onOpenLineCustomManager: (lineIndex: number) => void
  errors?: { [key: string]: string };
}

export default function OrderLineTable({
  onOrderLinesUpdate,
  initialLines,
  onOpenUploadDialog,
  onOpenLineCustomManager,
  errors = {},
}: OrderLineTableProps) {
  const [items, setItems] = useState<OrderLine[]>(
    initialLines.length > 0
      ? initialLines
      : [
        {
          id: 1,
          selected: false,
          type: '',
          no: '',
          hasError: true,
          description: '',
          locationCode: '',
          binCode1: '',
          binCode2: '',
          quantity: '',
          reservedQuantity: '',
          unitOfMeasureCode: '',
          directUnitCost: '',
          lineAmount: '',
          qtyToReceive: '',
          qtyToInvoice: '',
          documents: [],
          customFields: [],
          scheduledDate: '',
          scheduledLocation: '',
          grossWeight: '',
          itemManagement: ''
        },
        ...Array(10)
          .fill(0)
          .map((_, i) => ({
            id: i + 2,
            selected: false,
            type: '',
            no: '',
            hasError: false,
            description: '',
            locationCode: '',
            binCode1: '',
            binCode2: '',
            quantity: '',
            reservedQuantity: '',
            unitOfMeasureCode: '',
            directUnitCost: '',
            lineAmount: '',
            qtyToReceive: '',
            qtyToInvoice: '',
            documents: [],
            customFields: [],
            scheduledDate: '',
            scheduledLocation: '',
            grossWeight: '',
            itemManagement: ''
          }))
      ]
  )

  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const dispatch = useAppDispatch();
  const itemsData = useAppSelector(selectItems);
  const itemsLoading = useAppSelector(selectItemsLoading);
  // const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  // const itemsError = useAppSelector(selectItemsError);

  useEffect(() => {
    if (initialLines.length > 0) {
      setItems(initialLines);
    }
  }, [initialLines]);


  useEffect(() => {
    if (isDialogOpen && itemsData.length === 0) {
      dispatch(getItemsAsync({ page: 1, limit: 100 }));  // You can adjust page/limit based on your needs.
    }
  }, [isDialogOpen, itemsData.length, dispatch]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onOrderLinesUpdate(items);
    }, 100);
    return () => clearTimeout(handler);
  }, [items, onOrderLinesUpdate]);


  const handleCheckboxChange = (id: number) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        if (item.selected) {
          // Clear all fields when deselecting to avoid partial data
          return {
            ...item,
            selected: false,
            type: '',
            no: '',
            description: '',
            locationCode: '',
            binCode1: '',
            binCode2: '',
            quantity: '',
            reservedQuantity: '',
            unitOfMeasureCode: '',
            directUnitCost: '',
            lineAmount: '',
            qtyToReceive: '',
            qtyToInvoice: '',
            grossWeight: '',
            scheduledDate: '',
            scheduledLocation: '',
            documents: [],
            customFields: [],
            hasError: false,
            itemManagement: ''
          };
        }
        return { ...item, selected: !item.selected };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const handleInputChange = (
    id: number,
    field: keyof OrderLine,
    value: string
  ) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item[field] !== value ? { ...item, [field]: value } : item
      )
    );
  };

  const openItemDialog = () => {
    setIsDialogOpen(true)
  }

  return (
    <div className='mt-6 w-full'>
      <Card className='rounded-lg border-0 shadow-none'>
        <div className='flex items-center gap-4 rounded-t-lg bg-[#002b49] p-4 text-white'>
          <Tabs defaultValue='lines' className='w-auto'>
            <TabsList className='h-auto bg-transparent p-0'>
              <TabsTrigger
                value='lines'
                className='rounded-md bg-white px-6 py-2 text-[#002b49] data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-[#002b49] data-[state=inactive]:text-white'
              >
                Lines
              </TabsTrigger>
              <TabsTrigger
                value='manage'
                className='rounded-md px-6 py-2 data-[state=active]:bg-white data-[state=inactive]:bg-transparent data-[state=active]:text-[#002b49] data-[state=inactive]:text-white'
              >
                Manage
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <Button
            variant='ghost'
            className='text-white hover:bg-[#003a63] hover:text-white'
          >
            More options
          </Button>
        </div>

        <div className='max-h-[500px] overflow-auto'>
          <table className='w-full border-collapse'>
            <thead>
              <tr className='whitespace-nowrap bg-gray-100'>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Select
                </th>
                <th className='border border-gray-200 px-6 py-2 text-left font-medium text-gray-600'>
                  Type
                </th>
                <th
                  className='flex items-center gap-1 border border-gray-200 px-6 pt-5 text-left font-medium text-gray-600 hover:cursor-pointer'
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                >
                  <div className='relative flex items-center'>
                    No
                    <Button
                      variant='ghost'
                      size='sm'
                      className='ml-1 h-5 w-5 p-0'
                      onClick={() => setShowSortDropdown(!showSortDropdown)}
                    >
                      <ChevronDown className='h-3 w-3' />
                    </Button>
                    {showSortDropdown && (
                      <div className='absolute left-0 top-6 z-20 w-[200px] rounded-md border bg-white p-2 shadow-md'>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <ArrowUp className='h-4 w-4' />
                          <span>Ascending</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <ArrowDown className='h-4 w-4' />
                          <span>Descending</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <Filter className='h-4 w-4' />
                          <span>Filter</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <Filter className='h-4 w-4' />
                          <span>Filter For Value</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <Eye className='h-4 w-4' />
                          <span>Show Details</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <HelpCircle className='h-4 w-4' />
                          <span>Whats this</span>
                        </div>
                        <div className='flex items-center gap-2 p-1 hover:bg-gray-100'>
                          <X className='h-4 w-4' />
                          <span>Clear Filter</span>
                        </div>
                      </div>
                    )}
                  </div>
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Description
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Location Code
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Bin Code
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Quantity
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Reserved Quantity
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Unit of
                  <br /> measure code
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Direct Unit Cost <br />
                  Exc. VAT
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Line Amount <br />
                  Exc. VAT
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Qty. to receive
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Qty. to Invoice
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Gross Weight
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Scheduled Date
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Scheduled Location
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Custom Fields
                </th>
                <th className='border border-gray-200 p-2 text-left font-medium text-gray-600'>
                  Documents
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className={`hover:bg-gray-50 ${Object.keys(errors).some(k => k.startsWith(`line${item.id}.`)) ? 'bg-red-50' : ''}`}>
                  <td className={`border border-gray-200 p-2 ${errors[`line${item.id}`] ? 'border-red-500' : ''}`}>
                    <input
                      type='checkbox'
                      checked={item.selected}
                      onChange={() => handleCheckboxChange(item.id)}
                      className='h-4 w-4'
                    />
                  </td>
                  <td className={`border border-gray-200 p-2 ${errors[`line${item.id}.type`] ? 'border-red-500' : ''}`}>
                    <div className='flex items-center'>
                      {item.type && <span className='mr-2'>→</span>}
                      <input
                        type='text'
                        value={item.type}
                        onChange={e =>
                          handleInputChange(item.id, 'type', e.target.value)
                        }
                        className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.type`] ? 'text-red-500' : ''}`}
                      />
                    </div>
                  </td>
                  <td className={`border border-gray-200 p-2 ${errors[`line${item.id}.no`] ? 'border-red-500' : ''}`}>
                    <div className='flex items-center'>
                      <input
                        type='text'
                        value={item.no}
                        onChange={e =>
                          handleInputChange(item.id, 'no', e.target.value)
                        }
                        className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.no`] ? 'text-red-500' : ''}`}
                      />
                      {item.id === 1 && (
                        <div className='flex items-center'>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='h-8 w-8'
                            onClick={() => openItemDialog()}
                          >
                            <MoreHorizontal className='h-4 w-4' />
                          </Button>
                          <span className='ml-1 text-red-500'>*</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className={`border border-gray-200 p-2 ${errors[`line${item.id}.description`] ? 'border-red-500' : ''}`}>
                    <input
                      type='text'
                      value={item.description}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'description',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.description`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.locationCode`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.locationCode}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'locationCode',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.locationCode`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`border border-gray-200 p-2 ${errors[`line${item.id}.binCode1`] ? 'border-red-500' : ''}`}>
                    <input
                      type='text'
                      value={item.binCode1}
                      onChange={e =>
                        handleInputChange(item.id, 'binCode1', e.target.value)
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.binCode1`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.quantity`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>

                    <input
                      type='text'
                      value={item.quantity}
                      onChange={e =>
                        handleInputChange(item.id, 'quantity', e.target.value)
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.quantity`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.reservedQuantity`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.reservedQuantity}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'reservedQuantity',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.reservedQuantity`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.unitOfMeasureCode`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.unitOfMeasureCode}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'unitOfMeasureCode',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.unitOfMeasureCode`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.directUnitCost`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.directUnitCost}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'directUnitCost',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.directUnitCost`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.lineAmount`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.lineAmount}
                      onChange={e =>
                        handleInputChange(item.id, 'lineAmount', e.target.value)
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.lineAmount`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.qtyToReceive`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.qtyToReceive}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'qtyToReceive',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.qtyToReceive`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.qtyToInvoice`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.qtyToInvoice}
                      onChange={e =>
                        handleInputChange(
                          item.id,
                          'qtyToInvoice',
                          e.target.value
                        )
                      }
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.qtyToInvoice`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.grossWeight`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.grossWeight}
                      onChange={e => handleInputChange(item.id, 'grossWeight', e.target.value)}
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.grossWeight`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.scheduledDate`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <div className='relative'>
                      <input
                        type='date'
                        value={item.scheduledDate}
                        onChange={e => handleInputChange(item.id, 'scheduledDate', e.target.value)}
                        className={`w-full rounded-lg text-gray-400 border border-gray-200 p-2 pr-8 
                          [&::-webkit-calendar-picker-indicator]:opacity-0 
                          [&::-webkit-calendar-picker-indicator]:absolute 
                          [&::-webkit-calendar-picker-indicator]:w-full 
                          [&::-webkit-calendar-picker-indicator]:h-full 
                          cursor-pointer ${errors[`line${item.id}.scheduledDate`] ? 'text-red-500 border-red-500' : ''}`}
                      />
                      <Calendar className='absolute right-2 top-3.5 h-4 w-4 text-gray-500' />
                    </div>
                  </td>
                  <td className={`p-2 ${errors[`line${item.id}.scheduledLocation`] ? 'border-2 border-solid border-red-200' : 'border border-gray-200'}`}>
                    <input
                      type='text'
                      value={item.scheduledLocation}
                      onChange={e => handleInputChange(item.id, 'scheduledLocation', e.target.value)}
                      className={`w-full border-0 bg-transparent focus:outline-none ${errors[`line${item.id}.scheduledLocation`] ? 'text-red-500' : ''}`}
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={() => onOpenLineCustomManager(item.id - 1)}
                      className='h-8 w-8 p-0'
                    >
                      <Plus className='h-4 w-4' />
                    </Button>
                    {item.customFields.length > 0 && <span className='ml-2 text-xs'>({item.customFields.length})</span>}
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={() => onOpenUploadDialog(item.id - 1)}
                      className='h-8 w-8 p-0'
                    >
                      <Upload className='h-4 w-4' />
                    </Button>
                    {item.documents && item.documents.length > 0 && (
                      <span className='ml-2 text-xs'>({item.documents.length})</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2' hideDefaultClose={true}>
          <DialogTitle className='sr-only'>Select Item</DialogTitle>

          <div className='mt-2 flex items-center justify-between rounded-xl bg-[#00264c] px-4 py-2 text-white'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Select-Item</h2>
              <div className='flex cursor-pointer items-center rounded-md border-none px-2 py-1'>
                <Search className='mr-1 h-4 w-4 text-white' />
                <ChevronDown className='h-4 w-4 text-white' />
              </div>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-1 border-none bg-transparent text-white hover:bg-[#003a63] hover:text-white'
              >
                <Plus className='h-3 w-3' />
                <span>New</span>
              </Button>
            </div>

            <div className='flex items-center gap-2'>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Maximize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Minimize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => setIsDialogOpen(false)}
                className='h-6 w-6 rounded-full bg-[#004565] p-0 text-white hover:bg-[#004565] hover:text-[#00264c]'
              >
                <X className='h-3 w-3' />
              </Button>
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-gray-100'>
                    {[
                      'NO.',
                      'DESCRIPTION',
                      'BASE UNIT OF MEASURE',
                      'UNIT PRICE',
                      'INVENTORY',
                      'UNIT COST',
                      'VENDOR ITEM NO.',
                      'VENDOR NO.'
                    ].map(head => (
                      <TableHead
                        key={head}
                        className='whitespace-nowrap bg-white p-2 text-left text-xs font-medium text-gray-600'
                      >
                        {head}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {itemsLoading ? (
                    <TableRow>
                      <TableCell colSpan={8} className='text-center py-4'>
                        Loading items...
                      </TableCell>
                    </TableRow>
                  ) : (
                    itemsData.map((item, index) => (
                      <Fragment key={item._id || index}>
                        <TableRow
                          onClick={() => {
                            setItems(prevItems =>
                              prevItems.map(prevItem =>
                                prevItem.id === 1  // Hardcoded to line 1, as button is only there
                                  ? {
                                    ...prevItem,
                                    no: item.itemNumber || '',
                                    itemManagement: item._id || ''  // Set _id here
                                  }
                                  : prevItem
                              )
                            );
                            setIsDialogOpen(false);  // Close dialog
                          }}
                          className={` ${index % 2 === 1 ? 'bg-[#EEEEEE] hover:bg-[#e8f1f5]' : 'bg-[#EEEEEE] hover:bg-[#e8f1f5]'} cursor-pointer`}
                        >
                          <TableCell className='whitespace-nowrap rounded-l-xl px-2 py-3 text-sm hover:underline'>
                            {item.itemNumber || 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.name : item.type === 'Attributes' ? 'Attributes Item' : item.type === 'Supplier' ? item.supplier?.NAME1 : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm hover:underline'>
                            {item.type === 'Material' ? item.unitOfMeasure || item.material?.MEINS : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            N/A  {/* Replace with item.unitPrice if you add it to your Item type */}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.category || item.countryOfOrigin : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.netWeight?.toString() || item.material?.NTGEW?.toString() : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.brand || item.material?.BISMT : item.type === 'Supplier' ? item.supplier?.KTOKD : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap rounded-r-xl px-2 py-3 text-sm'>
                            {item.type === 'Supplier' ? item.supplier?.KUNNR : 'N/A'}
                          </TableCell>
                        </TableRow>
                        <tr>
                          <td colSpan={8} className='h-2 bg-transparent'></td>
                        </tr>
                      </Fragment>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}