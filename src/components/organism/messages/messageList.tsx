import { Avatar } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import Image from "next/image"

interface MessageListProps {
  selectedUser: string
  onSelectUser: (userId: string) => void
}

export function MessageList({ selectedUser, onSelectUser }: MessageListProps) {
  const messages = [
    {
      id: "annite-katherine",
      name: "Annite Katherine",
      subtitle: "Interview Results",
      preview: "Thank you for your application. After reviewing...",
      time: "8h ago",
      avatar: "https://avatar.iran.liara.run/public/95",
      attachments: [
        { type: "image", label: "Image" },
        { type: "pdf", label: "PDF" },
      ],
    },
    {
      id: "ah",
      name: "Annite ali",
      subtitle: "Interview Results",
      preview: " After reviewing...",
      time: "8h ago",
      avatar: "https://avatar.iran.liara.run/public/86",
      attachments: [
        { type: "image", label: "Image" },
        { type: "pdf", label: "PDF" },
      ],
    },
    {
        id: "ahe",
        name: "jane",
        subtitle: "Interview Results",
        preview: " After reviewing...",
        time: "8h ago",
        avatar: "https://avatar.iran.liara.run/public/57",
        attachments: [
          { type: "image", label: "Image" },
          { type: "pdf", label: "PDF" },
        ],
      },
      {
        id: "ahf",
        name: "alina",
        subtitle: "Interview Results",
        preview: " After reviewing...",
        time: "8h ago",
        avatar: "https://avatar.iran.liara.run/public/85",
        attachments: [
          { type: "image", label: "Image" },
          { type: "pdf", label: "PDF" },
        ],
      },
      {
        id: "aeo",
        name: "jarry",
        subtitle: "Interview Results",
        preview: " After reviewing...",
        time: "8h ago",
        avatar: "https://avatar.iran.liara.run/public/84",
        attachments: [
          { type: "image", label: "Image" },
          { type: "pdf", label: "PDF" },
        ],
      },
      {
        id: "alm",
        name: "Tokiyo",
        subtitle: "Interview Results",
        preview: " After reviewing...",
        time: "8h ago",
        avatar: "https://avatar.iran.liara.run/public/72",
        attachments: [
          { type: "image", label: "Image" },
          { type: "pdf", label: "PDF" },
        ],
      },
    // Add more messages as needed
  ]

  return (
    <ScrollArea className="h-[calc(100vh-64px)]">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex cursor-pointer gap-3 border-b p-4 hover:bg-gray-50 ${
            selectedUser === message.id ? "bg-gray-50" : ""
          }`}
          onClick={() => onSelectUser(message.id)}
        >
          <Avatar className="h-10 w-10">
            <Image src={message.avatar || "/placeholder.svg"} alt={message.name} />
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">{message.name}</h4>
              <span className="text-xs text-muted-foreground">{message.time}</span>
            </div>
            <p className="text-sm text-muted-foreground">{message.subtitle}</p>
            <p className="truncate text-sm">{message.preview}</p>
            <div className="mt-2 flex gap-2">
              {message.attachments.map((attachment, index) => (
                <div key={index} className="flex items-center gap-1 rounded border px-2 py-1 text-xs">
                  {attachment.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </ScrollArea>
  )
}

