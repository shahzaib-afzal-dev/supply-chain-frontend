export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  cost: number
  amount: number
}

export interface Invoice {
  invoiceNumber: string
  poNumber: string
  projectDetail: string
  items: InvoiceItem[]
  sendTo: string
  paymentMethod: string
  issuedDate: string
  dueDate: string
  subtotal: number
  taxRate: number
  taxAmount: number
  discountRate: number
  discountAmount: number
  total: number
  notes: string
}

export interface Company {
  name: string
  address: string
}
