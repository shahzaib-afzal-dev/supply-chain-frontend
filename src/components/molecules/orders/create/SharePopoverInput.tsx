"use client"

import type React from "react"
import { useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
// import Image from "next/image"
// import googlesvg from '@/assets/productDevelopment/googleDrive.svg'
// import onesvg from '@/assets/productDevelopment/oneDrive.svg'
// import dropboxsvg from '@/assets/productDevelopment/dropbox.svg'
import SharedLinkComponent from "@/components/organism/product-development/boardView/sharedLink"

interface SharePopoverProps {
  trigger: React.ReactNode
  align?: "start" | "center" | "end"
}

export default function SharePopoverInput({ trigger, align = "end" }: SharePopoverProps) {
  const [isSharePopover, setIsSharePopover] = useState(false)

  return (
    <div>
      <Popover open={isSharePopover} onOpenChange={setIsSharePopover}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent className="productdevelopmentpopup md:w-[550px] p-0 text-[#012F53]" align={align}>
          <div className="p-4">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-semibold">Share Drive Links</h3>
              <Button
                variant="link"
                className="h-auto p-0 text-sm text-blue-950"
                onClick={() => setIsSharePopover(false)}
              >
                <X />
              </Button>
            </div>
            <div className="space-y-4">
              {/* Filter By Name */}
              {/* <div>
                <Label className="mb-2 block text-sm font-medium">Select Drive</Label>
                <Select defaultValue="google">
                  <SelectTrigger className="rounded-lg bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">
                      <div className="flex items-center gap-2">
                        <Image src={googlesvg} alt="" className="h-4 w-4" />
                        Google Drive
                      </div>
                    </SelectItem>
                    <SelectItem value="one">
                      <div className="flex items-center gap-2">
                        <Image src={onesvg} alt="" className="h-4 w-4" />
                        One Drive
                      </div>
                    </SelectItem>
                    <SelectItem value="drop">
                      <div className="flex items-center gap-2">
                        <Image src={dropboxsvg} alt="" className="h-4 w-4" />
                        Dropbox
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div> */}
              <SharedLinkComponent/>
              <div className="h-px w-full bg-gray-200" />
              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  className="sideBar w-full rounded-full px-4 py-2 text-white"
                  onClick={() => setIsSharePopover(false)}
                >
                  Save & Continue
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
