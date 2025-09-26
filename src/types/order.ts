// types/order.ts (or your types file)
export interface CustomField {
  label: string
  fieldName: string
  value: string | number // Allow both string and number
  type: 'text' | 'number'
}

export type DocumentUpload = {
  name: string
  description: string
  type: string
  file: File
}

export interface Document {
  _id: string
  name: string
  url: string
  type: string
  description: string
  createdAt?: string
}

export interface OrderFormData {
  // General section
  vendorName: string
  contact: string
  documentDate: string
  buyFrom: string
  address: string
  address2: string
  contactNo: string
  contactPerson: string
  postingDate: string
  dueDate: string
  vendorInvoiceNo: string
  purchaserCode: string
  noOfArchivedVersions: string
  orderDate: string
  quoteNo: string
  vendorOrderNo: string
  vendorShipmentNo: string
  alternateVendorAddress: string
  responsibilityCenter: string
  assignedUserId: string
  status: string
  priority: string

  // Order lines
  orderLines: OrderLine[]

  // Payment information
  shipTo: string
  remitToCode: string
  payTo: string
  transactionSpecial: string
  transactionType: string
  entryPoint: string
  transportMethod: string
  area: string
  prepaymentPercent: string
  compressPrePay: boolean
  prepmtPayment: string
  prepaymentDue: string

  // New hidden fields for IDs and required data
  supplierCompany: string
  supplierId: string
  supplierAccountNumber: string
  supplierCountry: string
  supplierState: string
  supplierCity: string
  supplierZipCode: string

  // Buyer information
  buyerName: string
  buyerAddress: string
  buyerAddress2: string
  buyerCity: string
  buyerState: string
  buyerZipCode: string
  buyerCountry: string
  buyerContactNo: string
  buyerContactPerson: string

  // Custom fields
  customFields: CustomField[]
  brand: string
  carrier: string
  documents: (Document | DocumentUpload)[] // Top-level documents (server-ready; use DocumentUpload[] temporarily if pre-upload)
}

export interface OrderLine {
  id: number
  selected: boolean
  type: string
  no: string
  hasError: boolean
  description: string
  locationCode: string
  binCode1: string
  binCode2: string
  quantity: string
  reservedQuantity: string
  unitOfMeasureCode: string
  directUnitCost: string
  lineAmount: string
  qtyToReceive: string
  qtyToInvoice: string
  documents: (Document | DocumentUpload)[] // Aligned with backend Document[]
  customFields: CustomField[]
  scheduledDate: string
  scheduledLocation: string
  grossWeight: string
  itemManagement?: string
}

// headers configuration for CSV export (retained for completeness)
export interface Order {
  _id: string
  createdBy: string
  status: string
  priority: string
  recipient: string
  carrier: string
  brand: string
  createdAt: string
  // Add other order fields as needed
}

export const orderHeaders: Array<{ key: keyof Order; label: string }> = [
  { key: '_id', label: 'ID' },
  { key: 'createdBy', label: 'Created By' },
  { key: 'status', label: 'Status' },
  { key: 'priority', label: 'Priority' },
  { key: 'recipient', label: 'Recipient' },
  { key: 'carrier', label: 'Carrier' },
  { key: 'brand', label: 'Brand' },
  { key: 'createdAt', label: 'Created At' }
  // Add other headers as needed
]
