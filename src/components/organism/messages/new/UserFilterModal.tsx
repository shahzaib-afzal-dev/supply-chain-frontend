'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
// import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export interface FilterUser {
  id: string
  name: string
  email?: string
  role?: string
  profileImage?: string
}

interface UserFilterModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  users: FilterUser[]
  onSelectUser: (user: FilterUser) => void
  loading?: boolean
}

export default function UserFilterModal({
  open,
  onOpenChange,
  users,
  onSelectUser,
  loading = false
}: UserFilterModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredUsers, setFilteredUsers] = useState<FilterUser[]>(users)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Filter users based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredUsers(users)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = users.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query)
      )
      setFilteredUsers(filtered)
    }
  }, [searchQuery, users])

  // Focus search input when modal opens
  useEffect(() => {
    if (open && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [open])

  const handleUserSelect = (user: FilterUser) => {
    onSelectUser(user)
    setSearchQuery('')
    onOpenChange(false)
  }

  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-md'>
        <DialogHeader>
          <DialogTitle>Start a Conversation</DialogTitle>
        </DialogHeader>

        {/* Search Input */}
        <div className='px-4 py-2'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
            <input
              ref={searchInputRef}
              type='text'
              placeholder='Search by name or email'
              className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <X
                className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600'
                onClick={clearSearch}
              />
            )}
          </div>
        </div>

        {/* Users List */}
        <div className='max-h-96 overflow-y-auto px-4 py-2'>
          {loading ? (
            <div className='text-center py-4'>
              <p className='text-sm text-gray-500'>Loading users...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className='text-center py-4'>
              <p className='text-sm text-gray-500'>
                {searchQuery ? 'No users found' : 'No users available'}
              </p>
            </div>
          ) : (
            <div className='space-y-2'>
              {filteredUsers.map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleUserSelect(user)}
                  className='w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left'
                >
                  <Avatar className='h-10 w-10 flex-shrink-0'>
                    <AvatarImage src={user.profileImage || 'https://avatar.iran.liara.run/public'} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className='min-w-0 flex-1'>
                    <p className='text-sm font-medium text-gray-900 truncate'>
                      {user.name}
                    </p>
                    <p className='text-xs text-gray-500 truncate'>
                      {user.email}
                    </p>
                    {user.role && (
                      <p className='text-xs text-gray-400 truncate'>
                        {user.role}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
