'use client'

import type React from 'react'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Upload } from 'lucide-react'

export default function FinalDeclarationsForm() {
  const [activeTab, setActiveTab] = useState<'draw' | 'type' | 'upload'>('draw')
  const [signature, setSignature] = useState('')
  const [isDrawing, setIsDrawing] = useState(false)
  const [selectedColor, setSelectedColor] = useState('#000000')
  const [termsAgreed, setTermsAgreed] = useState(true)
  const [dataAccuracy, setDataAccuracy] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)

  // Initialize canvas for drawing
  useEffect(() => {
    if (activeTab === 'draw' && canvasRef.current) {
      const canvas = canvasRef.current
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
      canvas.style.width = `${canvas.offsetWidth}px`
      canvas.style.height = `${canvas.offsetHeight}px`

      const context = canvas.getContext('2d')
      if (context) {
        context.scale(2, 2)
        context.lineCap = 'round'
        context.strokeStyle = selectedColor
        context.lineWidth = 2
        contextRef.current = context

        // Clear canvas
        context.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
  }, [activeTab, selectedColor])

  // Drawing functions
  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    setIsDrawing(true)
    const context = contextRef.current
    if (context) {
      let x, y
      if ('touches' in e) {
        const rect = canvasRef.current?.getBoundingClientRect()
        if (rect) {
          x = e.touches[0].clientX - rect.left
          y = e.touches[0].clientY - rect.top
        }
      } else {
        x = e.nativeEvent.offsetX
        y = e.nativeEvent.offsetY
      }
      context.beginPath()
      //   context.moveTo(x, y)
      console.log(x,y,clearCanvas)
    }
  }

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing) return
    const context = contextRef.current
    if (context) {
      let x, y
      if ('touches' in e) {
        const rect = canvasRef.current?.getBoundingClientRect()
        if (rect) {
          x = e.touches[0].clientX - rect.left
          y = e.touches[0].clientY - rect.top
          context.lineTo(x, y)
          context.stroke()
        }
      } else {
        x = e.nativeEvent.offsetX
        y = e.nativeEvent.offsetY
        context.lineTo(x, y)
        context.stroke()
      }
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const context = contextRef.current
    if (context) {
      context.closePath()
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const context = contextRef.current
    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
  }

  // File upload functions
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      setFiles(prevFiles => [...prevFiles, ...newFiles])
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
      setFiles(prevFiles => [...prevFiles, ...newFiles])
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <div>
      <div className='mb-6'>
        <label className='mb-2 block text-sm font-medium text-[#0a2e52]'>
          Digital Signature
        </label>

        {/* Tabs for signature modes */}
        <div className='flex space-x-2 rounded-t-lg bg-[#0a2e52] p-2'>
          <button
            className={`rounded-full px-4 py-1 ${activeTab === 'draw' ? 'bg-white text-[#0a2e52]' : 'text-white'}`}
            onClick={() => setActiveTab('draw')}
          >
            Draw
          </button>
          <button
            className={`rounded-full px-4 py-1 ${activeTab === 'type' ? 'bg-white text-[#0a2e52]' : 'text-white'}`}
            onClick={() => setActiveTab('type')}
          >
            Type
          </button>
          <button
            className={`rounded-full px-4 py-1 ${activeTab === 'upload' ? 'bg-white text-[#0a2e52]' : 'text-white'}`}
            onClick={() => setActiveTab('upload')}
          >
            Upload
          </button>
        </div>

        {/* Signature area */}
        <div className='relative min-h-[200px] rounded-b-lg bg-white p-3'>
          {/* Color picker for Draw and Type modes */}
          {(activeTab === 'draw' || activeTab === 'type') && (
            <div className='absolute right-4 top-4 flex space-x-2 px-4 py-2'>
              <button
                className={`h-5 w-5 rounded-full bg-black ${selectedColor === '#000000' ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                onClick={() => setSelectedColor('#000000')}
              />
              <button
                className={`h-5 w-5 rounded-full bg-red-600 ${selectedColor === '#dc2626' ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                onClick={() => setSelectedColor('#dc2626')}
              />
              <button
                className={`h-5 w-5 rounded-full bg-blue-600 ${selectedColor === '#2563eb' ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                onClick={() => setSelectedColor('#2563eb')}
              />
            </div>
          )}

          {/* Draw mode */}
          {activeTab === 'draw' && (
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className='h-[180px] w-full cursor-crosshair rounded-lg bg-gray-100'
            />
          )}

          {/* Type mode */}
          {activeTab === 'type' && (
            <div className='flex h-[180px] items-center justify-center'>
              <input
                type='text'
                value={signature}
                onChange={e => setSignature(e.target.value)}
                placeholder='Type your signature'
                className='h-full w-full rounded-xl bg-gray-100 px-3 py-2 text-center text-3xl focus:outline-none'
                style={{
                  color: selectedColor,
                  fontFamily: "'Dancing Script', cursive"
                }}
              />
            </div>
          )}

          {/* Upload mode */}
          {activeTab === 'upload' && (
            <>
              <input
                type='file'
                ref={fileInputRef}
                onChange={handleFileChange}
                className='hidden'
                accept='image/*'
              />
              <div
                className={`flex h-[180px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-gray-100 p-8 ${
                  isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <p className='mb-4 text-gray-600'>
                  Drag and drop signature images or scan
                </p>
                <Button
                  onClick={triggerFileInput}
                  className='bg-[#6c5ce7] hover:bg-[#5b4cc7]'
                >
                  <Upload className='mr-2 h-4 w-4' /> Upload file
                </Button>
              </div>
            </>
          )}
        </div>
        {/* Display uploaded files */}
        {files.length > 0 && (
          <div className='mt-4'>
            <h4 className='mb-2 text-sm font-medium'>Uploaded Files:</h4>
            <ul className='space-y-2'>
              {files.map((file, index) => (
                <li
                  key={index}
                  className='flex items-center rounded-md bg-white p-2 shadow-sm'
                >
                  <div className='flex-1 truncate'>{file.name}</div>
                  <div className='text-xs text-gray-500'>
                    {(file.size / 1024).toFixed(2)} KB
                  </div>
                  <Button
                    variant='ghost'
                    size='sm'
                    className='ml-2 text-red-500 hover:text-red-700'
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

      {/* Checkboxes */}
      <div className='mb-6 space-y-4'>
        <div className='flex items-center space-x-2'>
          <Checkbox
            id='terms'
            checked={termsAgreed}
            onCheckedChange={checked => setTermsAgreed(checked as boolean)}
            className='data-[state=checked]:border-[#0a2e52] data-[state=checked]:bg-[#0a2e52]'
          />
          <label htmlFor='terms' className='text-sm font-medium'>
            I have read and agree to the{' '}
            <span className='font-semibold text-[#0a2e52]'>
              Terms and Conditions
            </span>
          </label>
        </div>

        <div className='flex items-center space-x-2'>
          <Checkbox
            id='accuracy'
            checked={dataAccuracy}
            onCheckedChange={checked => setDataAccuracy(checked as boolean)}
            className='data-[state=checked]:border-[#0a2e52] data-[state=checked]:bg-[#0a2e52]'
          />
          <label htmlFor='accuracy' className='text-sm font-medium'>
            Confirm{' '}
            <span className='font-semibold text-[#0a2e52]'>Data Accuracy</span>
          </label>
        </div>
      </div>

      {/* Action buttons */}
      <div className='mt-6 flex w-fit gap-2 rounded-full bg-white px-3 py-2'>
        <Button className='rounded-full bg-white text-black'>Cancel</Button>
        <Button className='rounded-full bg-[#0a2e52]'>Save Changes</Button>
      </div>
    </div>
  )
}
