'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Plus, Trash2, X, Check, HousePlus } from 'lucide-react'

interface Label {
  id: string
  name: string
  color: string
  checked: boolean
}

export default function AddLable() {
  const [activeTab, setActiveTab] = useState<'Project' | 'System'>('Project')
  const [labels, setLabels] = useState<Label[]>([
    { id: '1', name: 'ASAP', color: 'bg-red-200 text-red-800', checked: false },
    {
      id: '2',
      name: 'IN PROGRESS',
      color: 'bg-cyan-200 text-cyan-800',
      checked: true
    },
    {
      id: '3',
      name: 'DONE',
      color: 'bg-green-200 text-green-800',
      checked: false
    },
    {
      id: '4',
      name: 'NEW',
      color: 'bg-yellow-200 text-yellow-800',
      checked: false
    },
    {
      id: '5',
      name: 'ATTENTION',
      color: 'bg-orange-200 text-orange-800',
      checked: false
    },
    {
      id: '6',
      name: 'CONTENT',
      color: 'bg-blue-200 text-blue-800',
      checked: false
    }
  ])

  const [isAddingLabel, setIsAddingLabel] = useState(false)
  const [newLabelName, setNewLabelName] = useState('')

  const handleLabelToggle = (labelId: string) => {
    setLabels(
      labels.map(label =>
        label.id === labelId ? { ...label, checked: !label.checked } : label
      )
    )
  }

  const handleDeleteLabel = (labelId: string) => {
    setLabels(labels.filter(label => label.id !== labelId))
  }

  const handleStartAddLabel = () => {
    setIsAddingLabel(true)
    setNewLabelName('')
  }

  const handleConfirmAddLabel = () => {
    if (newLabelName.trim()) {
      const newLabel: Label = {
        id: Date.now().toString(),
        name: newLabelName.trim().toUpperCase(),
        color: 'bg-gray-200 text-gray-800',
        checked: false
      }
      setLabels([...labels, newLabel])
    }
    setIsAddingLabel(false)
    setNewLabelName('')
  }

  const handleCancelAddLabel = () => {
    setIsAddingLabel(false)
    setNewLabelName('')
  }

  return (
    // <div className="flex items-center justify-center min-h-screen bg-gray-100">
    <Popover>
      <PopoverTrigger asChild>
        {/* <Button variant="outline" className="bg-white">
            <Tag className="w-4 h-4 mr-2" />
            Manage Labels
          </Button> */}
        <button className='flex w-full flex-col items-center justify-center space-y-2 rounded-md py-2 transition-colors hover:bg-gray-50'>
          <div className='flex h-8 w-8 items-center justify-center rounded-full text-[#0a3a6a]'>
            <HousePlus className='h-5 w-5' />
          </div>
          <span className='text-xs text-[#0a3a6a]'>Add Labels</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className='w-80 bg-gray-50 p-0' align='end'>
        {/* Header with tabs */}
        <div className='flex items-center justify-between border-b p-4'>
          <div className='flex'>
            <button
              onClick={() => setActiveTab('Project')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'Project'
                  ? 'bg-slate-800 text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Project
            </button>
            <button
              onClick={() => setActiveTab('System')}
              className={`ml-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'System'
                  ? 'bg-slate-800 text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              System
            </button>
          </div>
          
        </div>

        {/* Labels list */}
        <div className='space-y-3 p-4'>
          {labels.map(label => (
            <div
              key={label.id}
              className='group -m-1 flex items-center space-x-3 rounded-md p-1 transition-colors hover:bg-gray-100'
            >
              <Checkbox
                id={label.id}
                checked={label.checked}
                onCheckedChange={() => handleLabelToggle(label.id)}
                className='data-[state=checked]:border-slate-800 data-[state=checked]:bg-slate-800'
              />
              <div className='flex justify-between w-full'>
              <span
                className={`rounded-md px-3 py-1 text-xs font-medium ${label.color}`}
              >
                {label.name}
              </span>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => handleDeleteLabel(label.id)}
                className='h-6 w-6 text-gray-400 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100'
              >
                <Trash2 className='h-3 w-3' />
              </Button>
            </div>
            </div>
          ))}
        </div>

        {/* Add Label section */}
        <div className='p-4 pt-0'>
          {isAddingLabel ? (
            <div className='flex items-center space-x-2'>
              <input
                value={newLabelName}
                onChange={e => setNewLabelName(e.target.value)}
                placeholder='Enter label name'
                className='h-8 flex-1 text-sm px-2'
                autoFocus
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    handleConfirmAddLabel()
                  } else if (e.key === 'Escape') {
                    handleCancelAddLabel()
                  }
                }}
              />
              <Button
                variant='ghost'
                size='icon'
                onClick={handleConfirmAddLabel}
                className='h-8 w-8 text-green-600 hover:bg-green-50 hover:text-green-700'
              >
                <Check className='h-4 w-4' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                onClick={handleCancelAddLabel}
                className='h-8 w-8 text-gray-400 hover:bg-gray-50 hover:text-red-600'
              >
                <X className='h-4 w-4 hover:text-red-600' />
              </Button>
            </div>
          ) : (
            <Button
              variant='ghost'
              onClick={handleStartAddLabel}
              className='w-full justify-start text-gray-600 hover:bg-gray-100 hover:text-gray-800'
            >
              <Plus className='mr-2 h-4 w-4' />
              Add Label
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
    // </div>
  )
}
