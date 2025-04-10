"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import gDriveSvg from '@/assets/productDevelopment/googleDrive.svg'
import oDriveSvg from '@/assets/productDevelopment/oneDrive.svg'
import dropSvg from '@/assets/productDevelopment/dropbox.svg'
import baxboxSvg from '@/assets/productDevelopment/baxBox.svg'

interface FileUploadModalProps {
  isOpen: boolean
  onClose: () => void
  onFileSelect: (files: File[]) => void
}

export default function FileUploadModal({ isOpen, onClose, onFileSelect }: FileUploadModalProps) {
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(Array.from(e.dataTransfer.files))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(Array.from(e.target.files))
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-white rounded-lg shadow-lg overflow-hidden "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with upload options */}
        <div className="flex items-center p-4 border-b whitespace-nowrap">
          <Button className="bg-[#5E5CE6] text-white hover:bg-[#4A48B0] mr-2">Upload</Button>
          <div className="flex items-center space-x-2 gap-1">
            <div className="flex items-center gap-1 cursor-pointer">
              <Image src={dropSvg} width={24} height={24} alt="Dropbox" />
              <span className="text-xs ">Dropbox</span>
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <Image src={gDriveSvg} width={24} height={24} alt="Google Drive" />
              <span className="text-xs ">Google Drive</span>
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <Image src={baxboxSvg} width={50} height={30} alt="Box" />
              {/* <span className="text-xs ">Box</span> */}
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <Image src={oDriveSvg} width={24} height={24} alt="OneDrive" />
              <span className="text-xs ">OneDrive</span>
            </div>
          </div>
        </div>

        {/* File upload area */}
        <div
          className={`p-8 text-center ${dragActive ? "bg-blue-50" : "bg-white"}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
        >
          <p className="text-gray-500 mb-4">Select or drag files from your computer</p>
          <Button variant="outline" className="border-gray-300" onClick={handleButtonClick}>
            Choose a file
          </Button>
          <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleFileChange} />
        </div>

        {/* Footer */}
        {/* <div className="flex justify-between items-center p-4 border-t">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-600">📎</span>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div> */}
      </div>
    </div>
  )
}
