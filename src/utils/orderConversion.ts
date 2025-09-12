import { OrderFormData } from '@/types/order';
import { PurchaseOrder, Party, Address, Line } from '@/store/modules/purchaseorder/types';

// Helper for Address (no _id)
export const createAddressFromFormData = (formData: OrderFormData): Address => ({
  addressLines: [formData.address, formData.address2].filter(Boolean),
  postalCode: formData.zipCode,
  city: formData.city,
  countryCodeIso2: formData.country,
  countryName: formData.country === 'US' ? 'United States' : ''
});

// Helper for Party (no _id)
export const createPartyFromFormData = (formData: OrderFormData): Party => ({
  id: formData.supplierId,  // Supplier user ID
  idScheme: 'default',
  flag: 'US',
  name: formData.vendorName,  // Company name
  names: [formData.vendorName],
  address: createAddressFromFormData(formData),
  position: 'supplier',
  profileImage: ''
});

// Helper for Lines (no _ids, parse numbers)
export const createLinesFromFormData = (orderLines: OrderFormData['orderLines']): Line[] => {
  return orderLines
    .filter(line => line.no && parseFloat(line.quantity) > 0)  // Filter invalid lines professionally
    .map((line, index) => ({
      position: (index + 1).toString(),
      row: (index + 1).toString(),
      item: {
        number: line.no || `ITEM-${index + 1}`,
        revision: '1',
        name: line.description || 'Unnamed Item',
        purchaseUnitOfMeasureIso: line.unitOfMeasureCode || 'PCS',
        supplierItemNumber: line.no || `SUP-${index + 1}`
      },
      itemDetails: {
        countryOfOriginCodeIso2: 'US',
        combinedNomenclatureCode: '',
        netWeight: 0,
        netWeightUnitOfMeasureIso: 'KG',
        dangerousGoodsCodeUnece: '',
        serialNumber: '',
        batchNumber: ''
      },
      deliverySchedule: [],
      scheduledDelivery: new Date().toISOString(),
      prices: {
        priceInTransactionCurrency: {
          value: parseFloat(line.directUnitCost) || 0,
          currencyIso: 'USD'
        },
        priceInBaseCurrency: {
          value: parseFloat(line.directUnitCost) || 0,
          currencyIso: 'USD'
        },
        grossPrice: parseFloat(line.lineAmount) || 0,
        discountPercentage: 0,
        netPrice: parseFloat(line.lineAmount) || 0,
        priceUnitOfMeasureIso: line.unitOfMeasureCode || 'PCS',
        priceUnitQuantity: parseFloat(line.quantity) || 1
      },
      chargeLines: [],
      description: line.description || '',
      terms: '',
      contractNumber: '',
      contractPosition: '',
      projectNumber: '',
      productionNumber: '',
      salesOrderNumber: '',
      indicators: [],
      properties: {},
      documents: [],
      customFields: [],
      notes: [],
      labels: []
    }));
};

// Main converter (match Postman structure)
export const convertFormDataToPurchaseOrder = (formData: OrderFormData): Partial<PurchaseOrder> => {
  const supplierParty = createPartyFromFormData(formData);
  const destination = createAddressFromFormData(formData);  // Reuse for destination (customize if needed)

  return {
    supplierCompany: formData.supplierCompany,
    supplierId: formData.supplierId,
    supplierAccountNumber: formData.supplierAccountNumber || 'DEFAULT-ACCT-001',
    reference1: formData.vendorInvoiceNo || '',
    reference2: formData.quoteNo || '',
    brand: formData.vendorName,  // Use name, not ID
    carrier: 'Standard',
    priority: 'p2',
    supplierParty,
    purchaseOrderNumber: formData.vendorOrderNo || `PO-${Date.now()}`,
    destination,
    contactEmail: formData.contactPerson || 'buyer@example.com',  // Default email
    supplierContactEmail: formData.contact || 'supplier@example.com',  // Default email
    description: `Order from ${formData.vendorName}`,
    terms: 'Net 30',
    indicators: [],
    properties: {},
    notes: [],
    labels: [],
    status: 'Issued',
    logisticalStatus: 'Open',
    orderType: 'Purchase',
    lines: createLinesFromFormData(formData.orderLines),
    erpIssueDateTime: new Date().toISOString(),
    erpIssuedBy: 'system'
  };
};