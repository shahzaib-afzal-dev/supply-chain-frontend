"use client"

import { useState, useCallback } from "react"
import type { Invoice, InvoiceItem } from "../types/invoice"
import {
  calculateItemAmount,
  calculateSubtotal,
  calculateTaxAmount,
  calculateDiscountAmount,
  calculateTotal,
} from "../utils/Calculations"

const initialInvoice: Invoice = {
  invoiceNumber: "003",
  poNumber: "INV181223000002",
  projectDetail: "",
  items: [
    {
      id: "1",
      description: "",
      quantity: 1,
      cost: 0,
      amount: 0,
    },
  ],
  sendTo: "",
  paymentMethod: "",
  issuedDate: "",
  dueDate: "",
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  discountRate: 0,
  discountAmount: 0,
  total: 0,
  notes: "",
}

export const useInvoice = () => {
  const [invoice, setInvoice] = useState<Invoice>(initialInvoice)

  const updateInvoice = useCallback((updates: Partial<Invoice>) => {
    setInvoice((prev) => ({ ...prev, ...updates }))
  }, [])

  const updateItem = useCallback((itemId: string, updates: Partial<InvoiceItem>) => {
    setInvoice((prev) => {
      const updatedItems = prev.items.map((item) => {
        if (item.id === itemId) {
          const updatedItem = { ...item, ...updates }
          updatedItem.amount = calculateItemAmount(updatedItem.quantity, updatedItem.cost)
          return updatedItem
        }
        return item
      })

      const subtotal = calculateSubtotal(updatedItems)
      const taxAmount = calculateTaxAmount(subtotal, prev.taxRate)
      const discountAmount = calculateDiscountAmount(subtotal, prev.discountRate)
      const total = calculateTotal(subtotal, taxAmount, discountAmount)

      return {
        ...prev,
        items: updatedItems,
        subtotal,
        taxAmount,
        discountAmount,
        total,
      }
    })
  }, [])

  const addItem = useCallback(() => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      cost: 0,
      amount: 0,
    }
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }))
  }, [])

  const removeItem = useCallback((itemId: string) => {
    setInvoice((prev) => {
      const updatedItems = prev.items.filter((item) => item.id !== itemId)
      const subtotal = calculateSubtotal(updatedItems)
      const taxAmount = calculateTaxAmount(subtotal, prev.taxRate)
      const discountAmount = calculateDiscountAmount(subtotal, prev.discountRate)
      const total = calculateTotal(subtotal, taxAmount, discountAmount)

      return {
        ...prev,
        items: updatedItems,
        subtotal,
        taxAmount,
        discountAmount,
        total,
      }
    })
  }, [])

  const updateTaxRate = useCallback((taxRate: number) => {
    setInvoice((prev) => {
      const taxAmount = calculateTaxAmount(prev.subtotal, taxRate)
      const total = calculateTotal(prev.subtotal, taxAmount, prev.discountAmount)

      return {
        ...prev,
        taxRate,
        taxAmount,
        total,
      }
    })
  }, [])

  const updateDiscountRate = useCallback((discountRate: number) => {
    setInvoice((prev) => {
      const discountAmount = calculateDiscountAmount(prev.subtotal, discountRate)
      const total = calculateTotal(prev.subtotal, prev.taxAmount, discountAmount)

      return {
        ...prev,
        discountRate,
        discountAmount,
        total,
      }
    })
  }, [])

  return {
    invoice,
    updateInvoice,
    updateItem,
    addItem,
    removeItem,
    updateTaxRate,
    updateDiscountRate,
  }
}
