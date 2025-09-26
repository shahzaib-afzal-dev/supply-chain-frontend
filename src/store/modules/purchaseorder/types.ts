// store/modules/purchaseorder/types.ts
export interface Address {
  addressLines: string[]
  postalCode: string
  city: string
  countryCodeIso2: string
  countryName: string
  _id?: string // Optional for creation
}

export interface Party {
  id?: string
  idScheme: string
  flag?: string
  name?: string
  names?: string[]
  address: Address
  _id?: string // Optional
  position: string
  profileImage: string
}
export function isParty(value: string | Party): value is Party {
  return typeof value === 'object' && value !== null && 'name' in value
}

export interface Price {
  value: number
  currencyIso: string
}

export interface ChargeLine {
  position: string
  chargeTypeCode: string
  chargeDescription: string
  quantity: number
  price: {
    priceInTransactionCurrency: Price
    priceInBaseCurrency: Price
    grossPrice: number
    netPrice: number
    priceUnitOfMeasureIso: string
    priceUnitQuantity: number
    _id?: string // Optional
  }
  _id?: string // Optional
}
export interface Item {
  number: string
  revision: string
  name: string
  purchaseUnitOfMeasureIso: string
  supplierItemNumber: string
  _id?: string // Optional
}

export interface ItemDetails {
  countryOfOriginCodeIso2: string
  combinedNomenclatureCode: string
  netWeight: number
  netWeightUnitOfMeasureIso: string
  dangerousGoodsCodeUnece: string
  serialNumber: string
  batchNumber: string
  _id?: string // Optional
}

export interface DeliverySchedule {
  date: string
  quantity: number
  location: string
  status:
    | 'Issued'
    | 'In Progress'
    | 'Confirmed'
    | 'Completed'
    | 'Cancelled'
    | 'Rejected'
    | 'Reopened'
  logisticalStatus:
    | 'Open'
    | 'Produced'
    | 'Ready to Ship'
    | 'Shipped'
    | 'Delivered'
}

export interface CustomField {
  fieldName: string
  fieldValue: string
  _id?: string // Optional
}

export interface Document {
  _id: string
  name: string
  url: string
  type: string
  description: string
  publicId?: string
  size?: number
  originalName?: string
  fileExtension?: string | null
  createdAt?: string
}

export interface ChecklistItem {
  id: string
  description: string
  completed: boolean
  createdAt: string
  _id?: string // Optional
}

export interface Line {
  position: string
  row: string
  item: Item
  itemManagement: string
  itemDetails: ItemDetails
  deliverySchedule: DeliverySchedule[]
  scheduledDelivery: string
  prices: {
    priceInTransactionCurrency: Price
    priceInBaseCurrency: Price
    grossPrice: number
    discountPercentage: number
    netPrice: number
    priceUnitOfMeasureIso: string
    priceUnitQuantity: number
    _id?: string
  }
  chargeLines: ChargeLine[]
  description: string
  terms: string
  contractNumber: string
  contractPosition: string
  projectNumber: string
  productionNumber: string
  salesOrderNumber: string
  indicators: string[]
  properties: { [key: string]: string }
  documents: Document[]
  customFields: CustomField[]
  notes: string[]
  labels: string[]
  _id?: string
}

export interface PurchaseOrder {
  _id: string
  createdBy: string | Party
  buyerCompany: string
  supplierCompany: string
  noos: string
  promotion: string
  reference1: string
  reference2: string
  brand: string
  carrier: string
  priority: 'p1' | 'p2' | 'p3'
  supplierId: string | Party 
  buyerParty: Party
  buyerAccountingParty: Party
  supplierAccountNumber: string
  supplierParty: Party
  purchaseOrderNumber: string
  destination: Address
  contactEmail: string
  supplierContactEmail: string
  description: string
  terms: string
  indicators: string[]
  properties: { [key: string]: string }
  notes: string[]
  labels: string[]
  status:
    | 'Issued'
    | 'In Progress'
    | 'Confirmed'
    | 'Completed'
    | 'Cancelled'
    | 'Rejected'
    | 'Reopened'
  logisticalStatus:
    | 'Open'
    | 'Produced'
    | 'Ready to Ship'
    | 'Shipped'
    | 'Delivered'
  orderType: 'Purchase' | 'Forecast' | 'RFQ'
  lines: Line[]
  erpIssueDateTime: string
  erpIssuedBy: string
  documents: Document[]
  checklist: ChecklistItem[]
  customFields: CustomField[]
  createdAt: string
  updatedAt: string
  __v: number
}

export interface PurchaseOrderResponse {
  success: boolean
  orders: PurchaseOrder[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}

export interface OrderLine {
  _id: string
  position: string
  row: string
  description: string
  terms: string
  contractNumber: string
  contractPosition: string
  projectNumber: string
  productionNumber: string
  salesOrderNumber: string
  scheduledDelivery: string
  indicators?: string[]
  notes?: string[]
  labels?: string[]
  documents?: unknown[]
  properties?: Record<string, string>

  item: {
    _id: string
    number: string
    revision: string
    name: string
    purchaseUnitOfMeasureIso: string
    supplierItemNumber: string
  }

  itemDetails: {
    _id: string
    countryOfOriginCodeIso2: string
    combinedNomenclatureCode: string
    netWeight: number
    netWeightUnitOfMeasureIso: string
    dangerousGoodsCodeUnece: string
    serialNumber: string
    batchNumber: string
  }

  deliverySchedule: {
    _id: string
    date: string
    quantity: number
    location: string
    status: string
    logisticalStatus: string
  }[]

  prices: {
    _id: string
    grossPrice: number
    discountPercentage: number
    netPrice: number
    priceUnitOfMeasureIso: string
    priceUnitQuantity: number
    priceInTransactionCurrency: {
      value: number
      currencyIso: string
    }
    priceInBaseCurrency: {
      value: number
      currencyIso: string
    }
  }

  chargeLines: {
    _id: string
    position: string
    chargeTypeCode: string
    chargeDescription: string
    quantity: number
    price: {
      _id: string
      grossPrice: number
      netPrice: number
      priceUnitOfMeasureIso: string
      priceUnitQuantity: number
      priceInTransactionCurrency: {
        value: number
        currencyIso: string
      }
      priceInBaseCurrency: {
        value: number
        currencyIso: string
      }
    }
  }[]

  customFields?: {
    _id: string
    fieldName: string
    fieldValue: string
  }[]
}

// types/order.ts (or add to your existing types)
export interface Order {
  _id: string
  createdBy: string
  // reference1: string
  // reference2: string
  status: string
  priority: string
  recipient: string
  carrier: string
  brand: string
  createdAt: string
  // Add other order fields as needed
}

// headers configuration for CSV export
export const orderHeaders: Array<{ key: keyof Order; label: string }> = [
  { key: '_id', label: 'ID' },
  { key: 'createdBy', label: 'Created By' },
  // { key: 'reference1', label: 'Reference 1' },
  // { key: 'reference2', label: 'Reference 2' },
  { key: 'status', label: 'Status' },
  { key: 'priority', label: 'Priority' },
  { key: 'recipient', label: 'Recipient' },
  { key: 'carrier', label: 'Carrier' },
  { key: 'brand', label: 'Brand' },
  { key: 'createdAt', label: 'Created At' }
  // Add other headers as needed
]
