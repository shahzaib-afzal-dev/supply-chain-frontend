'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import Input from '@/components/ui/Input';
import { Line, PurchaseOrder, DeliverySchedule } from '@/store/modules/purchaseorder/types';  // Updated import
import { useAppDispatch } from '@/store/hooks';
import { addPurchaseOrderLineAsync } from '@/store/modules/purchaseorder/thunks';
import { toast } from 'react-toastify';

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

  const handleInputChange = (
    field: string,
    value: string,
    nested?: keyof Partial<Line>
  ) => {
    setFormData((prev: Partial<Line>): Partial<Line> => {
      if (nested) {
        const nestedValue = prev[nested];
        if (nestedValue && typeof nestedValue === 'object' && !Array.isArray(nestedValue) && nestedValue !== null) {
          const parsedValue = ['grossPrice', 'discountPercentage', 'netPrice', 'netWeight'].includes(field)
            ? Number(value) || 0
            : value;
          return {
            ...prev,
            [nested]: { ...nestedValue, [field]: parsedValue }
          };
        }
        return prev; // Return unchanged if not object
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
      } else if (field === 'location') {  // NEW: Handle location updates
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
            ? [{ ...prev.deliverySchedule[0], status: value as DeliverySchedule['status'] }]  // Now resolves correctly
            : [{ status: value as DeliverySchedule['status'], date: '', quantity: 0, location: '', logisticalStatus: 'Open' }]  // Now resolves correctly
        };
      } else if (field === 'logistics') {
        return {
          ...prev,
          deliverySchedule: prev.deliverySchedule
            ? [{ ...prev.deliverySchedule[0], logisticalStatus: value as DeliverySchedule['logisticalStatus'] }]  // Now resolves correctly
            : [{ logisticalStatus: value as DeliverySchedule['logisticalStatus'], date: '', quantity: 0, location: '', status: 'In Progress' }]  // Now resolves correctly
        };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleSubmit = async () => {
    if (!acceptTerms) {
      toast.error('Please accept terms and conditions');
      return;
    }
    if (!order?._id) {
      toast.error('No order ID available');
      return;
    }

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

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[800px] rounded-[32px] p-0 border-none gap-0 bg-white">
        <div className="bg-primary py-4 px-6 rounded-t-[32px] shadow-md relative">
          <DialogHeader >
            <DialogTitle className="text-lg text-white font-medium">Add New Order Line</DialogTitle>
          </DialogHeader>
        </div>
        <div className="p-4 max-h-[400px] overflow-y-auto">
          <p className="text-sm text-gray-600 mb-4">Put your data according to these field of OneSCP?</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <Input
                label="Purchase Order Line"
                placeholder="Enter Purchase Order Line"
                value={formData.position || ''}
                onChange={(e) => handleInputChange('position', e.target.value)}
              />
              <Input
                label="Items"
                placeholder="Enter Items"
                value={formData.item?.number || ''}
                onChange={(e) => handleInputChange('number', e.target.value, 'item')}
              />
              <Input
                label="First Delivery"
                type="date"
                placeholder="dd/mm/yyyy"
                value={formData.deliverySchedule?.[0].date || ''}
                onChange={(e) => handleInputChange('firstDelivery', e.target.value)}
              />
              <Input
                label="Process"
                placeholder="Enter Process"
                value={formData.deliverySchedule?.[0].status || ''}
                onChange={(e) => handleInputChange('process', e.target.value)}
              />
            </div>
            <div className="space-y-4">
              <Input
                label="Sales Order Line"
                placeholder="Enter Sales Order Line"
                value={formData.salesOrderNumber || ''}
                onChange={(e) => handleInputChange('salesOrderNumber', e.target.value)}
              />
              <Input
                label="Quantity"
                type="number"
                placeholder="Enter Quantity"
                value={formData.deliverySchedule?.[0].quantity?.toString() || ''}
                onChange={(e) => handleInputChange('quantity', e.target.value)}
              />
              <Input
                label="Net Price"
                type="number"
                placeholder="Enter Net Price"
                value={formData.prices?.netPrice?.toString() || ''}
                onChange={(e) => handleInputChange('netPrice', e.target.value, 'prices')}
              />
              <Input
                label="Logistics"
                placeholder="Enter Logistics"
                value={formData.deliverySchedule?.[0].logisticalStatus || ''}
                onChange={(e) => handleInputChange('logistics', e.target.value)}
              />
              <Input
                label="Location"
                placeholder="Enter Location"
                value={formData.deliverySchedule?.[0].location || ''}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center mt-4">
            <Checkbox
              id="terms"
              checked={acceptTerms}
              onCheckedChange={(checked) => setAcceptTerms(!!checked)}
            />
            <label htmlFor="terms" className="ml-2 text-sm text-gray-600">Accept terms and condition</label>
          </div>
        </div>
        <DialogFooter className="p-4 border-t">
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={loading || !acceptTerms}>
            {loading ? 'Sending...' : 'Send'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddOrderLineModal;