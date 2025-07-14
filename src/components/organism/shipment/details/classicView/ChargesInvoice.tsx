"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown, Plus, Trash2 } from "lucide-react"
import { useInvoice } from "@/hooks/useInvoice"
import { formatCurrency } from "@/utils/Calculations"
import { DiscountModal } from "./discount-modal"
import { useState } from "react"

const companies = [
  { name: "10AM CREATIVE", address: "EAST JAVA, INDONESIA 1845" },
  { name: "DESIGN STUDIO", address: "WEST JAVA, INDONESIA 2021" },
]

const recipients = [
  { id: "client1", name: "ABC Corporation" },
  { id: "client2", name: "XYZ Industries" },
  { id: "client3", name: "Tech Solutions Ltd" },
]

const paymentMethods = [
  { id: "bank", name: "Bank Transfer" },
  { id: "paypal", name: "PayPal" },
  { id: "stripe", name: "Credit Card" },
]

const taxOptions = [
  { id: "vat10", name: "VAT 10%", rate: 10 },
  { id: "vat15", name: "VAT 15%", rate: 15 },
  { id: "gst18", name: "GST 18%", rate: 18 },
]

export default function ChargesAndInvoice() {
  const { invoice, updateInvoice, updateItem, addItem, removeItem, updateTaxRate, updateDiscountRate } = useInvoice()
  const [selectedCompany, setSelectedCompany] = useState(0)
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false)

  const handleSaveDraft = () => {
    console.log("Saving draft...", invoice)
    alert("Invoice saved as draft!")
  }

  const handleSaveAndContinue = () => {
    console.log("Saving and continuing...", invoice)
    alert("Invoice saved and continuing!")
  }

  const handleDateChange = (field: "issuedDate" | "dueDate", value: string) => {
    updateInvoice({ [field]: value })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-1 md:p-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-gray-950">Create Invoice</h1>
          <div className="flex gap-3 flex-col md:flex-row">
            <Button variant="outline" className="px-6 bg-transparent" onClick={handleSaveDraft}>
              Save to Draft
            </Button>
            <Button className="px-6 sideBar hover:bg-blue-950" onClick={handleSaveAndContinue}>
              Save and Continue
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Invoice Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Company Header */}
            <div className="relative">
              <div
                className="sideBar text-white p-4 rounded-lg flex items-center justify-between cursor-pointer"
                onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
              >
                <div>
                  <h2 className="text-lg font-semibold">{companies[selectedCompany].name}</h2>
                  <p className="text-blue-200 text-sm">{companies[selectedCompany].address}</p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-blue-200 transition-transform ${showCompanyDropdown ? "rotate-180" : ""}`}
                />
              </div>

              {showCompanyDropdown && (
                <div className="absolute top-full left-0 right-0 bg-white border rounded-lg shadow-lg z-10 mt-1">
                  {companies.map((company, index) => (
                    <div
                      key={index}
                      className="p-4 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                      onClick={() => {
                        setSelectedCompany(index)
                        setShowCompanyDropdown(false)
                      }}
                    >
                      <div className="font-semibold">{company.name}</div>
                      <div className="text-sm text-gray-600">{company.address}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Invoice Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl py-4 px-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Invoice</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex flex-col">
                  <Label htmlFor="invoice-number" className="text-sm font-medium text-blue-900">
                    Invoice Number
                  </Label>
                  <input
                    id="invoice-number"
                    value={invoice.invoiceNumber}
                    onChange={(e) => updateInvoice({ invoiceNumber: e.target.value })}
                    className="mt-1 p-2 rounded-lg"
                  />
                </div>
                <div className="flex flex-col">
                  <Label htmlFor="po-number" className="text-sm font-medium text-blue-900">
                    P.O/S.O. Number
                  </Label>
                  <input
                    id="po-number"
                    value={invoice.poNumber}
                    onChange={(e) => updateInvoice({ poNumber: e.target.value })}
                    className="mt-1 p-2 rounded-lg"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="project-detail" className="text-sm font-medium text-blue-900">
                  Project Detail
                </Label>
                <Textarea
                  id="project-detail"
                  placeholder="Summary (e.g. project name, description of invoice)"
                  value={invoice.projectDetail}
                  onChange={(e) => updateInvoice({ projectDetail: e.target.value })}
                  className="mt-1 min-h-[80px]"
                />
              </div>

              {/* Items Table */}
              <div className="mb-6">
                <div className="sideBar text-white rounded-t-lg">
                  <div className="grid md:grid-cols-12 gap-4 p-3 text-sm font-medium">
                    <div className="col-span-5">Items</div>
                    <div className="col-span-2">QTY</div>
                    <div className="col-span-2">Cost</div>
                    <div className="col-span-2">Amount</div>
                    <div className="col-span-1"></div>
                  </div>
                </div>
                <div className="border border-t-0 rounded-b-lg">
                  {invoice.items.map((item) => (
                    <div key={item.id} className="grid md:grid-cols-12 gap-2 items-center p-2 border-b last:border-b-0">
                      <div className="col-span-5">
                        <input
                          placeholder="Enter item"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, { description: e.target.value })}
                          className="border-0 shadow-none px-2  rounded-lg h-8"
                        />
                      </div>
                      <div className="col-span-1">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                          className="border shadow-none p-0 rounded-lg h-8 w-12 text-center"
                          min="1"
                        />
                      </div>
                      <div className="col-span-2">
                        <div className="flex items-center">
                          <span className="text-sm text-gray-500 mr-0 text-center">US$</span>
                          <input
                            type="number"
                            value={item.cost}
                            onChange={(e) => updateItem(item.id, { cost: Number(e.target.value) })}
                            className="border-0 shadow-none px-0 text-center rounded-lg h-8 w-24"
                            min="0"
                            step="0.01"
                          />
                        </div>
                      </div>
                      <div className="col-span-2 text-end">
                        <span className="text-sm text-gray-500">{formatCurrency(item.amount)}</span>
                      </div>
                      <div className="col-span-1">
                        {invoice.items.length > 1 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" onClick={addItem} className="mt-2 w-full bg-transparent">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </div>

              {/* Tax Section */}
              <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                <span className="text-sm text-gray-700">Edit Income Account</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">TAX</span>
                  <Select
                    onValueChange={(value) => {
                      const selectedTax = taxOptions.find((tax) => tax.id === value)
                      if (selectedTax) {
                        updateTaxRate(selectedTax.rate)
                      }
                    }}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Select a tax" />
                    </SelectTrigger>
                    <SelectContent>
                      {taxOptions.map((tax) => (
                        <SelectItem key={tax.id} value={tax.id}>
                          {tax.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Notes/Terms */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-medium text-blue-950 mb-4">Notes / Terms</h3>
              <Textarea
                placeholder="Enter note or terms of services"
                value={invoice.notes}
                onChange={(e) => updateInvoice({ notes: e.target.value })}
                className="min-h-[120px]"
              />
            </div>
          </div>

          {/* Right Column - Invoice Information & Payment */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-lg font-medium text-blue-950 mb-4">Invoice Information & Payment</h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="send-to" className="text-sm font-medium text-blue-900">
                    Send To
                  </Label>
                  <Select onValueChange={(value) => updateInvoice({ sendTo: value })}>
                    <SelectTrigger className="mt-1 selectbtnwithShadow">
                      <SelectValue placeholder="Select one recipient" />
                    </SelectTrigger>
                    <SelectContent>
                      {recipients.map((recipient) => (
                        <SelectItem key={recipient.id} value={recipient.id}>
                          {recipient.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="payment-method" className="text-sm font-medium text-blue-900">
                    Payment Method
                  </Label>
                  <Select onValueChange={(value) => updateInvoice({ paymentMethod: value })}>
                    <SelectTrigger className="mt-1 selectbtnwithShadow">
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem key={method.id} value={method.id}>
                          {method.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="issued-date" className="text-sm font-medium text-blue-900">
                      Issued Date
                    </Label>
                    <input
                      id="issued-date"
                      type="date"
                      value={invoice.issuedDate}
                      onChange={(e) => handleDateChange("issuedDate", e.target.value)}
                      className="mt-1 p-2 rounded-lg hover:cursor-pointer"
                    />
                  </div>
                  <div>
                    <Label htmlFor="due-date" className="text-sm font-medium text-blue-900">
                      Due Date
                    </Label>
                    <input
                      id="due-date"
                      type="date"
                      value={invoice.dueDate}
                      onChange={(e) => handleDateChange("dueDate", e.target.value)}
                      className="mt-1 p-2 rounded-lg hover:cursor-pointer"
                    />
                  </div>
                </div>

                <div className="pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Subtotal</span>
                    <span className="text-sm text-gray-900">{formatCurrency(invoice.subtotal)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Tax</span>
                    <span className="text-sm text-gray-900">
                      {invoice.taxAmount > 0 ? formatCurrency(invoice.taxAmount) : "—"}
                    </span>
                  </div>
                  {invoice.discountAmount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">Discount ({invoice.discountRate}%)</span>
                      <span className="text-sm text-red-600">-{formatCurrency(invoice.discountAmount)}</span>
                    </div>
                  )}
                  <div className="pt-2">
                    <DiscountModal currentDiscount={invoice.discountRate} onApplyDiscount={updateDiscountRate} />
                  </div>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="sideBar text-white rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total</span>
                <span className="font-semibold">{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}