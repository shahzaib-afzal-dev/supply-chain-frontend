import type { InvoiceItem } from "../types/invoice"

export const calculateItemAmount = (quantity: number, cost: number): number => {
  return quantity * cost
}

export const calculateSubtotal = (items: InvoiceItem[]): number => {
  return items.reduce((sum, item) => sum + item.amount, 0)
}

export const calculateTaxAmount = (subtotal: number, taxRate: number): number => {
  return (subtotal * taxRate) / 100
}

export const calculateDiscountAmount = (subtotal: number, discountRate: number): number => {
  return (subtotal * discountRate) / 100
}

export const calculateTotal = (subtotal: number, taxAmount: number, discountAmount: number): number => {
  return subtotal + taxAmount - discountAmount
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount)
}

export const formatDate = (date: string): string => {
  if (!date) return ""
  const d = new Date(date)
  return d.toLocaleDateString("en-GB") // DD/MM/YYYY format
}
