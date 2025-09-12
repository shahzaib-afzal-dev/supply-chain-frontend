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
  HelpCircle
} from 'lucide-react'
import { OrderLine } from '@/types/order'

interface OrderLineTableProps {
  onOrderLinesUpdate: (orderLines: OrderLine[]) => void
  initialLines: OrderLine[]
}

// interface InventoryItem {
//   id: number
//   selected: boolean
//   type: string
//   no: string
//   hasError: boolean
//   description: string
//   locationCode: string
//   binCode1: string
//   binCode2: string
//   quantity: string
//   reservedQuantity: string
//   Unitofmeasurecode: string
//   DirectUnit: string
//   LineAmount: string
//   QtyToReceive: string
//   QtyToInvoice: string
// }

export default function OrderLineTable({
  onOrderLinesUpdate,
  initialLines
}: OrderLineTableProps) {
  const [items, setItems] = useState<OrderLine[]>(
    initialLines.length > 0
      ? initialLines
      : [
          {
            id: 1,
            selected: false,
            type: 'Item',
            no: '',
            hasError: true,
            description: 'Blue armless',
            locationCode: '',
            binCode1: '',
            binCode2: '',
            quantity: '',
            reservedQuantity: '',
            unitOfMeasureCode: '',
            directUnitCost: '',
            lineAmount: '',
            qtyToReceive: '',
            qtyToInvoice: ''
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
              qtyToInvoice: ''
            }))
        ]
  )

  useEffect(() => {
    if (initialLines.length > 0) {
      setItems(initialLines)
    }
  }, [initialLines])
  // const [items, setItems] = useState<InventoryItem[]>([
  //   {
  //     id: 1,
  //     selected: false,
  //     type: 'Item',
  //     no: '',
  //     hasError: true,
  //     description: 'Blue armless',
  //     locationCode: '',
  //     binCode1: '',
  //     binCode2: '',
  //     quantity: '',
  //     reservedQuantity: '',
  //     Unitofmeasurecode: '',
  //     DirectUnit: '',
  //     LineAmount: '',
  //     QtyToReceive: '',
  //     QtyToInvoice: ''
  //   },
  //   ...Array(10)
  //     .fill(0)
  //     .map((_, i) => ({
  //       id: i + 2,
  //       selected: false,
  //       type: '',
  //       no: '',
  //       hasError: false,
  //       description: '',
  //       locationCode: '',
  //       binCode1: '',
  //       binCode2: '',
  //       quantity: '',
  //       reservedQuantity: '',
  //       Unitofmeasurecode: '',
  //       DirectUnit: '',
  //       LineAmount: '',
  //       QtyToReceive: '',
  //       QtyToInvoice: ''
  //     }))
  // ])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  //   const [activeItemId, setActiveItemId] = useState<number | null>(null)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  useEffect(() => {
    onOrderLinesUpdate(items)
  }, [items,onOrderLinesUpdate])

  const handleCheckboxChange = (id: number) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    )
  }

  const handleInputChange = (
    id: number,
    field: keyof OrderLine,
    value: string
  ) => {
    setItems(
      items.map(item => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  const openItemDialog = () => {
    // setActiveItemId(id)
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
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className='hover:bg-gray-50'>
                  <td className='border border-gray-200 p-2'>
                    <input
                      type='checkbox'
                      checked={item.selected}
                      onChange={() => handleCheckboxChange(item.id)}
                      className='h-4 w-4'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <div className='flex items-center'>
                      {item.type && <span className='mr-2'>→</span>}
                      <input
                        type='text'
                        value={item.type}
                        onChange={e =>
                          handleInputChange(item.id, 'type', e.target.value)
                        }
                        className='w-full border-0 bg-transparent focus:outline-none'
                      />
                    </div>
                  </td>
                  <td className='relative border border-gray-200 p-2'>
                    <div className='flex items-center'>
                      <input
                        type='text'
                        value={item.no}
                        onChange={e =>
                          handleInputChange(item.id, 'no', e.target.value)
                        }
                        className='w-full border-0 bg-transparent focus:outline-none'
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
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <input
                      type='text'
                      value={item.binCode1}
                      onChange={e =>
                        handleInputChange(item.id, 'binCode1', e.target.value)
                      }
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <input
                      type='text'
                      value={item.binCode2}
                      onChange={e =>
                        handleInputChange(item.id, 'binCode2', e.target.value)
                      }
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <input
                      type='text'
                      value={item.quantity}
                      onChange={e =>
                        handleInputChange(item.id, 'quantity', e.target.value)
                      }
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
                    <input
                      type='text'
                      value={item.lineAmount}
                      onChange={e =>
                        handleInputChange(item.id, 'lineAmount', e.target.value)
                      }
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                  <td className='border border-gray-200 p-2'>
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
                      className='w-full border-0 bg-transparent focus:outline-none'
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
          <DialogTitle className='sr-only'>Select Item</DialogTitle>
          <div className='sideBar mt-2 flex items-center justify-between rounded-xl px-4 py-2 text-white'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Select-Item</h2>
              <div className='flex items-center rounded-md border-none bg-[#00264c] px-2 py-1 hover:cursor-pointer'>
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
                className='button h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Maximize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='button h-6 w-6 rounded-full bg-white p-0 text-[#00264c] hover:bg-gray-200 hover:text-[#00264c]'
              >
                <Minimize2 className='h-3 w-3' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='h-6 w-6 rounded-full border-white bg-[#004565] p-0 text-white hover:bg-[#004565] hover:text-[#00264c]'
                onClick={() => setIsDialogOpen(false)}
              >
                <X className='h-3 w-3 text-white' />
              </Button>
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-gray-100 hover:bg-gray-100'>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      NO.
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      DESCRIPTION
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      BASE UNIT OF MEASURE
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      UNIT PRICE
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      INVENTORY
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      unit cost
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      vendor item no.
                    </TableHead>
                    <TableHead className='whitespace-nowrap border border-gray-200 p-2 text-left text-xs font-medium text-gray-600'>
                      vendor no.
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className='hover:bg-[#e5f0ff] hover:cursor-pointer'>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      00000
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Dyed Towels 550 GSM 250x200cm - 2 pieces per carton 5...
                      STUKS
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      1.12
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Zeewolde-west
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      1,12
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'>
                      Zwaagdijk-oost
                    </TableCell>
                    <TableCell className='whitespace-nowrap border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                  <TableRow className='bg-[#f0f7fa] hover:bg-[#e8f1f5] hover:cursor-pointer'>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      0000000
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      --
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      0.01
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Hoofddorp
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      0,01
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Hoofddorp
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                  <TableRow className='hover:bg-gray-50 hover:cursor-pointer'>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      00001
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Ventilator Luxe
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      15.05
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Nieuw-Vennep
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      15,05
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Nieuw-Vennep
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                  <TableRow className='bg-[#f0f7fa] hover:bg-[#e8f1f5] hover:cursor-pointer'>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      00119104
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      MULTISTRIPE LUREX 3 PC DUVET COVER QUEEN
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      12,225.00
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Hoofddorp
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      12.225,00
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Hoofddorp
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                  <TableRow className='hover:bg-gray-50 hover:cursor-pointer'>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      100539
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Coupon Code
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      2,950.00
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Spijkenisse
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      2.950,00
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Spijkernisse
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                  <TableRow className='bg-[#f0f7fa] hover:bg-[#e8f1f5] hover:cursor-pointer'>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      100539
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Bettwasche div design 135x200
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      <a href='#' className='text-blue-600 hover:underline'>
                        STUKS
                      </a>
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      2.99
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Tilburg
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      1,12
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'>
                      Tilburg
                    </TableCell>
                    <TableCell className='border border-gray-200 p-2 text-sm'></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button className='bg-[#00264c] hover:bg-[#003a63]' onClick={() => setIsDialogOpen(false)}>Ok</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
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
                  {[
                    {
                      no: '00000',
                      desc: 'Dyed Towels 550 GSM 250x200cm - 2 pieces per carton 5... STUKS',
                      unit: 'STUKS',
                      price: '1.12',
                      inventory: 'Zeewolde-west',
                      cost: '1,12',
                      vendorItem: 'Zwaagdijk-oost',
                      vendor: ''
                    },
                    {
                      no: '0000000',
                      desc: '--',
                      unit: 'STUKS',
                      price: '0.01',
                      inventory: 'Hoofddorp',
                      cost: '0,01',
                      vendorItem: 'Hoofddorp',
                      vendor: ''
                    },
                    {
                      no: '00001',
                      desc: 'Ventilator Luxe',
                      unit: 'STUKS',
                      price: '15.05',
                      inventory: 'Nieuw-Vennep',
                      cost: '15,05',
                      vendorItem: 'Nieuw-Vennep',
                      vendor: ''
                    },
                    {
                      no: '00119104',
                      desc: 'MULTISTRIPE LUREX 3 PC DUVET COVER QUEEN',
                      unit: 'STUKS',
                      price: '12,225.00',
                      inventory: 'Hoofddorp',
                      cost: '12.225,00',
                      vendorItem: 'Hoofddorp',
                      vendor: ''
                    },
                    {
                      no: '100539',
                      desc: 'Coupon Code',
                      unit: 'STUKS',
                      price: '2,950.00',
                      inventory: 'Spijkenisse',
                      cost: '2.950,00',
                      vendorItem: 'Spijkernisse',
                      vendor: ''
                    },
                    {
                      no: '100539',
                      desc: 'Bettwasche div design 135x200',
                      unit: 'STUKS',
                      price: '2.99',
                      inventory: 'Tilburg',
                      cost: '1,12',
                      vendorItem: 'Tilburg',
                      vendor: ''
                    }
                  ].map((row, index) => (
                    <Fragment key={index}>
                      <TableRow
                        key={index}
                        className={` ${
                          index % 2 === 1
                            ? 'bg-[#EEEEEE] hover:bg-[#e8f1f5]'
                            : 'bg-[#EEEEEE] hover:bg-[#e8f1f5]'
                        } cursor-pointer`}
                      >
                        <TableCell className='whitespace-nowrap rounded-l-xl px-2 py-3 text-sm hover:underline'>
                          {row.no}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {row.desc}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm hover:underline'>
                          {/* <a href="#" className="text-blue-600 hover:underline"> */}
                          {row.unit}
                          {/* </a> */}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {row.price}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {row.inventory}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {row.cost}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {row.vendorItem}
                        </TableCell>
                        <TableCell className='whitespace-nowrap rounded-r-xl px-2 py-3 text-sm'>
                          {row.vendor}
                        </TableCell>
                      </TableRow>
                      {/* Spacer Row */}
                      <tr>
                        <td colSpan={8} className='h-2 bg-transparent'></td>
                      </tr>
                    </Fragment>
                  ))}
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
