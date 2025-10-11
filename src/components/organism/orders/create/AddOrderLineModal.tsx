'use client';

import React, { Fragment, useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Line, PurchaseOrder, DeliverySchedule } from '@/store/modules/purchaseorder/types';  // Updated import
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addPurchaseOrderLineAsync } from '@/store/modules/purchaseorder/thunks';
import { toast } from 'react-toastify';
import { getItemsAsync } from '@/store/modules/items/thunks';
import { selectItems, selectItemsLoading, selectItemsError } from '@/store/modules/items/selectors';
// import { Item } from '@/store/modules/items/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { ChevronDown, MoreHorizontal, Search, Maximize2, Minimize2, X } from 'lucide-react';

interface AddOrderLineModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  order: PurchaseOrder | null;
  onAddSuccess: () => void;
}

const AddOrderLineModal: React.FC<AddOrderLineModalProps> = ({ isOpen, setIsOpen, order, onAddSuccess }) => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState<Partial<Line>>({
    position: ((order?.lines.length ?? 0) + 1).toString(),
    row: '',
    item: {
      number: '',
      revision: '',
      name: '',
      purchaseUnitOfMeasureIso: 'EA',
      supplierItemNumber: ''
    },
    itemManagement: '',  // New field for item _id
    itemDetails: {
      countryOfOriginCodeIso2: '',
      combinedNomenclatureCode: '',
      netWeight: 0,
      netWeightUnitOfMeasureIso: 'KG',
      dangerousGoodsCodeUnece: '',
      serialNumber: '',
      batchNumber: ''
    },
    prices: {
      priceInTransactionCurrency: { value: 0, currencyIso: 'USD' },
      priceInBaseCurrency: { value: 0, currencyIso: 'USD' },
      grossPrice: 0,
      discountPercentage: 0,
      netPrice: 0,
      priceUnitOfMeasureIso: 'EA',
      priceUnitQuantity: 1
    },
    deliverySchedule: [{ date: '', quantity: 0, location: '', status: 'In Progress', logisticalStatus: 'Open' }],
    description: '',
    terms: '',
    contractNumber: '',
    projectNumber: '',
    productionNumber: '',
    salesOrderNumber: '',
    indicators: [],
    labels: [],
    customFields: [],
    notes: []
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isItemDialogOpen, setIsItemDialogOpen] = useState(false);

  const itemsData = useAppSelector(selectItems);
  const itemsLoading = useAppSelector(selectItemsLoading);
  const itemsError = useAppSelector(selectItemsError);

  useEffect(() => {
    if (isItemDialogOpen && itemsData.length === 0) {
      dispatch(getItemsAsync({ page: 1, limit: 100 }));
    }
  }, [isItemDialogOpen, itemsData.length, dispatch]);

  const capitalizeEnum = (value: string): string => {
    return value.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
  };

  const handleInputChange = (
    field: string,
    value: string,
    nested?: keyof Partial<Line>
  ) => {
    let parsedValue: string | number = value;
    if (['grossPrice', 'discountPercentage', 'netPrice', 'netWeight'].includes(field)) {
      parsedValue = Number(value) || 0;
    } else if (['process', 'logistics'].includes(field)) {
      parsedValue = capitalizeEnum(value); // Normalize casing for enums
    }

    setFormData((prev: Partial<Line>): Partial<Line> => {
      if (nested) {
        const nestedValue = prev[nested];
        if (nestedValue && typeof nestedValue === 'object' && !Array.isArray(nestedValue) && nestedValue !== null) {
          return {
            ...prev,
            [nested]: { ...nestedValue, [field]: parsedValue }
          };
        }
        return prev;
      }
      if (field === 'quantity') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], quantity: Number(value) || 0 }]
            : [{ quantity: Number(value) || 0, date: '', location: '', status: 'In Progress', logisticalStatus: 'Open' }]
        };
      } else if (field === 'firstDelivery') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], date: value }]
            : [{ date: value, quantity: 0, location: '', status: 'In Progress', logisticalStatus: 'Open' }]
        };
      } else if (field === 'location') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], location: value }]
            : [{ location: value, date: '', quantity: 0, status: 'In Progress', logisticalStatus: 'Open' }]
        };
      } else if (field === 'process') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], status: parsedValue as DeliverySchedule['status'] }]
            : [{ status: parsedValue as DeliverySchedule['status'], date: '', quantity: 0, location: '', logisticalStatus: 'Open' }]
        };
      } else if (field === 'logistics') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], logisticalStatus: parsedValue as DeliverySchedule['logisticalStatus'] }]
            : [{ logisticalStatus: parsedValue as DeliverySchedule['logisticalStatus'], date: '', quantity: 0, location: '', status: 'In Progress' }]
        };
      } else if (field === 'itemManagement') {
        return { ...prev, itemManagement: value };
      } else if (field === 'position') {
        return { ...prev, position: value };
      } else if (field === 'salesOrderNumber') {
        return { ...prev, salesOrderNumber: value };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleSubmit = async () => {

    if (order?.status === 'Completed') {
      toast.error('Cannot add lines to a completed order');
      return;
    }
    if (!acceptTerms) {
      toast.error('Please accept terms and conditions');
      return;
    }
    if (!order?._id) {
      toast.error('No order ID available');
      return;
    }

    const newErrors: Record<string, string> = {};
    if (!formData.item?.number || !formData.itemManagement) {
      newErrors['item'] = 'Please select an item';
    }
    if (!formData.deliverySchedule?.[0]?.date) {
      newErrors['date'] = 'First Delivery date is required';
    }
    if (!formData.deliverySchedule?.[0]?.location) {
      newErrors['location'] = 'Location is required';
    }
    if (!formData.deliverySchedule?.[0]?.quantity || formData.deliverySchedule[0].quantity <= 0) {
      newErrors['quantity'] = 'Quantity must be greater than 0';
    }
    if (formData.prices?.netPrice == null || formData.prices.netPrice < 0) {
      newErrors['netPrice'] = 'Net Price must be non-negative';
    }

    if (!formData.deliverySchedule?.[0]?.status) {
      newErrors['process'] = 'Process status is required';
    }
    if (!formData.deliverySchedule?.[0]?.logisticalStatus) {
      newErrors['logistics'] = 'Logistics status is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fill in all required fields');
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const newLine: Partial<Line> = { ...formData };
      await dispatch(addPurchaseOrderLineAsync({ id: order._id, lineData: newLine })).unwrap();
      toast.success('New order line added!');
      onAddSuccess();
      setIsOpen(false);
    } catch (error) {
      toast.error(String(error));
    } finally {
      setLoading(false);
    }
  };

  const openItemDialog = () => {
    setIsItemDialogOpen(true);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[800px] rounded-[32px] p-0 border-none gap-0 bg-white">
          <div className="bg-primary py-4 px-6 rounded-t-[32px] shadow-md relative">
            <DialogHeader>
              <DialogTitle className="text-lg text-white font-medium">Add New Order Line</DialogTitle>
            </DialogHeader>
          </div>
          <div className="p-4 max-h-[400px] overflow-y-auto">
            <p className="text-sm text-gray-600 mb-4">Put your data according to these field of OneSCP?</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Purchase Order Line</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.position ? 'border border-red-500' : ''}`}>
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.position || ''}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Items</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 relative ${errors.item ? 'border border-red-500' : ''}`}>
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full text-sm px-1 pr-8"
                      value={formData.item?.number || ''}
                      readOnly
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 text-xl"
                      onClick={openItemDialog}
                    >
                      ...
                    </button>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">First Delivery</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.date ? 'border border-red-500' : ''}`}>
                    <input
                      type="date"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.deliverySchedule?.[0].date || ''}
                      onChange={(e) => handleInputChange('firstDelivery', e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Process</p>
                  <div className={`bg-gray-100 rounded-md px-3 ${errors.process ? 'border border-red-500' : ''}`}>
                    <Select
                      value={formData.deliverySchedule?.[0].status || ''}
                      onValueChange={(value) => handleInputChange('process', value)}
                    >
                      <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                        <SelectValue placeholder="Select Process" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Issued">Issued</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Confirmed">Confirmed</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                        <SelectItem value="Reopened">Reopened</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Sales Order Line</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.salesOrderNumber ? 'border border-red-500' : ''}`}>
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.salesOrderNumber || ''}
                      onChange={(e) => handleInputChange('salesOrderNumber', e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Quantity</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.quantity ? 'border border-red-500' : ''}`}>
                    <input
                      type="number"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.deliverySchedule?.[0].quantity?.toString() || ''}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Net Price</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.netPrice ? 'border border-red-500' : ''}`}>
                    <input
                      type="number"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.prices?.netPrice?.toString() || ''}
                      onChange={(e) => handleInputChange('netPrice', e.target.value, 'prices')}
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Logistics</p>
                  <div className={`bg-gray-100 rounded-md px-3 ${errors.logistics ? 'border border-red-500' : ''}`}>
                    <Select
                      value={formData.deliverySchedule?.[0].logisticalStatus || ''}
                      onValueChange={(value) => handleInputChange('logistics', value)}
                    >
                      <SelectTrigger className="bg-transparent border-0 outline-none w-full text-sm px-1">
                        <SelectValue placeholder="Select Logistics" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Open">Open</SelectItem>
                        <SelectItem value="Produced">Produced</SelectItem>
                        <SelectItem value="Ready to Ship">Ready to Ship</SelectItem>
                        <SelectItem value="Shipped">Shipped</SelectItem>
                        <SelectItem value="Delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Location</p>
                  <div className={`bg-gray-100 rounded-md px-3 py-2 ${errors.location ? 'border border-red-500' : ''}`}>
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full text-sm px-1"
                      value={formData.deliverySchedule?.[0].location || ''}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>


          {/* <DialogFooter className="p-4 border-t">
            <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={loading || !acceptTerms}>
              {loading ? 'Sending...' : 'Send'}
            </Button>
          </DialogFooter> */}
          <div className="p-4 ml-5 border-t flex justify-between items-center">
            <div className="flex items-center -ml-4">
              <Checkbox id="terms" checked={acceptTerms} onCheckedChange={(checked) => setAcceptTerms(!!checked)} />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600">Accept terms and condition</label>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit} disabled={loading || !acceptTerms}>
                {loading ? 'Adding...' : 'Add'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Item Selection Dialog */}
      <Dialog open={isItemDialogOpen} onOpenChange={setIsItemDialogOpen}>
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
                <ChevronDown className='h-3 w-3' />  {/* Changed from Plus, as per table */}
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
                onClick={() => setIsItemDialogOpen(false)}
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
                  ) : itemsError ? (
                    <TableRow>
                      <TableCell colSpan={8} className='text-center py-4 text-red-500'>
                        Error: {itemsError}
                      </TableCell>
                    </TableRow>
                  ) : itemsData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className='text-center py-4'>
                        No items found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    itemsData.map((item, index) => (
                      <Fragment key={item._id || index}>
                        <TableRow
                          onClick={() => {
                            setFormData(prev => ({
                              ...prev,
                              item: {
                                ...(prev.item || { number: '', revision: '', name: '', purchaseUnitOfMeasureIso: 'EA', supplierItemNumber: '' }),
                                number: item.itemNumber ||
                                  (item.type === 'Material' ? item.material?.MATNR : '') ||
                                  (item.type === 'Supplier' ? item.supplier?.KUNNR : '') ||
                                  (item.type === 'Attributes' ? item.attributes?.EDI_DC40?.value1 : '') || ''
                              },
                              itemManagement: item._id || ''
                            }));
                            setIsItemDialogOpen(false);
                          }}
                          className={` ${index % 2 === 1 ? 'bg-[#EEEEEE] hover:bg-[#e8f1f5]' : 'bg-[#EEEEEE] hover:bg-[#e8f1f5]'} cursor-pointer`}
                        >
                          <TableCell className='whitespace-nowrap rounded-l-xl px-2 py-3 text-sm hover:underline'>
                            {item.itemNumber ||
                              (item.type === 'Material' ? item.material?.MATNR : '') ||
                              (item.type === 'Supplier' ? item.supplier?.KUNNR : '') ||
                              (item.type === 'Attributes' ? item.attributes?.EDI_DC40?.value1 : '') || 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material'
                              ? item.name || (item.type === 'Material' ? item.material?.GROES : '') || (item.type === 'Material' ? item.material?.PROD_ID : '') || `${item.type} Item`
                              : item.type === 'Attributes'
                                ? item.attributes?.E1LFA1M?.value1 || item.attributes?.EDI_DC40?.value1 || `${item.type} Item`
                                : item.type === 'Supplier'
                                  ? item.supplier?.NAME1 || item.supplier?.NAME2 || `${item.type} Item`
                                  : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm hover:underline'>
                            {item.type === 'Material' ? item.unitOfMeasure || item.material?.MEINS :
                              item.type === 'Supplier' ? item.supplier?.PSTLZ : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.material?.BRGEW?.toString() || item.netWeight?.toString() : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.category || item.countryOfOrigin || item.material?.MSTAE :
                              item.type === 'Supplier' ? item.supplier?.ORT01 :
                                item.type === 'Attributes' ? item.attributes?.E1LFA1M_E1LFM1M?.value2 : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.netWeight?.toString() || item.material?.NTGEW?.toString() || item.material?.VOLUM?.toString() : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap px-2 py-3 text-sm'>
                            {item.type === 'Material' ? item.brand || item.material?.BISMT :
                              item.type === 'Supplier' ? item.supplier?.KTOKD :
                                item.type === 'Attributes' ? item.attributes?.E1LFA1M_E1LFASM?.value1 : 'N/A'}
                          </TableCell>
                          <TableCell className='whitespace-nowrap rounded-r-xl px-2 py-3 text-sm'>
                            {item.type === 'Supplier' ? item.supplier?.KUNNR :
                              item.type === 'Material' ? item.material?.PROD_ID :
                                item.type === 'Attributes' ? item.attributes?.E1LFA1M_E1LFB1M?.value3 : 'N/A'}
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
            <Button variant='outline' onClick={() => setIsItemDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsItemDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddOrderLineModal;