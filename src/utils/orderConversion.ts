// utils/orderConversion.ts
import {
  OrderFormData,
  OrderLine,
  CustomField,
  Document,
  DocumentUpload
} from '@/types/order'
import {
  PurchaseOrder,
  Party,
  Address,
  Line
} from '@/store/modules/purchaseorder/types'
import { User } from '@/store/modules/user/types'

// Utility to validate priority (type-safe cast)
const validPriorities = ['p1', 'p2', 'p3'] as const
const isValidPriority = (value: string): value is PurchaseOrder['priority'] =>
  validPriorities.includes(value as PurchaseOrder['priority'])

// Utility to validate status (type-safe cast)
const validStatuses = [
  'Issued',
  'In Progress',
  'Confirmed',
  'Completed',
  'Cancelled',
  'Rejected',
  'Reopened'
] as const
const isValidStatus = (value: string): value is PurchaseOrder['status'] =>
  validStatuses.includes(value as PurchaseOrder['status'])

// Helper to filter uploads to server docs only
export const filterToDocuments = (
  docs: (Document | DocumentUpload)[]
): Document[] => docs.filter((d): d is Document => '_id' in d && 'url' in d)

// Helper for creating supplier address from form data
export const createSupplierAddressFromFormData = (
  formData: OrderFormData
): Address => ({
  addressLines: [formData.address, formData.address2].filter(Boolean),
  postalCode: formData.supplierZipCode,
  city: formData.supplierCity,
  countryCodeIso2: formData.supplierCountry || 'US',
  countryName: formData.supplierCountry
})

// Helper for creating buyer address from form data
export const createBuyerAddressFromFormData = (
  formData: OrderFormData
): Address => ({
  addressLines: [formData.buyerAddress, formData.buyerAddress2].filter(Boolean),
  postalCode: formData.buyerZipCode,
  city: formData.buyerCity,
  countryCodeIso2: formData.buyerCountry || 'US',
  countryName: formData.buyerCountry
})

// Helper for creating supplier party
export const createSupplierPartyFromFormData = (
  formData: OrderFormData
): Party => ({
  id: formData.supplierId,
  idScheme: 'default',
  flag: formData.supplierCountry || 'US',
  name: formData.vendorName,
  names: [formData.vendorName],
  address: createSupplierAddressFromFormData(formData),
  position: 'supplier',
  profileImage: ''
})

// Helper for creating buyer party
export const createBuyerPartyFromFormData = (
  formData: OrderFormData,
  currentUser: User
): Party => ({
  id: currentUser?.id || 'default-buyer-id',
  idScheme: 'default',
  flag: formData.buyerCountry || 'US',
  name: formData.buyerName || currentUser?.name || 'Default Buyer',
  names: [formData.buyerName || currentUser?.name || 'Default Buyer'],
  address: createBuyerAddressFromFormData(formData),
  position: 'buyer',
  profileImage: ''
})

// Helper for mapping CustomField to the backend format (fieldValue: string)
const mapCustomFieldToBackend = (
  cf: CustomField
): { fieldName: string; fieldValue: string } => ({
  fieldName: cf.fieldName,
  fieldValue: String(cf.value ?? '')
})

// Helper for creating order lines
export const createLinesFromFormData = (orderLines: OrderLine[]): Line[] => {
  return orderLines
    .filter(line => line.no && parseFloat(line.quantity) > 0)
    .map((line, index) => ({
      position: (index + 1).toString(),
      row: (index + 1).toString(),
      item: {
        number: line.no,
        revision: '1',
        name: line.description || 'Unnamed Item',
        purchaseUnitOfMeasureIso: line.unitOfMeasureCode || 'PCS',
        supplierItemNumber: line.no
      },
      itemManagement: line.itemManagement || '',
      itemDetails: {
        countryOfOriginCodeIso2: 'US',
        combinedNomenclatureCode: '',
        netWeight: parseFloat(line.grossWeight) || 0,
        netWeightUnitOfMeasureIso: 'KG',
        dangerousGoodsCodeUnece: '',
        serialNumber: '',
        batchNumber: ''
      },
      deliverySchedule: line.scheduledDate
        ? [
            {
              date: new Date(line.scheduledDate).toISOString(),
              quantity: parseFloat(line.quantity) || 0,
              location: line.scheduledLocation || 'Warehouse A',
              status: 'Issued',
              logisticalStatus: 'Open'
            }
          ]
        : [],
      scheduledDelivery: line.scheduledDate
        ? new Date(line.scheduledDate).toISOString()
        : new Date().toISOString(),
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
      documents: filterToDocuments(line.documents), // Filter to Document[]
      customFields: line.customFields?.map(mapCustomFieldToBackend) || [],
      notes: [],
      labels: []
    }))
}

// Main converter function
export const convertFormDataToPurchaseOrder = (
  formData: OrderFormData,
  currentUser: User
): Partial<PurchaseOrder> => {
  const supplierParty = createSupplierPartyFromFormData(formData)
  const buyerParty = createBuyerPartyFromFormData(formData, currentUser)
  const destination = createSupplierAddressFromFormData(formData)

  return {
    supplierCompany: formData.supplierCompany,
    supplierId: formData.supplierId,
    supplierAccountNumber: formData.supplierAccountNumber || 'DEFAULT-ACCT-001',
    reference1: formData.vendorInvoiceNo || '',
    reference2: formData.quoteNo || '',
    brand: formData.brand,
    carrier: formData.carrier,
    priority: isValidPriority(formData.priority) ? formData.priority : 'p2',
    supplierParty,
    buyerParty,
    buyerAccountingParty: buyerParty,
    purchaseOrderNumber: formData.vendorOrderNo || `PO-${Date.now()}`,
    destination,
    contactEmail:
      currentUser?.email || formData.buyerContactPerson || 'buyer@example.com',
    supplierContactEmail: formData.contact || 'supplier@example.com',
    description: `Order from ${formData.vendorName}`,
    terms: 'Net 30',
    indicators: [],
    properties: {},
    notes: [],
    labels: [],
    status: isValidStatus(formData.status) ? formData.status : 'Issued',
    logisticalStatus: 'Open',
    orderType: 'Purchase',
    lines: createLinesFromFormData(formData.orderLines),
    erpIssueDateTime: new Date().toISOString(),
    erpIssuedBy: currentUser?.name || 'system',
    documents: filterToDocuments(formData.documents), // Filter to Document[]
    customFields: formData.customFields?.map(mapCustomFieldToBackend) || [],
    createdBy: currentUser?.id || buyerParty.id,
    noos: '',
    promotion: '',
    checklist: []
  }
}
