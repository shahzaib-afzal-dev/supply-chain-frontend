import { Button } from '@/components/ui/button'
import { Upload } from 'lucide-react'
import React, { useRef, useState } from 'react'

export default function SustainabilityDiversity() {
    const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      setFiles((prevFiles) => [...prevFiles, ...newFiles])
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files)
      setFiles((prevFiles) => [...prevFiles, ...newFiles])
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <div >
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Ownership Diversity (checkbox)
          </label>
          <input
            type='text'
            placeholder='Enter Ownership Diversity (checkbox)'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
        <div>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Environmental Policy
          </label>
          <input
            type='text'
            placeholder='Enter Environmental Policy'
            className='supplierInput w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
        </div>
      </div>
      <div className='mt-6'>
          <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Sustainability Certificates
          </label>
          <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden "
          multiple
        />
        
        <div 
        //   onClick={triggerFileInput}
          className="w-full bg-[#0a2e52] py-3 px-4 rounded-t-2xl text-white mb-4"
        >
          <span className='bg-white text-blue-950 px-4 rounded-full py-1'>Upload file</span>
        </div>
        
        {/* Drag and drop area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 flex flex-col  items-center justify-center min-h-[150px] ${
            isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p className="text-gray-600 mb-4">Drag and drop signature images or scan</p>
          <Button 
            onClick={triggerFileInput}
            className="bg-[#6c5ce7] hover:bg-[#5b4cc7]"
          >
            <Upload className="mr-2 h-4 w-4" /> Upload file
          </Button>
        </div>
        
        {/* Display uploaded files */}
        {files.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Uploaded Files:</h4>
            <ul className="space-y-2">
              {files.map((file, index) => (
                <li key={index} className="flex items-center bg-white rounded-md p-2 shadow-sm">
                  <div className="flex-1 truncate">{file.name}</div>
                  <div className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 text-red-500 hover:text-red-700"
                    onClick={() => {
                      setFiles(files.filter((_, i) => i !== index))
                    }}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
        </div>
      <div className='mt-6 flex w-fit gap-2 rounded-full bg-white px-3 py-2'>
        <Button className='rounded-full bg-white text-black'>Cancel</Button>
        <Button className='rounded-full bg-[#0a2e52]'>Save Changes</Button>
      </div>
    </div>
  )
}





// "use client"

// import { useState, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Upload } from 'lucide-react'

// export default function SustainabilityDiversity() {
//   const [files, setFiles] = useState<File[]>([])
//   const [isDragging, setIsDragging] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       const newFiles = Array.from(e.target.files)
//       setFiles((prevFiles) => [...prevFiles, ...newFiles])
//     }
//   }

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(true)
//   }

//   const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(false)
//   }

//   const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setIsDragging(false)

//     if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
//       const newFiles = Array.from(e.dataTransfer.files)
//       setFiles((prevFiles) => [...prevFiles, ...newFiles])
//     }
//   }

//   const triggerFileInput = () => {
//     fileInputRef.current?.click()
//   }

//   return (
//     <div>
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//         <div>
//           <label className="mb-2 block text-sm font-medium text-[#0a2e52]">
//             Ownership Diversity (checkbox)
//           </label>
//           <input
//             type="text"
//             placeholder="Enter Ownership Diversity"
//             className="w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="mb-2 block text-sm font-medium text-[#0a2e52]">
//             Environmental Policy
//           </label>
//           <input
//             type="text"
//             placeholder="Enter Environmental Policy"
//             className="w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//       </div>

//       <div className="mt-6">
//         <label className="mb-2 block text-sm font-medium text-[#0a2e52]">
//           Sustainability Certificates
//         </label>
        
//         {/* Hidden file input */}
//         <input
//           type="file"
//           ref={fileInputRef}
//           onChange={handleFileChange}
//           className="hidden"
//           multiple
//         />
        
//         {/* Blue upload button */}
//         <Button 
//           onClick={triggerFileInput}
//           className="w-full bg-[#0a2e52] text-white mb-4"
//         >
//           Upload file
//         </Button>
        
//         {/* Drag and drop area */}
//         <div
//           className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center min-h-[150px] ${
//             isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300"
//           }`}
//           onDragOver={handleDragOver}
//           onDragLeave={handleDragLeave}
//           onDrop={handleDrop}
//         >
//           <p className="text-gray-600 mb-4">Drag and drop signature images or scan</p>
//           <Button 
//             onClick={triggerFileInput}
//             className="bg-[#6c5ce7] hover:bg-[#5b4cc7]"
//           >
//             <Upload className="mr-2 h-4 w-4" /> Upload file
//           </Button>
//         </div>
        
//         {/* Display uploaded files */}
//         {files.length > 0 && (
//           <div className="mt-4">
//             <h4 className="text-sm font-medium mb-2">Uploaded Files:</h4>
//             <ul className="space-y-2">
//               {files.map((file, index) => (
//                 <li key={index} className="flex items-center bg-white rounded-md p-2 shadow-sm">
//                   <div className="flex-1 truncate">{file.name}</div>
//                   <div className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</div>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     className="ml-2 text-red-500 hover:text-red-700"
//                     onClick={() => {
//                       setFiles(files.filter((_, i) => i !== index))
//                     }}
//                   >
//                     Remove
//                   </Button>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       <div className="mt-6 flex justify-between">
//         <Button variant="outline" className="bg-white">
//           Cancel
//         </Button>
//         <Button className="bg-[#0a2e52]">Save Changes</Button>
//       </div>
//     </div>
//   )
// }
