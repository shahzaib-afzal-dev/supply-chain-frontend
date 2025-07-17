"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import googleDrivesvg from "@/assets/productDevelopment/googleDrive.svg"
import oneDrivesvg from "@/assets/productDevelopment/oneDrive.svg"
import dropboxsvg from "@/assets/productDevelopment/dropbox.svg"
import Image from "next/image"

type DriveOption = {
  name: string
  icon: string
  bgColor: string
  textColor: string
}

export default function SharedLinkComponent() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [selectedDrive, setSelectedDrive] = useState<DriveOption>({
    name: "Google Drive",
    icon: googleDrivesvg,
    bgColor: "bg-gray-900",
    textColor: "text-white",
  })

  const popupRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const driveOptions: DriveOption[] = [
    {
      name: "Google Drive",
      icon: googleDrivesvg,
      bgColor: "bg-[#012846]",
      textColor: "text-white",
    },
    {
      name: "One Drive",
      icon: oneDrivesvg,
      bgColor: "bg-[#012846]",
      textColor: "text-white",
    },
    {
      name: "Dropbox",
      icon: dropboxsvg,
      bgColor: "bg-[#012846]",
      textColor: "text-white",
    },
  ]

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popupRef.current &&
        buttonRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsPopupOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleDriveSelect = (drive: DriveOption) => {
    setSelectedDrive(drive)
    setIsPopupOpen(false)
  }

  return (
    <div className="">
      <div className="border  rounded-xl flex flex-col md:flex-row items-center py-1 px-1 bg-white">
        <div className="flex items-center flex-1 px-3 py-2">
          <svg
            className="w-5 h-5 text-gray-400 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <input
            className="text-gray-500 py-1 text-sm w-full px-1"
            placeholder="https://drive.google.com/file/d/1LDRlyZaZTF-b..."
          />
        </div>
        <div className="relative">
          <Button
            ref={buttonRef}
            className={`productTaskGoogleDriveBtn rounded-xl flex items-center px-3 py-2 mr-1`}
            onClick={() => setIsPopupOpen(!isPopupOpen)}
          >
            <div className="flex items-center">
              <div className="mr-2">
                <Image
                  src={selectedDrive.icon || "/placeholder.svg"}
                  alt={selectedDrive.name}
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              </div>
              <span className="text-sm font-medium">{selectedDrive.name}</span>
            </div>
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>

          {isPopupOpen && (
            <div
              ref={popupRef}
              className="absolute -right-10 md:right-0 top-full mt-1 w-64 bg-[#E3E3E37D] rounded-lg shadow-lg border-2 border-white z-10"
            >
              <div className="flex justify-between items-center p-3 border-b">
                <span className="text-sm text-gray-600 font-medium">Select Drive</span>
                <button onClick={() => setIsPopupOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-2">
                {driveOptions.map((drive, index) => (
                  <button
                    key={index}
                    className={`w-full ${drive.name === selectedDrive.name ? drive.bgColor : "bg-white border border-gray-200"} rounded-xl p-3 flex items-center mb-2 last:mb-0`}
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
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
