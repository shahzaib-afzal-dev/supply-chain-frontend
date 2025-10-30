'use client'

import type React from 'react'

import { useRef, useEffect } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Send } from 'lucide-react'

export type Message = {
  id: string
  senderId: string
  senderName: string
  content: string
  timestamp: string
  date: string
  highlight?: boolean
}

type ChatAreaProps = {
  messages: Message[]
  //   setMessages: (messages: Message[]) => void // Added setMessages function
  newMessage: string
  setNewMessage: (message: string) => void
  handleSendMessage: () => void
  isLoading?: boolean
  isSending?: boolean
}

export default function ChatArea({
  messages,
  //   setMessages,
  newMessage,
  setNewMessage,
  handleSendMessage,
  isLoading = false,
  isSending = false
}: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  //   const [currentDate, setCurrentDate] = useState<string | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages]) // Updated dependency

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className='flex flex-1 flex-col border m-1 rounded-md'>
      <div className='flex-1 overflow-y-auto p-4'>
        {isLoading ? (
          <div className='flex items-center justify-center h-full'>
            <p className='text-gray-500'>Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className='flex items-center justify-center h-full'>
            <p className='text-gray-500'>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message, index) => {
            // Check if we need to display a date header
            const showDate =
              index === 0 || messages[index - 1].date !== message.date

            return (
              <div key={message.id}>
                {showDate && (
                  <div className='my-4 text-center'>
                    <span className='text-xs text-gray-500'>{message.date}</span>
                  </div>
                )}

                <div
                  className={`mb-4 flex ${message.senderId === '1' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.senderId !== '1' && (
                    <div className='mr-2 mt-1'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/13' />
                        <AvatarFallback>
                          {message.senderName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  )}

                  <div className='max-w-[70%]'>
                    <div className='mb-1 text-xs font-medium'>
                      {message.senderName}
                    </div>
                    <div
                      className={`rounded-lg p-3 ${
                        message.senderId === '1'
                          ? 'border border-amber-200 bg-amber-50'
                          : message.senderId === '2'
                            ? 'border border-blue-200 bg-blue-50'
                            : message.highlight
                              ? 'border border-purple-300 bg-purple-100'
                              : 'bg-blue-100'
                      }`}
                    >
                      {message.content.includes('@JasonBrant') ? (
                        <p>
                          Or you can simply get in touch with my colleague{' '}
                          <span className='text-pink-500'>@JasonBrant</span> He is
                          our Sales Manager. Jason can tell you more about
                          subscription plans. Or you can simply get in touch with
                          my colleague He is our...
                        </p>
                      ) : (
                        message.content
                      )}
                    </div>
                    <div className='mt-1 text-xs text-gray-500'>
                      {message.timestamp}
                    </div>
                  </div>

                  {message.senderId === '1' && (
                    <div className='ml-2 mt-1'>
                      <Avatar className='h-8 w-8'>
                        <AvatarImage src='https://avatar.iran.liara.run/public/12' />
                        <AvatarFallback>
                          {message.senderName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className='border-t p-3'>
        <div className='relative'>
          <input
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Type a message...'
            disabled={isSending}
            className='w-11/12 rounded-xl border-neutral-400 p-2 shadow-sm disabled:opacity-50'
          />
          <Button
            onClick={handleSendMessage}
            size='icon'
            disabled={isSending}
            className='absolute right-3 top-1/2 h-8 w-8 -translate-y-1/2 transform rounded-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50'
          >
            <Send className='h-4 w-4' />
          </Button>
        </div>
      </div>
    </div>
  )
}
