"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, CirclePlus, Mail, Phone, Send, Smartphone } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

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
  const [aboutOpen, setAboutOpen] = useState(true)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [reference1Open, setReference1Open] = useState(false)
  const [reference2Open, setReference2Open] = useState(false)

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 flex flex-col items-center">
      <Avatar className="h-[84px] w-[84px]">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
            </Avatar>
        <h2 className="font-medium text-lg">{contact.name}</h2>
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
                <span className="text-sm">{contact.phone}</span>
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
                <Button variant="ghost" className="h-6 text-xs text-blue-600 hover:text-blue-800 p-0">
                  + Set a value
                </Button>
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

