"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface DiscountModalProps {
  currentDiscount: number
  onApplyDiscount: (discount: number) => void
}

export function DiscountModal({ currentDiscount, onApplyDiscount }: DiscountModalProps) {
  const [discount, setDiscount] = useState(currentDiscount)
  const [isOpen, setIsOpen] = useState(false)

  const handleApply = () => {
    onApplyDiscount(discount)
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="text-sm text-blue-600 hover:text-blue-700">
          {currentDiscount > 0 ? `Edit Discount (${currentDiscount}%)` : "Add Discount"}
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Discount</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="discount">Discount Percentage</Label>
            <input
              id="discount"
              type="number"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              placeholder="Enter discount percentage"
              min="0"
              max="100"
              className="p-2 ml-4 rounded-lg"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply}>Apply Discount</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
