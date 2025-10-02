'use client';

import { Fragment, useState } from 'react';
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
import { Line } from '@/store/modules/purchaseorder/types'; // Adjust path

interface SelectLineModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  lines: Line[]; // Array of lines from selected order
  onSelectLine: (line: Line) => void; // Callback for selected line
}

export default function SelectLineModal({ isOpen, onOpenChange, lines, onSelectLine }: SelectLineModalProps) {
  const [searchQuery, setSearchQuery] = useState(''); // Optional: Add search if needed

  const filteredLines = lines.filter(line => 
    line.position.toLowerCase().includes(searchQuery.toLowerCase()) || 
    line.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-4xl rounded-none p-0 px-2' hideDefaultClose={true}>
        <DialogTitle className='sr-only'>Select Line</DialogTitle>

        <div className='mt-2 flex items-center justify-between rounded-xl bg-[#00264c] px-4 py-2 text-white'>
          <div className='flex items-center gap-4'>
            <h2 className='text-lg font-medium'>Select-Line</h2>
            <div className='flex cursor-pointer items-center rounded-md border-none px-2 py-1'>
              <Search className='mr-1 h-4 w-4 text-white' />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white placeholder-white outline-none"
              />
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
                    'POSITION',
                    'DESCRIPTION',
                    'ITEM NUMBER',
                    'QUANTITY',
                    'SCHEDULED DELIVERY',
                    'NET PRICE',
                    'STATUS'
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
                {filteredLines.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className='text-center py-4'>
                      No lines available
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLines.map((line, index) => (
                    <Fragment key={line._id || index}>
                      <TableRow
                        onClick={() => {
                          onSelectLine(line);
                          onOpenChange(false);
                        }}
                        className={` ${index % 2 === 1 ? 'bg-[#EEEEEE] hover:bg-[#e8f1f5]' : 'bg-[#EEEEEE] hover:bg-[#e8f1f5]'} cursor-pointer`}
                      >
                        <TableCell className='whitespace-nowrap rounded-l-xl px-2 py-3 text-sm hover:underline'>
                          {line.position || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {line.description || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {line.item?.number || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {line.deliverySchedule[0]?.quantity || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {line.scheduledDelivery || line.deliverySchedule[0]?.date || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                          {line.prices?.netPrice || 'N/A'}
                        </TableCell>
                        <TableCell className='whitespace-nowrap rounded-r-xl px-2 py-3 text-sm'>
                          {line.deliverySchedule[0]?.status || 'N/A'}
                        </TableCell>
                      </TableRow>
                      <tr>
                        <td colSpan={7} className='h-2 bg-transparent'></td>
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