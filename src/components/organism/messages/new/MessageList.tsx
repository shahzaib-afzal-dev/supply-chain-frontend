import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import type { Contact } from '@/components/organism/messages/new/ContactInfo'
import { FileText } from 'lucide-react'

type MessageListProps = {
  setActiveContact: (contact: Contact) => void
  activeContactId: string
}

export default function MessageList({
  setActiveContact,
  activeContactId
}: MessageListProps) {
  const conversations = [
    {
      id: '1',
      contact: {
        id: '2',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/12',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '6m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '2',
      contact: {
        id: '3',
        name: 'Williamson',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/13',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After...',
      time: '4m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '3',
      contact: {
        id: '4',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/14',
        reference: 'Reference 2'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '7m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '4',
      contact: {
        id: '5',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/15',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '9m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '5',
      contact: {
        id: '6',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/16',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '8m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '6',
      contact: {
        id: '7',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/17',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '10m ago',
      hasImage: true,
      hasPdf: true
    },
    {
      id: '7',
      contact: {
        id: '8',
        name: 'Annie Katherine',
        title: 'Interview Results',
        avatar: 'https://avatar.iran.liara.run/public/18',
        reference: 'Reference 1'
      },
      lastMessage: 'Thank you for your application. After reviewing...',
      time: '7m ago',
      hasImage: true,
      hasPdf: true
    }
  ]
  interface Contacts {
    id: string
    name: string
    avatar: string
    reference?: string
    phone?: string
    mobile?: string
    email?: string
  }
  const handleContactClick = (contact: Contacts) => {
    setActiveContact({
      id: contact.id,
      name: contact.name,
      avatar: contact.avatar,
      reference: contact.reference as string,
      phone: '(415) 407-7264',
      mobile: '',
      email: ''
    })
  }

  return (
    <div className='flex flex-col bg-gray-100 py-1'>
      {conversations.map(conversation => (
        <div
          key={conversation.id}
          className={`mx-2 mb-2 cursor-pointer rounded-xl border-b bg-white p-3 ${conversation.contact.id === activeContactId ? 'sideBar text-white' : ''}`}
          onClick={() => handleContactClick(conversation.contact)}
        >
          <div className='flex gap-2'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src={conversation.contact.avatar} />
              <AvatarFallback>
                {conversation.contact.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className='min-w-0 flex-1'>
              <div className='flex items-start justify-between'>
                <div
                  className={`text-xs font-medium text-blue-900 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}
                >
                  {conversation.contact.name}
                </div>
                <div
                  className={`text-xs text-gray-500 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}
                >
                  {conversation.time}
                </div>
              </div>
              <div
                className={`text-[10px] text-gray-500 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}>
                {conversation.contact.title}
              </div>
              <div className='mt-1 truncate text-xs'>
                {conversation.lastMessage}
              </div>     
            </div>
            
          </div>
          <div className={`mt-4 w-16 rounded-full border p-1 text-center text-[10px] text-gray-500 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}>
                {conversation.contact.reference}
              </div>
              <div className='mt-2 flex justify-between'>
                <div className='flex gap-1'>
                  {conversation.hasImage && (
                    <div
                      className={`flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] text-gray-600 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}
                    >
                      {/* <Image className="h-3 w-3" alt='abc'/> */}
                      Image
                    </div>
                  )}
                  {conversation.hasPdf && (
                    <div className={`flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] text-red-600 ${conversation.contact.id === activeContactId ? 'text-white' : ''}`}>
                      <FileText className='h-3 w-3' />
                      PDF
                    </div>
                  )}
                </div>
                <Button
                  variant='outline'
                  className={`h-5 rounded-full border-blue-900 bg-blue-900 px-2 text-[10px] text-white hover:bg-blue-800 ${conversation.contact.id === activeContactId ? 'text-blue-900 bg-white' : ''}`}
                >
                  VIEW PROFILE
                </Button>
              </div>
        </div>
      ))}
    </div>
  )
}
