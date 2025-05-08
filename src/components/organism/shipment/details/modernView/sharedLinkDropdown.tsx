/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import googleDrivesvg from "@/assets/productDevelopment/googleDrive.svg"
import oneDrivesvg from "@/assets/productDevelopment/oneDrive.svg"
import dropboxsvg from "@/assets/productDevelopment/dropbox.svg"

// Example drive options - replace with your actual data
const driveOptions = [
  {
    name: "Google Drive",
    icon: googleDrivesvg,
    bgColor: "bg-blue-950",
  },
  {
    name: "Dropbox",
    icon: oneDrivesvg,
    bgColor: "bg-blue-950",
  },
  {
    name: "OneDrive",
    icon: dropboxsvg,
    bgColor: "bg-blue-950",
  },
]

interface DriveDropdownProps {
  className?: string
  onSelect?: (drive: any) => void
}

export default function DriveDropdown({ className = "", onSelect }: DriveDropdownProps) {
  const [selectedDrive, setSelectedDrive] = useState(driveOptions[0])

  const handleDriveSelect = (drive:any) => {
    setSelectedDrive(drive)
    if (onSelect) {
      onSelect(drive)
    }
  }

  return (
    <div className={`text-xs text-slate-600 ${className}`}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="productTaskGoogleDriveBtn mr-1 flex items-center rounded-xl px-3 py-2">
            <div className="flex items-center gap-2">
              {/* <div className="mr-2"> */}
                <Image
                  src={selectedDrive.icon || "/placeholder.svg"}
                  alt={selectedDrive.name}
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              {/* </div> */}
              <span className="text-sm font-medium">{selectedDrive.name}</span>
            </div>
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64 bg-[#D0D9E2F5] rounded-lg border-2 border-white">
          <DropdownMenuLabel className="text-sm text-gray-600 font-medium">Select Drive</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup className="p-2">
            {driveOptions.map((drive, index) => (
              <DropdownMenuItem
                key={index}
                className={`w-full hover:cursor-pointer ${drive.name === selectedDrive.name ? drive.bgColor : "bg-white border border-gray-200"} rounded-xl p-3 flex items-center mb-2 last:mb-0`}
                onClick={() => handleDriveSelect(drive)}
              >
                <div className="flex items-center justify-center w-6 h-6 mr-2">
                  <Image
                    src={drive.icon || "/placeholder.svg"}
                    alt={drive.name}
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                </div>
                <span className={`text-sm ${drive.name === selectedDrive.name ? "text-white" : "text-gray-600"}`}>
                  {drive.name}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
