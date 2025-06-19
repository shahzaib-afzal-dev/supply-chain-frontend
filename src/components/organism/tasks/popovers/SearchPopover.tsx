'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { Search, FileText, X } from 'lucide-react'

interface RecentSearchItem {
  id: string
  text: string
  company: string
}

export default function SearchPopover() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>([
    { id: '1', text: 'Dummy supplier', company: 'Royal Home Brands' },
    { id: '2', text: 'Elope supplier', company: 'Royal Home Brands' },
    { id: '3', text: 'Cureton supplier', company: 'Royal Home Brands' }
  ])

  const filters = ['Task', 'Analytics', 'Teams', 'Tools']

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery)
      // Add search functionality here
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const removeRecentSearch = (id: string) => {
    setRecentSearches(prev => prev.filter(item => item.id !== id))
  }

  const handleRecentSearchClick = (item: RecentSearchItem) => {
    setSearchQuery(`${item.text} (${item.company})`)
  }

  return (
    <div className='flex justify-center '>
      <Popover>
        <PopoverTrigger asChild>
          <Button className='sideBar rounded-full px-6 py-6 text-white hover:bg-[#002b5c] lg:flex-1'>
            <Search className='mr-2 h-5 w-5' />
            Search
          </Button>
        </PopoverTrigger>
        <PopoverContent className='productdevelopmentpopup w-80 p-0 text-[#012F53] md:w-[450px]' align='end'>
          <div className='space-y-6 p-6'>
            {/* Search Input */}
            <div className='flex gap-2'>
              <div className='relative flex-1'>
                <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                <input
                  placeholder='Search'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className='h-12 pl-10 w-full text-base rounded-lg'
                />
              </div>
              <Button
                onClick={handleSearch}
                className='h-12 sideBar px-6 rounded-xl hover:bg-blue-950'
              >
                Search
              </Button>
            </div>

            {/* Help Text */}
            <div>
              <h3 className='mb-4 text-lg font-medium text-gray-900'>
                What can we help you find?
              </h3>

              {/* Filter Buttons */}
              <div className='flex flex-wrap gap-2'>
                {filters.map(filter => (
                  <Badge
                    key={filter}
                    variant={activeFilter === filter ? 'default' : 'outline'}
                    className={`cursor-pointer px-4 py-2 text-sm ${
                      activeFilter === filter
                        ? 'border-blue-200 bg-blue-100 text-blue-800'
                        : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                    onClick={() =>
                      setActiveFilter(activeFilter === filter ? null : filter)
                    }
                  >
                    {filter}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Recent Search */}
            <div>
              <h4 className='mb-3 text-base font-medium text-gray-900'>
                Recent Search
              </h4>
              <div className='space-y-2'>
                {recentSearches.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                      index === 0
                        ? 'border-gray-300 bg-white hover:bg-gray-50'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => handleRecentSearchClick(item)}
                  >
                    <FileText className='h-4 w-4 flex-shrink-0 text-blue-600' />
                    <span className='flex-1 text-sm text-gray-700'>
                      {item.text} ({item.company})
                    </span>
                    {index === 0 && (
                      <Button
                        variant='ghost'
                        size='sm'
                        className='h-6 w-6 p-0 hover:bg-gray-200'
                        onClick={e => {
                          e.stopPropagation()
                          removeRecentSearch(item.id)
                        }}
                      >
                        <X className='h-3 w-3' />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
