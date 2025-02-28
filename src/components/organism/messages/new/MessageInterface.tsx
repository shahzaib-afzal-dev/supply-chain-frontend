'use client'

import { useState } from 'react'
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
  Notebook
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import MessageList from '@/components/organism/messages/new/MessageList'
import ChatArea from '@/components/organism/messages/new/ChatArea'
import ContactInfo from '@/components/organism/messages/new/ContactInfo'
import type { Contact } from '@/components/organism/messages/new/ContactInfo'
import type { Message } from '@/components/organism/messages/new/ChatArea'
import horizontallinesSvg from '@/assets/horizontalLines.svg'
import Image from 'next/image'

export default function MessageInterface() {
  const [activeContact, setActiveContact] = useState<Contact>({
    id: '1',
    name: 'Kane Williamson',
    avatar: 'https://avatar.iran.liara.run/public/41',
    reference: 'Reference 1',
    phone: '(415) 407-7264',
    mobile: '',
    email: ''
  })

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: '1',
      senderName: 'Williamson',
      content: 'Is anyone home?',
      timestamp: '4:50 PM',
      date: 'Today, 6 February'
    },
    {
      id: '2',
      senderId: '2',
      senderName: 'David Letterman',
      content:
        "Eleanor, hello! 👋 Thanks for your message. We typically reply back within 2-3 hours during business hours. We'll be in touch as soon possible!",
      timestamp: '5:14 PM',
      date: 'Today, 6 February'
    },
    {
      id: '3',
      senderId: '1',
      senderName: 'Williamson',
      content:
        'I saw that Clerk has two subscription plans. Before I continue, I would like to know more about the plans',
      timestamp: '4:50 PM',
      date: 'Today, 6 February'
    },
    {
      id: '4',
      senderId: '2',
      senderName: 'David Letterman',
      content:
        'Eleanor, do you need help? We could schedule a free call! Take your time and choose a free date - https://calendly.com/hz/en-us/requests/new?_ga=2.130074319.1923236466',
      timestamp: '5:14 PM',
      date: 'Today, 6 February'
    },
    {
      id: '5',
      senderId: '1',
      senderName: 'Williamson',
      content:
        'I saw that Clerk has two subscription plans. Before I continue, I would like to know more about the plans',
      timestamp: '4:50 PM',
      date: 'Today, 6 February'
    },
    {
      id: '6',
      senderId: '2',
      senderName: 'David Letterman',
      content:
        'Eleanor, do you need help? We could schedule a free call! Take your time and choose a free date - https://calendly.com/hz/en-us/requests/new?_ga=2.130074319.1923236466',
      timestamp: '5:14 PM',
      date: 'Today, 6 February'
    },
    {
      id: '7',
      senderId: '1',
      senderName: 'Williamson',
      content:
        'You can use Clerk has two subscription plans. Before continue, I would like to know more about the plans',
      timestamp: '4:50 PM',
      date: 'Today, 6 February'
    },
    {
      id: '8',
      senderId: '3',
      senderName: 'You',
      content:
        "Or you can simply get in touch with my colleague @JasonBrant He's our Sales Manager. Jason can tell you more about subscription plans. Or you can simply get in touch with my colleague He's our...",
      timestamp: '5:14 PM',
      date: 'Today, 6 February',
      highlight: true
    }
  ])

  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg: Message = {
        id: String(messages.length + 1),
        senderId: '3',
        senderName: 'You',
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        }),
        date: 'Today, 6 February'
      }
      setMessages([...messages, newMsg])
      setNewMessage('')
    }
  }

  return (
    <div className='flex flex-col'>
      {/* Header */}
      <header className='flex overflow-scroll element items-center justify-between border-b px-4 py-2'>
        <h1 className='text-lg font-medium'></h1>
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
            className='flex h-8 items-center gap-1 rounded-full px-3 text-xs shadow-lg'
          >
            <Search className='mr-1 h-3 w-3' />
            Filter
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
      <div className='flex flex-1 overflow-scroll md:overflow-hidden '>
        {/* Left Sidebar */}
        <div className='sm:flex w-[270px] flex-col border-r hidden '>
          <div className='border-b p-2 bg-white'>
            <div className='flex items-center justify-between '>
              <Button
                variant='ghost'
                className='border-2 font-medium text-blue-900 shadow-sm'
              >
                All Messages
              </Button>
              <div className='flex'>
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
                activeContactId={activeContact.id}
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

          <ChatArea
            messages={messages}
            newMessage={newMessage}
            setNewMessage={setNewMessage}
            handleSendMessage={handleSendMessage}
          />
        </div>

        {/* Right Sidebar */}
        <div className='w-[250px] border-l  hidden sm:block '>
        <div className='h-14 bg-white '></div>
          <div className='messageCotact h-[600px]'>
          <ContactInfo contact={activeContact} />
          </div>
        </div>
      </div>
    </div>
  )
}
