"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, CirclePlus, Mail, Phone, Send, Smartphone } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useSelector } from 'react-redux'
import { selectUser } from '@/store/modules/user/selectors'
import { User } from '@/store/modules/user/types'

export type Contact = {
    id: string
    name: string
    avatar: string
    reference: string
    phone: string
    mobile: string
    email: string
  }

type ContactInfoProps = {
  contact: Contact
}

export default function ContactInfo({ contact }: ContactInfoProps) {
  const currentUser = useSelector(selectUser)
  const [aboutOpen, setAboutOpen] = useState(true)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [reference1Open, setReference1Open] = useState(false)
  const [reference2Open, setReference2Open] = useState(false)

  // Use current user details if no contact is selected or if viewing own profile
  const displayUser = contact.id === currentUser?.id || !contact.id ? currentUser : contact

  // Type guard to check if displayUser is a User or Contact
  const isUser = (user: Contact | User): user is User => {
    return (user as User).id !== undefined && (user as User).email !== undefined
  }

  const getAvatarSrc = () => {
    if (!displayUser) {
      return 'https://avatar.iran.liara.run/public'
    }
    
    if (isUser(displayUser)) {
      return displayUser.profileImage || 'https://avatar.iran.liara.run/public'
    } else {
      return displayUser.avatar || 'https://avatar.iran.liara.run/public'
    }
  }

  const getUserPhone = () => {
    if (!displayUser) {
      return 'Not set'
    }
    
    if (isUser(displayUser)) {
      return displayUser.phoneNumber || 'Not set'
    } else {
      return contact.phone || 'Not set'
    }
  }

  const getUserPosition = () => {
    if (!displayUser) {
      return 'Not set'
    }
    
    if (isUser(displayUser)) {
      return displayUser.position || 'Not set'
    } else {
      return 'Not set'
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 flex flex-col items-center">
        <Avatar className="h-[84px] w-[84px]">
          <AvatarImage src={getAvatarSrc()} />
          <AvatarFallback>{displayUser?.name?.charAt(0) || 'U'}</AvatarFallback>
        </Avatar>
        <h2 className="font-medium text-lg mt-2">{displayUser?.name || 'User'}</h2>
        <div className="flex gap-4 mt-4">
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white">
            <Send className="h-5 w-5 text-blue-950" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white">
            <Mail className="h-5 w-5 text-blue-950 " />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <Collapsible open={aboutOpen} onOpenChange={setAboutOpen} className="border-t  ">
          <CollapsibleTrigger className="flex items-center justify-between w-full  text-sm rounded-full bg-white px-3 p-1 font-medium">
            About
            {aboutOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4 pt-3">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Phone</span>
                </div>
                <span className="text-sm">{getUserPhone()}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Mobile</span>
                </div>
                <Button variant="ghost" className="h-6 text-xs text-blue-600 hover:text-blue-800 p-0">
                  + Set a value
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Email</span>
                </div>
                <span className="text-sm">{displayUser?.email || 'Not set'}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm">Position</span>
                </div>
                <span className="text-sm">{getUserPosition()}</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={commentsOpen} onOpenChange={setCommentsOpen} className="border-t">
          <CollapsibleTrigger className="flex items-center justify-between w-full bg-white px-3 p-1 text-sm rounded-full  font-medium">
            Comments
            {commentsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4">
            <div className="text-sm text-gray-500">No comments yet</div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={reference1Open} onOpenChange={setReference1Open} className="border-t">
          <CollapsibleTrigger className="flex items-center justify-between w-full bg-white px-3 p-1 text-sm rounded-full font-medium">
            Reference 1{reference1Open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4">
            <div className="text-sm text-gray-500">Reference details</div>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={reference2Open} onOpenChange={setReference2Open} className="border-t">
          <CollapsibleTrigger className="flex items-center justify-between w-full bg-white px-3 p-1 rounded-full text-sm font-medium">
            Reference 2{reference2Open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4">
            <div className="text-sm text-gray-500">Reference details</div>
          </CollapsibleContent>
        </Collapsible>

        <div className="flex gap-1 justify-center items-center mt-4 text-xs hover:cursor-pointer">
            <CirclePlus className="h-4 w-4" />
            <span className="text-blue-600">Add a new property</span>
        </div>
      </div>
    </div>
  )
}