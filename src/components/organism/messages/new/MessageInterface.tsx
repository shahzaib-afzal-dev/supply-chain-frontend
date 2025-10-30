'use client'

import { useState, useEffect } from 'react'
import {
  Bell,
  ChevronDown,
  Search,
  MoreVertical,
  Clock,
  MoreHorizontal,
  ArrowLeftRight,
  Flag,
  RotateCw,
  UserRoundCheck,
  Notebook,
  Filter,
  X,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import MessageList from '@/components/organism/messages/new/MessageList'
import ChatArea from '@/components/organism/messages/new/ChatArea'
import ContactInfo from '@/components/organism/messages/new/ContactInfo'
import type { Contact } from '@/components/organism/messages/new/ContactInfo'
import type { Message as ChatMessage } from '@/components/organism/messages/new/ChatArea'
import horizontallinesSvg from '@/assets/horizontalLines.svg'
import Image from 'next/image'
import { useDebounce } from '@/hooks/useDebounce'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { searchCompaniesAsync } from '@/store/modules/connections/thunks'
import {
  selectSearchResults,
  selectSearchLoading,
  selectSearchError
} from '@/store/modules/connections/selectors'
import { getChatMessagesAsync, sendDirectMessageAsync } from '@/store/modules/messages/thunks'
import { selectMessages } from '@/store/modules/messages/selectors'
import { Company, User } from '@/store/modules/company/types'
import type { Message as StoreMessage, User as StoreUser } from '@/store/modules/messages/types'

export default function MessageInterface() {
  const dispatch = useAppDispatch()
  const [activeContact, setActiveContact] = useState<Contact | null>(null)
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false)
  const [userSearchQuery, setUserSearchQuery] = useState('')
  const debouncedUserSearchQuery = useDebounce(userSearchQuery, 500)
  const [showUserSearchResults, setShowUserSearchResults] = useState(false)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [isSendingMessage, setIsSendingMessage] = useState(false)

  const companySearchResults = useAppSelector(selectSearchResults)
  const companySearchLoading = useAppSelector(selectSearchLoading)
  const companySearchError = useAppSelector(selectSearchError)
  
  const reduxMessages = useAppSelector(selectMessages)
  
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')

  // Trigger search when debounced query changes
  useEffect(() => {
    if (debouncedUserSearchQuery && isFilterDialogOpen) {
      dispatch(searchCompaniesAsync(debouncedUserSearchQuery))
      setShowUserSearchResults(true)
    } else {
      setShowUserSearchResults(false)
    }
  }, [debouncedUserSearchQuery, isFilterDialogOpen, dispatch])

  // Fetch messages when active contact changes
  useEffect(() => {
    if (activeContact?.id) {
      setIsLoadingMessages(true)
      dispatch(getChatMessagesAsync({ userId: activeContact.id }))
        .then(() => {
          setIsLoadingMessages(false)
        })
        .catch(() => {
          setIsLoadingMessages(false)
        })
    }
  }, [activeContact?.id, dispatch])

  // Update local messages when redux messages change
  useEffect(() => {
    if (reduxMessages && reduxMessages.length > 0) {
      const formattedMessages: ChatMessage[] = reduxMessages.map((msg: StoreMessage) => {
        const senderName = typeof msg.senderId === 'object' ? (msg.senderId as StoreUser).name : 'Unknown'
        return {
          id: msg._id,
          senderId: typeof msg.senderId === 'object' ? (msg.senderId as StoreUser)._id : msg.senderId,
          senderName,
          content: msg.content,
          timestamp: new Date(msg.createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
          }),
          date: new Date(msg.createdAt).toLocaleDateString([], {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })
        }
      })
      setMessages(formattedMessages)
    } else {
      setMessages([])
    }
  }, [reduxMessages])

  const handleUserSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserSearchQuery(e.target.value)
  }

  const clearUserSearch = () => {
    setUserSearchQuery('')
    setShowUserSearchResults(false)
  }

  const handleSelectUser = (company: Company, user: User) => {
    const contact: Contact = {
      id: user._id,
      name: user.name,
      avatar: 'https://avatar.iran.liara.run/public',
      reference: user.role || 'Reference 1',
      phone: '',
      mobile: '',
      email: user.email || ''
    }
    setActiveContact(contact)
    setIsFilterDialogOpen(false)
    setUserSearchQuery('')
    setMessages([]) // Clear messages when switching contact
  }

  const handleSendMessage = async () => {
    if (newMessage.trim() && activeContact) {
      setIsSendingMessage(true)
      try {
        await dispatch(sendDirectMessageAsync({
          receiverId: activeContact.id,
          content: newMessage
        }))
        setNewMessage('')
      } catch (error) {
        console.error('Failed to send message:', error)
      } finally {
        setIsSendingMessage(false)
      }
    }
  }

  return (
    <div className='flex flex-col h-full'>
      {/* Header */}
      <header className='flex overflow-scroll element items-center justify-between border-b px-4 py-2'>
        <h1 className='text-lg font-medium'>Messages</h1>
        <div className='flex items-center gap-2'>
          <Button
            variant='ghost'
            className='flex h-8 items-center gap-1 rounded-full px-3 text-xs shadow-lg'
          >
            Promotion/NOOS
            <ArrowLeftRight className='h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            className='flex h-8 items-center gap-1 rounded-full px-3 text-xs shadow-lg'
          >
            <span className='flex items-center gap-1'>
              <span className='h-3 w-3 rounded-full bg-green-500'></span>
              Country
            </span>
            <ChevronDown className='h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            className='flex h-8 items-center gap-1 rounded-full px-3 text-xs shadow-lg'
          >
            By Priority <Flag className='fill-current' />
            <ChevronDown className='ml-1 h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            size='icon'
            className='h-8 w-8'
            onClick={() => setIsFilterDialogOpen(true)}
            title='Search and start new conversation'
          >
            <Search className='h-4 w-4' />
          </Button>
          <Button
            variant='ghost'
            size='icon'
            className='text-gray-500 shadow-lg'
          >
            <Bell className='h-5 w-5' />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className='flex flex-1 overflow-hidden'>
        {/* Left Sidebar */}
        <div className='sm:flex w-[270px] flex-col border-r hidden'>
          <div className='border-b p-2 bg-white'>
            <div className='flex items-center justify-between'>
              <Button
                variant='ghost'
                className='border-2 font-medium text-blue-900 shadow-sm'
              >
                All Messages
              </Button>
              <div className='flex'>
                <Button 
                  variant='ghost' 
                  size='icon' 
                  className='h-8 w-8'
                  onClick={() => setIsFilterDialogOpen(true)}
                  title='Filter and start new chat'
                >
                  <Filter className='h-4 w-4' />
                </Button>
                <Button variant='ghost' size='icon' className='h-8 w-8'>
                  <RotateCw className='h-4 w-4' />
                </Button>
                <Button variant='ghost' size='icon' className='h-8 w-8'>
                  <MoreVertical className='h-4 w-4' />
                </Button>
              </div>
            </div>
          </div>
          <Tabs defaultValue='active' className='flex flex-1 flex-col'>
            <div className='grid grid-cols-5 items-center gap-2'>
              <TabsList className='col-span-4 grid h-10 grid-cols-2 bg-gray-100 p-0 px-1'>
                <TabsTrigger
                  value='active'
                  className='rounded-none data-[state=active]:bg-white'
                >
                  Active
                </TabsTrigger>
                <TabsTrigger
                  value='archived'
                  className='rounded-none data-[state=active]:bg-white'
                >
                  Archived
                </TabsTrigger>
              </TabsList>
              <Button
                variant='ghost'
                size='icon'
                className='col-span-1 h-10 bg-gray-100'
              >
                <Image src={horizontallinesSvg} alt='' />
              </Button>
            </div>
            <TabsContent
              value='active'
              className='m-0 flex-1 overflow-auto p-0'
            >
              <MessageList
                setActiveContact={setActiveContact}
                activeContactId={activeContact?.id || ''}
              />
            </TabsContent>
            <TabsContent
              value='archived'
              className='m-0 flex-1 overflow-auto p-0'
            >
              <div className='p-4 text-center text-gray-500'>
                No archived messages
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Chat Area */}
        <div className='flex flex-1 flex-col'>
          <div className='flex items-center justify-between border-b bg-white p-2 h-14'>
            <div className='flex items-center gap-2'>
              {activeContact ? (
                <>
                  <Avatar className='h-8 w-8'>
                    <AvatarImage src={activeContact.avatar} />
                    <AvatarFallback>{activeContact.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className='text-sm font-medium'>{activeContact.name}</h2>
                    <p className='text-xs text-gray-500'>
                      {activeContact.reference}
                    </p>
                  </div>
                </>
              ) : (
                <div>
                  <h2 className='text-sm font-medium'>Select a conversation</h2>
                  <p className='text-xs text-gray-500'>
                    Choose a user to start chatting
                  </p>
                </div>
              )}
            </div>
            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                size='sm'
                className='flex h-7 items-center gap-1 border-gray-200 px-2 text-xs'
              >
                REFERENCE 1/2
                <ArrowLeftRight className='h-3 w-3' />
              </Button>
              <Button variant='ghost' size='icon' className='h-8 w-8'>
                <UserRoundCheck className='h-4 w-4' />
              </Button>
              <Button variant='ghost' size='icon' className='h-8 w-8'>
                <Notebook className='h-4 w-4' />
              </Button>
              <Button variant='ghost' size='icon' className='h-8 w-8'>
                <Clock className='h-4 w-4' />
              </Button>
              <Button variant='ghost' size='icon' className='h-8 w-8'>
                <MoreHorizontal className='h-4 w-4' />
              </Button>
            </div>
          </div>

          {activeContact ? (
            <ChatArea
              messages={messages}
              newMessage={newMessage}
              setNewMessage={setNewMessage}
              handleSendMessage={handleSendMessage}
              isLoading={isLoadingMessages}
              isSending={isSendingMessage}
            />
          ) : (
            <div className='flex-1 flex items-center justify-center'>
              <div className='text-center'>
                <p className='text-gray-500 mb-2'>No conversation selected</p>
                <Button
                  onClick={() => setIsFilterDialogOpen(true)}
                  className='bg-blue-600 hover:bg-blue-700 text-white'
                >
                  Start a Conversation
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className='w-[250px] border-l hidden sm:block'>
          <div className='h-14 bg-white'></div>
          <div className='messageCotact h-[600px]'>
            {activeContact && <ContactInfo contact={activeContact} />}
          </div>
        </div>
      </div>

      {/* User Filter Dialog */}
      <Dialog open={isFilterDialogOpen} onOpenChange={setIsFilterDialogOpen}>
        <DialogContent className='max-w-4xl rounded-none p-0 px-2'>
          <DialogTitle className='sr-only'>Select Users</DialogTitle>
          <div className='mt-2 flex items-center justify-between rounded-xl px-4 py-2 text-blue-950'>
            <div className='flex items-center gap-4'>
              <h2 className='text-lg font-medium'>Company Users</h2>
              <div className='flex items-center rounded-md border-none px-2 py-1 hover:cursor-pointer'>
                <Search className='mr-1 h-4 w-4 text-blue-950' />
                <ChevronDown className='h-4 w-4 text-blue-950' />
              </div>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-1 border-none bg-transparent text-blue-950 hover:bg-[#003a63] hover:text-white'
              >
                <Plus className='h-3 w-3' />
                <span>New</span>
              </Button>
            </div>
            <div className='-mt-4 mr-4 flex items-center gap-2'></div>
          </div>

          <div className='px-4 py-2'>
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Search users by name or email'
                value={userSearchQuery}
                onChange={handleUserSearchChange}
                className='w-full rounded-lg border border-gray-300 py-2 pl-10 pr-10'
              />
              {userSearchQuery && (
                <X
                  className='absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-gray-400'
                  onClick={clearUserSearch}
                />
              )}
            </div>
          </div>

          <div className='overflow-x-auto'>
            <div className='max-h-[400px] overflow-auto'>
              <Table className='min-w-[800px]'>
                <TableHeader>
                  <TableRow className='bg-white hover:bg-gray-100'>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      User ID
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Name
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Email
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Company
                    </TableHead>
                    <TableHead className='whitespace-nowrap p-2 text-left text-xs font-medium text-gray-600'>
                      Role
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {showUserSearchResults ? (
                    companySearchLoading ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : companySearchError ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center text-red-500'>
                          {companySearchError}
                        </TableCell>
                      </TableRow>
                    ) : companySearchResults.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className='p-4 text-center'>
                          No users found
                        </TableCell>
                      </TableRow>
                    ) : (
                      (() => {
                        const allUsers: Array<{ company: Company; user: User }> = companySearchResults.flatMap(company =>
                          (company.users || []).map(user => ({ company, user }))
                        )
                        return allUsers.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className='p-4 text-center'>
                              No users found
                            </TableCell>
                          </TableRow>
                        ) : (
                          allUsers.map((item) => (
                            <TableRow
                              key={`${item.user._id}-${item.company._id || item.company.name}`}
                              onClick={() => handleSelectUser(item.company, item.user)}
                              className='bg-[#EEEEEE] hover:cursor-pointer hover:bg-[#e5f0ff]'
                            >
                              <TableCell className='rounded-l-xl px-2 py-3 text-sm'>
                                {item.user._id}
                              </TableCell>
                              <TableCell className='px-2 py-3 text-sm'>
                                {item.user.name}
                              </TableCell>
                              <TableCell className='px-2 py-3 text-sm'>
                                {item.user.email || ''}
                              </TableCell>
                              <TableCell className='px-2 py-3 text-sm'>
                                {item.company.name}
                              </TableCell>
                              <TableCell className='rounded-r-xl px-2 py-3 text-sm'>
                                {item.user.role || ''}
                              </TableCell>
                            </TableRow>
                          ))
                        )
                      })()
                    )
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className='p-4 text-center'>
                        Start searching for users
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className='flex justify-end gap-2 border-t p-4'>
            <Button variant='outline' onClick={() => setIsFilterDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className='bg-[#00264c] hover:bg-[#003a63]'
              onClick={() => setIsFilterDialogOpen(false)}
            >
              Ok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
