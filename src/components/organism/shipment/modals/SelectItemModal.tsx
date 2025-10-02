// components/SelectItemModal.tsx
'use client';

import { Fragment, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { ChevronDown, Search, Maximize2, Minimize2, Plus, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getItemsAsync } from '@/store/modules/items/thunks';
import { selectItems, selectItemsLoading } from '@/store/modules/items/selectors';
import { Item } from '@/store/modules/items/types'; // Adjust path if needed

interface SelectItemModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectItem: (item: Item) => void; // Callback to handle selected item
}

export default function SelectItemModal({ isOpen, onOpenChange, onSelectItem }: SelectItemModalProps) {
  const dispatch = useAppDispatch();
  const itemsData = useAppSelector(selectItems);
  const itemsLoading = useAppSelector(selectItemsLoading);

  useEffect(() => {
    if (isOpen && itemsData.length === 0) {
      dispatch(getItemsAsync({ page: 1, limit: 100 }));
    }
  }, [isOpen, itemsData.length, dispatch]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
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
              onClick={() => onOpenChange(false)}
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
                          onSelectItem(item);
                          onOpenChange(false);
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
                          N/A  {/* Replace with item.unitPrice if available */}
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
          <Button variant='outline' onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            className='bg-[#00264c] hover:bg-[#003a63]'
            onClick={() => onOpenChange(false)}
          >
            Ok
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}