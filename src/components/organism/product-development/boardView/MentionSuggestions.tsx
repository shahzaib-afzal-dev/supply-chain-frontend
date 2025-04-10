"use client"

import { useState, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface User {
  id: string
  name: string
  email: string
  avatar: string
  initials: string
}

interface MentionSuggestionsProps {
  query: string
  onSelect: (user: User) => void
  position: { top: number; left: number }
}

export default function MentionSuggestions({ query, onSelect }: MentionSuggestionsProps) {
  const [users] = useState<User[]>([
    {
      id: "1",
      name: "Laura Smits",
      email: "Laura@brands.com",
      avatar: "https://avatar.iran.liara.run/public/17",
      initials: "SA",
    },
    {
      id: "2",
      name: "Saim",
      email: "saim@brands.com",
      avatar: "https://avatar.iran.liara.run/public/18",
      initials: "SA",
    },
    {
      id: "3",
      name: "Sagar",
      email: "sagar@brands.com",
      avatar: "https://avatar.iran.liara.run/public/19",
      initials: "SA",
    },
    {
      id: "4",
      name: "Sahil",
      email: "sahil@brands.com",
      avatar: "https://avatar.iran.liara.run/public/20",
      initials: "SA",
    },
    {
      id: "5",
      name: "Stephan Pieters",
      email: "stephan@brands.com",
      avatar: "https://avatar.iran.liara.run/public/25",
      initials: "SP",
    },
    {
      id: "6",
      name: "Thomas Johnson",
      email: "thomas@brands.com",
      avatar: "https://avatar.iran.liara.run/public/21",
      initials: "TJ",
    },
    {
      id: "7",
      name: "Rachel Green",
      email: "rachel@brands.com",
      avatar: "https://avatar.iran.liara.run/public/22",
      initials: "RG",
    },
  ])

  const [filteredUsers, setFilteredUsers] = useState<User[]>(users)

  useEffect(() => {
    if (query) {
      const filtered = users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))
      setFilteredUsers(filtered)
    } else {
      setFilteredUsers(users)
    }
  }, [query, users])

  return (
    <div
      className="absolute bottom-[100px] left-0 z-50 bg-white rounded-lg shadow-lg border border-gray-200 w-[350px] max-h-[400px] overflow-y-auto"
      // style={{ top: position.top, left: position.left }}
    >
      {filteredUsers.map((user) => (
        <div
          key={user.id}
          className="flex items-center gap-3 p-3 hover:bg-[#F8F0FF] cursor-pointer"
          onClick={() => onSelect(user)}
        >
          <div className={`w-1 h-10 ${user.id === "1" ? "bg-[#E91E63]" : "bg-transparent"}`}></div>
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-medium text-sm">{user.name}</div>
            <div className="text-xs text-gray-500">{user.email}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
