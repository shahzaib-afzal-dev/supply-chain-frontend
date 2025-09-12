export interface OrderFormData {
  // General section
  vendorName: string
  contact: string
  documentDate: string
  buyFrom: string
  address: string
  address2: string
  city: string
  state: string
  zipCode: string
  country: string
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
  unitOfMeasureCode: string // Changed from Unitofmeasurecode
  directUnitCost: string // Changed from DirectUnit
  lineAmount: string // Changed from LineAmount
  qtyToReceive: string // Changed from QtyToReceive
  qtyToInvoice: string // Changed from QtyToInvoice
}
