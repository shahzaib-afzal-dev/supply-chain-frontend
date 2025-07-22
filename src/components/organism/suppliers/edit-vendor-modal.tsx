"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface Vendor {
  vendorId: string
  vendor: string
  contactName: string
  address: string
  category: string
  country: string
  additionalInformation: string
  logistics: string
}

interface EditVendorModalProps {
  vendor: Vendor
  isOpen: boolean
  onSave: (vendor: Vendor) => void
  onCancel: () => void
}

export default function EditVendorModal({ vendor, isOpen, onSave, onCancel }: EditVendorModalProps) {
  const [formData, setFormData] = useState<Vendor>(vendor)

  const handleInputChange = (field: keyof Vendor, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    onSave(formData)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onCancel}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Vendor</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="vendorId">Vendor ID</Label>
            <input
              id="vendorId"
              value={formData.vendorId}
              onChange={(e) => handleInputChange("vendorId", e.target.value)}
              className="p-1 w-full border rounded-lg"
            />
          </div>
          <div>
            <Label htmlFor="vendor">Vendor Name</Label>
            <input id="vendor" value={formData.vendor} onChange={(e) => handleInputChange("vendor", e.target.value)} className="p-1 w-full border rounded-lg"/>
          </div>
          <div>
            <Label htmlFor="contactName">Contact Name</Label>
            <input
              id="contactName"
              value={formData.contactName}
              onChange={(e) => handleInputChange("contactName", e.target.value)}
              className="p-1 w-full border rounded-lg"
            />
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              className="p-1 w-full border rounded-lg"
            />
          </div>
          <div>
            <Label htmlFor="country">Country</Label>
            <input
              id="country"
              value={formData.country}
              onChange={(e) => handleInputChange("country", e.target.value)}
              className="p-1 w-full border rounded-lg"
            />
          </div>
          <div>
            <Label htmlFor="additionalInformation">Additional Information</Label>
            <Textarea
              id="additionalInformation"
              value={formData.additionalInformation}
              onChange={(e) => handleInputChange("additionalInformation", e.target.value)}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
